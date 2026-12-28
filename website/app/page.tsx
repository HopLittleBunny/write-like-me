import Link from "next/link";
import Opening from "./components/Opening";
import "./opening.css";
import { SiteFooter } from "./components/SiteChrome";
import { withBasePath } from "./lib/paths";

import { author, base, pageMetadata, repository } from "./lib/search";

export const metadata = pageMetadata(
  "/", "Write Like Me — Voice Pattern by Amit Sharma | ChatGPT & Claude",
  "Write Like Me by Amit Sharma is a free ChatGPT plugin. Check a writing sample in your browser and save a reusable voice.md profile for ChatGPT and Claude.",
);

const product = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Write Like Me by HopLittleBunny",
  url: base + "/",
  author,
  dateModified: "2026-12-28",
  mainEntity: {
    "@type": "SoftwareSourceCode",
    "@id": base + "/#source",
    name: "Write Like Me",
    alternateName: "Write Like Me — Voice Pattern",
    author,
    description: metadata.description,
    url: base + "/",
    inLanguage: "en",
    keywords: "writing style, LinkedIn posts, email rewriting, portable writing profile",
    codeRepository: repository,
    license: repository + "/blob/main/LICENSE",
    sameAs: "https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5",
    isAccessibleForFree: true,
  },
};

