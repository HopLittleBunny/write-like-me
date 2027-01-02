# Write Like Me changelog

## 2 January 2027 · Write Like Me 1.0.0-rc.38

Try the new client email example in ChatGPT. It starts with your chosen opening and keeps Friday delivery conditional on approval by Tuesday.

## 31 December 2026 · Write Like Me 1.0.0-rc.37

- If Friday delivery is possible subject to approval, a confident rewrite should keep that uncertainty. Once you confirm Friday, the draft can say so.
- Keep the scope of an approval as supplied. A confirmed booking and tentative travel can appear in separate sentences without triggering a false warning.

## 30 December 2026 · Write Like Me 1.0.0-rc.35

- Start a short voice file with one confirmed preference for a particular audience. No previous profile or writing samples are required.
- Ask for a short text block to carry preferences into another chat. Attach the file or paste the preferences when you want to use them again.
- The local first-save command refuses to replace an existing file. Use the existing profile to add further confirmed preferences.

## 29 December 2026 · Write Like Me 1.0.0-rc.34

- Keep an optional call optional and retain the original sign-off when making a short email warmer.
- Preserve the proposed action and degree of certainty. Flag calls lost or moved to a different time.
- Shorten before adjusting tone. Check requests, weekday deadlines and accidental guarantees.
- Check the full email length when shortening and preserve numbers as written. Recognise “Are you” as a question.
- Keep each amount with its currency, scale, sign and terms. Preserve morning and evening when shortening an email.
- Check abbreviated figures, common currency pairs, explicit tax and super terms and clock times in local rewrites.
- Link to current manual downloads from the bundled README.

## 29 December 2026 · Write Like Me 1.0.0-rc.28

- Lead with the person allowed to act. Check for permission moving to the grantor, and keep approval roles intact in confident rewrites.
- Keep supplied signatures and leave emails unsigned when the sender is unnamed.
- Keep an imagined speaker when shortening a draft. Count the whole message, including any subject, greeting and sign-off.
- Keep the date of an approval separate from the delivery date. Check that a shorter draft still asks for a reply when needed.
- Check common written proportions, calendar holds and changes from belief to confirmation.
- Count substantial repeated excerpts once. Prefer verified written evidence when a transcript duplicates it.
- Keep goals, forecasts and results distinct. Check changes of speaker, moved numbers and inline commands during rewrites.
- Check for invented correspondence and review the text introducing an imagined quotation.
- Offer a read-only comparison of three or more edits for one audience. Saving still requires confirmation.
- Include an interactive email example in the comparison guide.

## 28 December 2026 · Write Like Me 1.0.0-rc.20

Save the writing preferences you approve in a Markdown file and attach it in a new chat to reuse them. Follow-up drafts keep invented examples hypothetical unless you confirm they happened. The optional Python checker now handles curly apostrophes in names and flags a promise moved between matching actions. Review who promised what before sending, especially if the actions have been reworded.

## 27 December 2026 · Write Like Me 1.0.0-rc.14

A fictional email starter shows how to use a writing sample. Tone edits preserve the difference between asking about availability and requesting a hold. The rewrite checker recognises contracted commitments such as “I’ll confirm”. Review the final wording before sending. The Gemini chat pilot is a separate instruction-only download.

## 25 December 2026 · Write Like Me 1.0.0-rc.12

Try a client email before sharing any writing samples. The example keeps Friday delivery conditional on Tuesday approval. Bring your own rough notes next and optionally share a redacted sample for tone.

## ChatGPT and manual downloads · 1.0.0-rc.10 · 22 December 2026

Start with rough notes and get a first draft before setting up a profile. The portable guide now calls out who did what, what is conditional and which promises were actually made. Check dates, attribution and commitments before sending.

## ChatGPT and manual downloads · 1.0.0-rc.9 · 22 December 2026

