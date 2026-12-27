// Only return fixed suggestions and counts. The sample must stay out of the profile.
export function observations(sample) {
  const text = sample.trim();
  const rows = [];
  if (/^[^.!?\n]+\?(?:\s|$)/u.test(text) && text.split("?")[0].trim().split(/\s+/u).length >= 3) {
    rows.push({ evidence: "The opening ends in a question mark.", rule: "Open with a question when it fits." });
  }
  const count = text.match(/\b(?:[a-z]+n['’]t|(?:i|you|we|they|he|she|it|what|that|there|who)['’](?:m|re|ve|ll|d|s))\b/gi)?.length || 0;
  if (count >= 2) {
    rows.push({ evidence: `This sample uses ${count} contractions.`, rule: "Use conversational contractions." });
  }
  const paragraphs = text.split(/\n\s*\n/u);
  if (paragraphs.length >= 2 && paragraphs.every(p => {
    const words = p.trim().split(/\s+/u).length;
    return words >= 3 && words <= 25;
  })) {
    rows.push({ evidence: `This sample has ${paragraphs.length} short paragraphs of 3 to 25 words each.`, rule: "Keep paragraphs short, with a blank line between them." });
  }
  return rows;
}
