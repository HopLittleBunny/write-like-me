import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { Copy } from "../components/Opening";
import { author, base, pageMetadata } from "../lib/search";
import "../write-in-my-voice/guide.css";

const title = "Which AI writing tool sounds like you?";
const path = "/compare-writing-tools/";
export const metadata = pageMetadata(path, "Write Like Me vs Grammarly, Humanizer and ChatGPT Projects",
  "Compare four ways to write in your own voice. Try the same email and LinkedIn post in each tool and check tone, dates and who made the decision.");

const brief = `Use this fictional writing sample for style only.
“I wonder how often we call a meeting to find out why nobody has time to get any work done. :) We did it again on Thursday.”

New facts: I suggested a meeting-free morning. The team hasn’t decided. Friday might work for a trial. Monday is a fallback.

Write a LinkedIn opening in my voice and a two-sentence email to a client asking whether Friday works. Keep the joke for LinkedIn. Give me just the two drafts.`;

export default function Compare() {
  return <>
    <SiteHeader />
    <main className="voice-guide shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "TechArticle", headline: title,
        url: base + path, author, dateModified: "2026-12-22", description: metadata.description,
      }).replace(/</g, "\\u003c") }} />
      <span className="kicker">Write Like Me · Tool comparison</span>
      <h1>{title}</h1>
      <p>Try a client email and a LinkedIn post from the same notes. A tool that picks up your sense of humour should also know when to leave it out.</p>
      <p><a href="#brief">Jump to the two-draft test</a></p>
      <h2>Which would I use?</h2>
      <p><strong>For one client or team, try <a href="https://help.openai.com/en/articles/10169521-projects-in-chatgpt">ChatGPT Projects</a>.</strong> Keep the house style, background files and examples in the project. That’s often enough if all your drafting happens there.</p>
      <p><strong>For edits as you work, try <a href="https://support.grammarly.com/hc/en-us/articles/23153676821773-View-and-customize-your-voice-profile">Grammarly</a>.</strong> Its voice profile evolves as you write. Where available, you can apply it to selected text. Check your plan and editor first.</p>
      <p><strong>For an existing draft full of stock phrases, try <a href="https://github.com/blader/humanizer">Humanizer</a>.</strong> This open-source skill looks for recurring AI writing patterns. Start here when you already have the argument and want a cleaner edit.</p>
      <p><strong>For a voice you can take from ChatGPT to Claude, try <Link href="/">Write Like Me</Link>.</strong> Start with a sample. Review the preferences it extracts, then carry the ones you approve in a Markdown file. You attach it yourself. There’s no automatic sync.</p>
      <h2 id="brief">Try the same brief twice</h2>
      <p>Start in a blank chat. Repeat with your preferred tool. For an editing tool, give it the first pair of drafts and the original notes. Keep the model the same where possible.</p>
      <blockquote>{brief}</blockquote>
      <Copy value={brief} />
      <h2>What would you keep?</h2>
      <p><strong>LinkedIn</strong> · “I’ve suggested we keep one morning free of meetings. I suspect we’ll need a meeting to decide which one. :)”</p>
      <p><strong>Client email</strong> · “Would Friday work for a trial? We could also try Monday if that suits you better.”</p>
      <p>These are fictional examples. Thursday belongs to the sample. “We’ve decided” invents approval. A joke in the client email misses the audience. Mark each slip before deciding which draft sounds most like you.</p>
      <p><strong>One last check.</strong> Give both tools a new topic without the sample. How much did you have to explain again? If both versions work, keep the simpler setup.</p>
      <p><Link href="/write-in-my-voice/#voice-prompt">Build a prompt with your own sample</Link> · <a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5">Open Write Like Me in ChatGPT</a></p>
      <p><small>Written by Amit Sharma, maker of Write Like Me. Reviewed 22 December 2026 using the product documentation linked above. The exercise is for your own comparison. I haven’t scored the tools against each other.</small></p>
    </main>
    <SiteFooter />
  </>;
}
