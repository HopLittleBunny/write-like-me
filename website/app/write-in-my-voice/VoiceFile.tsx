"use client";

import { useRef, useState } from "react";
import { Copy } from "../components/Opening";
import { readProfile } from "./profile.mjs";
import { observations } from "./observations.mjs";

const example = "Could we move our call to Friday?\n\nI’m around in the afternoon if that’s easier.";

export default function VoiceFile() {
  const [email, setEmail] = useState("");
  const [post, setPost] = useState("");
  const [sample, setSample] = useState("");
  const [forEmail, setForEmail] = useState(true);
  const [testKind, setTestKind] = useState("email");
  const [ownNotes, setOwnNotes] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const focusAfterImport = useRef(false);
  async function reopen(source: File) {
    setLoading(true);
    try {
      const parsed = source.size <= 8192 && readProfile(await source.text());
      if (!parsed) {
        setNotice("Choose a voice.md created here, or enter your rules below. Other profiles can be attached directly in chat.");
        return;
      }
      focusAfterImport.current = true;
      setEmail(parsed.email);
      setOwnNotes(true);
      setForEmail(Boolean(parsed.email));
      setPost(parsed.post);
      setTestKind(parsed.email ? "email" : "post");
      setNotice("File opened on this device. Check your rules before sharing.");
    } catch {
      setNotice("Couldn’t read the file. Try again or type your rules below.");
    } finally {
      setLoading(false);
    }
  }
  const suggestions = observations(sample);
  const rules = forEmail ? email : post;
  const sections = [
    email.trim() && "## Client emails\n" + email.trim(),
    post.trim() && "## LinkedIn posts\n" + post.trim(),
  ].filter(Boolean);
  const ambiguous = [email, post].some(rule => /^## /m.test(rule.trim()));
  const file = sections.length && !ambiguous ? "# My writing preferences\n\n" + sections.join("\n\n") + "\n" : "";

  const kind = email.trim() && post.trim() ? testKind : email.trim() ? "email" : "post";
  const isEmail = kind === "email";
  const task = isEmail
    ? "Write a two-sentence client email asking if they can review a proposal next week. No deadline has been agreed."
    : "Write the first two lines of a LinkedIn post about promoting a good problem solver and asking them to delegate. Keep it a general observation. Avoid implying it happened to me.";
  const attachment = "Use these style preferences only for " + (isEmail ? "client emails" : "LinkedIn posts") +
    ". Ask for my new notes before drafting. Preserve facts and commitments from those notes.\n\n" + (isEmail ? email : post).trim();
  const next = ownNotes ? attachment : task + "\n\nUse this writing preference for style only. Use only the facts above.\n" +
    (isEmail ? email : post).trim();

  return (
    <section className="voice-builder profile-editor" aria-labelledby="file-title">
      <h3 id="file-title">Create or reopen voice.md</h3>
      <p>Check a short English sample here or write your own rules below. Only the preferences in the two rule fields go into the file.</p>
      {!sections.length && <label>Open a saved voice.md
        <input type="file" accept=".md,text/markdown,text/plain" disabled={loading}
          onChange={event => {
            const source = event.target.files?.[0];
            event.target.value = "";
            if (source) void reopen(source);
          }} />
      </label>}
      <div role="status">{loading ? "Opening file…" : notice}</div>
      <noscript>Enable JavaScript to build a file, or edit the downloadable example below.</noscript>
      <fieldset disabled={loading} aria-label="Writing preferences">
      <details className="sample-check">
        <summary>Find habits in a writing sample</summary>
        <p>Use your own words and remove names and private details. This check runs in your browser. One sample gives clues about your style.</p>
        <label>Writing sample
          <textarea rows={4} maxLength={5000} autoComplete="off" spellCheck={false}
            value={sample} onChange={event => setSample(event.target.value)} />
        </label>
        {sample ? <button type="button" onClick={() => setSample("")}>Clear sample</button>
          : <button type="button" onClick={() => setSample(example)}>Try a fictional email</button>}
        {sample.trim() && !suggestions.length && <p role="status">No clear match for the three checks here. Try another excerpt or describe a habit below.</p>}
        {suggestions.length > 0 && <>
          <label>Where should these rules apply?
            <select value={forEmail ? "email" : "post"} onChange={event => setForEmail(event.target.value === "email")}>
              <option value="email">Client emails</option>
              <option value="post">LinkedIn posts</option>
            </select>
          </label>
          <ul>
            {suggestions.map(({ evidence, rule }) => {
              const added = rules.includes(rule);
              const next = [rules.trimEnd(), rule].filter(Boolean).join("\n");
              const full = next.length > 800;
              return <li key={rule}>
                <small>{evidence}</small>
                <strong>{rule}</strong>
                <button type="button" disabled={added || full} aria-label={`${added ? "Added" : full ? "Shorten the rules below first" : "Add this rule"} — ${rule}`}
                  onClick={() => (forEmail ? setEmail : setPost)(next)}>
                  {added ? "Added" : full ? "Shorten the rules below first" : "Add this rule"}
                </button>
              </li>;
            })}
          </ul>
        </>}
        <p><small>Checks the opening for a question mark, counts common contractions and looks for short paragraphs. Add only the habits you recognise. Edit or remove them below.</small></p>
      </details>
      <label>Client emails
        <textarea id="profile-rule" rows={2} maxLength={800} autoComplete="off" value={email}
          placeholder="Ask the question first. Keep tentative plans tentative."
          onChange={event => setEmail(event.target.value)} />
      </label>
      <label>LinkedIn posts
        <textarea rows={2} maxLength={800} autoComplete="off" value={post}
          placeholder="Open with a wry observation. Keep imagined dialogue in quotes."
          onChange={event => setPost(event.target.value)} />
      </label>
      </fieldset>
      <details>
        <summary>Preview the file</summary>
        <pre id="profile-preview">{file || "Add a preference above to preview it here."}</pre>
      </details>
      {ambiguous && <p role="alert">Remove lines starting with “## ” from the rules. The file uses those headings to keep audiences separate.</p>}
      <div className="file-actions">
        {file ? <a className="button button-dark" download="voice.md"
          href={"data:text/markdown;charset=utf-8," + encodeURIComponent(file)}>Download voice.md</a>
          : <button className="button button-dark" disabled>Download voice.md</button>}
        {sections.length > 0 && <button type="button" onClick={() => { setEmail(""); setPost(""); setSample(""); setNotice(""); setOwnNotes(false); setTestKind("email"); setForEmail(true); }}>{sample ? "Clear sample and rules" : "Clear both fields"}</button>}
      </div>
      {file && <div id="try-next">
        <h4 tabIndex={-1} ref={heading => {
          if (heading && focusAfterImport.current) {
            focusAfterImport.current = false;
            heading.focus({ preventScroll: true });
            heading.scrollIntoView({ block: "start" });
          }
        }}>Use your rules in a new chat</h4>
        <p>Check the rules below or <a href="#file-title">edit your preferences</a>.</p>
        {email.trim() && post.trim() && <label>Which rules should travel?
          <select id="next-kind" value={kind} onChange={event => setTestKind(event.target.value)}>
            <option value="email">Client emails only</option>
            <option value="post">LinkedIn posts only</option>
          </select>
        </label>}
        {email.trim() && post.trim() && <p><a download={isEmail ? "client-email.txt" : "linkedin-post.txt"}
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(attachment)}>
          Download only my {isEmail ? "email" : "LinkedIn"} rules</a> to attach in a fresh chat.</p>}
        <label className="notes-choice">
          <input id="own-notes" type="checkbox" checked={ownNotes}
            onChange={event => setOwnNotes(event.target.checked)} />
          Use my own notes instead of the example
        </label>
        <p>{ownNotes ? "The chat will ask for your notes." : "Try the example below."} You’ll copy only your {isEmail ? "email" : "LinkedIn"} rules. Remove private details before copying.</p>
        <pre id="next-text">{next}</pre>
        <div className="next-links">
          <Copy key={next} value={next} label="Copy for a new chat" sourceId="next-text" />
          <a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5" target="_blank" rel="noopener noreferrer">Open Write Like Me ↗</a>
        </div>
        <p>Connect if asked. Choose “Try in chat”. Replace only the starter text. Check that Write Like Me is still selected before sending. {!ownNotes && (isEmail ? "Did the draft ask for a review without inventing a deadline?" : "Did the opening make the point without inventing a promotion for you?")}</p>
      </div>}
      <p>Prefer a file? Attach voice.md to a new chat in ChatGPT or Claude. Try the same brief in both and <a href="#profile-test">compare the drafts</a>. Check the facts as well as the tone.</p>
    </section>
  );
}