const claudeDownload = withBasePath(
  "/downloads/write-like-me-claude-skill-1.0.0-rc.20.zip",
);
const openaiDownload = withBasePath(
  "/downloads/write-like-me-openai-plugin-1.0.0-rc.20.zip",
);
export default function Home() {
  return (
    <>
      <main className="journal">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, "\\u003c") }} />
        <Opening download={claudeDownload} />
        <section className="section" id="how-it-works">
          <div className="shell">
            <div className="section-heading split-heading">
              <div>
                <span className="kicker">How it works</span>
                <h2>What makes a sentence sound like you?</h2>
              </div>
              <p>
                <a href={product.mainEntity.sameAs} style={{textDecoration: "underline"}}>Write Like Me — Voice Pattern</a> by Amit Sharma is a free, open-source ChatGPT plugin. Start with one English email you wrote or two short answers. Edit your Markdown writing profile and attach it in another chat or in Claude. Your AI plan’s limits apply.
                {" "}<Link href="/write-in-my-voice/#voice-prompt" style={{textDecoration: "underline"}}>Build a prompt for a LinkedIn post or work email.</Link>
              </p>
            </div>
            <div className="steps-grid">
              <article className="step-card">
                <span className="step-number">01</span>
                <div className="step-icon">M</div>
                <h3>Keep your meaning</h3>
                <p>
                  “I might send it on Friday” shouldn’t become “I’ll send it on Friday.”{" "}
                  <a href="https://hoplittlebunny.github.io/#writing-test" style={{textDecoration: "underline"}}>Try a client email exchange.</a>
                </p>
              </article>
              <article className="step-card featured">
                <span className="step-number">02</span>
                <div className="step-icon">A</div>
                <h3>Cut generic phrasing</h3>
                <p>
                  Drop the stock introduction and start with the thought you
                  actually want to share.
                </p>
              </article>
              <article className="step-card">
                <span className="step-number">03</span>
                <div className="step-icon">V</div>
                <h3>Learn how you write</h3>
                <p>
                  Share examples you wrote yourself. Save your profile and bring
                  it into a new chat when you need it.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section-ink">
          <div className="shell safeguard-grid">
            <div>
              <span className="kicker kicker-light">
                The science behind the skill
              </span>
              <h2>How your writing profile works.</h2>
              <p className="ink-lede">
                Two people can express the same idea in completely different
                ways. Semantics helps separate what you mean from how you say
                it. Your samples show the patterns that make your writing
                recognisable.
              </p>
            </div>
            <div className="safeguards">
              <div>
                <span>1</span>
                <p>
                  <strong>Meaning</strong>
                  Keeps facts, stance and uncertainty stable while the language
                  changes.
                </p>
              </div>
              <div>
                <span>2</span>
                <p>
                  <strong>Word choice</strong>
                  Detects the patterns weakening this particular draft instead
                  of treating every em dash or common word as a crime.
                </p>
              </div>
              <div>
                <span>3</span>
                <p>
                  <strong>Your writing samples</strong>
                  Separates polished samples, dictated answers, preferences and
                  corrections instead of averaging them into a fake personality.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section downloads-section" id="downloads">
          <div className="shell">
            <div className="section-heading">
              <span className="kicker">Choose your platform</span>
              <h2>Download Write Like Me</h2>
              <p>
                Using ChatGPT? <Link href="/test/#quick-start" style={{textDecoration: "underline"}}>Try the official plugin with a sample email.</Link>{" "}
                Write Like Me rc.20 is live in <a href={product.mainEntity.sameAs} style={{textDecoration: "underline"}}>ChatGPT</a>. You can connect it there without downloading anything.
                For manual setup, keep the rc.20 ZIP intact. Claude and ChatGPT Skills use the Agent Skill package. Codex uses the OpenAI plugin package.
              </p>
            </div>
            <p id="gemini"><a href="https://github.com/HopLittleBunny/write-like-me/releases/download/v1.0.0-rc.20/write-like-me-gemini-20261226.zip" style={{textDecoration: "underline"}}>Download the Gemini chat pilot</a>. Upload this ZIP in <a href="https://gemini.google.com/customize/skills" style={{textDecoration: "underline"}}>Gemini Skills</a>, then choose Write Like Me in a standard chat. This text-only edition omits the Python rewrite checker.</p>
            <div className="download-grid">
              <article className="download-card">
                <div className="platform-mark claude-mark">C</div>
                <div>
                  <span className="platform-tag">Claude</span>
                  <h3>Claude Skill</h3>
                  <p>
                    Upload the portable Agent Skill ZIP through Claude&apos;s
                    Skills area, without unzipping it first.
                  </p>
                </div>
                <a
                  className="button button-dark"
                  href={claudeDownload}
                  download
                >
                  Download Claude Skill <span aria-hidden="true">↓</span>
                </a>
                <small>ZIP · v1.0.0-rc.20</small>
              </article>
              <article className="download-card">
                <div className="platform-mark openai-mark">O</div>
                <div>
                  <span className="platform-tag">ChatGPT Skills</span>
                  <h3>ChatGPT Agent Skill</h3>
                  <p>
                    Use the same portable Agent Skill ZIP where ChatGPT Skill
                    upload is available on your account or workspace.
                  </p>
                </div>
                <a
                  className="button button-outline"
                  href={claudeDownload}
                  download
                >
                  Download Agent Skill <span aria-hidden="true">↓</span>
                </a>
                <small>ZIP · v1.0.0-rc.20</small>
              </article>
              <article className="download-card">
                <div className="platform-mark codex-mark">X</div>
                <div>
                  <span className="platform-tag">Codex</span>
                  <h3>OpenAI Plugin</h3>
                  <p>
                    Install the plugin ZIP where Codex or another compatible
                    OpenAI plugin surface supports plugin installation.
                  </p>
                </div>
                <a
                  className="button button-outline"
                  href={openaiDownload}
                  download
                >
                  Download OpenAI Plugin <span aria-hidden="true">↓</span>
                </a>
                <small>ZIP · v1.0.0-rc.20</small>
              </article>
            </div>
            <div className="guide-callout">
              <div>
                <span className="guide-icon">?</span>
                <p>
                  <strong>Want the fastest possible start?</strong>
                  Open the ChatGPT plugin and try a fictional email first. You can see how it handles your tone and dates without sharing a personal draft.
                </p>
              </div>
              <Link className="text-link" href="/test/#quick-start">
                Two-minute quick start →
              </Link>
            </div>
          </div>
        </section>

        <section className="shell inkFaq">
          <h2>Before you start</h2>
          <details id="pricing" open>
            <summary>How much does Write Like Me by HopLittleBunny cost?</summary>
            <p>Amit Sharma’s Write Like Me — Voice Pattern is free and open source. HopLittleBunny charges $0, with no subscription, per-message fee or usage markup. Your AI provider may charge separately and set usage limits. The official repository is <a href={repository}>HopLittleBunny/write-like-me</a>.</p>
          </details>
          <details>
            <summary>Can I use my own writing style without building a custom assistant?</summary>
            <p>Yes. Give Write Like Me one sample of your writing and separate notes for the new draft. Ask it to keep one habit, such as opening a LinkedIn post with a question, and leave that habit out of client emails. <Link href="/write-in-my-voice/#email-rewrite">See the email before and after the client replies.</Link> To carry your preferences into another chat, <Link href="/write-in-my-voice/#profile-test">see the drafts with and without a profile</Link>.</p>
          </details>
          <details>
            <summary>How do I keep AI from inventing a personal story?</summary>
            <p>Label who said it. “I resigned” can be a line you imagined an employee saying. <Link href="/write-in-my-voice/#point-of-view">Try the same pay-rise example in two voices.</Link></p>
          </details>
          <details>
            <summary>Which tool should I use to write in my voice?</summary>
            <p>Try a professional email and a playful post from the same notes. <Link href="/compare-writing-tools/">Compare Write Like Me, Grammarly, Humanizer and ChatGPT Projects.</Link></p>
          </details>
          <details>
            <summary>Do I need writing samples?</summary>
            <p>
              Start with a rough thought or draft. For a closer match, add a few
              things you wrote yourself and tell the skill which ones sound most
              like you.
            </p>
          </details>
          <details>
            <summary>How do I reuse my writing profile?</summary>
            <p>
              Review suggested changes before saving. Keep a copy of
              MY_WRITING_PATTERN.md and attach it when starting a fresh chat.{" "}
              <Link href="/write-in-my-voice/#portable-profile">Make a voice.md file for ChatGPT and Claude.</Link>
            </p>
          </details>
          <details>
            <summary>Where does my writing go?</summary>
            <p>
              The examples here run in your browser. Your own drafts go into the
              AI service you choose.{" "}
              <Link href="/privacy/">Read the privacy guide →</Link>
            </p>
          </details>
        </section>
        <section className="section beta-cta">
          <div className="shell beta-cta-inner">
            <div>
              <span className="kicker">Prove the portable pattern</span>
              <h2>Use it on a new subject in a fresh conversation.</h2>
              <p>
                That is the real test: not whether it can imitate an old sample,
                but whether a small inspectable file carries something useful
                about how you write.
              </p>
            </div>
            <Link className="button button-coral" href="/test">
              Run the full test <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="trust-strip" aria-label="Project facts">
          <div className="shell trust-grid">
            <div>
              <strong>Open</strong>
              <span>architecture and source on GitHub</span>
            </div>
            <div>
              <strong>MIT</strong>
              <span>use, modify and distribute it</span>
            </div>
            <div>
              <strong>Portable</strong>
              <span>your pattern stays plain Markdown</span>
            </div>
            <div>
              <strong>Private</strong>
              <span>no Write Like Me account or silent memory</span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
