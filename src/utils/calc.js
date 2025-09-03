import { isToday, isInThisWeek, isInThisMonth } from './date';

export function totals(expenses) {
  const sum = (arr) => arr.reduce((a, b) => a + Number(b.amount || 0), 0);
  const today = sum(expenses.filter(e => isToday(e.date)));
  const week = sum(expenses.filter(e => isInThisWeek(e.date)));
  const month = sum(expenses.filter(e => isInThisMonth(e.date)));
  return { today, week, month };
}

export function groupByDate(expenses) {
  const map = {};
  expenses.forEach(e => {
    const key = new Date(e.date).toDateString();
    if (!map[key]) map[key] = [];
    map[key].push(e);
  });
  // sort by date desc, each section latest first
  const sections = Object.keys(map)
    .sort((a, b) => new Date(b) - new Date(a))
    .map(k => ({ title: k, data: map[k].sort((a, b) => new Date(b.date) - new Date(a.date)) }));
  return sections;
}

export function monthlyCategoryBreakdown(expenses) {
  const map = {};
  let total = 0;
  expenses.forEach(e => {
    if (isInThisMonth(e.date)) {
      total += Number(e.amount || 0);
      map[e.category] = (map[e.category] || 0) + Number(e.amount || 0);
    }
  });
  const items = Object.keys(map).map(name => ({ name, value: map[name], pct: total ? (map[name] / total) * 100 : 0 }));
  return { total, items };
}

export function weekDailyTotals(expenses) {
  // Returns [{day:'Mon', total: 0}, ...]
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const now = new Date();
  const start = new Date(now);
  const day = start.getDay();
  start.setDate(now.getDate() - day); // start at Sunday
  const res = new Array(7).fill(0);
  expenses.forEach(e => {
    const d = new Date(e.date).getDay();
    res[d] += Number(e.amount || 0);
  });
  return res.map((t, i) => ({ day: days[i], total: t }));
}
