export function getTodayLocalDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(dateString: string, days: number): string {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function diffInDays(from: string, to: string): number {
  const fromDate = new Date(`${from}T00:00:00`).getTime();
  const toDate = new Date(`${to}T00:00:00`).getTime();
  return Math.floor((toDate - fromDate) / (1000 * 60 * 60 * 24));
}

export function isBefore(a: string, b: string): boolean {
  return new Date(`${a}T00:00:00`).getTime() < new Date(`${b}T00:00:00`).getTime();
}

export function isAfter(a: string, b: string): boolean {
  return new Date(`${a}T00:00:00`).getTime() > new Date(`${b}T00:00:00`).getTime();
}

export function formatHumanDate(dateString: string): string {
  const date = new Date(`${dateString}T00:00:00`);
  return date.toLocaleDateString("uk-UA", { day: "2-digit", month: "2-digit", year: "numeric" });
}
