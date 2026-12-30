// Accept only this editor’s two named audiences. Never infer the scope of unknown rules.
export function readProfile(text) {
  const [title, ...sections] = text.replace(/\r\n/g, "\n").trim().split(/^## /m);
  if (title.trim() !== "# My writing preferences" || !sections.length) return null;
  const rules = { email: "", post: "" };
  for (const section of sections) {
    const [label, ...lines] = section.split("\n");
    const key = label === "Client emails" ? "email" : label === "LinkedIn posts" ? "post" : null;
    const value = lines.join("\n").trim();
    if (!key || rules[key] || !value || value.length > 800 || value.includes("\0")) return null;
    rules[key] = value;
  }
  return rules;
}
