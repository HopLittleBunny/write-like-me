"use client";
import Link from "next/link";
import { useState, useRef } from "react";

const chat =
  "https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5";
const examples = [
  [
    "Wry",
    "I wonder if the most important document to carry into a salary negotiation is a resignation letter.",
  ],
  [
    "Direct",
    "If someone deserves a pay rise, why wait until they resign to offer it?",
  ],
  [
    "Warm",
    "Wouldn’t it be lovely to hear how much we’re valued a little before we hand in our notice?",
  ],
];
const starters = [
  [
    "Write for me",
    "Turn my notes into a draft in my voice. Ask who it’s for and use my writing samples if available. Here are my thoughts…",
  ],
  [
    "Rewrite like me",
    "Rewrite this draft in my voice. Keep the facts, my point of view and any uncertainty intact. Preserve my commitments without adding any. Here’s my draft…",
  ],
  [
    "Finish my thought",
    "Continue from my opening in the same voice and rhythm. Ask about anything you would have to invent. Here’s my opening…",
  ],
];
export function Copy({ value, sourceId, label = "Copy" }: { value: string; sourceId?: string; label?: string }) {
  const [status, set] = useState(label);
  return (
    <button
      className="inkCopy"
      onClick={async ({ currentTarget }) => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied ✓");
        } catch {
          if (!currentTarget.isConnected || currentTarget.closest("dialog:not([open])")) return;
          const source = sourceId ? document.getElementById(sourceId) : currentTarget.previousElementSibling;
          const selection = window.getSelection();
          if (source?.textContent === value) selection?.selectAllChildren(source);
          set(selection?.toString() === value ? "Selected. Use Copy." : "Select the text to copy");
        }
        setTimeout(() => set(label), 2500);
      }}
      aria-live="polite"
    >
      {status}
    </button>
  );
}
export default function Opening({ download }: { download: string }) {
  const [voice, setVoice] = useState(0),
    [mode, setMode] = useState<number | "sample" | "reuse">(0),
    [attempt, setAttempt] = useState(0);
  const sample = mode === "sample";
  const reuse = mode === "reuse";
  const [title, prompt] = sample
    ? [
        `Try a ${examples[voice][0].toLowerCase()} opening`,
        `Use this line for tone only: “${examples[voice][1]}” My notes: We promote our best problem solver, then ask them to delegate. Write two lines for LinkedIn. Use only facts from my notes. Don’t add numbers, timeframes, events or personal experience.`,
      ]
    : reuse
      ? [
          "Use my writing profile",
          "Ask for my profile if missing. Ask what I’m writing and for whom, then wait. Use only that audience’s style rules. Take facts and commitments from my new notes.",
        ]
      : starters[mode];
  const ref = useRef<HTMLDialogElement>(null);
  function openStarter(nextMode: typeof mode) {
    setMode(nextMode);
    // Each opening owns its text selection and clipboard feedback, even on a quick retry.
    setAttempt(n => n + 1);
    ref.current?.showModal();
  }
  return (
    <div className="ink">
      <header className="mast">
        <a className="identity" href="#">
          <i>W</i> Write Like Me
        </a>
        <nav>
          <a href="#how-it-works">How it works</a>
          <a href="#examples">Examples</a>
          <a href="https://github.com/HopLittleBunny/write-like-me">
            GitHub ↗
          </a>
        </nav>
        <a className="launch" href={chat}>
          Open in ChatGPT ↗
        </a>
        <details>
          <summary aria-label="Menu">☰</summary>
          <nav
            onClick={(e) =>
              e.currentTarget.closest("details")?.removeAttribute("open")
            }
          >
            <a href="#how-it-works">How it works</a>
            <a href="#examples">Examples</a>
            <a href="#downloads">Downloads</a>
            <a href="#gemini">Gemini pilot</a>
            <a href="https://github.com/HopLittleBunny/write-like-me">
              GitHub ↗
            </a>
          </nav>
        </details>
      </header>
      <div className="leadGrid">
        <div className="titleBlock">
          <div className="eyeline">Free ChatGPT plugin · Claude skill</div>
          <h1>
            Your thoughts.
            <br />
            <em>Your voice.</em>
            <svg aria-hidden="true" viewBox="0 0 600 80">
              <path
                d="M3 50 C200 15 420 24 482 49 S615 52 590 19 S455 26 429 77"
                fill="none"
                stroke="#e02918"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </h1>
          <p>
            Turn rough notes into LinkedIn posts and emails in your own writing style.
          </p>
          <div className="mobile-start">
            <a className="launch" href={chat}>Try an email in ChatGPT ↗</a>
            Connect if asked. Tap “Try in chat” and send the Friday delivery example.
          </div>
          <nav className="voiceLinks" aria-label="Start writing">
            <Link href="/test/#quick-start">Email guide</Link>
            <Link href="/write-in-my-voice/#portable-profile">Create a profile</Link>
            <button aria-haspopup="dialog" onClick={() => openStarter("reuse")}>Use my profile</button>
          </nav>
        </div>
        <section id="examples" className="sheet" aria-label="Writing examples">
          <div className="eyeline">Try an example</div>
          <small>Rough thought</small>
          <div className="thought">
            Why do pay rises come after resignations?
          </div>
          <small>Same thought, different voices</small>
          <div className="choices">
            {examples.map(([tone], i) => (
              <button
                key={tone}
                aria-pressed={i === voice}
                onClick={() => setVoice(i)}
              >
                {tone}
              </button>
            ))}
          </div>
          <p id="opening-example" aria-live="polite">
            {voice === 0 ? (
              <>
                I wonder if the most important document to carry into a salary
                negotiation is a <u>resignation letter.</u>
              </>
            ) : (
              examples[voice][1]
            )}
          </p>
          <div className="toneActions">
            <button
              aria-haspopup="dialog"
              onClick={() => openStarter("sample")}
            >
              Try this tone →
            </button>
            <Copy key={voice} value={examples[voice][1]} sourceId="opening-example" />
          </div>
        </section>
        <div className="start">
          <a className="launch" href={chat}>
            Open in ChatGPT ↗
          </a>
          <a href={download} download>
            Get it for Claude ↓
          </a>
          <small>Free and open source</small>
        </div>
      </div>
      <div className="paths">
        {starters.map(([name], i) => (
          <button
            key={name}
            onClick={() => openStarter(i)}
          >
            <span>0{i + 1}</span>
            {name} →
          </button>
        ))}
      </div>
      <dialog className="promptBox" ref={ref} aria-labelledby="starter">
        <form method="dialog">
          <button aria-label="Close">×</button>
        </form>
        <h2 id="starter">{title}</h2>
        {reuse ? (
          <>Connect if asked. Tap “Try in chat”. Keep Write Like Me selected and replace the starter. Attach your file or paste your rules before sending. <Link href="/write-in-my-voice/#file-title">Open voice.md to share just one style</Link>.</>
        ) : (
          <>
            Copy the prompt. Connect and sign in if asked. Choose “Try in chat” and replace any prefilled question. Select Write Like Me again if it disappears.{" "}
            {sample ? "Check that the post uses only the facts in the notes." : "Add your text before sending."}
          </>
        )}
        <p id="starter-text" key={attempt}>{prompt}</p>
        <div className="promptActions">
          <Copy key={attempt} value={prompt} sourceId="starter-text" />
          <a className="launch" href={chat}>
            Open in ChatGPT ↗
          </a>
        </div>
      </dialog>
    </div>
  );
}
