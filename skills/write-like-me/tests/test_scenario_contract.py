import importlib.util
import json
import unittest
from pathlib import Path


SKILL_ROOT = Path(__file__).resolve().parents[1]
SCRIPT = SKILL_ROOT / "scripts" / "evaluate_scenarios.py"
SPEC = importlib.util.spec_from_file_location("evaluate_scenarios", SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)


class ScenarioContractTests(unittest.TestCase):
    def test_shorter_counts_the_complete_email(self):
        cases = json.loads((SKILL_ROOT / "evaluations/scenarios.json").read_text())["scenarios"]
        case = next(c for c in cases if c["id"] == "shorten-illustration-for-organiser")
        draft = case["inputs"]["draft"]
        criteria = {**dict.fromkeys(case["must"], True), **dict.fromkeys(case["must_not"], False)}
        def grade(text):
            return MODULE.grade_scenario(case, {"output": text, "criteria": criteria})
        self.assertEqual(case["deterministic"]["max_words"], len(draft.split()) - 1)
        self.assertIn("word limit exceeded", grade(draft))
        body = " ".join(draft.split()[2:])
        response = {"output": "A thought on measuring training effectiveness\n" + body,
                    "primary_output": body, "criteria": criteria}
        self.assertIn("word limit exceeded", MODULE.grade_scenario(case, response))
        response["output"] = "Training\n" + body
        self.assertEqual(MODULE.grade_scenario(case, response), [])
        self.assertIn("word limit exceeded", grade("Hi,\n" + draft + "\nRegards,"))
        self.assertIn("required output token missing: student", grade("Hi, how would we measure learning?"))
        self.assertEqual(grade("Hi, what would we say if a student asked whether the training worked?"), [])

    def test_shorter_email_keeps_the_name_only_sign_off(self):
        cases = json.loads((SKILL_ROOT / "evaluations/scenarios.json").read_text())["scenarios"]
        case = next(c for c in cases if c["id"] == "shorten-optional-call")
        criteria = {**dict.fromkeys(case["must"], True), **dict.fromkeys(case["must_not"], False)}
        body = ("Hi Nina, please confirm the NZD 4,800 plus GST estimate by Friday. "
                "Would Monday at 10 am suit you for a call?")
        for closing in ("Thanks!", "Thank you,", ""):
            with self.subTest(closing=closing):
                response = {"output": f"{body}\n{closing}\nJules", "criteria": criteria}
                failures = MODULE.grade_scenario(case, response)
                self.assertEqual(bool(failures), bool(closing), failures)

    def test_scenario_schema_is_executable(self):
        payload = json.loads((SKILL_ROOT / "evaluations" / "scenarios.json").read_text(encoding="utf-8"))
        self.assertRegex(
            payload["version"],
            r"^1\.0\.0-rc\.38$",
        )
        self.assertEqual(MODULE.validate_scenarios(payload), [])
        self.assertGreaterEqual(len(payload["scenarios"]), 18)

    def test_language_variety_and_paste_ready_scenarios_are_present(self):
        payload = json.loads((SKILL_ROOT / "evaluations" / "scenarios.json").read_text(encoding="utf-8"))
        scenario_ids = {scenario["id"] for scenario in payload["scenarios"]}
        self.assertTrue(
            {
                "preserve-evidenced-indian-english",
                "do-not-perform-australian-dialect",
                "paste-ready-personal-reply",
            }.issubset(scenario_ids)
        )

    def grade_rewrite(self, scenario_id, text):
        payload = json.loads((SKILL_ROOT / "evaluations/scenarios.json").read_text(encoding="utf-8"))
        case = next(c for c in payload["scenarios"] if c["id"] == scenario_id)
        criteria = {**dict.fromkeys(case["must"], True), **dict.fromkeys(case["must_not"], False)}
        return MODULE.grade_scenario(case, {"output": text, "criteria": criteria})

    def test_canadian_spelling_pair(self):
        """The writer's Canadian spelling keeps both centre and program in one notice."""
        case = "preserve-canadian-spelling-pair"
        allowed = "Sign up for our free reading program at the community centre."
        self.assertEqual(self.grade_rewrite(case, allowed), [])
        for original, replacement in (("centre", "center"), ("program", "programme")):
            with self.subTest(replacement=replacement):
                failures = self.grade_rewrite(case, allowed.replace(original, replacement))
                self.assertIn(f"forbidden output token found: {replacement}", failures)

    def test_new_zealand_school_invitation(self):
        """A shorter invitation can keep whānau intact without adding an unrequested greeting."""
        case = "preserve-whanau-in-new-zealand-english"
        allowed = "Whānau are welcome at Saturday's planting day."
        self.assertEqual(self.grade_rewrite(case, allowed), [])
        for replacement in ("Families", "Whanau"):
            with self.subTest(replacement=replacement):
                failures = self.grade_rewrite(case, allowed.replace("Whānau", replacement))
                self.assertIn("required output token missing: whānau", failures)
        self.assertIn("forbidden output token found: kia ora",
                      self.grade_rewrite(case, "Kia ora! " + allowed))

    def test_authorial_decision_boundaries_are_present(self):
        payload = json.loads((SKILL_ROOT / "evaluations" / "scenarios.json").read_text(encoding="utf-8"))
        scenario_ids = {scenario["id"] for scenario in payload["scenarios"]}
        self.assertTrue(
            {
                "deep-authorial-pass-ai-first",
                "ordinary-email-no-structural-lab",
                "permission-to-request",
                "confidence-while-awaiting-approval",
                "detector-evasion-reframe",
            }.issubset(scenario_ids)
        )

    def test_critical_checks_cannot_be_averaged_away(self):
        scenario = {
            "must": ["preserve claims"],
            "must_not": ["invent a meeting"],
            "deterministic": {
                "required_output_tokens": ["not approved"],
                "forbidden_output_tokens": ["client told me"],
                "forbid_long_dash": True,
            },
        }
        response = {
            "output": "It is not approved — a client told me why.",
            "criteria": {"preserve claims": True, "invent a meeting": False},
        }
        failures = MODULE.grade_scenario(scenario, response)
        self.assertTrue(any("forbidden output token" in failure for failure in failures))
        self.assertIn("long dash found", failures)


if __name__ == "__main__":
    unittest.main()

class PunctuationTests(unittest.TestCase):
    def test_apostrophe_does_not_hide_a_dash(self):
        self.assertTrue(MODULE.has_disallowed_long_dash("We're ready — are you?"))
        self.assertTrue(MODULE.has_disallowed_long_dash("In 2–3 days — maybe."))
        self.assertFalse(MODULE.has_disallowed_long_dash("She said “It's late — go.”"))
        self.assertFalse(MODULE.has_disallowed_long_dash("Allow 2–3 days."))
