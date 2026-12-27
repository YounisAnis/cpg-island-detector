export function sequenceCopies(input) {
  const compact = text => text.replace(/[\s\u001c-\u001f\u0085]/gu, "");
  const text = input.replace(/^[\s\u001c-\u001f\u0085]+/u, "");
  if (!text.startsWith(">")) return [compact(text)];
  const copies = [];
  let chunks = null;
  for (const line of text.split(/\r\n|[\n\r\v\f\u001c-\u001e\u0085\u2028\u2029]/u)) {
    if (/^[\s\u001c-\u001f\u0085]*>/u.test(line)) {
      if (chunks !== null) copies.push(chunks.join(""));
      chunks = [];
    } else {
      chunks.push(compact(line));
    }
  }
  copies.push(chunks.join(""));
  return copies;
}

export function lengths(input) {
  return sequenceCopies(input).map(sequence => sequence.length);
}
