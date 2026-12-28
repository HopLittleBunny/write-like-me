import importlib.util
import unittest
from pathlib import Path


def script(name):
    path = Path(__file__).resolve().parents[1] / "scripts" / (name + ".py")
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


voice = script("build_starter_voice_file")
edit = script("update_writing_pattern")
check = script("verify_rewrite")


class VoiceChoices(unittest.TestCase):
    def test_optional_moves_even_without_history(self):
        samples = ["Why take the bus? We walked.", "When the tide turned, we packed. What now?"]
        a = voice.analyze(samples + samples[:1])
        self.assertEqual(a["opening_counts"].get("question"), 1)
        self.assertEqual(sum(a["ending_counts"].values()), 2)
        starter = voice.render_voice_file(a, voice.confidence(2, a["word_count"]))
        self.assertIn("Optional moves", starter)
        self.assertIn("1 of 2", starter)
        self.assertNotIn("Why take the bus", starter)
        self.assertIn("Optional moves", voice.render_voice_file(a, ("Emerging", "fixture")))

    def test_dictation_is_not_opening_evidence(self):
        a = voice.analyze(["Why take the bus? We walked."], dictated=True)
        self.assertFalse(a["opening_counts"])

    def test_recent_drafts_are_not_samples(self):
        recent = ["I wonder why. “Again!” 4 times. :) Why?", "I wonder when. “Later!” 5 times. :) When?"]
        draft = "I wonder who. “Me!” 8 times. :) Who?"
        repeated = check.repeated_moves(draft, recent)
        self.assertIn("opening", repeated)
        self.assertIn("question ending", repeated)
        self.assertNotIn("wonder", str(repeated))
        self.assertFalse(check.repeated_moves("The tram left without us.", recent))
        self.assertFalse(check.repeated_moves(draft, []))
        self.assertFalse(check.repeated_moves("See you?", ["Why?"]))
        self.assertIn("question ending", check.repeated_moves("See you?", recent))
        self.assertFalse(check.repeated_moves("See you?", recent + ["Just go."]))

    def test_continuation_preserves_exact_prefix(self):
        opening = "A thought…\n\nMaybe Friday."
        self.assertTrue(check.check_continuation(opening, opening+" Or later.")["passed"])
        for bad in [opening, opening+"  ", opening.replace("Maybe", "Definitely")+" Done."]:
            self.assertFalse(check.check_continuation(opening, bad)["passed"])

    def test_scoped_feedback_without_fabricating_edits(self):
        profile, meta = edit.update_profile("# Voice", rule="Leave the ending open", context="LinkedIn", preference_only=True)
        self.assertNotIn("original_sha256", meta)
        self.assertNotIn("original=", profile)
        self.assertEqual(len(edit.context_rules(profile, "linkedin")), 1)
        self.assertFalse(edit.context_rules(profile, "email"))
        with self.assertRaises(ValueError):
            edit.update_profile(profile, rule="Always ask", context="email")
        with self.assertRaises(ValueError):
            edit.update_profile(profile, rule="Always ask", context="email", original="old", edited="new", preference_only=True)

    def test_observer_cannot_become_the_subject(self):
        bad = "I find it amusing what we expect of a manager. Yesterday, I was paid to solve problems."
        self.assertFalse(check.check_illustration(bad)["passed"])
        self.assertFalse(check.check_illustration("I resigned and you decided to promote me.")["passed"])
        self.assertFalse(check.check_illustration("“Yesterday I was paid to solve problems.”")["passed"])
        self.assertTrue(check.check_illustration("I wonder how they feel. Imagine a new manager saying, “Yesterday I was paid to solve problems.”")["passed"])
        self.assertTrue(check.check_illustration("I suspect they valued the old role. The team promoted them.")["passed"])

    def test_a_conversation_also_needs_evidence_in_an_illustration(self):
        for line in ("A friend once asked me what I thought.", "Someone told me a story.",
                     "We were asked to lead.", "I was speaking with a customer.", "I asked a former colleague."):
            self.assertFalse(check.check_illustration(line)["passed"], line)
        for line in ("Suppose a friend asks how anyone would know.", "I wonder how you would answer.",
                     "If a friend asked me that, I would pause.", "Imagine someone asking me that question."):
            self.assertTrue(check.check_illustration(line)["passed"], line)

    def test_imagined_quote_cannot_hide_a_personal_event(self):
        for line in ("A student wrote to me about the workshop.", "We wrote to a client.",
                     "I resigned. Imagine a manager saying, “I got the job!”",
                     "Imagine the meeting where I resigned and said, “I got the job!”",
                     "Imagine a meeting. I received a letter. “I got the job!”"):
            self.assertFalse(check.check_illustration(line)["passed"], line)
        for line in ("What if a student wrote to me about the workshop?",
                     "Imagine an applicant reading the email. She thinks, “I got the job!”"):
            self.assertTrue(check.check_illustration(line)["passed"], line)

    def test_conditional_paraphrase(self):
        a = "We can start Monday if finance approves. The fee is capped at $4,800. Please reply by Thursday."
        b = "We can start Monday, as long as finance approves. The fee is capped at $4,800. Could you reply by Thursday? Thanks!"
        self.assertTrue(check.verify(a,b)["passed"])
        self.assertFalse(check.verify(a,b.replace("as long as", "because"))["passed"])
        self.assertFalse(check.verify("They could reply.", "They reply.")["passed"])

    def test_closing_question_before_emoticon_and_tags(self):
        recent = ["A fork. Which road? :)","“Will it work?”\n\n#Testing"]
        self.assertIn("question ending", check.repeated_moves("Where now?", recent))
        self.assertFalse(check.repeated_moves("The ending stays open.", recent))

    def test_polite_reply_is_not_speculation(self):
        source = "Please reply by Thursday."
        for question in ("Could you reply by Thursday?", "Could you please get back to me by Thursday?", "Could you respond by Thursday?"):
            with self.subTest(question=question):
                self.assertTrue(check.verify(source, question)["passed"])
        self.assertFalse(check.verify(source, "We could reply by Thursday.")["passed"])
        self.assertFalse(check.verify(source, "Could you approve by Thursday?")["passed"])
