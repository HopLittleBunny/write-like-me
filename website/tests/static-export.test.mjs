import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("exports the homepage, tester guide and both release packages", async () => {
  const [home, guide] = await Promise.all([
    readFile(new URL("../out/index.html", import.meta.url), "utf8"),
    readFile(new URL("../out/test/index.html", import.meta.url), "utf8"),
  ]);

  assert.match(home, /replace any prefilled question/);
  assert.match(home, /id="pricing"/);
  assert.ok(home.includes('href="https://github.com/HopLittleBunny/write-like-me">HopLittleBunny/write-like-me</a>'));
  assert.match(home, /no subscription, per-message fee or usage markup/);
  assert.match(home, /Your thoughts/);
  assert.match(home, /Your voice/);
  assert.match(home, /Finish my thought/);
  const firstTry = home.split('class="mobile-start"')[1]?.split("</div>")[0];
  assert.ok(firstTry?.includes('href="https://chatgpt.com/plugins/plugins_6a69d210819081919ced6e297b365bb5"'));
  assert.match(firstTry, /Connect.*Try in chat.*send.*Friday/);
  assert.match(home, /aria-label="Start writing"/);
  assert.match(home, /aria-haspopup="dialog">Use my profile/);
  assert.match(home, /Open source/);
  assert.match(home, /Download Claude Skill/);
  assert.match(home, /Download Agent Skill/);
  assert.match(home, /Download OpenAI Plugin/);
  assert.match(guide, /Two-minute quick start/);
  assert.match(guide, /id="reuse-rule"/);
  assert.match(guide, /id="fresh-chat"/);
  assert.match(guide, /Could you review the proposal next week/);
  assert.match(guide, /paste the rule you approved/);
  assert.match(guide, /Replace any prefilled prompt/);
  assert.match(guide, /Leave out dates, names and meeting details/);
  assert.match(guide, /Share anonymous feedback/);

  for (const page of [home, guide]) {
    assert.match(page, /Connect and sign in if asked/);
    for (const format of ["claude-skill", "openai-plugin"]) {
      assert.ok(page.includes("write-like-me-" + format + "-1.0.0-rc.38.zip"));
    }
  }

  await Promise.all([
    access(
      new URL(
        "../out/downloads/write-like-me-claude-skill-1.0.0-rc.38.zip",
        import.meta.url,
      ),
    ),
    access(
      new URL(
        "../out/downloads/write-like-me-openai-plugin-1.0.0-rc.38.zip",
        import.meta.url,
      ),
    ),
  ]);
});

test("points the static feedback form at the existing anonymous backend", async () => {
  const form = await readFile(
    new URL("../app/test/FeedbackForm.tsx", import.meta.url),
    "utf8",
  );
  const paths = await readFile(
    new URL("../app/lib/paths.ts", import.meta.url),
    "utf8",
  );

  assert.match(form, /feedbackEndpoint/);
  assert.match(paths, /NEXT_PUBLIC_FEEDBACK_ENDPOINT/);
  assert.doesNotMatch(form, /name="email"|name="name"/);
});

test("uses the public GitHub Pages identity rather than the retired beta host", async () => {
  const homepage = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
  assert.match(homepage, /Write Like Me by HopLittleBunny/);
  assert.doesNotMatch(homepage, /write-like-me-beta\.amitt7274\.chatgpt\.site/);
});

test("publishes the policy linked by the plugin", async () => {
  const manifest = JSON.parse(await readFile(new URL("../../.codex-plugin/plugin.json", import.meta.url), "utf8"));
  const privacy = await readFile(new URL("../out/privacy/index.html", import.meta.url), "utf8");
  assert.equal(manifest.interface.privacyPolicyURL, "https://hoplittlebunny.github.io/write-like-me/privacy/");
  assert.match(privacy, /Who receives data and how long it is kept/);
  assert.match(privacy, /Optional website feedback/);
});

test("all sitemap paths have distinct canonical URLs and the guide needs no JavaScript to read", async () => {
  const load = file => readFile(new URL("../out/" + file, import.meta.url), "utf8");
  const map = await load("sitemap.xml");
  const root = "https://hoplittlebunny.github.io/write-like-me/";
  for (const path of ["", "test/", "privacy/", "write-in-my-voice/", "compare-writing-tools/"]) {
    const page = await load(path + "index.html");
    assert.ok(map.includes("<loc>" + root + path + "</loc>"));
    const descriptions = [...page.matchAll(/<meta name="description" content="([^"]*)"/g)];
    assert.equal(descriptions.length, 1, path);
    const length = descriptions[0][1].trim().length;
    assert.ok(length >= 25 && length <= 160, path + " description length " + length);
    assert.ok(page.includes('rel="canonical" href="' + root + path + '"'));
    assert.ok(page.includes('property="og:url" content="' + root + path + '"'));
  }
  const guide = await load("write-in-my-voice/index.html");
  assert.match(guide.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ""), /My approved LinkedIn preference/);
});

