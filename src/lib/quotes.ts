import { QUOTES } from "../constants/quotes";

export function getQuoteForDate(date: string): string {
  let hash = 0;
  for (let i = 0; i < date.length; i += 1) {
    hash = (hash * 31 + date.charCodeAt(i)) >>> 0;
  }
  return QUOTES[hash % QUOTES.length];
}
