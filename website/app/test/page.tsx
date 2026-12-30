import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { withBasePath } from "../lib/paths";
import { FeedbackForm } from "./FeedbackForm";

import { Copy } from "../components/Opening";
import Link from "next/link";
import { author, base, pageMetadata } from "../lib/search";

export const metadata = pageMetadata("/test/", "How to use Write Like Me in ChatGPT and Claude", "Test one paragraph, build your writing pattern and reuse it in a fresh chat. Includes setup and a two-minute check.");

const sample = "Write Like Me, turn these notes into a short client email. My usual tone is ‘Could we move this to Thursday? No worries if that’s tricky.’ Today’s facts only — Friday might work, Monday is the fallback. Ask which suits them. Nothing is booked.";
const correction = "In client emails, ask the question first. Keep tentative plans tentative. Revise the email, then suggest one reusable rule for me to review. Leave out dates, names and meeting details. Don’t save anything.";
const freshBrief = "Write a two-sentence client email. Ask if they can review the proposal next week. They haven’t agreed to a deadline. Use only these facts.";
const quickStart = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "How to use Write Like Me in ChatGPT and Claude",
  url: base + "/test/",
  author,
  about: { "@id": base + "/#source", name: "Write Like Me — Voice Pattern" },
  dateModified: "2026-12-28",
  description: metadata.description,
};

const claudeDownload = withBasePath(
  "/downloads/write-like-me-claude-skill-1.0.0-rc.37.zip",
);
const openaiDownload = withBasePath(
  "/downloads/write-like-me-openai-plugin-1.0.0-rc.37.zip",
);

