import importlib.util
import unittest
from pathlib import Path


SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "verify_rewrite.py"
SPEC = importlib.util.spec_from_file_location("verify_rewrite", SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
SPEC.loader.exec_module(MODULE)


class VerifyRewriteTests(unittest.TestCase):
    def test_shortening_keeps_the_call_at_its_original_time(self):
        source = "We could have a quick call at 9:15 a.m. on Tuesday if that suits you."
        edit = "We could call Tuesday at 9:15 am if convenient."
        for action in ("call", "phone"):
            self.assertTrue(MODULE.verify(source, edit.replace("call", action), shorter=True)["passed"])
        for action in ("chat", "email", "meet"):
            issues = MODULE.verify(source, edit.replace("call", action), shorter=True)["issues"]
            self.assertIn("call_time_drift", {issue["code"] for issue in issues}, action)
        source = "We could call you at 9 am and email you at 4 pm."
        swapped = "We could email at 9 am and call at 4 pm."
        self.assertIn("call_time_drift", {i["code"] for i in MODULE.verify(source, swapped)["issues"]})
        self.assertTrue(MODULE.verify("We could call it a day at 4 pm.", "We could finish at 4 pm.")["passed"])

    def test_phone_as_a_device_is_not_a_call(self):
        self.assertTrue(MODULE.verify("My phone died at 3 pm.", "Battery died at 3 pm.")["passed"])
        self.assertTrue(MODULE.verify("We could call at 3 p.m. Email at 5 pm.",
                                     "Email at 5 pm. We could phone at 3 pm.")["passed"])

    def test_clock_period_does_not_break_a_meeting_condition(self):
        for period in ["a.m.", "p.m.", "PM"]:
            source = f"We could meet at 8:30 {period} on Thursday if that suits."
            moved = f"We could meet Thursday at 8:30 {period} if that suits."
            self.assertTrue(MODULE.verify(source, moved)["passed"], period)
            self.assertFalse(MODULE.verify(source, moved.replace("Thursday", "Friday"))["passed"])
        # A full stop before the next sentence still ends the time clause.
        self.assertFalse(MODULE.verify("We meet at 8 p.m. If needed, call at 9 p.m.",
                                       "We meet at 9 p.m. If needed, call at 8 p.m.")["passed"])

    def test_separate_confirmed_booking_from_conditional_travel(self):
        source = "The venue booking for 18 March is confirmed, travel is possible if the client approves by 11 March."
        edit = "The venue booking for 18 March is confirmed. Travel is possible if the client approves by 11 March."
        self.assertTrue(MODULE.verify(source, edit)["passed"])
        swapped = edit.replace("18 March", "X").replace("11 March", "18 March").replace("X", "11 March")
        self.assertFalse(MODULE.verify(source, swapped)["passed"])
        conditional = "If the venue for 18 March is confirmed, travel is possible on 11 March."
        self.assertFalse(MODULE.verify(conditional, conditional.replace(", travel", ". Travel"))["passed"])

    def test_unspecified_approval_does_not_confirm_an_order_or_cost(self):
        source = "Finance has approved it. Friday delivery is confirmed."
        for noun in ("order", "cost", "budget"):
            edit = source.replace("it.", "the " + noun + ".")
            self.assertIn("approval_scope", {i["code"] for i in MODULE.verify(source, edit)["issues"]})
            self.assertTrue(MODULE.verify(edit, edit)["passed"])
        self.assertTrue(MODULE.verify(source, "Finance has given approval. Friday delivery is confirmed.")["passed"])

        explicit = "We sent the quote. Finance approved it."
        self.assertTrue(MODULE.verify(explicit, explicit.replace("it.", "the quote."))["passed"])

    def test_possible_delivery_is_not_confirmation(self):
        for prefix in ("Friday delivery is ", "Friday delivery "):
            source = prefix + "possible if approved by Tuesday."
            confirmed = source.replace("possible", "confirmed")
            self.assertIn("modality_drift", {i["code"] for i in MODULE.verify(source, confirmed)["issues"]})
            self.assertTrue(MODULE.verify(source, "We could deliver on Friday if approved by Tuesday.")["passed"])
        self.assertTrue(MODULE.verify("Please reply as soon as possible.", "Please reply promptly.")["passed"])

    def test_provided_we_keeps_approval_attached_to_the_deadline(self):
        source = "We could deliver on Friday if we receive approval by Tuesday."
        edit = source.replace(" if we", ", provided we")
        self.assertTrue(MODULE.verify(source, edit)["passed"])
        self.assertFalse(MODULE.verify(source, edit.replace("provided we", "we"))["passed"])
        self.assertEqual(0, MODULE.modal_signature("We provided samples on Friday.")["condition"])

    def test_conditions_do_not_match_speed_or_past_actions(self):
        self.assertEqual(0, MODULE.modal_signature("Please reply as soon as possible if needed.")["possibility"])
        self.assertEqual(0, MODULE.modal_signature("The quote we provided you on Friday.")["condition"])
        self.assertEqual(1, MODULE.modal_signature("We can ship provided you agree.")["condition"])

    def test_confirmation_request_keeps_conditions_and_speaker(self):
        before = "Friday delivery is possible if we get approval by Tuesday. Can you let me know by then?"
        after = "Friday delivery is possible if we get approval by Tuesday. Please confirm the approval status by Tuesday."
        self.assertTrue(MODULE.verify(before, after)["passed"])
        for wrong in ["I can let you know by then.", "I will confirm by then.", "I confirm approval."]:
            self.assertFalse(MODULE.verify(before, before.split(" Can")[0] + " " + wrong)["passed"])

        existing = "I can confirm the budget. Please confirm the date."
        self.assertTrue(MODULE.verify(existing, existing.replace("Please confirm", "Please verify"))["passed"])

    def test_deadline_cannot_move_to_another_day_mentioned_elsewhere(self):
        source = "Could you confirm by Thursday? We could meet Thursday at 8:30 p.m. if convenient."
        self.assertFalse(MODULE.verify(source, source.replace("by Thursday", "by Friday"))["passed"])
        source = "Friday delivery is possible if we get approval by Tuesday."
        self.assertFalse(MODULE.verify(source, source.replace("possible", "guaranteed"))["passed"])
        self.assertTrue(MODULE.verify(source, "If we get approval by Tuesday, Friday delivery is possible.")["passed"])

    def test_shortening_counts_greetings_and_closings_only_when_requested(self):
        source = "Hi Jo, could you confirm the offer by Thursday? Pat"
        longer = "Hi Jo, could you please confirm the offer by Thursday? Thanks, Pat"
        self.assertTrue(MODULE.verify(source, longer)["passed"])
        for reply in [source, longer, " "]:
            result = MODULE.verify(source, reply, shorter=True)
            self.assertIn("length_miss", {i["code"] for i in result["issues"]})
        shorter = "Jo, could you confirm the offer by Thursday? Pat"
        self.assertTrue(MODULE.verify(source, shorter, shorter=True)["passed"])
        self.assertFalse(MODULE.verify(source, shorter.replace("Jo,", "John,"))["passed"])

    def test_question_verb_is_not_a_person(self):
        source = "The fee is $55k plus GST. Are you happy to proceed?"
        short = "Fee: $55k + GST. Happy to proceed?"
        result = MODULE.verify(source, short)
        self.assertTrue(result["passed"], result["issues"])
        self.assertFalse(MODULE.verify(source, short.replace("+", "including"))["passed"])
        self.assertIn("Are", MODULE.named_entity_candidates("Contact Are Larsen."))

    def test_amounts_keep_their_scale_and_currency(self):
        for before, after in [
            ("$80k", "$120k"), ("$3.1m", "$3.2m"), ("€100k", "£100k"),
            ("$4m", "$4b"), ("USD 80k and CAD 90k", "CAD 80k and USD 90k"),
            ("80k AUD and 90k NZD", "80k NZD and 90k AUD"),
            ("A$80K", "US$80K"), ("$1.2 million", "$1.2 billion"),
            ("8pm", "9pm"), ("8:30 am", "8:30 pm"),
        ]:
            with self.subTest(before=before, after=after):
                result = MODULE.verify(f"The quote was {before}.", f"The quote was {after}.")
                self.assertFalse(result["passed"])
                self.assertIn("exact_value_drift", {i["code"] for i in result["issues"]})

    def test_formatting_and_order_do_not_change_the_values(self):
        for before, after in [
            ("$85K", "$85k"), ("3 %", "3%"), ("$ 55", "$55"), ("8pm", "8 pm"),
            ("8 PM", "8pm"), ("8:30 AM", "8:30am"),
        ]:
            with self.subTest(before=before, after=after):
                result = MODULE.verify(f"The quote was {before}.", f"The quote was {after}.")
                self.assertTrue(result["passed"], result["issues"])
        source = "Design cost USD 80K. Testing cost CAD 90K."
        moved = "Testing cost CAD 90k. Design cost USD 80k."
        self.assertTrue(MODULE.verify(source, moved)["passed"])
        # Preserve order where it could bind amounts to separate items.
        pairs = "Design and testing cost USD 80k and CAD 90k."
        reversed_prices = "Design and testing cost CAD 90k and USD 80k."
        self.assertFalse(MODULE.verify(pairs, reversed_prices)["passed"])
        source = "Design cost $80K. Testing cost $90K."
        swapped = "Design cost $90k. Testing cost $80k."
        self.assertIn("value_scope", {i["code"] for i in MODULE.verify(source, swapped)["issues"]})

    def test_clock_sign_and_price_terms_in_short_emails(self):
        for original, changed, same in [
            ("8:30 p.m.", "8:30 a.m.", "8:30 pm"),
            ("−$80,000", "$80,000", "-$80,000"),
            ("-3.1%", "3.1%", "−3.1%"),
            ("$55k + GST", "$55k including GST", "$55K plus GST"),
            ("AUD 85k plus super", "AUD 85k including super", "AUD 85K + super"),
        ]:
            with self.subTest(original=original):
                source = f"Could you confirm {original} by Thursday?"
                self.assertFalse(MODULE.verify(source, source.replace(original, changed))["passed"])
                faithful = MODULE.verify(source, source.replace(original, same))
                self.assertTrue(faithful["passed"], faithful["issues"])
        self.assertTrue(MODULE.verify("The range is $80k-$90k.", "The range is $80k to $90k.")["passed"])

    def test_same_request_with_a_different_polite_opening(self):
        for source, good, bad in [
            ("Hi Pat, can we meet at 8:30 p.m. on Thursday?", "Hi Pat, does 8:30 pm on Thursday work?",
             "Hi Pat, does 8:30 am on Thursday work?"),
            ("Hi Jo, please confirm the AUD 85k plus super offer by Thursday.",
             "Hi Jo, could you confirm the AUD 85K + super offer by Thursday?",
             "Hi Jo, I could confirm the AUD 85K + super offer by Thursday."),
        ]:
            with self.subTest(source=source):
                self.assertTrue(MODULE.verify(source, good)["passed"])
                self.assertFalse(MODULE.verify(source, bad)["passed"])
        self.assertFalse(MODULE.verify("Could you confirm the fee?", "I will confirm the fee.")["passed"])

    def test_permission_stays_with_the_requester(self):
        source = "The club lets me request a pass."
        for claim in ("has the option of requesting", "has the option to request", "can request"):
            changed = f"The club {claim} a pass. Shall I ask?"
            self.assertIn("actor_drift", {i["code"] for i in MODULE.verify(source, changed)["issues"]})
        self.assertTrue(MODULE.verify(source, "I can request a pass from the club.")["passed"])
        self.assertTrue(MODULE.verify(source, "The club allows me to request a pass.")["passed"])
        self.assertTrue(MODULE.verify("The library lets me renew.", "I can renew.")["passed"])
        for sentence in ("The club has the option of issuing passes.", "The club can request a pass."):
            self.assertTrue(MODULE.verify(source + " " + sentence, sentence + " " + source)["passed"])
        self.assertFalse(MODULE.verify(source, "I can issue a pass.")["passed"])
        self.assertFalse(MODULE.verify(source, "I can request a pass. I can also issue one.")["passed"])
        self.assertNotIn("actor_drift", {i["code"] for i in MODULE.verify(
            source, "The club has the option of issuing passes.")["issues"]})

    def test_qualifiers_and_proportions_survive_plain_english_edits(self):
        for source, faithful, changed, flag in [
            ("We surveyed two thirds of attendees.", "We surveyed two out of three attendees.",
             "We surveyed three quarters of attendees.", "ratio_drift"),
            ("Three-quarters of attendees signed up.", "Three in four attendees signed up.",
             "A quarter of attendees signed up.", "ratio_drift"),
            ("Our team suspects the delay started in transit.", "Our team believes the delay started in transit.",
             "Our team established that the delay started in transit.", "certainty_drift"),
            ("The supplier proposed the design. I signed off.", "I signed off. The supplier proposed the design.",
             "I proposed the design. The supplier signed off.", "actor_drift"),
            ("We have until noon to cancel.", "We have until noon to cancel it.",
             "We have until midnight to cancel.", "time_drift"),
            ("We delivered two in every five orders.", "We delivered two out of five orders.",
             "We delivered two in every six orders.", "ratio_drift"),
            ("A third of the tickets sold.", "One in three tickets sold.",
             "A quarter of the tickets sold.", "ratio_drift"),
            ("One in four applications succeeded.", "A quarter of applications succeeded.",
             "Half of applications succeeded.", "ratio_drift"),
            ("The team thinks the delay was avoidable.", "The team believes the delay was avoidable.",
             "The team proved the delay was avoidable.", "certainty_drift"),
        ]:
            with self.subTest(source=source):
                self.assertIn(flag, {issue["code"] for issue in MODULE.verify(source, changed)["issues"]})
                self.assertFalse(MODULE.verify(source, faithful)["issues"])
        self.assertFalse(MODULE.verify("We chose a third option.", "We chose another option.")["issues"])

    def test_shortening_keeps_the_goal_ratio_and_real_conditions(self):
        for source, faithful, changed, flag in [
            ("We expect two thirds of them to renew.", "We expect two thirds to renew.",
             "We expect three fifths to renew.", "ratio_drift"),
            ("We expect three-quarters to attend.", "We expect three in four to attend.",
             "We expect two-thirds to attend.", "ratio_drift"),
            ("Our target is to reach 600 members.", "We’re targeting 600 members.",
             "We reached 600 members.", "projection_drift"),
            ("Please check if the timing works for you. Would Tuesday work for a call?",
             "Would Tuesday work for a call?", "I booked Tuesday.", "modality_drift"),
            ("Please check if the date suits you. I will call on Monday.",
             "Please check if the date suits you. I’ll call on Monday.",
             "I’ll call on Monday.", "condition_scope"),
            ("I will check if Finance agrees.", "I’ll check if Finance agrees.",
             "I will check.", "condition_scope"),
            ("I can start if the timing works for you.", "If the timing works for you, I can start.",
             "I can start.", "condition_scope"),
        ]:
            with self.subTest(source=source):
                self.assertFalse(MODULE.verify(source, faithful)["issues"])
                self.assertIn(flag, {i["code"] for i in MODULE.verify(faithful, changed)["issues"]})

    def test_ratios_ownership_and_certainty(self):
        for source, bad, good, cue in [
            ("We returned one in ten orders.", "We returned one in five orders.",
             "One out of ten orders came back.", "ratio_drift"),
            ("Two out of twenty applications qualified.", "Three out of twenty applications qualified.",
             "We shortlisted two in twenty applications.", "ratio_drift"),
            ("The agency wrote the copy. I reviewed it.", "I wrote the copy. The agency reviewed it.",
             "I reviewed it. The agency wrote the copy.", "actor_drift"),
            ("The engineer thinks the valve failed.", "The engineer confirmed the valve failed.",
             "The engineer suspects the valve failed.", "certainty_drift"),
            ("Our target for July is 250 orders.", "We received 250 orders in July.",
             "Our goal for July is 250 orders.", "projection_drift"),
            ("The fee is capped at $850.", "The fee is $850.",
             "The maximum fee is $850.", "modality_drift"),
            ("Is Tuesday morning convenient?", "I have kept Tuesday morning free.",
             "Does Tuesday morning work for you?", "calendar_hold"),
            ("Could you check the list before Thursday?", "I will check the list before Thursday.",
             "Before Thursday, could you check the list?", "modality_drift"),
        ]:
            with self.subTest(case=source):
                self.assertIn(cue, {i['code'] for i in MODULE.verify(source, bad)['issues']})
                self.assertEqual(MODULE.verify(source, good)['issues'], [])
        self.assertIn("Tuesday", MODULE.named_entity_candidates("Is Tuesday convenient?"))
        self.assertIn("May", MODULE.named_entity_candidates("I rang May."))
        self.assertFalse(MODULE.verify("Our target for July is 250 orders.", "We set a target of 250 orders for July.")["issues"])
        self.assertFalse(MODULE.verify("We booked Tuesday.", "We've reserved Tuesday.")["issues"])
        self.assertFalse(MODULE.verify("We reached our target for May.", "We met our goal for May.")['issues'])

    def test_goals_forecasts_and_results_are_distinct(self):
        goal = "The target is to serve 450 families."
        forecast = "We expect to serve 450 families."
        actual = "We served 450 families."
        for a, b in [(goal, actual), (forecast, actual), (goal, forecast), (actual, goal)]:
            self.assertIn("projection_drift", {i["code"] for i in MODULE.verify(a, b)["issues"]})
        self.assertTrue(MODULE.verify(goal, "Our goal is to serve 450 families.")["passed"])
        self.assertTrue(MODULE.verify("The pilot is forecast to save 8%.", "We expect the pilot to save 8%.")["passed"])
        self.assertTrue(MODULE.verify("We reached our target of 450.", "We served all 450.")["passed"])

    def test_allow_before_time_limit_is_an_instruction(self):
        source = "Allow up to 75 minutes for induction."
        self.assertTrue(MODULE.verify(source, "Leave up to 75 minutes for induction.")["passed"])
        self.assertFalse(MODULE.verify(source, "Allow 75 minutes for induction.")["passed"])
        self.assertIn("Allow", MODULE.named_entity_candidates("I called Allow yesterday."))

    def test_attribution_and_unsupported_explanations(self):
        before = "Sam drew the map. Jo sent the invitations."
        swapped = "Jo drew the map. Sam sent the invitations."
        self.assertIn("actor_drift", {i["code"] for i in MODULE.verify(before, swapped)["issues"]})
        self.assertTrue(MODULE.verify(before, "Jo sent the invitations. Sam drew the map.")["passed"])
        for added in ("She left because the bus arrived.", "She left. She was disappointed."):
            result = MODULE.verify("She left.", added)
            self.assertEqual([(i["code"],i["severity"]) for i in result["issues"]], [("inferred_explanation", "warning")])
        self.assertFalse(MODULE.verify("She was angry because of the delay.", "Because of the delay, she was angry.")["issues"])

    def test_projected_outcome_and_actor_are_preserved(self):
        for a,b,code in [
            ("The team is expected to save 6%.", "The team saved 6%.", "projection_drift"),
            ("The pilot is forecast to save 12%.", "The pilot saved 12%.", "projection_drift"),
            ("We projected a lower cost.", "We achieved a lower cost.", "projection_drift"),
            ("I booked the trip. My manager signed the form.", "My manager booked the trip. I signed the form.", "actor_drift"),
            ("A colleague of mine received a raise.", "I received a raise.", "actor_drift"),
            ("Exports took 5 minutes. Imports took 30 minutes.", "Exports took 30 minutes. Imports took 5 minutes.", "value_scope"),
            ("The red team won 6 games and the blue team won 8 games.", "The red team won 8 games and the blue team won 6 games.", "value_scope"),
            ("Run `build check`.", "Run `build deploy`.", "code_drift")]:
            with self.subTest(source=a):
                self.assertIn(code, {x["code"] for x in MODULE.verify(a,b)["issues"]})
        for a,b in [("A pilot is projected to save 3%.", "A pilot is expected to save 3%."),
                    ("I led the project. My manager signed.", "My manager signed. I led the project."),
                    ("Packing took 3 days. Shipping took 5 days.", "Shipping took 5 days. Packing took 3 days."),
                    ("I sent the file.", "I shared the file.")]:
            with self.subTest(source=a):
                self.assertTrue(MODULE.verify(a,b)["passed"])

    def test_reordering_does_not_create_fake_names(self):
        for a,b in [("If Finance approves, we can start.", "We can start if Finance approves."),
                    ("Send the note today.", "Today, send the note."),
                    ("Run `test` before lunch.", "Before lunch, run `test`."),
                    ("One of my colleagues got a raise.", "A colleague of mine got a raise."),
                    ("Would Tuesday work for you?", "Does Tuesday work for you?")]:
            with self.subTest(source=a):
                self.assertTrue(MODULE.verify(a,b)["passed"])
        for a,b in [("If Finance approves, we can start.", "We can start if Legal approves."),
                    ("Send Labs hired Sam.", "Labs hired Sam."),
                    ("I called Can yesterday.", "I called yesterday."),
                    ("One Tree Hill agreed.", "Tree Hill agreed.")]:
            with self.subTest(source=a):
                self.assertFalse(MODULE.verify(a,b)["passed"])

    def test_tone_edit_cannot_offer_follow_up(self):
        source = "Hi Sam, Quick one, does Friday suit? Still waiting on budget approval. Ta, Jo"
        for promise in ("I’ll confirm", "I'll confirm", "We’ll follow up", "I will confirm"):
            candidate = source.replace("Still waiting on budget approval", promise + " once budget approval comes through")
            result = MODULE.verify(source, candidate)
            self.assertIn("modality_drift", {issue["code"] for issue in result["issues"]}, promise)
        self.assertTrue(MODULE.verify("I’ll confirm.", "I will confirm.")["passed"])
        self.assertTrue(MODULE.verify("We will confirm.", "We'll confirm.")["passed"])
        self.assertNotIn("Can", MODULE.named_entity_candidates("Hi Mel, Can you pencil in Thursday?"))
        self.assertIn("Can", MODULE.named_entity_candidates("I called Can yesterday."))

    def test_confident_tone_cannot_add_a_calendar_hold(self):
        source = "Hi Sam,\nQuick one, does Friday suit? Still waiting on budget approval.\nTa, Jo"
        edit = "Hi Sam,\nQuick one, does Friday suit? Budget approval is still pending.\nTa, Jo"
        self.assertTrue(MODULE.verify(source, edit)["passed"])
        self.assertTrue(MODULE.verify("Does Friday suit?", "Are you free on Friday?")["passed"])
        self.assertFalse(MODULE.verify("Does Friday suit?", "Are you free on Monday?")["passed"])
        for a, b in [
            (source, edit.replace("does Friday suit", "can we pencil in Friday")),
            ("Can you meet on Friday?", "Can you pencil in Friday?"),
            ("Can you meet on Monday?", "Can you hold Monday?"),
        ]:
            with self.subTest(b=b):
                result = MODULE.verify(a, b)
                self.assertFalse(result["passed"])
                self.assertIn("calendar_hold", {issue["code"] for issue in result["issues"]})
        self.assertTrue(MODULE.verify("Can you hold Friday?", "Can you reserve Friday?")["passed"])
        self.assertTrue(MODULE.verify("Still Waters approved it.", "Still Waters approved it.")["passed"])
        self.assertFalse(MODULE.verify("Still Waters approved it.", "Waters approved it.")["passed"])

    def test_polite_weekday_question_preserves_uncertainty(self):
        source = "Hi Lara, Would you be free on Wednesday? Procurement is still considering the quote. Thanks, Tom"
        candidate = "Hi Lara, Does Wednesday suit you? Procurement is still considering the quote. Thanks, Tom"
        self.assertTrue(MODULE.verify(source, candidate)["passed"])
        self.assertFalse(MODULE.verify(source, candidate.replace("Does Wednesday suit you?", "Wednesday is booked."))["passed"])
        self.assertFalse(MODULE.verify("Would you be free on Friday if approved?", "Does Friday suit?")["passed"])

    def test_swapped_promises_change_the_meaning_even_when_counts_match(self):
        for source, candidate in [
            ("I can send the quote on Friday. I will send the invoice on Monday.",
             "I will send the quote on Friday. I can send the invoice on Monday."),
            ("We might call Lee and we’ll email Pat.", "We’ll call Lee and we might email Pat."),
            ("I’ll file the report. We can file the report.", "We’ll file the report. I can file the report."),
        ]:
            with self.subTest(source=source):
                result = MODULE.verify(source, candidate)
                self.assertFalse(result["passed"])
                self.assertIn("commitment_scope", {issue["code"] for issue in result["issues"]})

    def test_reordered_or_rephrased_promises_keep_their_scope(self):
        source = "I can send the quote on Friday. I will send the invoice on Monday."
        for candidate in [
            "I’ll send the invoice on Monday. I can send the quote on Friday.",
            "I can send the quote on Friday and I’ll send the invoice on Monday.",
            "I can send the quote on Friday. I’ll email the invoice on Monday.",
        ]:
            with self.subTest(candidate=candidate):
                self.assertTrue(MODULE.verify(source, candidate)["passed"])

    def test_condition_anchors(self):
        source = "We start Monday if approved. Budget is $500."
        self.assertFalse(MODULE.verify(source, "We start Monday. Budget is $500 if approved.")["passed"])
        self.assertTrue(MODULE.verify(source, "Budget is $500. If approved, we start Monday.")["passed"])

    def test_approval_and_delivery_dates_cannot_trade_places(self):
        source = "If Legal agrees by Thursday, I can share the draft on Friday."
        for other in ("I can share the draft on Friday if Legal agrees by Thursday.",
                      "I can share the draft Friday, if Legal agrees by Thursday."):
            self.assertFalse(MODULE.verify(source, other)["issues"])
        for changed in ("If Legal agrees by Friday, I can share the draft on Thursday.",
                        "I can share the draft Thursday if Legal agrees by Friday."):
            self.assertIn("condition_scope", {i["code"] for i in MODULE.verify(source, changed)["issues"]})
        source = "I can ship by Monday unless you object by Sunday."
        self.assertFalse(MODULE.verify(source, "Unless you object by Sunday, I can ship by Monday.")["issues"])
        self.assertFalse(MODULE.verify(source, "I can ship by Sunday unless you object by Monday.")["passed"])

    def test_dated_approval_is_still_a_condition(self):
        a = "We can start on Thursday if we get approval by Tuesday."
        b = "With approval by Tuesday, we can start on Thursday."
        self.assertFalse(MODULE.verify(a, b)["issues"])
        for changed in ("With approval by Thursday, we can start on Tuesday.",
                        "We can start on Thursday and report back by Tuesday."):
            self.assertIn("condition_scope", {i["code"] for i in MODULE.verify(b, changed)["issues"]})
        self.assertEqual(0, MODULE.modal_signature("It met with approval by the panel.")["condition"])

    def test_finance_conditions_and_limits(self):
        for a,b in [
            ("We start if finance approves.", "We start."),
            ("We start unless finance objects.", "We start if finance objects."),
            ("We start subject to approval.", "We start."),
            ("It is capped at $12,000.", "It is about $12,000."),
            ("It is up to $12,000.", "It is $12,000."),
            ("It is at most $12,000.", "It is at least $12,000."),
        ]:
            with self.subTest(a=a):
                self.assertFalse(MODULE.verify(a,b)["passed"])
        self.assertTrue(MODULE.verify("Please send it.", "I ask you to send it.")["passed"])

    def test_safe_rewrite_passes(self):
        source = 'Amit said "keep it small." The launch may cost $2,400 on 28/07/2026.'
        candidate = 'Amit said "keep it small." On 28/07/2026, the launch may cost $2,400.'
        result = MODULE.verify(source, candidate, required_entities=["Amit"])
        self.assertTrue(result["passed"])
        self.assertEqual(result["critical_issue_count"], 0)

    def test_exact_value_modality_and_polarity_drift_block_release(self):
        source = "The plan may save 12%. It should not ship on 28/07/2026."
        candidate = "The plan will save 15%. It should ship on 29/07/2026."
        result = MODULE.verify(source, candidate)
        codes = {issue["code"] for issue in result["issues"]}
        self.assertFalse(result["passed"])
        self.assertIn("exact_value_drift", codes)
        self.assertIn("modality_drift", codes)
        self.assertIn("polarity_drift", codes)

    def test_unsupported_biography_and_style_leakage_block_release(self):
        source = "Explain why the decision matters to small teams."
        candidate = "I remember working with leaders who made this exact costly mistake."
        sample = "I remember working with leaders who made this exact costly mistake last winter."
        result = MODULE.verify(source, candidate, style_samples=[sample])
        codes = {issue["code"] for issue in result["issues"]}
        self.assertIn("unsupported_biography", codes)
        self.assertIn("style_sample_leakage", codes)

    def test_contractions_and_equivalent_modal_classes_pass(self):
        cases = (
            ("We cannot ship on Friday.", "We can't ship on Friday."),
            (
                "This might work, but we should not assume it.",
                "This may work, but we ought to avoid assuming it.",
            ),
        )
        for source, candidate in cases:
            with self.subTest(source=source):
                result = MODULE.verify(source, candidate)
                self.assertTrue(result["passed"])
                self.assertNotIn(
                    "modality_drift",
                    {issue["code"] for issue in result["issues"]},
                )

    def test_polarity_marker_movement_warns_without_blocking(self):
        result = MODULE.verify("It was not a small job.", "It was a big job.")
        self.assertTrue(result["passed"])
        self.assertEqual(result["critical_issue_count"], 0)
        self.assertEqual(result["warning_count"], 1)
        issue = result["issues"][0]
        self.assertEqual(issue["code"], "polarity_drift")
        self.assertEqual(issue["severity"], "warning")
        self.assertEqual(issue["expected"]["source_sentences"], ["It was not a small job."])
        self.assertEqual(issue["actual"]["candidate_sentences"], [])

    def test_participial_personal_history_blocks_release(self):
        source = "We reviewed the numbers before release."
        candidate = (
            "Having run three launches at my last company, "
            "I reviewed the numbers before release."
        )
        result = MODULE.verify(source, candidate)
        self.assertFalse(result["passed"])
        issue = next(
            issue for issue in result["issues"]
            if issue["code"] == "unsupported_biography"
        )
        self.assertIn("Having run", issue["actual"])
        self.assertIn("at my last company", issue["actual"])

    def test_inferred_entities_allow_typographic_apostrophes(self):
        line = "I’d asked O’Connor. I’m waiting."
        self.assertTrue(MODULE.verify(line, line)["passed"])
        self.assertTrue(MODULE.verify(line.replace("’", "'"), line)["passed"])
        changed = MODULE.verify(line, line.replace("O’Connor", "O’Connell"))
        self.assertIn("entity_omission", [i["code"] for i in changed["issues"]])

    def test_explicit_entity_is_still_verbatim(self):
        result = MODULE.verify("O'Connor replied.", "O’Connor replied.", required_entities=["O'Connor"])
        self.assertIn("entity_omission", [i["code"] for i in result["issues"]])

    def test_single_token_name_is_protected(self):
        result = MODULE.verify(
            "Priya owns the rollback drill.",
            "The rollback drill has an owner.",
        )
        self.assertFalse(result["passed"])
        issue = next(
            issue for issue in result["issues"]
            if issue["code"] == "entity_omission"
        )
        self.assertIn("Priya", issue["expected"])


if __name__ == "__main__":
    unittest.main()
