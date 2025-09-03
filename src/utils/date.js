import { startOfDay, isSameDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isWithinInterval, format } from 'date-fns';

export const fmtDate = (d) => format(new Date(d), 'EEE, dd MMM');

export function isToday(date) {
  return isSameDay(new Date(date), new Date());
}

export function isInThisWeek(date) {
  const now = new Date();
  const start = startOfWeek(now, { weekStartsOn: 1 });
  const end = endOfWeek(now, { weekStartsOn: 1 });
  return isWithinInterval(new Date(date), { start, end });
}

export function isInThisMonth(date) {
  const now = new Date();
  const start = startOfMonth(now);
  const end = endOfMonth(now);
  return isWithinInterval(new Date(date), { start, end });
}