test("the portable writing example is available with its manual transfer boundaries", async () => {
  const read = file => readFile(new URL("../out/" + file, import.meta.url), "utf8");
  const guide = await read("write-in-my-voice/index.html");
  assert.match(guide, /id="portable-profile"/);
  assert.match(guide, /id="profile-rule"/);
  assert.match(guide, /Find habits in a writing sample/);
  assert.match(guide, /Download voice.md/);
  assert.match(guide, /id="profile-preview"/);
  const intro = guide.split("<h1>")[1].split('id="voice-prompt"')[0];
  assert.match(intro, /reusable writing style file/);
  assert.match(intro, /href="[^"]*writing-profile-example\.md"/);
  assert.match(intro, /href="#portable-profile"/);
  assert.match(guide, /writing-profile-example\.md/);
  assert.match(guide, /There is no automatic sync/);
  const sample = await read("writing-profile-example.md");
  assert.match(sample, /Fictional example/);
  assert.match(sample, /Client emails/);
  assert.match(sample, /Ask me before keeping/);
});

test("the ChatGPT quick start identifies the public plugin and works without a personal sample", async () => {
  const html = await readFile(new URL("../out/test/index.html", import.meta.url), "utf8");
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.match(visible, /Write Like Me — Voice Pattern/);
  assert.match(visible, /Amit Sharma/);
  assert.match(visible, /Friday might work/);
  const quick = visible.split('id="quick-start"')[1].split('id="reuse-rule"')[0];
  const link = quick.indexOf("plugins_6a69d210819081919ced6e297b365bb5");
  assert.ok(quick.includes("Copy") && link > quick.indexOf("Copy"));
  assert.match(quick, /Try your own/);
  assert.match(quick, /nothing is booked/i);
  assert.match(visible, /plugins_6a69d210819081919ced6e297b365bb5/);
  assert.doesNotMatch(visible, /\[Add your notes\]/);
});

test("voice builder exposes a usable example, official listing and comparison without JavaScript", async () => {
  const raw = await readFile(new URL("../out/write-in-my-voice/index.html", import.meta.url), "utf8");
  const visible = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.ok(visible.includes('id="voice-prompt"'));
  assert.ok(visible.includes("Use my sample for style only"));
  assert.ok(visible.includes("Write Like Me — Voice Pattern"));
  assert.ok(visible.includes("ChatGPT Projects"));
  assert.ok(visible.includes("plugins_6a69d210819081919ced6e297b365bb5"));
});

test("readers can reproduce the profile test and see the controls without JavaScript", async () => {
  const raw = await readFile(new URL("../out/write-in-my-voice/index.html", import.meta.url), "utf8");
  const html = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.ok(html.includes('id="profile-test"'));
  assert.ok(html.includes('id="approved-edits"'));
  assert.ok(html.includes("Keep the greeting") && html.includes("only for client emails"));
  assert.ok(html.includes("compare-writing-tools/#no-promises"));
  assert.ok(html.includes("Monday is a fallback"));
  assert.ok(html.includes("installed skill"));
  assert.ok(html.includes("Do not invoke any installed skills or tools."));
  assert.equal((html.match(/<summary>[^<]*drafts/g) || []).length, 3);
});

test("the homepage offers a writing sample before requiring a download", async () => {
  const raw = await readFile(new URL("../out/index.html", import.meta.url), "utf8");
  const visible = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.match(visible, /ChatGPT plugin/);
  assert.match(visible, /href="[^"]*write-in-my-voice\/#voice-prompt"/);
  assert.match(visible, /href="[^"]*write-in-my-voice\/#profile-test"/);
  assert.doesNotMatch(visible, /Install the right ZIP/);
});

test("the email example preserves both the request and the budget uncertainty", async () => {
  const read = async path => (await readFile(new URL("../out/" + path + "index.html", import.meta.url), "utf8")).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const example = await read("write-in-my-voice/");
  assert.match(example, /id="email-rewrite"/);
  assert.match(example, /Any chance we could move Friday’s review to Monday\?/);
  assert.match(example, /I’m not sure yet if Finance/);
  assert.match(example, /Finance hasn’t approved the budget\.”/);
  assert.match(await read(""), /Write Like Me rc\.38 is live/);
});

test("the free email comparison links the two-turn test separately from the setup quote", async () => {
  const html = (await readFile(new URL("../out/compare-writing-tools/index.html", import.meta.url), "utf8")).split("</main>")[0];
  assert.match(html, /id="free-email"/);
  assert.match(html, /href="https:\/\/hoplittlebunny\.github\.io\/#writing-test"/);
  assert.match(html, /id="paste-examples"/);
});

