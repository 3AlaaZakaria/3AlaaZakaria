export function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function startOfMonth(d = new Date()): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export function endOfMonth(d = new Date()): Date {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

export function startOfPrevMonth(d = new Date()): Date {
  return new Date(d.getFullYear(), d.getMonth() - 1, 1);
}

export function endOfPrevMonth(d = new Date()): Date {
  return new Date(d.getFullYear(), d.getMonth(), 0);
}

export function formatLongDate(iso: string): string {
  return fromIsoDate(iso).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function formatMonthLabel(d = new Date()): string {
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

export function dayLabelShort(iso: string): string {
  const d = fromIsoDate(iso);
  return String(d.getDate());
}

export function eachDayInRange(fromIso: string, toIso: string): string[] {
  const out: string[] = [];
  const start = fromIsoDate(fromIso);
  const end = fromIsoDate(toIso);
  const cur = new Date(start);
  while (cur <= end) {
    out.push(toIsoDate(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return out;
}
