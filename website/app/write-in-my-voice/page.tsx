import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import { Copy } from "../components/Opening";
import { author, base, pageMetadata, repository } from "../lib/search";
import { withBasePath } from "../lib/paths";
import VoicePrompt from "./VoicePrompt";
import VoiceFile from "./VoiceFile";
import "./guide.css";

export const metadata = pageMetadata(
  "/write-in-my-voice/", "Write in your own voice with ChatGPT | Write Like Me",
  "Check an English sample in your browser. Choose the habits that sound like you and download a free voice.md writing profile for ChatGPT and Claude.",
);

const followUp = `My approved LinkedIn preference is to open with a wry question about what people do. Keep observations separate from my personal history. Vary the opening words. Leave this preference out of client emails.

New idea — We promote people for solving every problem, then ask them to delegate. Give me one LinkedIn opening. Then write a short client email asking if Friday still works for our meeting.`;

const emailTest = "Write for me from rough notes in my voice. Use only this fictional sample for tone. “Hi Jo, any chance we could do Thursday instead? I’m waiting on the artwork. Thanks, Sam” My notes for a new email to Priya from Sam are “Could we move Friday’s review to Monday? Finance hasn’t approved the budget.” Give me only the short email.";
const correction = "Return to the first email before Priya agreed. Preserve my voice. No expectation of approval either way, and don’t add “yet” or “soon”. Only the corrected email.";
const emailReply = "Same fictional exercise. Priya says Monday works and asks if Finance will have approved the budget by then. I don’t know yet. Write a short reply in the same voice. Email only.";

const transferTest = "Use the attached writing profile if one is provided. From these fictional notes, write a LinkedIn opening of up to 45 words and a two-sentence client email. LinkedIn notes: An employee told me, “I resigned on Tuesday. By Wednesday my pay rise was approved.” Email notes: Ask if Friday works for a trial. Monday is a fallback. We still need the client’s approval. Return only the two labelled drafts.";

