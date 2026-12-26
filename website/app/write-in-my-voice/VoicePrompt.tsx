"use client";

import { useState } from "react";
import { Copy } from "../components/Opening";

const example = {
  sample: "I wonder how many meetings we’d have if the organiser had to write the minutes. :)",
  notes: "Why does it sometimes take a resignation to get a pay rise? I’m observing what happens to employees. I haven’t resigned.",
  format: "a LinkedIn opening",
};

export default function VoicePrompt() {
  const [brief, setBrief] = useState(example);
  const { sample, notes, format } = brief;
  const prompt = [
    sample.trim() && "Use my sample for style only. Don’t borrow facts from it.\n“" + sample.trim() + "”",
    "My notes — " + (notes.trim() || "[add my notes here]"),
    "Write " + format + " in my voice. Keep who did what and any uncertainty intact. Preserve existing promises and add no new commitments." +
      (sample.trim() ? "" : " Ask two short questions about my style before drafting."),
  ].filter(Boolean).join("\n\n");

  return (
    <section className="voice-builder" aria-labelledby="voice-prompt">
      <h2 id="voice-prompt">Build a prompt in your own voice</h2>
      <p>Try the fictional example or replace it with your own words. The preview updates on this page. In chat, keep Write Like Me selected and replace any prefilled question with your prompt.</p>
      <details>
        <summary>Edit the sample, notes or format</summary>
        <label>Write a
          <select value={format} onChange={e => setBrief({ ...brief, format: e.target.value })}>
            <option value="a LinkedIn opening">LinkedIn opening</option>
            <option value="a short work email">Short work email</option>
            <option value="a reply to a colleague">Reply to a colleague</option>
          </select>
        </label>
        <label>Writing sample for tone (optional)
          <textarea autoComplete="off" rows={3} value={sample} placeholder="Leave blank for two style questions" onChange={e => setBrief({ ...brief, sample: e.target.value })} />
        </label>
        <label>What you want to say
          <textarea autoComplete="off" rows={4} value={notes} onChange={e => setBrief({ ...brief, notes: e.target.value })} />
        </label>
        <button type="button" onClick={() => setBrief(example)}>Restore example</button>
      </details>
      <blockquote>{prompt}</blockquote>
      {notes.trim() ? <Copy key={prompt} value={prompt} /> : <p role="status">Add your notes before copying.</p>}
    </section>
  );
}
