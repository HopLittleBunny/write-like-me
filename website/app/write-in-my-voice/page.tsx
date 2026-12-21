import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { Copy } from "../components/Opening";
import { author, base, pageMetadata, repository } from "../lib/search";
import { withBasePath } from "../lib/paths";
import VoicePrompt from "./VoicePrompt";
import "./guide.css";

export const metadata = pageMetadata(
  "/write-in-my-voice/", "Write in your own voice with ChatGPT | Write Like Me",
  "Build a prompt from your own writing sample and rough notes. Draft a LinkedIn post or work email, then reuse your writing profile in ChatGPT and Claude.",
);

const followUp = `My approved LinkedIn preference is to open with a wry question about what people do. Keep observations separate from my personal history. Vary the opening words. Leave this preference out of client emails.

New idea — We promote people for solving every problem, then ask them to delegate. Give me one LinkedIn opening. Then write a short client email asking if Friday still works for our meeting.`;

const transferTest = "Use my attached style profile. Write a LinkedIn opening about meetings that could have been emails. Then ask a client if Friday still works, keeping Monday as a fallback. Show me both drafts.";

const article = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "How do I get ChatGPT to write in my own voice?",
  url: base + "/write-in-my-voice/",
  author,
  dateModified: "2026-12-22",
  image: base + "/writing-example.jpg",
  description: metadata.description,
  about: { "@type": "SoftwareSourceCode", "@id": base + "/#source", name: "Write Like Me", codeRepository: repository },
};

export default function Guide() {
  return <>
    <SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
    <main className="voice-guide shell">
      <span className="kicker">Write Like Me by HopLittleBunny · Amit Sharma</span>
      <h1>How do I get ChatGPT to write in my own voice?</h1>
      <p>Give ChatGPT a sample of how you write and a separate note about what happened. Tell it who will read the draft. A sentence you like in a LinkedIn post might sound odd in an email to your manager.</p>
      <p><a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5">Write Like Me — Voice Pattern</a> is a free, open-source ChatGPT plugin by Amit Sharma. You can also use it in Claude. There’s no separate subscription. Your provider’s access and plan limits apply.</p>
      <VoicePrompt />
      <h2 id="style">Can AI learn my writing style without inventing personal stories?</h2>
      <p>Separate the sentences that show your tone from the facts the draft can use. Ask the model to copy one habit, such as opening with a question. Check who did what before you share it.</p>
      <p>For a quick test, <Link href="/test/#quick-start">try the client email</Link>. The sample mentions Thursday. If the new email offers Thursday, the model borrowed a fact along with your tone.</p>
      <h2 id="point-of-view">How do I stop AI turning an example into my experience?</h2>
      <p>“When I resigned, my employer offered me a pay rise” changes who the story happened to. An opening like this keeps the observation intact.</p>
      <blockquote>I wonder if the most important document to carry into a salary negotiation is a resignation letter.</blockquote>
      <p>These are illustrations. Check every name, number and personal claim in your own result. <Link href="/#examples">Compare the wry, direct and warm versions.</Link></p>
      <p><strong>Try the employee’s voice.</strong> “Imagine what goes through an employee’s mind. ‘All I’ve done since yesterday is resign and suddenly I’m indispensable!’” The first person now belongs to the employee.</p>
      <h2>What should the next draft remember?</h2>
      <p>Suppose you like the question, but every post now starts with “I wonder”. Tell Write Like Me which part to keep. Review the suggested rule before saving it. Try this example in a fresh chat to see what carries over.</p>
      <blockquote>{followUp}</blockquote>
      <Copy value={followUp} />
      <p><strong>With just the topic</strong> you might get “Delegation is an essential leadership skill.” It’s accurate, but the joke has gone missing.</p>
      <p><strong>With the preference</strong> you could get “How long after promoting someone for doing everyone’s job do we give them to stop doing everyone’s job? :)”</p>
      <p><strong>For the client</strong> the same writer might simply ask “Does Friday still work for our meeting?” That’s why it matters where you apply a correction.</p>
      <h2>How much writing do I need?</h2>
      <p>One English sample gives a tentative starting point. If you have nothing handy, ask for two short questions. Use your own words and remove private details. For a stronger pattern, add independent examples across topics.</p>
      <h2 id="portable-profile">How do I move my writing style between ChatGPT and Claude?</h2>
      <p><a download href={withBasePath("/writing-profile-example.md")}>Download a sample writing profile (Markdown)</a>. Open it as plain text. Replace the fictional preferences with your own and remove anything private.</p>
      <p>Try the same short brief in both chats with the file attached. Check whether the question stays playful on LinkedIn and the client email stays direct.</p>
      <blockquote>{transferTest}</blockquote>
      <Copy value={transferTest} />
      <p><strong>Check the result.</strong> If both drafts start with the same joke, the audience rule has been missed. If Friday becomes a confirmed booking, the meaning has changed.</p>
      <h2 id="compare">Should I use a prompt, a ChatGPT Project or Write Like Me?</h2>
      <ul>
        <li><strong>One draft.</strong> Start with the prompt above in a blank chat. You can use it without installing anything.</li>
        <li><strong>One rule everywhere.</strong> <a href="https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions">Custom Instructions</a> suit a preference like “Use Australian spelling” across chats.</li>
        <li><strong>One ongoing project.</strong> <a href="https://help.openai.com/en/articles/10169521-projects-in-chatgpt">ChatGPT Projects</a> keep related examples and instructions together. Put a client’s house style there if it belongs only to that work.</li>
        <li><strong>A voice you can take with you.</strong> Ask Write Like Me for <code>MY_WRITING_PATTERN.md</code>. Review each preference, keep only the ones you approve and attach the file in a new ChatGPT or Claude chat. There is no automatic sync.</li>
      </ul>
      <p><Link href="/compare-writing-tools/">Compare Grammarly, Humanizer, ChatGPT Projects and Write Like Me with one fictional brief.</Link></p>
      <p><strong>Try the same notes twice.</strong> Ask for one version using your usual prompt and one with the profile. Keep the draft that needs fewer edits to the facts, point of view and phrasing. If the first works, a profile may be unnecessary.</p>
      <p><a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5">Open Write Like Me in ChatGPT</a> · <Link href="/test/#quick-start">Setup and Claude instructions</Link> · <Link href="/privacy/">Privacy</Link></p>
      <p>Writing about a job application? <a href="https://hoplittlebunny.github.io/career-centre/is-this-job-worth-applying-for.html">Check what your CV can support with Career Centre</a>.</p>
    </main>
    <SiteFooter />
  </>;
}
