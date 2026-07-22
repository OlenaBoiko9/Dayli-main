export function formatTimeLabel(value?: string | null): string {
  if (!value?.trim()) return "Без часу";
  return value;
}

export function trimMultilineText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}