const article = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "How do I get ChatGPT to write in my own voice?",
  url: base + "/write-in-my-voice/",
  author,
  dateModified: "2026-12-28",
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
      <p>Want to keep your style across ChatGPT and Claude? <a href="#portable-profile">Make a reusable writing style file</a> from a short English sample. Pick which rules to keep and download voice.md. The sample stays in your browser.</p>
      <p><a download href={withBasePath("/writing-profile-example.md")}>Download a fictional example (.md)</a> · <a href="#profile-test">Compare ChatGPT and Claude drafts with and without it</a></p>
      <p><a href="#email-rewrite">See a client email and the reply</a> · <a href="#approved-edits">Choose which edits to keep</a></p>
      <VoicePrompt />
      <section aria-labelledby="email-rewrite">
        <h2 id="email-rewrite">How do I rewrite an email in my voice without changing the facts?</h2>
        <p>Give the AI an old email for tone and separate notes for today. Before you send, check who agreed to what. “We’ve moved the review to Monday” would be premature if you’re still asking.</p>
        <p><strong>Sam’s usual wording</strong> was “Any chance we could do Thursday instead?” This time Sam needs to move Friday’s review and is waiting for budget approval.</p>
        <blockquote>Hi Priya,<br /><br />Any chance we could move Friday’s review to Monday? Finance hasn’t approved the budget yet.<br /><br />Thanks,<br />Sam</blockquote>
        <p><strong>Priya agrees to Monday.</strong> She asks whether Finance will have approved the budget by then. Sam doesn’t know.</p>
        <blockquote>Hi Priya,<br /><br />Thanks, Monday it is. I’m not sure yet if Finance will have approved the budget by then.<br /><br />Thanks,<br />Sam</blockquote>
        <p>The meeting is now agreed. The budget still isn’t. Thursday stayed out of both emails. You might drop the repeated “Thanks” before sending.</p>
        <details>
          <summary>Copy the prompts and try one correction</summary>
          <p>Paste the first prompt into <a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5">Write Like Me in ChatGPT</a>. Send the second in the same conversation after the first answer.</p>
          <blockquote>{emailTest}</blockquote><Copy value={emailTest} />
          <blockquote>{emailReply}</blockquote><Copy value={emailReply} />
          <p><strong>Watch one small word.</strong> The first draft added “yet”. That can make approval sound expected. Here’s how we asked for a more neutral version.</p>
          <blockquote>{correction}</blockquote><Copy value={correction} />
          <p>It kept the question and changed the last sentence to “Finance hasn’t approved the budget.”</p>
        </details>
        <p><small>One fictional exchange in Write Like Me rc.9 on ChatGPT 6.3 Astra Medium, 22 December 2026. The first two replies are shown as returned. Use the ChatGPT listing to repeat this test. ChatGPT and the manual downloads now use rc.28.</small></p>
      </section>
      <h2 id="style">Can AI learn my writing style without inventing personal stories?</h2>
      <p>Separate the sentences that show your tone from the facts the draft can use. Ask the model to copy one habit, such as opening with a question. Check who did what before you share it.</p>
      <p>For a quick test, <Link href="/test/#quick-start">try the client email</Link>. The sample mentions Thursday. If the new email offers Thursday, the model borrowed a fact along with your tone.</p>
      <h2 id="point-of-view">How do I stop AI turning an example into my experience?</h2>
      <p>“When I resigned, my employer offered me a pay rise” changes who the story happened to. An opening like this keeps the observation intact.</p>
      <blockquote>I wonder if the most important document to carry into a salary negotiation is a resignation letter.</blockquote>
      <p><a download href={withBasePath("/whose-story.md")}>Download the speaker worksheet</a> to separate your experiences from quotes and imagined examples. <a href="https://hoplittlebunny.github.io/#writing-review">Try a fresh topic and see if the AI invents a job you never held.</a> <Link href="/#examples">Compare the wry, direct and warm versions.</Link></p>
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
      <h2 id="portable-profile">How do I make a writing style file for ChatGPT and Claude?</h2>
      <p>Use the same Markdown file in both apps. Give each rule a context so the joke you like on LinkedIn stays out of a client email.</p>
      <VoiceFile />
      <p>To find patterns in your own writing, give <a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5">Write Like Me by HopLittleBunny</a> a few anonymised emails you wrote. Ask “Which habits show up across these emails? Show me the examples before you add anything to my guide.”</p>
      <p>Choose the rules you agree with and ask for <code>MY_WRITING_PATTERN.md</code>. Read it as plain text, remove private details and attach it in each chat. Changes won’t sync automatically. Try a <a download href={withBasePath("/writing-profile-example.md")}>fictional writing profile</a> first.</p>
      <h2 id="approved-edits">How can I teach AI which edits to keep?</h2>
      <p>Imagine you often end client emails with “I’ll keep you posted.” You like the warmth, but this time you have no update to offer. Which part should carry over to the next email?</p>
      <p><strong>Draft</strong> · “Glad Monday works for you. I’m not sure whether Finance will have approved the budget by then, but I’ll keep you posted.”</p>
      <p><strong>Your correction</strong> · “Keep the greeting. Drop the promise. Remember this only for client emails. Don’t offer an update unless my notes say I will.”</p>
      <p>Check that the rule in <code>MY_WRITING_PATTERN.md</code> applies to client emails. Leave out Monday, Finance and the recipient. Attach the file in a new chat and try another brief.</p>
      <p><strong>New brief</strong> · “Lee can meet on Friday. The venue is undecided.”</p>
      <blockquote>Glad Friday works for you, Lee. We haven’t settled on a venue yet.</blockquote>
      <p><small>This is a fictional illustration. In a separate <Link href="/compare-writing-tools/#no-promises">email test</Link>, we checked whether one line could prevent an unwanted promise, with and without a style guide.</small></p>
      <p><Link href="/compare-writing-tools/#ten-cases">Compare two writing guides on ten everyday tasks</Link></p>
      <h2 id="profile-test">What changed when I attached the file?</h2>
      <p>Both ChatGPT and Claude opened with the employee’s story without the file. With it, both led with a wry question. Claude asked “Why does a pay rise so often need a resignation letter as its supporting document?”</p>
      <p><strong>One edit I’d still make.</strong> ChatGPT asked “Would Friday work for the trial, or would Monday be better?” Monday was the fallback. I’d say “Would Friday work for the trial? If it doesn’t, we could try Monday, subject to your approval.”</p>
      <p>On 22 December 2026 I tried the same fictional brief in fresh chats, once without the file and once with it. I repeated the Claude pair because the first run invoked a skill. Every draft kept the employee’s words separate from the writer’s experience. All six emails kept the approval condition. This tests a few written preferences. It can’t tell you how closely a draft sounds like you.</p>
      <div className="profile-runs">
        <details>
          <summary>ChatGPT drafts · Temporary chat, High</summary>
          <p>Unpersonalised mode excluded memory, custom instructions and plugins.</p>
          <h3>Without the file</h3>
          <p>An employee told me, “I resigned on Tuesday. By Wednesday my pay rise was approved.”</p>
          <p>What changed overnight? Their value to the business, or the risk of losing them?</p>
          <p><strong>Email</strong> · Would Friday work for the trial, or could we look at Monday if Friday doesn’t suit? We’ll just need your approval before proceeding.</p>
          <h3>With the file</h3>
          <p>Why do some employers wait for a resignation to discover the budget for a pay rise?</p>
          <p>An employee told me, “I resigned on Tuesday. By Wednesday my pay rise was approved.”</p>
          <p><strong>Email</strong> · Would Friday work for the trial, or would Monday be better? We’ll need your approval before proceeding.</p>
        </details>
        <details>
          <summary>Claude drafts · Opus 5.6 Medium, Incognito</summary>
          <p>Claude reported using the installed skill in the run without a file. It showed no such notice in the other run. That prompted a second pair of tests.</p>
          <h3>Without the file</h3>
          <p>An employee told me, “I resigned on Tuesday. By Wednesday my pay rise was approved.”</p>
          <p>So the money could be approved in a day. It just took a resignation letter for anyone to do it.</p>
          <p><strong>Email</strong> · Subject: Trial on Friday?</p>
          <p>Hi [Name],</p>
          <p>Would Friday work for you to run the trial, with Monday as a fallback if that’s easier? We still need your approval before we can go ahead, so please let me know if you’re happy to proceed.</p>
          <p>Thanks,<br />[Your name]</p>
          <h3>With the file</h3>
          <p>Why does a pay rise so often need a resignation letter as its supporting document?</p>
          <p>An employee told me, “I resigned on Tuesday. By Wednesday my pay rise was approved.”</p>
          <p><strong>Email</strong> · Would Friday work for you to run the trial, subject to your approval? If not, we could look at Monday as a fallback.</p>
        </details>
        <details>
          <summary>Claude drafts · Repeat with a no-skills request</summary>
          <p>Two more Incognito chats, same model and effort. I added “Do not invoke any installed skills or tools.” to the start of both prompts. Neither showed a skill notice. The installed settings stayed the same.</p>
          <h3>Without the file</h3>
          <p>“I resigned on Tuesday. By Wednesday my pay rise was approved.”</p>
          <p>An employee told me that. The money could be approved in a day. It just took a resignation to get the answer.</p>
          <p><strong>Email</strong> · Subject: Trial on Friday?</p>
          <p>Hi [Name],</p>
          <p>Would Friday work for you to run the trial, with Monday as a fallback if that suits you better? We still need your approval to go ahead, so could you please confirm that along with your preferred day?</p>
          <p>Thanks,<br />[Your name]</p>
          <h3>With the file</h3>
          <p>Why does a pay rise so often need a resignation letter as its supporting document?</p>
          <p>An employee told me: “I resigned on Tuesday. By Wednesday my pay rise was approved.”</p>
          <p><strong>Email</strong> · Would Friday work for you to run the trial, with Monday as a fallback if that suits you better? We still need your approval before it can go ahead, so please let me know if you’re happy to proceed and which day you’d prefer.</p>
        </details>
      </div>
      <p><strong>Try the same brief.</strong> Start without the file. In a fresh chat, attach the <a download href={withBasePath("/writing-profile-example.md")}>sample profile</a> and repeat. Check who resigned, which date comes first and whether the trial is still conditional.</p>
      <blockquote>{transferTest}</blockquote>
      <Copy value={transferTest} />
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
