import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { Copy } from "../components/Opening";
import { author, base, pageMetadata, repository } from "../lib/search";
import "./guide.css";

export const metadata = pageMetadata(
  "/write-in-my-voice/", "How to get ChatGPT to write like you | Write Like Me",
  "Try one writing sample and a rough LinkedIn idea. Check the point of view, then take your writing pattern to another chat in ChatGPT or Claude.",
);

const starter = `My sample for style only — “I wonder how many meetings we’d have if the organiser had to write the minutes. :)”

My idea — Why does it sometimes take a resignation to get a pay rise? I’m observing what happens to employees. I haven’t resigned. Give me one opening question for LinkedIn.`;

const followUp = `My approved LinkedIn preference is to open with a wry question about what people do. Keep observations separate from my personal history. Vary the opening words. Leave this preference out of client emails.

New idea — We promote people for solving every problem, then ask them to delegate. Give me one LinkedIn opening. Then write a short client email asking if Friday still works for our meeting.`;

const article = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "How do I get ChatGPT to write like me?",
  url: base + "/write-in-my-voice/",
  author,
  about: { "@type": "SoftwareSourceCode", "@id": base + "/#source", name: "Write Like Me", codeRepository: repository },
};

export default function Guide() {
  return <>
    <SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
    <main className="voice-guide shell">
      <span className="kicker">Write Like Me by HopLittleBunny · Amit Sharma</span>
      <h1>How do I get ChatGPT to write like me?</h1>
      <p>Give it a short example you wrote, explain who will read the new piece and say what must stay true. You can try the prompt below in a blank chat. For regular writing, the free Write Like Me skill also helps you build a reusable pattern for ChatGPT or Claude.</p>
      <h2>Try a LinkedIn opening</h2>
      <p>Paste this fictional example into a blank chat. You can try it without installing anything.</p>
      <blockquote>{starter}</blockquote>
      <Copy value={starter} />
      <h2>Which “I” belongs in the post?</h2>
      <p>“When I resigned, my employer offered me a pay rise” changes who the story happened to. An opening like this keeps the observation intact.</p>
      <blockquote>I wonder if the most important document to carry into a salary negotiation is a resignation letter.</blockquote>
      <p>These are illustrations. Check every name, number and personal claim in your own result. <Link href="/#examples">Compare the wry, direct and warm versions.</Link></p>
      <h2>What should the next draft remember?</h2>
      <p>Suppose you like the question, but every post now starts with “I wonder”. Tell Write Like Me which part to keep. Review the suggested rule before saving it. Try this example in a fresh chat to see what carries over.</p>
      <blockquote>{followUp}</blockquote>
      <Copy value={followUp} />
      <p><strong>With just the topic</strong> you might get “Delegation is an essential leadership skill.” It’s accurate, but the joke has gone missing.</p>
      <p><strong>With the preference</strong> you could get “How long after promoting someone for doing everyone’s job do we give them to stop doing everyone’s job? :)”</p>
      <p><strong>For the client</strong> the same writer might simply ask “Does Friday still work for our meeting?” That’s why it matters where you apply a correction.</p>
      <h2>How much writing do I need?</h2>
      <p>One English sample gives a tentative starting point. If you have nothing handy, ask for two short questions. Use your own words and remove private details. For a stronger pattern, add independent examples across topics.</p>
      <h2>Can I switch between ChatGPT and Claude?</h2>
      <p>Ask for <code>MY_WRITING_PATTERN.md</code>, review it, then attach it with your new brief. Confirm which edits should apply in future and where. The file travels with you when you share it. There is no automatic sync.</p>
      <p>For a single tidy-up a plain prompt may be enough. Use the skill when you want to inspect and reuse your choices. There’s no separate skill subscription. Your provider’s access, privacy settings and limits apply.</p>
      <p><a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5">Open Write Like Me in ChatGPT</a> · <Link href="/test/#quick-start">Setup and Claude instructions</Link> · <Link href="/privacy/">Privacy</Link></p>
      <p>Writing about a job application? <a href="https://hoplittlebunny.github.io/career-centre/is-this-job-worth-applying-for.html">Check what your CV can support with Career Centre</a>.</p>
    </main>
    <SiteFooter />
  </>;
}
