export const MAX_LENGTH = 200;
export const MAX_LINES = 10;

/** Each line becomes its own sound. */
export function toLines(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function findProblem(lines) {
  if (lines.length === 0) return 'Type something to hear first.';

  if (lines.length > MAX_LINES) {
    return `That is ${lines.length} lines. You can create up to ${MAX_LINES} sounds at once.`;
  }

  const tooLong = lines.findIndex((line) => line.length > MAX_LENGTH);

  if (tooLong !== -1) {
    const where = lines.length > 1 ? `Line ${tooLong + 1}` : 'Your text';
    return `${where} is ${lines[tooLong].length} characters. The limit is ${MAX_LENGTH}; split it over several lines.`;
  }

  return null;
}
