import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("exports the homepage, tester guide and both release packages", async () => {
  const [home, guide] = await Promise.all([
    readFile(new URL("../out/index.html", import.meta.url), "utf8"),
    readFile(new URL("../out/test/index.html", import.meta.url), "utf8"),
  ]);

  assert.match(home, /Your thoughts/);
  assert.match(home, /Your voice/);
  assert.match(home, /Finish my thought/);
  assert.match(home, /Open source/);
  assert.match(home, /Download Claude Skill/);
  assert.match(home, /Download Agent Skill/);
  assert.match(home, /Download OpenAI Plugin/);
  assert.match(guide, /Two-minute quick start/);
  assert.match(guide, /Share anonymous feedback/);

  for (const page of [home, guide]) {
    for (const format of ["claude-skill", "openai-plugin"]) {
      assert.ok(page.includes("write-like-me-" + format + "-1.0.0-rc.8+codex.20261217010300.zip"));
    }
  }

  await Promise.all([
    access(
      new URL(
        "../out/downloads/write-like-me-claude-skill-1.0.0-rc.8+codex.20261217010300.zip",
        import.meta.url,
      ),
    ),
    access(
      new URL(
        "../out/downloads/write-like-me-openai-plugin-1.0.0-rc.8+codex.20261217010300.zip",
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
