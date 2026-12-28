"use client";

import { useState } from "react";
import { Copy } from "../components/Opening";
import { observations } from "./observations.mjs";

const example = "Could we move our call to Friday?\n\nI’m around in the afternoon if that’s easier.";

export default function VoiceFile() {
  const [email, setEmail] = useState("");
  const [post, setPost] = useState("");
  const [sample, setSample] = useState("");
  const [forEmail, setForEmail] = useState(true);
  const [testKind, setTestKind] = useState("email");
  const suggestions = observations(sample);
  const rules = forEmail ? email : post;
  const sections = [
    email.trim() && "## Client emails\n" + email.trim(),
    post.trim() && "## LinkedIn posts\n" + post.trim(),
  ].filter(Boolean);
  const file = sections.length ? "# My writing preferences\n\n" + sections.join("\n\n") + "\n" : "";

  const kind = email.trim() && post.trim() ? testKind : email.trim() ? "email" : "post";
  const isEmail = kind === "email";
  const task = isEmail
    ? "Write a two-sentence client email asking if they can review a proposal next week. No deadline has been agreed."
    : "Write the first two lines of a LinkedIn post about promoting a good problem solver and asking them to delegate. Keep it a general observation. Avoid implying it happened to me.";
  const next = task + "\n\nUse this writing preference for style only. Use only the facts above.\n" +
    (isEmail ? email : post).trim();

  return (
    <section className="voice-builder profile-editor" aria-labelledby="file-title">
      <h3 id="file-title">Make your own voice.md</h3>
      <p>Check a short English sample here or write your own rules below. Only the preferences in the two rule fields go into the file.</p>
      <noscript>Enable JavaScript to build a file, or edit the downloadable example below.</noscript>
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
      <details>
        <summary>Preview the file</summary>
        <pre id="profile-preview">{file || "Add a preference above to preview it here."}</pre>
      </details>
      <div className="file-actions">
        {file ? <a className="button button-dark" download="voice.md"
          href={"data:text/markdown;charset=utf-8," + encodeURIComponent(file)}>Download voice.md</a>
          : <button className="button button-dark" disabled>Download voice.md</button>}
        {file && <button type="button" onClick={() => { setEmail(""); setPost(""); setSample(""); }}>{sample ? "Clear sample and rules" : "Clear both fields"}</button>}
      </div>
      {file && <div id="try-next">
        <h4>Try your rule on a new topic</h4>
        {email.trim() && post.trim() && <label>Which rules should travel?
          <select id="next-kind" value={kind} onChange={event => setTestKind(event.target.value)}>
            <option value="email">Client emails only</option>
            <option value="post">LinkedIn posts only</option>
          </select>
        </label>}
        <p>Check the text below. Only your {isEmail ? "email" : "LinkedIn"} rules go with this example. Remove private details before copying.</p>
        <pre id="next-text">{next}</pre>
        <div className="next-links">
          <Copy key={next} value={next} label="Copy for a new chat" sourceId="next-text" />
          <a href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5" target="_blank" rel="noopener noreferrer">Open Write Like Me ↗</a>
        </div>
        <p>Choose “Try in chat”. Replace only the starter text. Check that Write Like Me is still selected before sending. {isEmail ? "Did the draft ask for a review without inventing a deadline?" : "Did the opening make the point without inventing a promotion for you?"}</p>
      </div>}
      <p>Prefer a file? Attach voice.md to a new chat in ChatGPT or Claude. Try the same brief in both and <a href="#profile-test">compare the drafts</a>. Check the facts as well as the tone.</p>
    </section>
  );
}
