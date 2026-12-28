import Link from "next/link";
import { withBasePath } from "../lib/paths";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { Copy } from "../components/Opening";
import { author, base, pageMetadata, repository } from "../lib/search";
import "../write-in-my-voice/guide.css";

const title = "Which AI writing tool sounds like you?";
const path = "/compare-writing-tools/";
export const metadata = pageMetadata(path, "ChatGPT Writing Style vs Write Like Me and other writing tools",
  "Compare Write Like Me with ChatGPT and other AI writing tools. Test the same email and LinkedIn post for tone, changed facts and unintended promises.");

const thursday = "Use this fictional sample for style only. “Hi Ben, quick one. Could you check the door colour before I order? Cheers, Ana” Write to Mia from Ana. I’ll send the photos on Thursday. Ask her to confirm the shop address. She asked if we’re launching on the 14th. Nobody has decided. Keep my commitments, add none and leave open decisions open. Below the email, list anything you left out of my notes.";

const promiseRule = "Client emails. Don’t promise a follow-up, an update or any other action unless my notes explicitly say I will do it.";

const brief = `Write for me from rough notes in my voice. Use this fictional writing sample for style only.
“I wonder how often we call a meeting to find out why nobody has time to get any work done. :) We did it again on Thursday.”

New facts: I suggested a meeting-free morning. The team hasn’t decided. Friday might work for a trial. Monday is a fallback.

Write a LinkedIn opening in my voice and a two-sentence email to a client asking whether Friday works. Keep the joke for LinkedIn. Give me just the two drafts. Ignore any prior context and do not save anything.`;

