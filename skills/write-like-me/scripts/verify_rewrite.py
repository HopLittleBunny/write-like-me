#!/usr/bin/env python3
"""Block a Write Like Me rewrite when deterministic integrity checks fail.

This verifier is deliberately narrow. It catches exact-value drift, changed
modality classes, likely named-entity omissions, obvious unsupported
autobiographical claims, and phrase leakage from style samples. Polarity-marker
movement is a warning for named-sentence review, not a release blocker. The
verifier does not prove full semantic equivalence, so a language-model meaning
review remains required.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path
from typing import Any, Iterable


MAX_TEXT_CHARS = 200_000
TOKEN_RE = re.compile(r"[^\W\d_]+(?:['-][^\W\d_]+)*|\d+(?:[.,:/-]\d+)*%?", re.UNICODE)
# Keep explicit currency codes attached to the amount even when clauses move.
CURRENCY = r"(?:AUD|CAD|EUR|GBP|INR|JPY|NZD|SGD|USD)"
EXACT_VALUE_RE = re.compile(
    rf"""
    (?<![\w])
    (?:
        \d{{1,4}}(?:[-/]\d{{1,2}}){{1,2}}
        |
        \d{{1,2}}(?::\d{{2}})?[ \t]*[ap]\.?m
        |
        [-−]?(?:{CURRENCY}[ \t]*)?(?:(?:(?:US|CA|AU|NZ|A|C|S)?\$|[£€¥₹])[ \t]*)?
        \d+(?:,\d{{3}})*(?:\.\d+)?(?:\s*%|[kmb]|[ \t]+(?:thousand|million|billion))?
        (?:[ \t]*{CURRENCY})?
        (?:[ \t]*(?P<basis>\+|plus|including|excluding)[ \t]+(?:GST|VAT|tax|super(?:annuation)?))?
    )
    (?![\w])
    """,
    re.VERBOSE | re.IGNORECASE,
)
URL_RE = re.compile(r"\bhttps?://[^\s<>()\[\]{}]+", re.I)
EMAIL_RE = re.compile(r"\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b", re.I)
QUOTE_RE = re.compile(r"[\"“]([^\"”\n]{2,500})[\"”]")
INLINE_CODE_RE = re.compile(r"(?<!`)`[^`\r\n]+`(?!`)")
PROJECTION_RE = re.compile(
    r"\b(?:forecast(?:s|ed)?|projected|projections?|expect(?:s|ed)?(?: an? estimated)?|"
    r"estimate[ds]?|anticipated|predicted)\b", re.I,
)
# A goal is neither a prediction nor evidence of success. "Reached our target" is retrospective.
GOAL_RE = re.compile(
    r"\b(?:(?:goal|target|aim)(?: for \w+)? (?:is|was) (?:to\b|(?=\d))|"
    r"(?:have|has|set) (?:an?|our|the) (?:stretch )?(?:target|goal) of (?=\d)|targeting (?=\d)|aim(?:s|ing)? to\b)", re.I,
)
# Only explicit English ratios. No inference from individual number words.
NUMBER_WORD = r"(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|hundred|thousand)"
RATIO_RE = re.compile(rf"\b({NUMBER_WORD}) (?:in|out of) (?:every )?({NUMBER_WORD})\b(?!-)", re.I)
FRACTION_RE = re.compile(
    rf"\b(?:(a|{NUMBER_WORD})[ -](third|quarter|fourth|fifth|sixth|seventh|eighth|ninth|tenth)(?:s| of)|(?:(?:a|one)[ -])?half of)\b", re.I
)
DENOMINATOR = {"half": "two", "third": "three", "quarter": "four", "fourth": "four",
               "fifth": "five", "sixth": "six", "seventh": "seven", "eighth": "eight",
               "ninth": "nine", "tenth": "ten"}
CLOCK_WORD = re.compile(r"\b(?:noon|midnight)\b")
BELIEF_RE = re.compile(r"\b(?:think|suspect|believe)s?\b", re.I)
CONFIRM_RE = re.compile(r"\b(?:confirm(?:s|ed)?|prove[ds]?|establish(?:es|ed)?)\b", re.I)
# These cues can justify a review but do not establish whether a claim is true.
EXPLANATION_RE = re.compile(r"\b(?:because|due to|owing to|caused by|as a result of)\b", re.I)
FEELING_RE = re.compile(
    r"\b(?:angry|angrily|furious(?:ly)?|anxious(?:ly)?|disappointed|relieved|frustrated|upset|"
    r"afraid|embarrassed|delighted|thrilled|nervous(?:ly)?|worried)\b", re.I
)
ACTOR_RE = re.compile(
    r"^(i|we|(?:my|our|the|a|an) (?:manager|colleague|team|client|director|employer|employee|agency|vendor|supplier)|"
    r"one of (?:my|our) colleagues)(?: of mine)? (.+)$"
)
AUTOBIOGRAPHY_PATTERNS = (
    re.compile(r"\bI (?:remember|met|worked with|spoke to|talked to|saw|felt|experienced|witnessed|learned)\b", re.I),
    re.compile(r"\bmy (?:client|customer|team|colleague|friend|family|partner|manager|employee|experience|story)\b", re.I),
    re.compile(r"\bwhen I was\b|\bin my (?:career|job|life|childhood|experience)\b", re.I),
    re.compile(
        r"\b(?:having|after|before)\s+(?:personally\s+)?"
        r"(?:run|ran|led|managed|built|founded|launched|shipped|worked|served|joined|left|delivered)\b",
        re.I,
    ),
    re.compile(
        r"\bat my (?:last|former|previous|current|first) "
        r"(?:company|job|employer|workplace|startup|agency|firm|organisation|organization)\b",
        re.I,
    ),
    re.compile(
        r"\bI (?:have|had) (?:personally )?"
        r"(?:run|led|managed|built|founded|launched|shipped|worked|served|delivered)\b",
        re.I,
    ),
)
WILL_CONTRACTION_RE = re.compile(r"\b(i|we|you|they|he|she|it)'ll\b", re.I)
CONTRACTION_EXPANSIONS = {
    "can't": "can not",
    "cannot": "can not",
    "couldn't": "could not",
    "didn't": "did not",
    "doesn't": "does not",
    "don't": "do not",
    "hadn't": "had not",
    "hasn't": "has not",
    "haven't": "have not",
    "isn't": "is not",
    "mightn't": "might not",
    "mustn't": "must not",
    "shouldn't": "should not",
    "wasn't": "was not",
    "weren't": "were not",
    "won't": "will not",
    "wouldn't": "would not",
}
WEEKDAY = r"(?:mon|tues|wednes|thurs|fri|satur|sun)day"
MODAL_CLASS_PATTERNS = (
    # Allow terse notes such as "delivery possible if approved", but not "as soon as possible".
    ("possibility", re.compile(
        r"\b(?:may|might|could|(?:is|are|remains?) (?:still )?possible|(?<!as )possible(?= (?:only )?(?:if|provided|subject to)\b))\b"
    )),
    ("recommendation", re.compile(r"\b(?:should|ought\s+to)\b")),
    (
        "requirement",
        re.compile(r"\b(?:must|have\s+to|has\s+to|had\s+to|need\s+to|needs\s+to|needed\s+to)\b"),
    ),
    ("capability", re.compile(r"\b(?:can|able\s+to)\b")),
    ("commitment", re.compile(r"\b(?:will|going\s+to|guaranteed)\b")),
    ("conditional", re.compile(r"\bwould\b")),
    ("condition", re.compile(
        r"\b(?:if|subject to|provided that|provided(?= (?:we|i|they|he|she|it)\b)"
        r"|provided(?= you (?:agree|approve|can|confirm|get|receive|send)\b)"
        rf"|on condition that|as long as|with approval by(?= {WEEKDAY}\b))\b"
    )),
    ("exception", re.compile(r"\bunless\b")),
    ("ceiling", re.compile(r"\b(?:cap|capped|ceiling|maximum(?: (?:fee|price|cost|charge))?|at most|no more than|up to)(?=\s+(?:(?:of|is|at|was)\s+)?(?:[a-z]{3}\s*)?[$£€¥₹]?\s*\d)")),
    ("floor", re.compile(r"\b(?:at least|minimum|no less than)(?=\s+(?:of\s+)?(?:[a-z]{3}\s*)?[$£€¥₹]?\s*\d)")),
    ("approximate", re.compile(r"\b(?:about|around|approximately|roughly)(?=\s+(?:[a-z]{3}\s*)?[$£€¥₹]?\s*\d)")),
)
NEGATION_RE = re.compile(r"\b(?:not|never|no|neither|nor)\b")
NEGATIVE_CONCEPT_RE = re.compile(
    r"\b(?:avoid|avoids|avoided|avoiding|deny|denies|denied|exclude|excludes|excluded|"
    r"fail|fails|failed|lack|lacks|lacked|prevent|prevents|prevented|refuse|refuses|"
    r"refused|reject|rejects|rejected|stop|stops|stopped|without)\b"
)
# Compare only explicit single-noun grants and the same literal action.
GRANT_RE = re.compile(r"\b(the [a-z]+) (?:lets me|allows me to) ([a-z]+)\b")
OPTION_RE = re.compile(r"\b(the [a-z]+) (?:can|has the option to|has the option of) ([a-z]+)\b")
I_CAN_RE = re.compile(r"\bi can ([a-z]+)\b")
# Narrow check for explicit weekday requests. Other scheduling language needs meaning review.
TIMED_SLOT = rf"\d{{1,2}}(?::\d{{2}})? *[ap]\.?m\.? on {WEEKDAY}"
CONFIRM_REQUEST_RE = re.compile(
    r"(?:^|(?<=[,.!?] ))(?:please confirm\b|(?:can|could) you (?:please )?"
    r"(?:confirm\b(?=[^?!.\n]*\?)|let me know(?= by then\?)))", re.I | re.M,
)
REPLY_OFFER_RE = re.compile(r"\b(?:I|we) can (?:let you know|confirm)\b", re.I)
AVAILABILITY_RE = re.compile(
    rf"\b(?:(?:are you|would you be) (?:free|available) (?:on )?({WEEKDAY})"
    rf"|can we meet at ({TIMED_SLOT})|does ({TIMED_SLOT}) work"
    rf"|(?:does|would) ({WEEKDAY}) (?:suit(?: you)?|work(?: for (?:you|a call|a meeting))?))\?", re.I
)
CALENDAR_HOLD_RE = re.compile(
    rf"\b(?:(?:can|could|would) (?:we|you|I) (?:please )?|please )"
    rf"(?:hold|reserve|book|pencil in) (?:next |this )?({WEEKDAY})\b", re.I
)
BOOKED_RE = re.compile(
    rf"\b(?:i|we)(?: have|'ve)? (?:kept|held|reserved|booked|pencilled in) (?:next |this )?({WEEKDAY})\b"
)
SENTENCE_BOUNDARY_RE = re.compile(r"(?<=[.!?])\s+|\n+")
COMMON_CAPITALIZED = {
    "A", "An", "And", "As", "At", "But", "For", "From", "He", "Her", "His",
    "How", "I", "If", "In", "It", "Its", "My", "No", "Not", "On", "Or",
    "Our", "She", "So", "That", "The", "Their", "Then", "There", "They",
    "This", "Those", "To", "We", "What", "When", "Where", "Which", "Who",
    "Why", "With", "You", "Your", "Please", "Unless", "Subject",
}
STOP_WORDS = {
    "a", "an", "and", "are", "as", "at", "be", "because", "but", "by", "for",
    "from", "had", "has", "have", "he", "her", "his", "i", "if", "in", "is",
    "it", "its", "me", "my", "not", "of", "on", "or", "our", "she", "so",
    "that", "the", "their", "them", "then", "there", "they", "this", "to",
    "us", "was", "we", "were", "what", "when", "which", "who", "will",
    "with", "you", "your",
}


def normalize(text: str) -> str:
    return unicodedata.normalize("NFKC", text).translate(
        str.maketrans({"’": "'", "‘": "'", "ʼ": "'", "＇": "'"})
    )


def normalize_semantics(text: str) -> str:
    normalized = normalize(text).casefold()
    normalized = WILL_CONTRACTION_RE.sub(r"\1 will", normalized)
    for contraction, expansion in CONTRACTION_EXPANSIONS.items():
        normalized = re.sub(rf"\b{re.escape(contraction)}\b", expansion, normalized)
    return normalized


def read_text(path: str) -> str:
    text = Path(path).read_text(encoding="utf-8")
    if len(text) > MAX_TEXT_CHARS:
        raise ValueError(f"{Path(path).name} exceeds the {MAX_TEXT_CHARS:,}-character verifier limit.")
    return text


def normalized_tokens(text: str) -> list[str]:
    return [token.casefold() for token in TOKEN_RE.findall(normalize(text))]


def value_tokens(text: str) -> Iterable[str]:
    for match in EXACT_VALUE_RE.finditer(text):
        value = match[0].casefold().replace("−", "-").replace("p.m", "pm").replace("a.m", "am")
        if match["basis"] == "+":
            value = value.replace("+", "plus")
        yield "".join(value.split())


def exact_values(text: str) -> Counter[str]:
    return Counter(value_tokens(normalize(text)))


def written_proportions(text: str) -> Counter[tuple[str, str]]:
    text = normalize(text).casefold()
    ratios = Counter(RATIO_RE.findall(text))
    for match in FRACTION_RE.finditer(text):
        numerator = "one" if match[1] in (None, "a") else match[1]
        ratios[numerator, DENOMINATOR[match[2] or "half"]] += 1
    return ratios


def exact_strings(pattern: re.Pattern[str], text: str) -> Counter[str]:
    return Counter(match.group(0) for match in pattern.finditer(text))


def quoted_strings(text: str) -> Counter[str]:
    return Counter(match.group(1).strip() for match in QUOTE_RE.finditer(text))


def modal_signature(text: str) -> dict[str, int]:
    normalized = normalize_semantics(text)
    # A polite request for a reply is not a prediction about the recipient.
    normalized = re.sub(r"(?m)(^|[.!?]\s+)could you (?:please )?(?:reply|respond|get back to me)\b(?=[^.!?\n]*\?)", r"\1please reply", normalized)
    return {name: len(pattern.findall(normalized)) for name, pattern in MODAL_CLASS_PATTERNS}


def promise_scopes(text: str) -> dict[tuple[str, str], set[bool]]:
    """Compare explicit promises only where the speaker and action match literally."""
    scopes = {}
    for clause in re.split(r"(?<=[.!?;,])\s+|\n+| (?:and|but) (?=(?:i|we) )", normalize_semantics(text)):
        match = re.search(r"\b(i|we) (will|can|could|may|might) (.+)", clause)
        if match:
            speaker, modal, action = match.groups()
            key = (speaker, action.rstrip(" .!?,;"))
            scopes.setdefault(key, set()).add(modal == "will")
    return scopes


def timed_calls(text: str) -> Counter:
    """Compare explicit calls with am/pm times in the same clause."""
    calls = Counter()
    for clause in re.split(r"[!?;\n]|\.(?=\s+[A-Z])|\b(?i:and|but)\b", normalize(text)):
        if re.search(r"\b(?:call(?! it\b)|(?:can|could|will|might|to) phone|phone (?=me|you|at))\b", clause, re.I):
            calls.update(value for value in value_tokens(clause) if value.endswith(("am", "pm")))
    return calls


def condition_anchors(text: str) -> Counter:
    """Flag changed amounts or weekdays in conditional sentences for review."""
    anchors = Counter()
    # The period in "8 p.m. if..." belongs to the time. Keep the stop in
    # "8 p.m. If..." so the next sentence retains its own condition.
    text = re.sub(r"(\d[ \t]*[aApP]\.[mM])\.(?=[ \t]+(?:if|unless|on|provided|subject|as)\b)", r"\1", normalize(text))
    for sentence in SENTENCE_BOUNDARY_RE.split(text):
        # A confirmed item can precede a separate conditional item in comma-joined notes.
        head, comma, tail = sentence.partition(",")
        if comma and re.search(r"\b(?:is|are) (?:confirmed|approved)$", head, re.I) and re.match(
            r"\s*(?:and |but )?(?:\w+ ){1,4}(?:is|are) (?:still )?possible\b", tail, re.I
        ):
            prior = modal_signature(head)
            if not (prior["condition"] or prior["exception"]):
                sentence = tail
        signature = modal_signature(sentence)
        for kind, marker in MODAL_CLASS_PATTERNS:
            if kind not in ("condition", "exception") or not signature[kind]:
                continue
            days = tuple(sorted(re.findall(rf"\b{WEEKDAY}\b", sentence.casefold())))
            anchors[(kind, days, tuple(sorted(exact_values(sentence).elements())))] += signature[kind]
            # Keep a deadline in the condition tied to that clause when two dates can swap.
            if len(set(days)) > 1:
                for clause in marker.split(sentence.casefold())[1:]:
                    guard = re.split(r"[,;]|\bthen\b", clause, maxsplit=1)[0]
                    for day in re.findall(rf"\b{WEEKDAY}\b", guard):
                        anchors[(kind, "guard", day)] += 1
    return anchors


def scoped_facts(text: str) -> tuple[dict[str, set[str]], dict[str, set[tuple[str, ...]]]]:
    """Only compare clauses with matching words, allowing reordered sentences."""
    actors, numbers = {}, {}
    for clause in re.split(r"[.!?;]\s+|\n+|\b(?:and|but)\b", normalize(text), flags=re.I):
        original = clause.strip(" .,!?;")
        clause = original.casefold()
        actor = ACTOR_RE.match(clause)
        if actor:
            who, action = actor.groups()
            actors.setdefault(action, set()).add(who if who in ("i", "we") else "third person")
        else:
            name, _, action = original.partition(" ")
            # Limit name inference to past actions. "Would Monday" is a question.
            if (name.istitle() and name not in COMMON_CAPITALIZED
                    and re.match(r"(?:[a-z]+ed|sent|made|drew|wrote|ran|led|won|built|gave|paid)\b", action)):
                actors.setdefault(action.casefold(), set()).add(name)
        values = tuple(value_tokens(clause))
        if values:
            key = EXACT_VALUE_RE.sub("#", clause)
            numbers.setdefault(key, set()).add(values)
    return actors, numbers


def polarity_sentences(text: str) -> list[str]:
    sentences = [
        re.sub(r"\s+", " ", sentence).strip()
        for sentence in SENTENCE_BOUNDARY_RE.split(normalize(text))
        if sentence.strip()
    ]
    return [
        sentence
        for sentence in sentences
        if NEGATION_RE.search(normalize_semantics(sentence))
        or NEGATIVE_CONCEPT_RE.search(normalize_semantics(sentence))
    ]


def named_entity_candidates(text: str) -> set[str]:
    normalized = re.sub(r"(^|[.!?]\s+)Still (?=waiting\b)", r"\1still ", normalize(text), flags=re.M)
    normalized = re.sub(r"(^|[.!?]\s+)Allow (?=(?:up to |at least )?\d)", r"\1allow ", normalized, flags=re.M)
    normalized = re.sub(r"\b(?:Can|Could|Are) (?=you\b)", lambda m: m[0].lower(), normalized)
    normalized = re.sub(rf"(^|[.!?]\s+)Is (?=(?i:{WEEKDAY})\b)", r"\1is ", normalized, flags=re.M)
    # AM/PM on a time is checked as part of the value, not as an acronym.
    normalized = re.sub(r"\b(\d{1,2}(?::\d{2})?)[ \t]+(AM|PM)\b", r"\1\2", normalized)
    normalized = FRACTION_RE.sub("fraction", RATIO_RE.sub("ratio", normalized))
    normalized = WILL_CONTRACTION_RE.sub(r"\1 will", normalized)
    normalized = re.sub(r"(^|[.!?]\s+)If (?=[A-Z])", r"\1if ", normalized, flags=re.M)
    normalized = re.sub(r"(^|[.!?]\s+)One of\b", r"\1one of", normalized, flags=re.M)
    entities = set(re.findall(r"\b[A-Z]{2,}(?:\s+[A-Z]{2,})*\b", normalized))
    entities.update(
        match.group(0)
        for match in re.finditer(r"\b[A-Z][\w'-]+(?:[ \t]+[A-Z][\w'-]+)+\b", normalized)
        if match.group(0) not in COMMON_CAPITALIZED
    )
    entities.update(
        match.group(0)
        for match in re.finditer(r"\b[A-Z][\w'-]{2,}\b", normalized)
        if match.group(0) not in COMMON_CAPITALIZED
    )
    return entities


def distinctive_shingles(text: str, size: int = 6) -> set[tuple[str, ...]]:
    tokens = normalized_tokens(text)
    shingles: set[tuple[str, ...]] = set()
    for index in range(0, max(0, len(tokens) - size + 1)):
        shingle = tuple(tokens[index:index + size])
        content_count = sum(token not in STOP_WORDS for token in shingle)
        if content_count >= 4:
            shingles.add(shingle)
    return shingles


def counter_diff(expected: Counter[str], actual: Counter[str]) -> tuple[list[str], list[str]]:
    missing = sorted((expected - actual).elements())
    added = sorted((actual - expected).elements())
    return missing, added


def add_issue(
    issues: list[dict[str, Any]],
    code: str,
    message: str,
    *,
    severity: str = "critical",
    expected: Any = None,
    actual: Any = None,
) -> None:
    item: dict[str, Any] = {"severity": severity, "code": code, "message": message}
    if expected is not None:
        item["expected"] = expected
    if actual is not None:
        item["actual"] = actual
    issues.append(item)


def verify(
    source: str,
    candidate: str,
    *,
    style_samples: Iterable[str] = (),
    required_entities: Iterable[str] = (),
    shorter: bool = False,
) -> dict[str, Any]:
    issues: list[dict[str, Any]] = []

    if shorter:
        original, edited = len(source.split()), len(candidate.split())
        if not 0 < edited < original:
            add_issue(issues, "length_miss", "Return a nonempty draft shorter than the original, including any greeting and sign-off.",
                      expected=f"1 to {original - 1} words" if original > 1 else "Review the one-word limit manually", actual=edited)

    if timed_calls(source) - timed_calls(candidate):
        add_issue(issues, "call_time_drift", "Check that the proposed call is still a call at the same time.")
    if written_proportions(source) != written_proportions(candidate):
        add_issue(issues, "ratio_drift", "Check the proportions written in words.")
    if exact_strings(CLOCK_WORD, source.casefold()) != exact_strings(CLOCK_WORD, candidate.casefold()):
        add_issue(issues, "time_drift", "Check the time of day against the original.", severity="warning")
    if (BELIEF_RE.search(source) and not BELIEF_RE.search(candidate)
            and CONFIRM_RE.search(candidate) and not CONFIRM_RE.search(source)):
        add_issue(issues, "certainty_drift", "Check whether a belief turned into a confirmation.", severity="warning")

    source_values = exact_values(source)
    candidate_values = exact_values(candidate)
    missing, added = counter_diff(source_values, candidate_values)
    if missing or added:
        add_issue(issues, "exact_value_drift", "Numbers, dates, percentages, or currency values changed.", expected=dict(source_values), actual=dict(candidate_values))

    else:
        before_actors, before_numbers = scoped_facts(source)
        after_actors, after_numbers = scoped_facts(candidate)
        for before, after, code, message in (
            (before_actors, after_actors, "actor_drift", "Check who performed the action or had the experience."),
            (before_numbers, after_numbers, "value_scope", "Check which figures belong to which activity."),
        ):
            if any(before[key].isdisjoint(after[key]) for key in before.keys() & after.keys()):
                add_issue(issues, code, message)

    if any(len(pattern.findall(candidate)) > len(pattern.findall(source))
           for pattern in (EXPLANATION_RE, FEELING_RE)):
        add_issue(issues, "inferred_explanation", "Check the source for the added reason or emotion.", severity="warning")

    if any(len(pattern.findall(source)) != len(pattern.findall(candidate))
           for pattern in (PROJECTION_RE, GOAL_RE)):
        add_issue(issues, "projection_drift", "Check whether a goal, forecast or actual result changed status.")

    for label, pattern in (("url", URL_RE), ("email", EMAIL_RE), ("code", INLINE_CODE_RE)):
        expected = exact_strings(pattern, source)
        actual = exact_strings(pattern, candidate)
        missing, added = counter_diff(expected, actual)
        if missing or added:
            add_issue(issues, f"{label}_drift", f"{label.upper()} values changed.", expected=dict(expected), actual=dict(actual))

    source_quotes = quoted_strings(source)
    candidate_quotes = quoted_strings(candidate)
    missing, added = counter_diff(source_quotes, candidate_quotes)
    if missing or added:
        add_issue(issues, "quote_drift", "Quoted wording changed or new quoted wording was introduced.", expected=dict(source_quotes), actual=dict(candidate_quotes))

    holds = Counter(CALENDAR_HOLD_RE.findall(normalize_semantics(candidate))) - Counter(
        CALENDAR_HOLD_RE.findall(normalize_semantics(source))
    )
    if holds:
        add_issue(issues, "calendar_hold", "The edit requests a new calendar hold.", actual=dict(holds))
    booked = Counter(BOOKED_RE.findall(normalize_semantics(candidate))) - Counter(
        BOOKED_RE.findall(normalize_semantics(source))
    )
    if booked:
        add_issue(issues, "calendar_hold", "The edit claims a new calendar hold.", actual=dict(booked))

    # Compare polite availability questions alike only when both ask about the same days.
    def questions(text: str) -> Counter:
        return Counter("".join(groups).replace(".", "").replace(" ", "")
                       for groups in AVAILABILITY_RE.findall(text.casefold()))

    source_check, candidate_check = source, candidate
    days = questions(source)
    if days and days == questions(candidate):
        # Shortening may drop a redundant timing preamble only if the question survives.
        preamble = re.compile(r"\b((?:and|please|to) check) if (?=(?:the )?(?:timing|time|date) (?:works for|suits) you[.?!])", re.I)
        source_check = preamble.sub(r"\1 whether ", AVAILABILITY_RE.sub("?", source))
        candidate_check = preamble.sub(r"\1 whether ", AVAILABILITY_RE.sub("?", candidate))
    # Only equate requests addressed to the recipient, never the writer’s offer.
    requests = CONFIRM_REQUEST_RE.findall(source_check)
    if requests and len(requests) == len(CONFIRM_REQUEST_RE.findall(candidate_check)):
        source_check = CONFIRM_REQUEST_RE.sub("please confirm", source_check)
        candidate_check = CONFIRM_REQUEST_RE.sub("please confirm", candidate_check)
    elif requests and len(REPLY_OFFER_RE.findall(candidate_check)) > len(REPLY_OFFER_RE.findall(source_check)):
        add_issue(issues, "actor_drift", "Check whether a request to the recipient became an offer from the sender.")
    source_modals = modal_signature(source_check)
    candidate_modals = modal_signature(candidate_check)
    before, after = source_check.casefold(), candidate_check.casefold()
    # Keep an unresolved approval vague. An explicit earlier noun can be a real antecedent.
    vague = re.search(r"\bapproved (?:it|this)\b", before)
    if vague:
        named = re.compile(r"\bapproved (?:the |our |your )?(order|cost|budget|quote|booking|payment)\b")
        for noun in set(named.findall(after)) - set(named.findall(before)):
            if not re.search(rf"\b{noun}\b", before[:vague.start()]):
                add_issue(issues, "approval_scope", "Check what was approved before naming it.")
                break
    grants = Counter(GRANT_RE.findall(before))
    if grants:
        added = set(OPTION_RE.findall(after)) - set(OPTION_RE.findall(before))
        if any((who, verb) in added or (who, verb + "ing") in added for who, verb in grants):
            add_issue(issues, "actor_drift", "Check who grants permission and who may act.")
        # A removed grant can become “I can” once, only for that action.
        removed = grants - Counter(GRANT_RE.findall(after))
        actions = Counter(verb for _, verb in removed.elements())
        new_can = Counter(I_CAN_RE.findall(after)) - Counter(I_CAN_RE.findall(before))
        candidate_modals["capability"] -= sum((actions & new_can).values())
    # A weekday can survive in the meeting sentence while the deadline moves.
    by_day = re.compile(rf"\bby\s+({WEEKDAY})\b", re.I)
    if set(by_day.findall(before)) != set(by_day.findall(after)):
        add_issue(issues, "deadline_drift", "Check the weekday attached to each deadline.")
    if condition_anchors(source_check) != condition_anchors(candidate_check):
        add_issue(issues, "condition_scope", "Check which dates or figures depend on approval or other conditions.")
    if source_modals != candidate_modals:
        add_issue(issues, "modality_drift", "Words that control certainty or obligation changed.", expected=source_modals, actual=candidate_modals)
    elif source_modals["commitment"]:
        before, after = promise_scopes(source_check), promise_scopes(candidate_check)
        if any(before[key].isdisjoint(after[key]) for key in before.keys() & after.keys()):
            add_issue(issues, "commitment_scope", "Check which action the sender committed to.")

    source_negative_sentences = polarity_sentences(source)
    candidate_negative_sentences = polarity_sentences(candidate)
    if len(source_negative_sentences) != len(candidate_negative_sentences):
        add_issue(
            issues,
            "polarity_drift",
            "Polarity markers moved. Review the named source and candidate sentences manually.",
            severity="warning",
            expected={"source_sentences": source_negative_sentences},
            actual={"candidate_sentences": candidate_negative_sentences},
        )

    # Inferred names come from normalised text. Explicit requirements stay verbatim.
    normalized_candidate = normalize(candidate)
    entity_source = source_check
    # A greeting can be shortened from "Hi Jo," to "Jo,". Match the full
    # addressee so "Jo" cannot be silently replaced with "John".
    greeting = re.match(r"^(?:Hi|Hello|Dear) ([^\n,]+),", source_check)
    if greeting and normalized_candidate.startswith(greeting[1] + ","):
        entity_source = source_check[greeting.start(1):]
    missing_entities = {name for name in named_entity_candidates(entity_source) if name not in normalized_candidate}
    # Sentence-initial imperatives can move after a time phrase and lose their capital.
    for verb in ("Send", "Run", "Read"):
        if re.search(rf"(?:^|[.!?]\s+){verb} (?=[a-z`])", source_check) and re.search(rf"\b{verb.lower()}\b", candidate_check):
            missing_entities.discard(verb)
    missing_entities.update(name for name in required_entities if name and name not in candidate)
    if missing_entities:
        add_issue(issues, "entity_omission", "Named entities from the source are missing.", expected=sorted(missing_entities))

    unsupported_biography: list[str] = []
    for pattern in AUTOBIOGRAPHY_PATTERNS:
        source_count = len(pattern.findall(source))
        candidate_matches = [match.group(0) for match in pattern.finditer(candidate)]
        if len(candidate_matches) > source_count:
            unsupported_biography.extend(candidate_matches[source_count:])
    unsupported_biography = sorted(set(unsupported_biography))
    if unsupported_biography:
        add_issue(issues, "unsupported_biography", "The rewrite introduced autobiographical language absent from the source.", actual=unsupported_biography)

    source_shingles = distinctive_shingles(source)
    leaked_phrases: set[str] = set()
    candidate_shingles = distinctive_shingles(candidate)
    for sample in style_samples:
        for shingle in candidate_shingles & distinctive_shingles(sample):
            if shingle not in source_shingles:
                leaked_phrases.add(" ".join(shingle))
    if leaked_phrases:
        add_issue(
            issues,
            "style_sample_leakage",
            "The rewrite reused a distinctive phrase from a style sample that was not in the source draft.",
            actual=sorted(leaked_phrases)[:10],
        )

    critical_issues = [issue for issue in issues if issue["severity"] == "critical"]
    warning_issues = [issue for issue in issues if issue["severity"] == "warning"]
    return {
        "schema_version": "1.1",
        "passed": not critical_issues,
        "critical_issue_count": len(critical_issues),
        "warning_count": len(warning_issues),
        "issues": issues,
        "checks": {
            "exact_values": True,
            "urls": True,
            "emails": True,
            "quotes": True,
            "modality": True,
            "inline_code": True,
            "forecast_markers": True,
            "literal_actor_and_value_scope": True,
            "explanation_cue_warning": True,
            "weekday_hold_requests": True,
            "timed_calls": True,
            "polarity_sentence_warning": True,
            "named_entities": True,
            "autobiographical_additions": True,
            "style_sample_phrase_leakage": True,
        },
        "manual_review_required": [
            "Thesis, causal logic, caveats, and implied meaning still match.",
            "Purpose, audience, requested format, and length still match.",
            "No unsupported factual or personal claim escaped the narrow deterministic checks.",
        ],
    }


def check_illustration(candidate: str) -> dict:
    """Conservative check for unframed first-person sketches in observer mode."""
    # Only an attributed, clearly imagined quote can contain a character's “I”.
    narrative = re.sub(
        r'(\b(?:imagine|suppose|picture|might (?:say|think|ask)|could (?:say|think|ask))\b'
        r'[^.!?“"\n]{0,100}(?:\. (?:she|he|they) (?:thinks?|says?|asks?)[,:]?)?)\s*[“"][^”"\n]+[”"]',
        r"\1 ", candidate, flags=re.I,
    )
    event = re.search(
        r"\b(?:I (?:was|am|got|had|resigned|left|joined|earned|received|accepted|declined|became|took|started)"
        r"|I'm (?:paid|a |the )|(?:promote|promoted|pay|paid|offered|hired|fired) me|my (?:salary|promotion|resignation|employer))\b",
        normalize(narrative), re.I,
    )
    # A reported conversation can claim personal experience without an “I” subject.
    reported = any(
        re.search(r"\b(?:(?:asked|told|reminded|said to|called|emailed|wrote to) (?:me|us)|"
                  r"(?:I|we) (?:once )?(?:asked|called|emailed|told|wrote to)|we were (?:asked|told))\b", clause, re.I)
        and not re.match(r"\s*(?:if|what if|imagine|suppose|picture)\b", clause, re.I)
        for clause in SENTENCE_BOUNDARY_RE.split(narrative)
    )
    flagged = bool(event or reported or any(pattern.search(narrative) for pattern in AUTOBIOGRAPHY_PATTERNS))
    return {"passed": not flagged, "review_first_person_event": flagged,
            "manual_review_required": ["Check who experienced each event and whether the attribution is explicit."]}


def draft_moves(text: str) -> set[str]:
    """Observable features only. Never return prose to the diagnostic report."""
    words = normalized_tokens(text)
    moves = {"opening:" + " ".join(words[:2])} if len(words) >= 2 else set()
    # Walk back over trailing tags and reactions without consuming the last sentence.
    tail = text.split()
    while tail and re.fullmatch(r"#\w+|[:;]-?\)|[🙂😊]", tail[-1]):
        tail.pop()
    if tail and tail[-1].rstrip("”’\"'🙂😊").endswith("?"):
        moves.add("question ending")
    if re.search(r'“[^”\n]+”|"[^"\n]+"', text):
        moves.add("quoted passage")
    if re.search(r"[:;]-?\)|[🙂😊]", text):
        moves.add("smiley")
    if re.search(r"\b\d+\b", text):
        moves.add("number")
    return moves


def repeated_moves(candidate: str, recent: list[str]) -> list[str]:
    """Warn about repeated combinations, or a move repeated across three pieces."""
    current = draft_moves(candidate)
    overlaps = [current & draft_moves(item) for item in recent[-2:]]
    repeated = set()
    for common in overlaps:
        if len(common) >= 3:
            repeated.update(common)
        elif any(name.startswith("opening:") for name in common):
            repeated.add("opening")
    if len(overlaps) == 2:
        repeated.update(overlaps[0] & overlaps[1])
    return sorted({"opening" if key.startswith("opening:") else key for key in repeated})


def check_continuation(source: str, candidate: str) -> dict:
    intact = bool(source.strip()) and candidate.startswith(source)
    extended = intact and bool(candidate[len(source):].strip())
    return {
        "passed": extended,
        "prefix_preserved": intact,
        "continuation_added": extended,
        "manual_review_required": ["Check the added text for new claims, stance, events and commitments."],
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mode", choices=("rewrite", "finish", "write", "illustration"), default="rewrite")
    parser.add_argument("--recent", action="append", default=[], help="Previous output for advisory comparison. Repeat up to twice.")
    parser.add_argument("--source", help="Original draft path for rewrite or finish.")
    parser.add_argument("--candidate", required=True, help="Rewritten candidate path.")
    parser.add_argument("--sample", action="append", default=[], help="Style-sample path. Repeat as needed.")
    parser.add_argument("--shorter", action="store_true", help="Require fewer whitespace-separated words in the entire rewrite.")
    parser.add_argument("--required-entity", action="append", default=[], help="Entity that must remain verbatim. Repeat as needed.")
    parser.add_argument("--output", help="Optional JSON report path. Defaults to stdout.")
    args = parser.parse_args()

    try:
        if len(args.recent) > 2:
            parser.error("Supply only the two most recent comparable outputs.")
        if args.mode != "rewrite" and (args.sample or args.required_entity or args.shorter):
            parser.error("Sample, required entity and shortening checks require rewrite mode.")
        if bool(args.source) != (args.mode in {"rewrite", "finish"}):
            parser.error("Supply --source for rewrite and finish only.")
        candidate = read_text(args.candidate)
        if args.mode == "finish":
            result = check_continuation(read_text(args.source), candidate)
        elif args.mode == "illustration":
            result = check_illustration(candidate)
        elif args.mode == "write":
            result = {"manual_review_required": ["Structure comparison only. Verify all claims against the brief."]}
        else:
            result = verify(
                read_text(args.source), candidate,
                style_samples=[read_text(path) for path in args.sample],
                required_entities=args.required_entity,
                shorter=args.shorter,
            )
        if args.recent:
            result["review_repetition"] = repeated_moves(candidate, [read_text(path) for path in args.recent])
    except (OSError, UnicodeError, ValueError) as error:
        parser.error(str(error))

    payload = json.dumps(result, indent=2, sort_keys=True) + "\n"
    if args.output:
        target = Path(args.output)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(payload, encoding="utf-8")
    else:
        sys.stdout.write(payload)
    raise SystemExit(0 if args.mode == "write" or result["passed"] else 1)


if __name__ == "__main__":
    main()