test("the promise check separates the pasted guide from the installed plugin", async () => {
  const html = (await readFile(new URL("../out/compare-writing-tools/index.html", import.meta.url), "utf8")).split("</main>")[0];
  assert.ok(html.includes('id="no-promises"'));
  assert.ok(html.includes("email-promises.txt") && html.includes("without plugins"));
  const log = await readFile(new URL("../out/email-promises.txt", import.meta.url), "utf8");
  assert.ok(html.includes("rule on its own") && html.includes("rule-only.txt"));
  const control = await readFile(new URL("../out/rule-only.txt", import.meta.url), "utf8");
  const replies = control.split(/^Run \d+ · Rule only\n/m).slice(1);
  assert.equal(replies.length, 5);
  for (const run of replies) {
    const lines = run.trim().split("\n");
    assert.equal(lines.length, 2);
    assert.match(lines[1], /not sure.*Finance/);
    assert.doesNotMatch(lines[1], /I[’']ll|I will|keep you posted/i);
  }
  const rows = log.split(/^Run \d+ · /m).slice(1);
  for (const [group, promises] of [["Brief only",5], ["Sample guide",3], ["Guide plus rule",0]]) {
    const trials = rows.filter(row => row.startsWith(group));
    assert.equal(trials.length, 5);
    assert.equal(trials.filter(row => row.includes("I’ll")).length, promises);
  }
});

test("email comparison links to the exported evidence under the deployment path", async () => {
  const html = await readFile(new URL("../out/compare-writing-tools/index.html", import.meta.url), "utf8");
  const base = process.env.GITHUB_PAGES === "true" ? "/write-like-me" : (process.env.NEXT_PUBLIC_BASE_PATH ?? "");
  for (const name of ["three-emails.txt", "blind-comparison.txt"]) {
    assert.ok(html.includes(`href="${base}/${name}"`));
    await access(new URL("../out/" + name, import.meta.url));
  }
});

test("both downloadable voice profiles match the published experiment", async () => {
  const read = file => readFile(new URL("../out/" + file, import.meta.url), "utf8");
  const html = await read("compare-writing-tools/index.html");
  const evidence = await read("three-emails.txt");
  const base = process.env.GITHUB_PAGES === "true" ? "/write-like-me" : (process.env.NEXT_PUBLIC_BASE_PATH ?? "");
  for (const name of ["jo-write-like-me.md", "jo-plain-chatgpt.md"]) {
    assert.ok(html.includes(`href="${base}/${name}"`));
    const profile = (await read(name)).trim();
    assert.ok(profile.startsWith("# Jo’s email writing profile") && evidence.includes(profile));
  }
});

test("a sample suggests only fixed style rules, never names or promises from the text", async () => {
  const { observations } = await import("../app/write-in-my-voice/observations.mjs");
  assert.deepEqual(observations("   "), []);
  assert.deepEqual(observations("https://example.org/?mail=yes"), []);
  assert.deepEqual(observations("The package arrived."), []);
  const rows = observations("Could Sam run the trial on Tuesday?\n\nI’ll pay £200 if it’s ready.");
  assert.equal(rows.length, 3);
  assert.match(rows[0].rule, /question/i);
  assert.match(rows[1].evidence, /2 contractions/);
  assert.match(rows[2].evidence, /2 short paragraphs/);
  assert.doesNotMatch(JSON.stringify(rows), /\bSam\b|Tuesday|£200|pay/i);
  assert.equal(observations("I didn't know. What's next?").some(r => /open/i.test(r.rule)), false);
  assert.equal(observations("It’s ready. I’m ready.").length, 1);
  assert.equal(observations("Ready?").length, 0);
});

test("the one-word example and its next step are in the static comparison", async () => {
  const page = (await readFile(new URL("../out/compare-writing-tools/index.html", import.meta.url), "utf8")).split("</main>")[0];
  assert.match(page, /id="one-word"/);
  assert.equal(page.match(/name="promise"/g)?.length, 2);
  for (const word of ["can", "will"]) assert.ok(page.includes("<mark>" + word + "</mark>"));
  assert.ok(page.includes('href="#keep-a-promise"') && page.includes('id="keep-a-promise"'));
});

test("returning writers can reopen scoped rules without guessing the audience", async () => {
  const { readProfile } = await import("../app/write-in-my-voice/profile.mjs");
  const head = "# My writing preferences\n\n";
  const email = "## Client emails\nAsk first.";
  const post = "## LinkedIn posts\nUse dialogue.";
  assert.deepEqual(readProfile(head + email + "\n\n" + post), { email: "Ask first.", post: "Use dialogue." });
  assert.deepEqual(readProfile((head + post).replaceAll("\n","\r\n")), { email: "", post: "Use dialogue." });
  for (const bad of [email, head, head + email + "\n" + email, head + "## Unknown\nHello", head + post + "x".repeat(800)]) {
    assert.equal(readProfile(bad), null);
  }
});
