"use client";

import { useState } from "react";

export default function VoiceFile() {
  const [email, setEmail] = useState("");
  const [post, setPost] = useState("");
  const sections = [
    email.trim() && "## Client emails\n" + email.trim(),
    post.trim() && "## LinkedIn posts\n" + post.trim(),
  ].filter(Boolean);
  const file = sections.length ? "# My writing preferences\n\n" + sections.join("\n\n") + "\n" : "";

  return (
    <section className="voice-builder profile-editor" aria-labelledby="file-title">
      <h3 id="file-title">Make your own voice.md</h3>
      <p>Write one habit you want to keep. Leave any unused field blank. This page formats your rules in your browser. Leave out client details and private examples.</p>
      <noscript>Enable JavaScript to build a file, or edit the downloadable example below.</noscript>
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
        {file && <button type="button" onClick={() => { setEmail(""); setPost(""); }}>Clear both fields</button>}
      </div>
      <p>Attach the file to a new chat in ChatGPT or Claude. Try the same brief in both and <a href="#profile-test">compare the drafts</a>. Check the facts as well as the tone.</p>
    </section>
  );
}
