// Toutes les formes de « frotter » doivent déconseiller le frottement.
export function rubbingProblems(input) {
  const text = String(input);
  const bad = [];
  for (const sentence of text.split(/(?<=[.!?;\n])|['"<>]|,\s*(?=(?:mais|puis|ou|et)\b)|\s+(?:mais|puis)\s+/i)) {
    if (!/frott/i.test(sentence)) continue;
    const rest = sentence
      .replace(/\b(?:ne|n['’])\s*frott(?:e|es|ez|er)\s+(?:pas|jamais)\b/gi, '')
      .replace(/\b(?:sans|évite(?:r|z)?\s+de|au lieu de)\s+frotter\b/gi, '')
      .replace(/\bGommages et frottements\b/gi, '')
      .replace(/\bFrotter\s+peut\s+(?:déclencher|irriter|aggraver|abîmer)\b/gi, '')
      .replace(/\b(?:les\s+)?frottements\s+peuvent\s+(?:déclencher|irriter|aggraver|abîmer)\b/gi, '');
    if (/frott/i.test(rest)) bad.push(sentence.trim().slice(0, 180));
  }
  return bad;
}