export default function TesterGuide() {
  return (
    <>
      <SiteHeader />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quickStart).replace(/</g, "\\u003c") }} />
        <section className="guide-hero">
          <div className="shell guide-hero-grid">
            <div>
              <div className="eyebrow">
                <span className="status-dot" />
                Write Like Me by Amit Sharma
              </div>
              <h1>How to use Write Like Me in ChatGPT and Claude</h1>
              <p>
                Try a client email using a fictional writing sample. Can the draft sound like you without promising a meeting you haven’t booked?
              </p>
            </div>
            <aside className="time-card">
              <span>Quick start</span>
              <strong>2 min</strong>
              <p>The full three-part validation takes about 15–25 minutes.</p>
            </aside>
          </div>
        </section>

        <section className="guide-body section">
          <div className="shell guide-layout">
            <aside className="guide-nav">
              <span>On this page</span>
              <a href="#quick-start">1. Quick start</a>
              <a href="#prepare">2. Prepare</a>
              <a href="#install">3. Install</a>
              <a href="#test-one">4. Clean a draft</a>
              <a href="#test-two">5. Learn your pattern</a>
              <a href="#test-three">6. Fresh-chat reuse</a>
              <a href="#feedback">7. Share feedback</a>
            </aside>

            <div className="guide-content">
              <section className="guide-section quick-start-section" id="quick-start">
                <span className="guide-step">Two-minute quick start</span>
                <h2>Try one client email.</h2>
                <p>Copy the example, then open Write Like Me — Voice Pattern by Amit Sharma. No personal email needed.</p>
                <div className="prompt-card prompt-dark">
                  <span>Fictional example</span>
                  <p id="sample-email">{sample}</p>
                  <div className="sample-actions">
                    <Copy value={sample} sourceId="sample-email" />
                    <a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5" target="_blank" rel="noopener">Open in ChatGPT ↗</a>
                  </div>
                </div>
                <p>Choose Connect and sign in if asked. Already connected? Choose “Try in chat”. Check that Write Like Me is selected. Replace any prefilled prompt with the example.</p>
                <p><strong>Check the reply.</strong> “Could we do Friday? If that’s tricky, how about Monday?” Thursday belongs to the sample. Nothing is booked.</p>
                <p><strong>Try your own.</strong> In a fresh chat, replace the example with one sentence you wrote and a separate note about what’s still undecided. Remove private details.</p>
                <h3 id="reuse-rule">What would you change?</h3>
                <p>Back in the example chat, ask for a second draft and one preference to review.</p>
                <div className="prompt-card prompt-dark">
                  <span>Second draft</span>
                  <p>{correction}</p>
                  <Copy value={correction} />
                </div>
                <h3 id="fresh-chat">Does it still sound like you in a new chat?</h3>
                <p>Open a fresh chat with Write Like Me. With the request below, paste the rule you approved or attach <Link href="/write-in-my-voice/#portable-profile">your reviewed profile</Link>. Leave the first email behind.</p>
                <div className="prompt-card prompt-dark">
                  <span>New client email</span>
                  <p>{freshBrief}</p>
                  <Copy value={freshBrief} />
                </div>
                <p><strong>Check the opening.</strong> If you kept the question-first rule, “Could you review the proposal next week?” works. “Thanks for agreeing to review it by Friday” invents a promise and brings back a date from the previous email.</p>
                <p><a href="https://hoplittlebunny.github.io/#writing-test">Try a client email and a follow-up.</a> Can you keep the same voice when the client asks for a promise you can’t make?</p>
                <p><strong>Can’t find the plugin?</strong> In ChatGPT’s Plugins directory, search for “Write Like Me — Voice Pattern” and check that the developer is Amit Sharma. If access is unavailable, try the prompt in a blank chat. That tests the brief alone. <Link href="/write-in-my-voice/#portable-profile">Try a reusable writing profile.</Link></p>
              </section>

              <section className="guide-section" id="prepare">
                <span className="guide-step">Before you begin</span>
                <h2>Use writing you are comfortable uploading.</h2>
                <div className="privacy-callout">
                  <span aria-hidden="true">!</span>
                  <p>
                    Remove confidential company, client, medical, financial,
                    or identifying information before testing. Do not include it
                    in the feedback form either.
                  </p>
                </div>
                <p>
                  Personal writing-pattern analysis currently supports English
                  and has been tested against the included evidence and safety
                  cases. Human preference validation is part of this beta.
                </p>
              </section>

              <section className="guide-section" id="install">
                <span className="guide-step">Step 1</span>
                <h2>Install the right package</h2>
                <div className="install-options">
                  <article>
                    <div className="install-title">
                      <span className="platform-mark claude-mark">C</span>
                      <div>
                        <strong>Claude</strong>
                        <small>Recommended tester route</small>
                      </div>
                    </div>
                    <ol>
                      <li>Open the directory listing above, or download the Agent Skill ZIP for manual setup.</li>
                      <li>Open Claude, then go to Customize and Skills.</li>
                      <li>Upload the ZIP without unzipping it.</li>
                      <li>Start a new conversation and use Test 1 below.</li>
                    </ol>
                    <a className="button button-dark" href={claudeDownload} download>
                      Download Claude Skill ↓
                    </a>
                  </article>
                  <article>
                    <div className="install-title">
                      <span className="platform-mark openai-mark">O</span>
                      <div>
                        <strong>ChatGPT Skills</strong>
                        <small>When Skill upload is visible</small>
                      </div>
                    </div>
                    <ol>
                      <li>Open the directory listing above, or download the Agent Skill ZIP for manual setup.</li>
                      <li>Open your ChatGPT Skills upload area.</li>
                      <li>Upload the ZIP without unzipping it.</li>
                      <li>If upload is unavailable, use Claude or Codex.</li>
                    </ol>
                    <a className="button button-outline" href={claudeDownload} download>
                      Download Agent Skill ↓
                    </a>
                  </article>
                  <article>
                    <div className="install-title">
                      <span className="platform-mark codex-mark">X</span>
                      <div>
                        <strong>Codex / OpenAI plugin</strong>
                        <small>Where plugin install is available</small>
                      </div>
                    </div>
                    <ol>
                      <li>Download the OpenAI plugin ZIP below.</li>
                      <li>Install it in the relevant plugin surface.</li>
                      <li>Keep the ZIP intact during installation.</li>
                      <li>Start a fresh task and use Test 1.</li>
                    </ol>
                    <a className="button button-outline" href={openaiDownload} download>
                      Download OpenAI Plugin ↓
                    </a>
                  </article>
                </div>
                <p className="fine-print">
                  Platform availability can vary by account, region, role, and
                  workspace settings. The source-evaluation ZIP is intentionally
                  not offered here; it is for internal reviewers.
                </p>
              </section>

              <section className="guide-section test-section" id="test-one">
                <div className="test-heading">
                  <span className="test-count">01</span>
                  <div>
                    <span className="guide-step">Test one</span>
                    <h2>Clean one real draft</h2>
                  </div>
                </div>
                <p>
                  Choose a draft that sounds generic, stiff, polished, or
                  obviously AI. Keep a copy of the original.
                </p>
                <div className="prompt-card">
                  <span>Copy this prompt</span>
                  <p>
                    Remove the ChatGPT feel from this draft, but keep my actual
                    point: [paste draft]
                  </p>
                </div>
                <div className="check-list">
                  <p>Check that:</p>
                  <ul>
                    <li>facts, names, numbers, dates, and caveats survived;</li>
                    <li>the position and uncertainty did not flip;</li>
                    <li>no meeting, client, opinion, feeling, or result was invented.</li>
                  </ul>
                </div>
              </section>

              <section className="guide-section test-section" id="test-two">
                <div className="test-heading">
                  <span className="test-count">02</span>
                  <div>
                    <span className="guide-step">Test two</span>
                    <h2>Learn your writing pattern</h2>
                  </div>
                </div>
                <p>
                  If you have no samples, answer two quick questions.
                  Short, imperfect answers are useful.
                </p>
                <div className="prompt-card">
                  <span>No samples? Copy this</span>
                  <p>
                    I do not have samples. Help me learn my writing pattern from
                    a few quick answers.
                  </p>
                </div>
                <p>
                  If you do have samples, only use writing you authored,
                  substantially edited, dictated, or explicitly approve as
                  representative. Untouched AI output is not evidence of your
                  voice.
                </p>
                <div className="prompt-card">
                  <span>Have samples? Copy this</span>
                  <p>
                    Use these things I wrote to create MY_WRITING_PATTERN.md,
                    then rewrite this new draft in that pattern.
                  </p>
                </div>
                <p>
                  Save the resulting <code>MY_WRITING_PATTERN.md</code> file.
                  Notice whether labels such as Starter, Tentative, Emerging,
                  and Unknown feel honest.
                </p>
              </section>

              <section className="guide-section test-section" id="test-three">
                <div className="test-heading">
                  <span className="test-count">03</span>
                  <div>
                    <span className="guide-step">Required reuse test</span>
                    <h2>Start a completely fresh conversation</h2>
                  </div>
                </div>
                <p>
                  Attach <code>MY_WRITING_PATTERN.md</code>. Give the model a new
                  draft it has never seen. This tests whether the portable file,
                  not the old conversation, carries the useful pattern.
                </p>
                <div className="prompt-card prompt-dark">
                  <span>Copy this prompt</span>
                  <p>
                    Rewrite this draft using my attached writing pattern.
                    Preserve my facts and point, and do not invent personal
                    experience: [paste new draft]
                  </p>
                </div>
                <p>
                  Record whether you could do this without procedural help and
                  whether the result felt closer to you than a normal AI rewrite.
                </p>
              </section>

              <section className="guide-section feedback-section" id="feedback">
                <span className="guide-step">Final step</span>
                <h2>Share anonymous feedback</h2>
                <p>
                  Specific disappointment is valuable. Tell us what worked, what
                  felt unlike you, and whether the fresh-chat file actually
                  carried your pattern. Contact details are not collected.
                </p>
                <FeedbackForm />
              </section>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
