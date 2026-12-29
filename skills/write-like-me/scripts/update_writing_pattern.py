#!/usr/bin/env python3
"""Record one user-confirmed correction in a portable writing-pattern file.

The script stores the confirmed behavioural rule and hashes of the before/after
texts. It never stores the edited drafts themselves in the portable profile.
"""

from __future__ import annotations

import argparse
import difflib
from datetime import datetime, timezone
import hashlib
import json
import re
from pathlib import Path
from typing import Any


START_MARKER = "<!-- WLM_CONFIRMED_CORRECTIONS_START -->"
END_MARKER = "<!-- WLM_CONFIRMED_CORRECTIONS_END -->"
MAX_PROFILE_CHARS = 100_000
MAX_DRAFT_CHARS = 200_000
MAX_RULE_CHARS = 240
MAX_CONTEXT_CHARS = 80
MAX_CORRECTIONS = 12


def read_limited(path: str, limit: int, label: str) -> str:
    value = Path(path).read_text(encoding="utf-8")
    if len(value) > limit:
        raise ValueError(f"{label} exceeds the {limit:,}-character limit.")
    return value


def text_hash(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def diff_summary(original: str, edited: str) -> dict[str, int]:
    matcher = difflib.SequenceMatcher(a=original.split(), b=edited.split(), autojunk=False)
    counts = {"inserted_words": 0, "deleted_words": 0, "replaced_source_words": 0, "unchanged_words": 0}
    for tag, a_start, a_end, b_start, b_end in matcher.get_opcodes():
        if tag == "equal":
            counts["unchanged_words"] += a_end - a_start
        elif tag == "insert":
            counts["inserted_words"] += b_end - b_start
        elif tag == "delete":
            counts["deleted_words"] += a_end - a_start
        elif tag == "replace":
            counts["replaced_source_words"] += a_end - a_start
            counts["inserted_words"] += b_end - b_start
    return counts


def parse_existing(block: str) -> list[str]:
    return [
        line.strip()
        for line in block.splitlines()
        if line.strip().startswith("- [")
    ]


def context_rules(profile: str, context: str) -> list[str]:
    """Select confirmed preferences without changing the stored profile."""
    _, start, tail = profile.partition(START_MARKER)
    body, end, _ = tail.partition(END_MARKER)
    if not start or not end:
        return []
    scopes = {"general", " ".join(context.split()).casefold()}
    return [line for line in parse_existing(body)
            if line[3:].partition("]")[0].casefold() in scopes
            and re.search(r"`confirmed:[0-9a-f]{12}`", line)]


def suggest_preference(pairs: list[tuple[str, str]]) -> str | None:
    """One opt-in batch for one audience. No history, quotes or profile writes."""
    if len(pairs) < 3:
        return None

    def shape(text):
        sentences = re.split(r"(?<=[.!?])\s+", text.strip())
        return sentences[0].endswith("?"), len(text.split()) / len(sentences)

    seen = set()
    opens_with_question = shorter = True
    for original, edited in pairs:
        keys = {tuple(re.findall(r"\w+", text.casefold())) for text in (original, edited)}
        if () in keys or seen & keys:
            return None
        seen.update(keys)
        was_question, before = shape(original)
        is_question, after = shape(edited)
        opens_with_question &= is_question and not was_question
        shorter &= before >= 12 and after <= before * 0.8
    if opens_with_question:
        return "Open with the question."
    if shorter:
        return "Use shorter sentences."
    return None


def update_profile(
    profile: str,
    *,
    rule: str,
    context: str,
    original: str | None = None,
    edited: str | None = None,
    preference_only: bool = False,
    replace_id: str | None = None,
) -> tuple[str, dict[str, Any]]:
    clean_rule = " ".join(rule.split()).strip()
    if not clean_rule.endswith(".."):
        clean_rule = clean_rule.removesuffix(".")
    clean_context = " ".join(context.split()).strip() or "general"
    if not clean_rule:
        raise ValueError("A user-confirmed behavioural rule is required.")
    if len(clean_rule) > MAX_RULE_CHARS:
        raise ValueError(f"Rule exceeds the {MAX_RULE_CHARS}-character limit.")
    if len(clean_context) > MAX_CONTEXT_CHARS:
        raise ValueError(f"Context exceeds the {MAX_CONTEXT_CHARS}-character limit.")
    if preference_only:
        if original is not None or edited is not None:
            raise ValueError("Provide either a confirmed preference or a pair of drafts.")
    elif original is None or edited is None:
        raise ValueError("A correction needs both drafts or an explicit preference.")
    elif original == edited:
        raise ValueError("The original and edited texts are identical; there is no correction to record.")

    if any(c in clean_context for c in "[]<>") or "<!--" in clean_rule or "-->" in clean_rule:
        raise ValueError("Use plain language without profile delimiters.")
    rule_id = hashlib.sha256(f"{clean_context.casefold()}|{clean_rule.casefold()}".encode("utf-8")).hexdigest()[:12]
    evidence = {}
    embedded_metadata = f"v=2;date={datetime.now(timezone.utc).date()}"
    if preference_only:
        embedded_metadata += ";source=confirmed_preference"
        evidence["source"] = "confirmed_preference"
    else:
        original_hash = text_hash(original)
        edited_hash = text_hash(edited)
        measured_diff = diff_summary(original, edited)
        evidence.update(original_sha256=original_hash, edited_sha256=edited_hash, diff=measured_diff)
        embedded_metadata += (
            f";original={original_hash[:16]};edited={edited_hash[:16]};"
            f"inserted={measured_diff['inserted_words']};"
            f"deleted={measured_diff['deleted_words']};"
            f"replaced={measured_diff['replaced_source_words']}"
        )
    ending = "" if clean_rule.endswith((".", "!", "?")) else "."
    entry = (
        f"- [{clean_context}] {clean_rule}{ending} `confirmed:{rule_id}` "
        f"<!-- WLM_CORRECTION_META {embedded_metadata} -->"
    )
    block_pattern = re.compile(
        re.escape(START_MARKER) + r"(.*?)" + re.escape(END_MARKER),
        re.S,
    )
    existing_match = block_pattern.search(profile)
    if START_MARKER in profile or END_MARKER in profile:
        if not existing_match or profile.count(START_MARKER) != 1 or profile.count(END_MARKER) != 1:
            raise ValueError("Repair the correction markers before updating this profile.")
    existing = parse_existing(existing_match.group(1)) if existing_match else []
    existing = [line for line in existing if f"confirmed:{rule_id}" not in line]
    if replace_id is not None:
        matches = [line for line in existing if f"`confirmed:{replace_id}`" in line]
        if not re.fullmatch(r"[0-9a-f]{12}", replace_id) or len(matches) != 1:
            raise ValueError("Check the confirmed rule ID before replacing a correction.")
        existing.remove(matches[0])
    if len(existing) >= MAX_CORRECTIONS:
        raise ValueError("Profile full. Ask which rule to replace before using --replace-id.")
    entries = [entry, *existing]
    replacement = (
        f"{START_MARKER}\n"
        "## Confirmed corrections\n\n"
        "I confirmed these rules. Apply each only in its named context.\n\n"
        + "\n".join(entries)
        + f"\n{END_MARKER}"
    )
    if existing_match:
        updated = block_pattern.sub(lambda _: replacement, profile, count=1)
    else:
        updated = profile.rstrip() + "\n\n" + replacement + "\n"

    metadata = {
        "schema_version": "1.0",
        "rule_id": rule_id,
        "context": clean_context,
        "rule": clean_rule,
        **evidence,
        "stored_correction_count": len(entries),
        "draft_text_stored_in_profile": False,
    }
    return updated, metadata


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--suggest", action="append", nargs=2, metavar=("DRAFT", "FINAL"),
                        help="Repeat for each distinct edit in one context. Read-only, no profile needed.")
    parser.add_argument("--profile", help="Existing MY_WRITING_PATTERN.md path.")
    parser.add_argument("--show-rules", action="store_true", help="Read only the relevant confirmed corrections.")
    parser.add_argument("--confirmed-preference", action="store_true", help="Save a directly confirmed rule without drafts.")
    parser.add_argument("--original", help="Original generated draft path.")
    parser.add_argument("--edited", help="User-edited draft path.")
    parser.add_argument("--rule", help="Behavioural correction explicitly confirmed by the user.")
    parser.add_argument("--context", help="Context where the rule applies, such as email or LinkedIn.")
    parser.add_argument("--replace-id", help="Exact confirmed rule ID the writer chose to replace.")
    parser.add_argument("--output", help="Updated profile path. Without --profile, create a new file for one confirmed preference.")
    parser.add_argument("--metadata-json", help="Optional correction metadata JSON path.")
    args = parser.parse_args()

    try:
        if args.suggest:
            if not args.context or not args.context.strip() or not 3 <= len(args.suggest) <= 12:
                parser.error("Provide one --context and three to twelve --suggest pairs.")
            if any((args.profile, args.show_rules, args.rule, args.output, args.original, args.edited,
                    args.confirmed_preference, args.replace_id, args.metadata_json)):
                parser.error("--suggest is read-only and takes only a context and draft pairs.")
            pairs = [(read_limited(a, MAX_DRAFT_CHARS, "Draft"), read_limited(b, MAX_DRAFT_CHARS, "Final"))
                     for a, b in args.suggest]
            print(suggest_preference(pairs) or "No consistent preference found.")
            return
        if args.profile:
            profile = read_limited(args.profile, MAX_PROFILE_CHARS, "Profile")
        else:
            if not (args.confirmed_preference and args.output and (args.context or "").strip()) or (
                args.show_rules or args.replace_id or args.metadata_json or args.original or args.edited
            ):
                parser.error("Use --profile, or create a file with --confirmed-preference, --context, --rule and --output.")
            profile = (
                "# My writing preferences\n\n"
                "Use these preferences for style only. Follow my current brief and preserve facts, "
                "speakers, conditions and commitments. Never invent personal experience.\n"
            )
        args.context = args.context or "general"
        if args.show_rules:
            print("\n".join(context_rules(profile, args.context)))
            return
        if not args.rule or (args.confirmed_preference and (args.original or args.edited)):
            parser.error("Use --rule with either --confirmed-preference or a pair of drafts.")
        original = read_limited(args.original, MAX_DRAFT_CHARS, "Original draft") if args.original else None
        edited = read_limited(args.edited, MAX_DRAFT_CHARS, "Edited draft") if args.edited else None
        updated, metadata = update_profile(
            profile,
            rule=args.rule,
            context=args.context,
            preference_only=args.confirmed_preference,
            original=original,
            edited=edited,
            replace_id=args.replace_id,
        )
        output_path = Path(args.output or args.profile)
        output_path.parent.mkdir(parents=True, exist_ok=True)
        with output_path.open("w" if args.profile else "x", encoding="utf-8") as output:
            output.write(updated)
        if args.metadata_json:
            metadata_path = Path(args.metadata_json)
            metadata_path.parent.mkdir(parents=True, exist_ok=True)
            metadata_path.write_text(json.dumps(metadata, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    except (OSError, UnicodeError, ValueError) as error:
        parser.error(str(error))

    print(f"Wrote {output_path}")
    print(f"Recorded confirmed correction {metadata['rule_id']}")


if __name__ == "__main__":
    main()