[Write Like Me in ChatGPT](https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5) now describes how to turn samples and notes into emails, replies and LinkedIn posts. Requests to fix typos alone are outside the voice workflow. [Try the two-message email example](https://hoplittlebunny.github.io/write-like-me/write-in-my-voice/#email-rewrite). The manual Claude skill and OpenAI plugin now use the same rc.9 writing instructions.

## 1.0.0-rc.8 · 17 December 2026

- Draft from notes, rewrite within the original argument or continue from an unchanged opening.
- Start with one example or two answers. Profiles show optional openings and endings with counts.
- Compare against two recent drafts when available. Confirm audience-specific preferences with or without paired edits.
- Improve meaning checks for polite requests, conditional commitments and numerical ranges.

## 1.0.0-rc.7

This release candidate adds a bounded authorial-decisions pass for drafts whose words are clean but whose underlying choices still feel generic.

- Added an authorial-decisions contract covering selection, disclosure, sequence, agency, counterpressure, specificity, closure, and reader relationship.
- Kept ordinary cleaning small: short factual writing does not become a structural exercise unless the user asks or a central authorial gap blocks an honest result.
- Allowed an authorised second candidate to reorganise supported material while forbidding invented judgement, conflict, detail, ambiguity, sources, or structural irregularity.
- Added contextual structural-default checks for over-explained themes, single-track movement, vague world contact, performed embodiment, and unearned insight endings.
- Explicitly prohibited AI-detector optimisation and mechanical inversion of classifier features.
- Limited structural pattern learning to suitable complete pieces or explicit preferences; onboarding answers, dictation, lightly edited AI output, and population research do not become personal evidence.
- Added regression scenarios for deep re-authoring, simple-email restraint, and detector-evasion reframing.
- Documented the bounded product lesson drawn from StoryScope while preserving the paper's fiction-specific scope.

## 1.0.0-rc.6

This release candidate improves first-use writing quality and prepares safe local-agent distribution.

- Expanded implicit activation to personal emails, replies, bios, social posts, essays, and other prose that goes out under the user's name.
- Made ordinary drafting and rewriting paste-ready by default, without routine answer wrappers or revision offers.
- Added an evidence-backed language-variety contract that preserves supported dialect, regional English, and code-switching without manufacturing identity-based mannerisms.
- Added a scoped cross-agent npm installer for Claude Code, Codex, Cursor, and Gemini CLI.
- Added dry-run, explicit targeting, safe uninstall, timestamped backups, restore support, modified-file protection, path validation, and installer regression tests.
- Kept raw writing samples out of installer state and retained `MY_WRITING_PATTERN.md` as the user-controlled continuity artifact.
- Qualified the public brand as Write Like Me by HopLittleBunny and linked the plugin manifest to the GitHub Pages site.

## 1.0.0-rc.5

This release candidate aligns the OpenAI plugin package with the live directory uploader contract.

- Added explicit `interface.composerIcon` and `interface.logo` manifest fields.
- Packaged both required square 512×512 PNG assets under `.codex-plugin/assets/`.
- Added archive validation that fails when either asset or manifest reference is missing.
- Added package-contract tests for PNG validity, square dimensions, minimum size, and exact manifest paths.

## 1.0.0-rc.4

This release candidate incorporates independent end-to-end review of the documented onboarding and rewrite-verification paths.

- Fixed onboarding so answers typed or dictated in the current conversation retain confirmed user authorship instead of producing an empty portable profile.
- Made the friendly report and portable profile agree when provenance is unknown.
- Surfaced prompt-injection risk flags in the report and portable evidence summary.
- Prevented `Observed` feature claims below the `Emerging` evidence floor.
- Normalised contractions and compared modality classes, allowing faithful changes such as `cannot` to `can't` and `might` to `may`.
- Demoted polarity-marker count changes to named-sentence warnings that require manual review instead of blocking faithful paraphrases.
- Expanded obvious invented-experience detection and protected conservative single-token named entities.
- Replaced every documented `python` command with `python3`.
- Centralised long-dash authority and confidence thresholds to reduce policy drift.
- Corrected validation language to distinguish deterministic CI from human-recorded model scenarios.
- Made release ZIP metadata deterministic so local and CI checksums match.
- Expanded the automated suite from 50 to 56 tests.

## 1.0.0-rc.3

This release candidate makes the project ready for transparent public review.

- Added an MIT licence and a standalone open-source repository structure.
- Added a public product explanation and detailed architecture document.
- Expanded the privacy policy and terms with explicit data-flow, host-processing, retention, user-control, and limitation language.
- Filled repository, homepage, licence, author, discovery, website, privacy, terms, and brand-colour manifest fields.
- Added privacy-safe defaults for generated personal writing files in `.gitignore`.
- Added contribution and security guidance.
- Added public launch copy that credits Peter Yang without implying endorsement.

## 1.0.0-rc.2

This release candidate incorporates lessons from Peter Yang's No AI Slop while retaining contextual judgement and avoiding blanket bans.

- Added a detect-only Pattern audit route that quotes evidence without rewriting, scoring, or guessing AI authorship.
- Added a temporary 3 to 5 signal voice snapshot for preserving cadence, bluntness, humour, uncertainty, digression, fragments, and polish during one-off cleaning.
- Made minimum-effective-edit behaviour explicit and required strong human sentences to remain untouched.
- Added named contextual risks for colon reveals, trailing pseudo-analysis, importance inflation, vague authority, inflated verb phrases, precision theatre, synonym rotation, negative ladders, dramatic fragment stacks, mechanical symmetry, manufactured profundity, and recap endings.
- Added deterministic diagnostics for five named risks plus negative ladders and dramatic fragment stacks.
- Added explicit attribution to Peter Yang's MIT-licensed work and documented where Write Like Me extends the category.
- Added packaged privacy, terms, and acknowledgements documents.
- Added audit activation and end-to-end scenario coverage.

## 1.0.0-rc.1

This release candidate keeps the product plugin-only and strengthens the parts that matter inside a portable skill.

- Corrected punctuation evidence so cross-sample contradiction is retained instead of assuming every sample supports one aggregate.
- Added Unicode-aware word and contraction measurement.
- Corrected false directive classification for declarative uses such as “Make is a useful tool.”
- Made diagnostic JSON private by default by replacing source text with hashes and counts.
- Added bounded input and manifest limits.
- Made dictated-answer rhetorical units consistent across analysis and evidence support.
- Added instruction-risk flags and an explicit untrusted-sample boundary.
- Made long-dash handling evidence-aware: current instruction, confirmed preference, Observed reliable evidence, exact-source preservation, then default avoidance.
- Rendered compact portable profiles at every confidence level.
- Added source-close and voice-forward internal candidate comparison.
- Added deterministic rewrite checks for values, URLs, emails, quotes, modality, polarity, entities, autobiography, and sample phrase leakage.
- Added user-confirmed correction persistence with bounded rules, draft fingerprints, and non-content diff summaries.
- Expanded the automated suite from 35 to 49 tests and the end-to-end scenario contract from 8 to 11 cases.

This release does not add a database, server retrieval, account memory, tabs, or an app shell. Continuity remains the portable `MY_WRITING_PATTERN.md` file.
