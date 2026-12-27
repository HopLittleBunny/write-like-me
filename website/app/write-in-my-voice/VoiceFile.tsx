"use client";

import { useState } from "react";
import { observations } from "./observations.mjs";

const example = "Could we move our call to Friday?\n\nI’m around in the afternoon if that’s easier.";

export default function VoiceFile() {
  const [email, setEmail] = useState("");
  const [post, setPost] = useState("");
  const [sample, setSample] = useState("");
  const [forEmail, setForEmail] = useState(true);
  const suggestions = observations(sample);
  const rules = forEmail ? email : post;
  const sections = [
    email.trim() && "## Client emails\n" + email.trim(),
    post.trim() && "## LinkedIn posts\n" + post.trim(),
  ].filter(Boolean);
  const file = sections.length ? "# My writing preferences\n\n" + sections.join("\n\n") + "\n" : "";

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
      <p>Attach the file to a new chat in ChatGPT or Claude. Try the same brief in both and <a href="#profile-test">compare the drafts</a>. Check the facts as well as the tone.</p>
    </section>
  );
}
