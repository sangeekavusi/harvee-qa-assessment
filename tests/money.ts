// Reads "$29.99" or "Item total: $39.98" as whole cents (2999, 3998).
// Cents avoid decimal rounding errors such as 0.1 + 0.2 = 0.30000000000000004.
export function toCents(text: string): number {
  const match = text.match(/\$(\d+)\.(\d{2})$/);
  if (!match) throw new Error(`No price found in "${text}"`);
  return Number(match[1]) * 100 + Number(match[2]);
}
