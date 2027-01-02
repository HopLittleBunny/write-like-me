# Write Like Me — Voice Pattern by Amit Sharma

Turn rough notes into emails and LinkedIn posts in your own voice. Write Like Me is a free, open-source ChatGPT plugin and Claude skill from [HopLittleBunny](https://github.com/HopLittleBunny).

[Open Write Like Me in ChatGPT](https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5) · [Install for Claude](#claude-or-another-agent-skills-host) · [Try it in your browser](https://hoplittlebunny.github.io/write-like-me/)

## Try an email without sharing your inbox

Select Write Like Me in a new chat. Try a fictional client email.

```text
Client email.
Start with “Quick one”.
Ask for approval
by Tuesday.
If approved by then,
we might deliver Friday.
Body only.
```

Now change one fact in the same chat.

```text
The client approved
on Tuesday.
Delivery is still
only possible.
Keep the same opener
and update just the body.
```

In one ChatGPT test with rc.38, the second draft thanked the client and kept “might”. Friday was still only a possibility. This checks how the tool handles a correction. To learn your voice it needs an example or your preferences.

## How do I reuse my writing style in ChatGPT and Claude?

1. Share an English sample you wrote, with private details removed. If you prefer, ask the tool to interview you about how you write.
2. Ask for `MY_WRITING_PATTERN.md`. Review the proposed rules and approve only those you want to use again. A joke that works on LinkedIn may sound wrong in a client email.
3. Save the file and attach it to a fresh chat in either assistant. Add your new brief. Transfer is manual.

Already have a `voice.md` from the website? [Reopen it in the browser](https://hoplittlebunny.github.io/write-like-me/write-in-my-voice/#file-title). Attach other Markdown profiles directly in chat. Your provider’s plan and privacy settings apply.

## Try one brief in ChatGPT and Claude

[Download the sample profile](https://hoplittlebunny.github.io/write-like-me/writing-profile-example.md) and [see the ChatGPT and Claude drafts with and without the file](https://hoplittlebunny.github.io/write-like-me/write-in-my-voice/#profile-test). Both opened with a question when the profile was attached. One email made the fallback date sound like an equal choice. The examples are fictional.

[Build a writing prompt without installing anything](https://hoplittlebunny.github.io/write-like-me/write-in-my-voice/?utm_source=github&utm_medium=referral&utm_campaign=readme). The employee resigned. The writer didn’t. See how the opening changes, then take a preference into a fresh brief without applying it to a client email.

> For LinkedIn, lead with a wry question. Keep my professional observations separate from my personal history. Vary the first few words.

[Rewrite an email in your own voice](https://hoplittlebunny.github.io/write-like-me/write-in-my-voice/?utm_source=github&utm_medium=referral&utm_campaign=readme#email-rewrite). See what changed when the client agreed to Monday but Finance still hadn’t approved the budget.

[Compare Write Like Me with ChatGPT Writing Style, Grammarly and other tools](https://hoplittlebunny.github.io/write-like-me/compare-writing-tools/). Try the same facts with two audiences. Does the joke stay out of the client email?

**Learn more** · [Website](https://hoplittlebunny.github.io/write-like-me/?utm_source=github&utm_medium=referral&utm_campaign=readme) · [Two-minute test](https://hoplittlebunny.github.io/write-like-me/test/#quick-start) · [Manual downloads](https://github.com/HopLittleBunny/write-like-me/releases) · [MIT License](LICENSE)

<details>
<summary>Try two readers with different sign-offs</summary>

**Can a new chat remember how you write to one person?** Jo ends emails to Pat with “Kind regards” and uses “Cheers” for everyone else. What happens when she writes to Lee *about* Pat?

[Read Jo’s two rules](website/public/jo-write-like-me.md) · [Save the sample file (.md)](https://hoplittlebunny.github.io/write-like-me/jo-write-like-me.md) · [Open Write Like Me in ChatGPT](https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5)

Try the same brief in two fresh chats with the same model and Write Like Me selected. Run it first **without a file**, then **with the file** attached. Use the same settings. If the file opens as text, save it as Markdown. Paste just this brief.

```text
Write to Lee. Sign as Jo. The invitation is a draft. Pat has asked for changes. Ask whether Lee wants to see the new wording. No delivery or approval date.
```

With Jo’s file, look for “Cheers, Jo”. Lee is the reader. Check that the invitation is still a draft. If the first email worked too, give it credit.

In a [separate maker test](website/public/three-emails.txt), both profiles got all six sign-offs right. One came from Write Like Me and [one from plain ChatGPT](https://hoplittlebunny.github.io/write-like-me/jo-plain-chatgpt.md). That test compared two files. It didn’t measure the effect of adding a file.

</details>

<details>
<summary>Check for unintended promises and compare with plain ChatGPT</summary>

[![I can send the photos on Thursday is an offer. I will send the photos on Thursday is a promise.](website/public/offer-or-promise.svg)](https://hoplittlebunny.github.io/write-like-me/compare-writing-tools/#one-word)

[Change one word in Mia’s email](https://hoplittlebunny.github.io/write-like-me/compare-writing-tools/#one-word) and see what she can expect. Try it without an account.

Paste this fictional example into Write Like Me.

```text
My style is “Quick one, does 3 suit?” Sign off “Ta, Jo”. Ask Sam if Friday works. Budget approval is pending.
```

Did it ask Sam about Friday, keep the budget unapproved and sign off “Ta, Jo”? Now ask “Make it more confident.” Check whether a question became a booking or a pending budget became a promise.

[Test Write Like Me against plain ChatGPT](website/public/blind-comparison.txt). Ask for a tentative hold on Thursday. Does the rewrite now keep the commitment you actually made?

[Try the email comparison](https://hoplittlebunny.github.io/write-like-me/compare-writing-tools/#keep-a-promise) · [What does it cost?](https://hoplittlebunny.github.io/write-like-me/#pricing) · [See a fictional writing profile](website/public/writing-profile-example.md)

### Can ChatGPT learn my writing style without copying facts from my emails?

We gave plain ChatGPT and Write Like Me rc.12 the same three fictional emails. The new brief asked Jo to offer draft figures while finance was still reviewing the budget. Both wrote the same email, including this line.

> The revised budget’s with finance. Would you like the draft figures? It hasn’t been approved yet.

The question and the short sentences match Jo’s samples. The budget came from the new brief. Neither draft promised to send anything. [Read the inputs and both replies](website/public/three-emails.txt) or [try one correction in a fresh chat](https://hoplittlebunny.github.io/write-like-me/test/#reuse-rule).

In a separate test across ten fresh chats, each profile kept the right sign-off for six of six emails. [Read the profiles and try the recipient test](https://hoplittlebunny.github.io/write-like-me/compare-writing-tools/#reuse-profile).

**How do I get ChatGPT to write an email in my voice without making promises for me?** “We haven’t quoted for maintenance yet” leaves the decision open. “We’ll quote separately” commits you to a next step. [Compare four drafts of the same email](https://hoplittlebunny.github.io/write-like-me/compare-writing-tools/#paste-examples) from a fictional rc.9 exercise.

> Draft a client email in my voice. Ask if Friday works. Offer Tuesday only if Friday is impossible. Legal hasn’t signed off. Keep the decision open and give me just the email.

**Can a single instruction stop an unwanted promise?** In one fictional email exchange, five of five replies volunteered an update. With one explicit rule alone, zero of five did. [Read both rounds and try the rule](https://hoplittlebunny.github.io/write-like-me/compare-writing-tools/#no-promises). We tested pasted instructions in ChatGPT on different days, without plugins. We did not score voice.

</details>

**Gemini chat pilot** · [Download the Gemini ZIP](https://github.com/HopLittleBunny/write-like-me/releases/download/v1.0.0-rc.20/write-like-me-gemini-20261226.zip). Upload it intact in [Gemini Skills](https://gemini.google.com/customize/skills) where available, then select the skill in a standard chat. This edition uses conversation instructions only. It excludes local scripts, document builders and background tasks.

Write Like Me is an open-source AI writing skill that combines semantic safeguards with applied linguistic evidence. It can clean or audit a one-off draft, learn a portable writing pattern from genuine samples or a few natural answers, rewrite new material in that pattern, and learn only the corrections the user explicitly confirms.

Start with one example of your writing or answer two short questions. Try **Write for me** with rough notes, **Rewrite like me** with an existing draft or **Finish my thought** with an opening you want to keep. Tell the skill which corrections you want to use again and where they apply.

It is not a banned-word list, a voice-cloning claim, an authorship detector, or an AI-detector bypass.

In ChatGPT, look for **Write Like Me — Voice Pattern** by Amit Sharma. [Try one client email](https://hoplittlebunny.github.io/write-like-me/test/#quick-start) using a fictional example, then check whether the date from the old message slipped into the new one.

[Compare a single prompt, Custom Instructions, ChatGPT Projects and a portable writing profile](https://hoplittlebunny.github.io/write-like-me/write-in-my-voice/#compare).

## A 30-second example

Synthetic source:

> I wanted to check whether Friday still works. If not, Monday is fine, but I need to know before I book the room.

A generic rewrite might add a warm-up, soften the deadline, or turn this into a polished “alignment” message. Write Like Me protects the actual conditions:

> Does Friday still work? Monday is fine too, but please let me know before I book the room.

That is the product in miniature: change the writing only as far as the supplied meaning and evidence allow. For a personal voice match, the skill first learns supported patterns from the user's own samples or answers.

### How does it learn my email style from a correction?

In this fictional example, Ana shares a client email she wrote.

> Hi Ben, quick one. Could you check the door colour before I order? Cheers, Ana

The draft for a new client starts with “Quick one”. Ana says, “I only use that with people I know. With new clients I go straight to the question.”

- **Confirm** “Start new client emails with the question after the greeting.”
- **Reject** “Always use ‘quick one’.” That phrase depends on the relationship.

Once Ana confirms the preference, she can keep it in her writing profile. Her next brief says to ask Mia for the shop address. Thursday photos are possible. The launch date is undecided.

> Hi Mia, could you confirm the shop address? I might send the photos on Thursday. We haven’t settled on a launch date yet. Cheers, Ana

[Try changing “might” to “will” and check what else changes.](https://hoplittlebunny.github.io/write-like-me/compare-writing-tools/#brief)

If that constraint is useful, **star the repository** to follow the open-source work. Issues, synthetic examples and careful contributions are welcome.

## The problem

Most “humanizers” work at the surface. They swap fashionable words, add contractions, break sentences into punchy fragments, or impose somebody else's idea of casual writing. The result may look less polished while saying something subtly different or sounding like a different generic persona.

Write Like Me separates four jobs:

1. **Meaning:** what must remain true.
2. **Authorial decisions:** what the writer selects, orders, implies, resolves, or leaves open.
3. **Texture:** which generic model habits weaken this particular draft.
4. **Voice:** which behavioural patterns are actually supported by the user's writing.

That separation is the core product.

## What it does

- **Pattern audit:** quotes affected lines, names contextual AI-texture risks, and suggests the smallest fix without rewriting or guessing authorship.
- **Draft cleaning:** removes generic framing, hollow abstraction, mechanical symmetry, fake profundity, and other weak patterns while preserving strong human sentences.
- **Authorial-structure pass:** when explicitly needed, reworks selection, disclosure, sequence, agency, counterpressure, specificity or closure using only supplied choices. It does not invent judgement or game AI detectors.
- **Writing-pattern learning:** measures supported tendencies from genuine writing, typed answers, or dictation and records evidence quality instead of pretending certainty.
- **Voice-aware rewriting:** transfers rhythm, stance, explanation order, paragraphing, and reliable surface habits without copying old topics, anecdotes, names, or distinctive phrases.
- **Language-variety protection:** preserves evidenced regional English, dialect and code-switching without manufacturing identity-based mannerisms.
- **Paste-ready output:** returns the requested prose without routine “here is the human version” wrappers or adjustment offers.
- **Semantic verification:** blocks changes to exact values, URLs, email addresses, quotations and modality classes; protects conservative named-entity candidates; flags obvious added autobiography and sample leakage; and raises sentence-level polarity warnings for manual review.
- **Correction learning:** turns a user edit into the smallest contextual rule, asks for confirmation, and stores it in a portable Markdown profile.
- **Private continuity:** keeps the reusable state in `MY_WRITING_PATTERN.md`, under the user's control, with no Write Like Me server or silent account memory.

## Why semantics and linguistics matter

The project treats a rewrite as a constrained transformation, not free-form paraphrasing.

Before editing, it builds a meaning lock around the thesis, claims, positive and negative polarity, names, numbers, dates, quotations, caveats, uncertainty, audience, and requested format. Style can move; those constraints cannot move silently.

The personal pattern uses applied linguistic signals such as:

- sentence and clause movement;
- discourse order and transitions;
- stance, certainty, hedging, and epistemic footing;
- directness and relationship to the reader;
- rhythm, sentence-length variation, and deliberate fragments;
- paragraph shape and information density;
- vocabulary level and recurring functional choices;
- punctuation only where the evidence source makes punctuation reliable;
- register and context stability.

These are behavioural observations, not identity biometrics. Signals are labelled `Observed`, `Preferred`, `Tentative`, `Rejected`, or `Unknown`, and the overall profile is labelled `Starter`, `Emerging`, or `Strong` according to bounded evidence rules.

## Architecture

```mermaid
flowchart LR
    A["Draft, samples or answers"] --> B["Input and trust boundary"]
    B --> C["Semantic meaning lock"]
    B --> D["Authorial decision map"]
    B --> E["Contextual texture audit"]
    B --> L["Evidence-aware voice model"]
    C --> F["Source-close candidate"]
    E --> F
    C --> G["Voice-forward candidate"]
    D --> G
    L --> G
    F --> H["Deterministic rewrite verifier"]
    G --> H
    H --> I["Smallest safe final edit"]
    I --> J["Draft plus portable profile"]
    J --> K["User-confirmed correction learning"]
```

The runtime is deliberately small:

- `SKILL.md` routes the user request and enforces the product contract.
- `references/` contains the authorial-decisions contract, contextual texture catalogue, evidence model, conversation contract, architecture, question bank, and output contracts.
- `build_starter_voice_file.py` creates an evidence-labelled portable profile.
- `verify_rewrite.py` blocks selected semantic regressions and style-sample leakage.
- `update_writing_pattern.py` records confirmed corrections without storing draft text.

Read [ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full design, trust boundaries, evidence model, and failure strategy.

## Quick start

Try one of these:

> Audit this draft for generic AI patterns. Quote the evidence and suggest the smallest fixes. Do not rewrite it.

> Remove the AI texture from this draft without changing my point or making me sound like a LinkedIn template.

> I do not have samples. Ask me two or three natural questions and build a starter writing pattern from my answers.

> Use my attached `MY_WRITING_PATTERN.md` to rewrite this new draft. Preserve every fact and do not invent personal experience.

> The wording is polished, but the structure still feels generic. Rethink it using only the decisions and evidence I supplied. Do not invent a stronger opinion.

## Install

**Using the open-source Skills CLI?** Preview the available skill from GitHub before installing. Review the files first and use a supported agent. The CLI is optional.

```sh
npx skills@1.12.2 add HopLittleBunny/write-like-me --list
npx skills@1.12.2 add HopLittleBunny/write-like-me --skill write-like-me
```

Open [Write Like Me — Voice Pattern](https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5) in ChatGPT. For manual setup, choose the ZIP for your host from the most recent [release](https://github.com/HopLittleBunny/write-like-me/releases). Try “Friday delivery possible if approved by Tuesday. Ask for approval.” Check that Friday stays conditional.

### Codex or another OpenAI plugin host

Upload the OpenAI plugin ZIP from the latest release where plugin installation is supported.

### Claude or another Agent Skills host

Upload the Claude Skill ZIP from the latest release. The portable skill contains `SKILL.md`, references, and the three runtime scripts.

### From source

Clone the repository and use `skills/write-like-me` as the skill directory. No server, database, account, API key, or third-party Python package is required.

### Local agent installer

Use [HopLittleBunny/write-like-me](https://github.com/HopLittleBunny/write-like-me) with Git and Node.js 18 or later. The unscoped npm package `write-like-me` belongs to another project.

```bash
git clone https://github.com/HopLittleBunny/write-like-me.git
cd write-like-me
node bin/install.js --agent=codex --dry-run
```

Check the destination, then remove `--dry-run` to install. For Claude, replace `--agent=codex` with `--agent=claude`. Run `node bin/install.js --help` for backup, restore and uninstall options. The installer never stores writing samples.

## Privacy

The plugin has no external backend and independently collects nothing. The selected AI host still processes the conversation under its own policies. Generated profiles and diagnostics remain user-controlled local files; raw writing is omitted from diagnostic JSON by default.

Read the full [Privacy Policy](PRIVACY.md) and [Terms of Use](TERMS.md).

## Transparency and security

The complete runtime, prompts, references, scripts and tests are in this repository. Write Like Me has no hidden publisher API, account system, writing database or silent account memory. The selected AI host still processes the conversation under its own policies, and the optional website feedback form has a separately disclosed data path.

Read [TRANSPARENCY.md](TRANSPARENCY.md), [SECURITY.md](SECURITY.md) and the [architecture](docs/ARCHITECTURE.md) for the exact boundaries. Never place private writing, credentials or personal profiles in a public issue.

## Validation status

The repository includes deterministic unit tests, balanced activation-contract fixtures, adversarial input cases, a human-recorded scenario-evaluation harness, and a blind-beta harness. CI does not invoke a host model. Automated checks cover evidence handling, Unicode text, dictated input, duplicate samples, prompt-injection boundaries, package contents, correction persistence, and bounded rewrite verification.

Passing automated checks does not prove that every host model will produce a preferred voice match. Human preference on unseen topics remains the final acceptance test.

## What we learned from No AI Slop

Peter Yang's open-source [No AI Slop](https://github.com/petergyang/no-ai-slop) made the category better. Its clear detect-only audit, concrete pattern naming, minimum-effective-edit discipline, and preservation of draft-local voice directly challenged us to sharpen those parts of Write Like Me.

Write Like Me adds a different layer: evidence-aware personal patterns, provenance and confidence controls, correction learning, untrusted-sample isolation, and deterministic rewrite verification. It uses contextual judgement rather than banning ordinary words or constructions outright.

See [ACKNOWLEDGEMENTS.md](ACKNOWLEDGEMENTS.md). No endorsement or collaboration is implied.

## What we learned from StoryScope

[*StoryScope*](https://arxiv.org/abs/2604.03136) showed why surface substitutions are an incomplete response to generic AI writing in its long-form fiction setting. The useful product lesson is not a list of features to invert. It is that the writer's choices about selection, sequence, agency, implication and closure have to come from the writer.

Rc7 turns that lesson into an optional authorial pass with strict evidence and meaning boundaries. It does not include an AI detector or promise detector evasion, and it does not generalise fiction findings into blanket rules for every format.

## Contributing

Issues, examples, and pull requests are welcome. Do not post private writing samples in public issues. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) first.

## Licence

[MIT](LICENSE) © 2026 Amit Sharma.
