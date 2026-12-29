import importlib.util
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "update_writing_pattern.py"
SPEC = importlib.util.spec_from_file_location("update_writing_pattern", SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)


class UpdateWritingPatternTests(unittest.TestCase):
    def test_three_edits_can_suggest_one_rule_without_recording_it(self):
        edits = [
            ("I have a call later and will report back to you after the meeting.", "I have a call later. I will report back to you after the meeting."),
            ("We closed yesterday so we are taking the day off for a celebration.", "We closed yesterday. We are taking the day off for a celebration."),
            ("The draft looks fine and the team should read it before the next workshop.", "The draft looks fine. The team should read it before the next workshop."),
        ]
        self.assertEqual(MODULE.suggest_preference(edits), "Use shorter sentences.")
        for pairs in [edits[:2], edits[:2]+[edits[0]], edits[:2]+[(edits[0][0].upper(), edits[2][1])],
                      edits+[("I have the form. She can sign it.", "I have the form and she can sign it.")]]:
            self.assertIsNone(MODULE.suggest_preference(pairs))

    def test_question_opening_takes_priority_and_keeps_text_private(self):
        examples = [("I just received the draft. Could you check the "+noun+"?", "Could you check the "+noun+"? I just received the draft.")
                    for noun in ["dates", "price", "location"]]
        self.assertEqual(MODULE.suggest_preference(examples), "Open with the question.")
        self.assertIsNone(MODULE.suggest_preference(examples+[("We have a call.", "We have a meeting.")]))

    def test_records_confirmed_rule_without_storing_drafts(self):
        profile = "# My Writing Pattern\n\nUse the current draft as truth.\n"
        original = "We are pleased to announce the launch."
        edited = "We launched it today."
        updated, metadata = MODULE.update_profile(
            profile,
            rule="Prefer a direct announcement over ceremonial framing",
            context="product update",
            original=original,
            edited=edited,
        )
        self.assertIn("## Confirmed corrections", updated)
        self.assertIn("Prefer a direct announcement", updated)
        self.assertNotIn(original, updated)
        self.assertNotIn(edited, updated)
        self.assertIn(metadata["original_sha256"][:16], updated)
        self.assertIn(metadata["edited_sha256"][:16], updated)
        self.assertFalse(metadata["draft_text_stored_in_profile"])

    def test_duplicate_rule_is_updated_not_duplicated(self):
        profile = "# My Writing Pattern\n"
        arguments = {
            "rule": "Keep the opening direct",
            "context": "email",
            "original": "I wanted to write and let you know.",
            "edited": "Here is the update.",
        }
        first, _ = MODULE.update_profile(profile, **arguments)
        second, _ = MODULE.update_profile(first, **arguments)
        self.assertEqual(second.count("Keep the opening direct"), 1)

    def test_identical_text_has_no_learnable_correction(self):
        with self.assertRaisesRegex(ValueError, "identical"):
            MODULE.update_profile(
                "# Profile",
                rule="Use shorter openings",
                context="email",
                original="Same.",
                edited="Same.",
            )


class ContextTests(unittest.TestCase):
    def test_first_preference_is_portable_and_cannot_overwrite_a_profile(self):
        with tempfile.TemporaryDirectory() as folder:
            file = Path(folder) / "voice.md"
            def run(*args):
                return subprocess.run([sys.executable, str(SCRIPT), *args], capture_output=True, text=True)
            create = ("--output", str(file), "--rule", "Open with the question")
            self.assertNotEqual(run(*create).returncode, 0)
            self.assertNotEqual(run(*create, "--confirmed-preference").returncode, 0)
            self.assertFalse(file.exists())
            result = run(*create, "--confirmed-preference", "--context", "client email")
            self.assertEqual(result.returncode, 0, result.stderr)
            saved = file.read_text(encoding="utf-8")
            self.assertIn("Open with the question", saved)
            self.assertLess(len(saved.split()), 80)
            self.assertNotIn("came from edits", saved)
            self.assertNotEqual(run(*create, "--confirmed-preference", "--context", "LinkedIn").returncode, 0)
            self.assertEqual(file.read_text(encoding="utf-8"), saved)
            read = ("--profile", str(file), "--show-rules", "--context")
            self.assertIn("Open with the question", run(*read, "client email").stdout)
            unrelated = run(*read, "LinkedIn")
            self.assertEqual(unrelated.returncode, 0, unrelated.stderr)
            self.assertEqual(unrelated.stdout.strip(), "")


    def test_full_profile_requires_named_replacement(self):
        profile = "# Voice"
        args = dict(context="email", original="old", edited="new")
        ids = []
        for i in range(12):
            profile, meta = MODULE.update_profile(profile, rule=f"Rule {i}", **args)
            ids.append(meta["rule_id"])
        with self.assertRaises(ValueError):
            MODULE.update_profile(profile, rule="Fresh", **args)
        MODULE.update_profile(profile, rule="Rule 1", **args)
        with self.assertRaises(ValueError):
            MODULE.update_profile(profile, rule="Fresh", replace_id="bad", **args)
        updated, _ = MODULE.update_profile(profile, rule="Fresh", replace_id=ids[2], **args)
        self.assertNotIn(ids[2], updated)
        self.assertIn(ids[0], updated)
        self.assertEqual(updated.count("confirmed:"), 12)

    def test_select_confirmed_rules(self):
        profile = '# Existing profile'
        for context in ('email','general','LinkedIn'):
            profile,_ = MODULE.update_profile(profile, rule='Short opening', context=context, original='Hello team', edited='Hello')
        selected = MODULE.context_rules(profile,' EMAIL ')
        self.assertEqual(len(selected),2)
        self.assertIn('date=',selected[0])
        self.assertNotIn('LinkedIn',str(selected))
        self.assertEqual(MODULE.context_rules('# Legacy','email'),[])

    def test_reject_marker(self):
        with self.assertRaises(ValueError):
            MODULE.update_profile('test',rule='hello -->',context='a',original='old',edited='new')

    def test_literal_corrections_survive_repeated_updates(self):
        args = dict(context="work email", original="old", edited="new")
        rule = r"Keep the path C:\notes\Q1 and the literal \1"
        saved,_ = MODULE.update_profile("# Voice",rule=rule,**args)
        saved,_ = MODULE.update_profile(saved,rule="Use contractions",**args)
        self.assertIn(rule, MODULE.context_rules(saved, "work email")[1])

    def test_malformed_boundaries_do_not_hide_corrections(self):
        for profile in [MODULE.START_MARKER, MODULE.END_MARKER,
                        (MODULE.START_MARKER + MODULE.END_MARKER)*2,
                        MODULE.END_MARKER + MODULE.START_MARKER]:
            with self.assertRaises(ValueError):
                MODULE.update_profile(profile,rule="Keep it short",context="email",original="old",edited="new")


if __name__ == "__main__":
    unittest.main()