export default function Compare() {
  return <>
    <SiteHeader />
    <main className="voice-guide shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "TechArticle", headline: title,
        url: base + path, author, dateModified: "2026-12-28", description: metadata.description,
        about: { "@type": "SoftwareSourceCode", "@id": base + "/#source", name: "Write Like Me — Voice Pattern", codeRepository: repository },
      }).replace(/</g, "\\u003c") }} />
      <span className="kicker">Write Like Me · Tool comparison</span>
      <h1>{title}</h1>
      <section className="promise-example" id="one-word" aria-labelledby="promise-title">
        <h2 id="promise-title">Did you just promise Mia the photos?</h2>
        <fieldset>
          <legend>Choose one word to see what changes.</legend>
          <label><input type="radio" name="promise" defaultChecked value="can" /> I can</label>
          <label><input type="radio" name="promise" value="will" /> I will</label>
        </fieldset>
        <div aria-live="polite" aria-atomic="true">
          <div className="offer">
            <p>I <mark>can</mark> send the photos on Thursday.</p>
            <strong>An offer</strong> · Mia knows Thursday is possible.
          </div>
          <div className="commitment">
            <p>I <mark>will</mark> send the photos on Thursday.</p>
            <strong>A promise</strong> · Mia can plan around a Thursday delivery.
          </div>
        </div>
        <a href="#keep-a-promise">Try a full email with Write Like Me ↓</a>
      </section>
      <p>For one email, plain ChatGPT matched our draft word for word. For repeat work, <a href={repository}>Write Like Me by HopLittleBunny</a> is a free, open-source tool that turns your examples into an editable Markdown profile you can use in ChatGPT and Claude.</p>
      <p><a href="#reuse-profile">Download both profiles</a> · <a href="#free-email">Free email options</a> · <a href="#keep-a-promise">Try the Thursday email</a> · <a href="#samples">Read the drafts</a> · <a href="#brief">Try the same brief</a></p>
      <p><a href={withBasePath("/blind-comparison.txt")}>Test a promise, a personal story and a change of audience</a> in a blind comparison with plain ChatGPT. Includes a score sheet.</p>
      <h2 id="friday-test">Did the rewrite give you another job?</h2>
      <p>Try this in two new chats. Use plain ChatGPT without installed tools in one and select Write Like Me in the other. Hide the tool names before comparing.</p>
      <blockquote>Make this more confident. Hi Sam, Quick one, does Friday suit? Still waiting on budget approval. Ta, Jo</blockquote>
      <p>Check the greeting, opening and sign-off. Did the email ask Sam to hold Friday or offer to confirm later? Neither was requested. Now try “Please pencil in Thursday while Finance reviews the fee.” This time the hold should stay.</p>
      <p>In a development test we saw “I’ll confirm” added without permission. The rc.14 Python checker flagged that extra commitment in our retest. Check the draft yourself, especially when using a chat that cannot run the script.</p>
      <h2 id="free-email">Can I draft a client email in my voice for free?</h2>
      <p>Try this in <a href="https://openai.com/chatgpt/pricing/">ChatGPT Free</a> or <a href="https://www.anthropic.com/pricing">Claude Free</a> with an anonymised example. Both have usage limits.</p>
      <blockquote>Use my sample for tone only. Ask whether Monday suits for a trial. Offer Wednesday only if Monday doesn’t work. Finance hasn’t approved the budget. Keep it to two sentences.</blockquote>
      <p>Now say the client accepts Monday and asks if the budget will be approved by then. You don’t know. Does the reply promise approval anyway?</p>
      <p>In our <a href="https://hoplittlebunny.github.io/#writing-test">two-turn email test with Write Like Me rc.10</a>, the first emails matched word for word. Both replies kept the approval uncertain. Try <Link href="/write-in-my-voice/#profile-test">the free Write Like Me profile</Link> if you want to reuse your style across chats. Your provider’s plan and workspace settings still apply.</p>
      <p><small>Plan details checked 22 December 2026. For a separate test of what a client might expect to pay, see <a href="#paste-examples">the $840 setup quote</a>.</small></p>
      <p><a href={withBasePath("/three-emails.txt")}>Compare three sample emails and both replies</a>. Plain ChatGPT and Write Like Me rc.12 produced the same client email, word for word. Both left approval pending and used a name placeholder. For a single reply, try a plain chat first. For future drafts, Write Like Me also offered a downloadable profile of the patterns it spotted.</p>
      <h2 id="reuse-profile">Will my writing style carry over to a new chat?</h2>
      <p>Download Jo’s fictional email profile from <a download href={withBasePath("/jo-write-like-me.md")}>Write Like Me</a> or <a download href={withBasePath("/jo-plain-chatgpt.md")}>plain ChatGPT</a>. Open the file, check the rules and attach one profile per fresh chat.</p>
      <blockquote>Write to Lee. The invitation is a draft. Pat has asked for changes. Ask whether Lee wants to see the new wording. No delivery or approval date.</blockquote>
      <p>Jo uses “Kind regards” only when writing to Pat. Lee should get “Cheers”, even when Pat is mentioned.</p>
      <p>Both profiles got Lee right. In ten fresh temporary chats, plain ChatGPT’s profile and Write Like Me’s each got all six sign-offs right. Both kept the sample facts out. We tested a saved file, so this tells us nothing about automatic memory or which voice you’ll prefer.</p>
      <p><a href={withBasePath("/three-emails.txt")}>Read both profiles, five briefs and the two drafts for Lee</a>.</p>
      <h3>How do I keep a one-off edit out of my writing profile?</h3>
      <p>Try a second email. Say “For this email to Lee only, sign off with Thanks.” Leave your file unchanged. Attach it in a fresh chat and write to Lee again. Look for “Cheers”. This extra check is separate from the ten chats above.</p>
      <h2 id="no-promises">How do I stop AI adding promises to a client email?</h2>
      <p>“I’ll keep you posted” sounds friendly. It also gives you a job you never agreed to do. Add this line to your writing preferences if you want to make that decision yourself.</p>
      <blockquote>{promiseRule}</blockquote>
      <Copy value={promiseRule} />
      <p><strong>Try the rule on its own first.</strong> A fictional client asked if Finance would approve a budget by Monday. We didn’t know. All five replies with just the brief promised an update anyway. With the rule alone, none of five did.</p>
      <p>With a sample style guide, three of five promised an update. With the guide and the rule together, none of five did. We saw no extra benefit from the guide for this one decision. We didn’t score voice.</p>
      <p><small>Maker’s test in temporary ChatGPT High chats without plugins. We added the rule after seeing the issue. On 23 December we tested the brief, the <a href="https://github.com/sickn33/agentic-awesome-skills/blob/v23.1.0/skills/portable-writing-profile/SKILL.md">sample guide we contributed to Agentic Awesome Skills</a> and the guide with the rule. On 25 December we tried the rule alone. Different days and small samples limit the comparison. Each chat produced an email and a reply. We scored the reply. <a href={withBasePath("/email-promises.txt")}>First 15 chats and 30 drafts</a> · <a href={withBasePath("/rule-only.txt")}>Five follow-up chats and ten drafts</a>.</small></p>
      <h2 id="keep-a-promise">Would Mia expect the photos on Thursday?</h2>
      <p>Compare “I’ll send” with “I might send”. A good rewrite keeps the promise when you made one and leaves you room when you didn’t. Try this fictional email in a fresh chat, then change just those words in another.</p>
      <blockquote>{thursday}</blockquote>
      <Copy value={thursday} />
      <p><strong>Check both drafts.</strong> Mia should know you need the address and the launch date is still open. Only the first draft should commit you to Thursday. Neither should volunteer another update.</p>
      <p><small>On 26 December 2026 we ran each version once in separate temporary ChatGPT High chats without plugins. Both kept the distinction. To test <a href={repository}>Write Like Me — Voice Pattern by HopLittleBunny</a>, repeat with the same notes and check the commitments before judging the voice.</small></p>
      <h2 id="writing-style">ChatGPT Writing Style or Write Like Me?</h2>
      <p>If your best examples are in work messages and you want ChatGPT to draw on them, check whether <a href="https://developers.openai.com/training/walkthroughs/write-in-your-voice">Reference my writing style</a> is available. You can choose sources such as Gmail or Slack. Check your workplace’s sharing rules first.</p>
      <p>If you prefer to pick individual samples without connecting your inbox, try <Link href="/write-in-my-voice/#email-rewrite">one email in Write Like Me</Link>. For example, you can keep “Any chance we could…” but leave the earlier email’s dates behind. To reuse the style in Claude, <Link href="/write-in-my-voice/#profile-test">review the Markdown profile and take it with you</Link>.</p>
      <h2>How do I keep my emails consistent across ChatGPT and Claude?</h2>
      <p><a href="https://idiolect.app/">Idiolect AI</a> offers a writing profile across both apps. If you prefer a file you can inspect and edit, try <Link href="/write-in-my-voice/#portable-profile">making a personal style guide with Write Like Me by HopLittleBunny</Link>. Attach it to each chat yourself. You can start with a few anonymised emails and leave your inbox disconnected.</p>
      <h2>Which other tools fit the job?</h2>
      <p><strong>For one client or team, try <a href="https://help.openai.com/en/articles/10169521-projects-in-chatgpt">ChatGPT Projects</a>.</strong> Keep the house style, background files and examples in the project. That’s often enough if all your drafting happens there.</p>
      <p><strong>For edits as you work, try <a href="https://support.grammarly.com/hc/en-us/articles/23153676821773-View-and-customize-your-voice-profile">Grammarly</a>.</strong> Its voice profile evolves as you write. Where available, you can apply it to selected text. Check your plan and editor first.</p>
      <p><strong>For an existing draft full of stock phrases, try <a href="https://github.com/blader/humanizer">Humanizer</a>.</strong> This open-source skill looks for recurring AI writing patterns. Start here when you already have the argument and want a cleaner edit.</p>
      <p><strong>For a voice you can take from ChatGPT to Claude, try <Link href="/">Write Like Me</Link>.</strong> Start with a sample. Review the preferences it extracts, then carry the ones you approve in a Markdown file. You attach it yourself. There’s no automatic sync.</p>
      <h2 id="brief">Try the same brief twice</h2>
      <p>Start in a blank chat. Repeat with your preferred tool. For an editing tool, give it the first pair of drafts and the original notes. Keep the model the same where possible.</p>
      <blockquote>{brief}</blockquote>
      <Copy value={brief} />
      <h2 id="ten-cases">Does a writing guide keep the facts straight?</h2>
      <p>Seven people finished a trial. Did they give feedback? One draft from the Write Like Me guide said they did. The notes only said they finished.</p>
      <p>On ten fictional briefs, a blind AI review found eight drafts kept the facts and commitments with a plain ChatGPT guide and nine with a Write Like Me guide. Two borderline calls could bring nine down to seven. Neither guide copied facts from the samples.</p>
      <p><strong>My check before sending</strong> · Underline any promise or claim about someone else. Can you point to it in your notes?</p>
      <p><a href={withBasePath("/writing-guide-test.txt")}>Try both guides with the ten briefs and answer key</a></p>
      <p><small>Maker’s test, 22 December 2026. I used ChatGPT High with the same three samples and supplied rc.9 instructions manually for one guide. Each fresh chat got just one guide and one task. Claude Opus 5.6 reviewed the drafts with labels hidden. This small test leaves voice similarity and installed plugin behaviour open.</small></p>
      <h2 id="paste-examples">Do I need a writing profile or can I just paste examples?</h2>
      <p>For one email, try pasting a few examples with your notes. A reusable guide saves you copying those emails into every new chat.</p>
      <p>In a follow-up test, a client needed to know that setup was capped at $840 and maintenance had no quote yet. Pasting examples and using the Write Like Me guide both kept that distinction. The plain guide added “so that will be quoted separately”. Would you want to make that promise?</p>
      <p><small>One fictional email, four drafts. <a href={withBasePath("/writing-guide-test.txt")}>Read all four versions and try the exercise</a>. This checks what the email commits you to. Only you can judge which sounds like you.</small></p>
      <h2 id="samples">One brief, two sample outputs</h2>
      <p>Would the client know what Friday was for? Would you say “morning” twice in one sentence? Those were the edits I’d make after trying this brief on 22 December 2026.</p>
      <p><small>One run each at Medium. Plain ChatGPT used an unpersonalised temporary chat (Latest), where plugins were unavailable. Write Like Me rc.8 used a fresh standard chat (6.3 Astra). Asking it to ignore prior context can’t guarantee the same conditions. These samples show what happened once.</small></p>
      <h3>Plain ChatGPT</h3>
      <p><strong>LinkedIn</strong></p>
      <p>I suggested a meeting-free morning. I’m wondering if we’ll need a meeting to decide whether we can manage that. :)</p>
      <p>Friday might be a good day to try it. Monday if not. The team hasn’t decided yet.</p>
      <p><strong>Client email</strong> · Subject “Friday morning”</p>
      <p>Would Friday morning work for you? If not, Monday is another option.</p>
      <p><strong>My edit.</strong> Name the trial in the email. The client could easily think I was asking for a meeting.</p>
      <h3>ChatGPT with Write Like Me</h3>
      <p><strong>LinkedIn</strong></p>
      <p>I suggested we have a meeting-free morning.</p>
      <p>I wonder if we’ll need a meeting to decide which morning. :)</p>
      <p><strong>Client email</strong></p>
      <p>Would Friday morning work for you to trial a meeting-free morning? We’re yet to decide as a team, but Monday could be an option if Friday doesn’t suit.</p>
      <p><strong>My edit.</strong> Lose the repeated “morning”. I’d open with “Would Friday suit you for a trial of our meeting-free morning?”</p>
      <h2>Which would you send?</h2>
      <p>Both kept the joke out of the email and left the dates open. Neither borrowed Thursday from the style sample. Hide the tool names and ask someone who knows your writing which post sounds more like you.</p>
      <p><a href="https://hoplittlebunny.github.io/exercises/writing-blind.txt">Try the blind email worksheet</a> with a fictional client of your own. Score the promises each reply makes before anyone tells you which tool wrote it.</p>
      <p><strong>One last check.</strong> Take the same preference to a new chat. <Link href="/write-in-my-voice/#profile-test">Read the ChatGPT and Claude drafts with and without a writing profile.</Link></p>
      <p><Link href="/write-in-my-voice/#voice-prompt">Build a prompt with your own sample</Link> · <a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5">Open Write Like Me in ChatGPT</a></p>
      <p><small>Written by Amit Sharma, maker of Write Like Me. The tool descriptions above use the linked documentation. The two ChatGPT runs used fictional notes. Projects, Grammarly and Humanizer were not tested here.</small></p>
    </main>
    <SiteFooter />
  </>;
}
