import { getTodayStart, getWeekStart, getMonthStart, formatDate } from './date';

export const computeTotals = (expenses) => {
  const todayTotal = expenses
    .filter(exp => new Date(exp.date) >= getTodayStart())
    .reduce((sum, exp) => sum + exp.amount, 0);

  const weekTotal = expenses
    .filter(exp => new Date(exp.date) >= getWeekStart())
    .reduce((sum, exp) => sum + exp.amount, 0);

  const monthTotal = expenses
    .filter(exp => new Date(exp.date) >= getMonthStart())
    .reduce((sum, exp) => sum + exp.amount, 0);

  return { todayTotal, weekTotal, monthTotal };
};

export const groupExpensesByDate = (expenses) => {
  return expenses.reduce((acc, exp) => {
    const dateKey = formatDate(exp.date);
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(exp);
    return acc;
  }, {});
};

export const computeCategoryBreakdown = (expenses) => {
  const monthStart = getMonthStart();
  const categoryTotals = expenses.reduce((acc, exp) => {
    if (new Date(exp.date) >= monthStart) {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    }
    return acc;
  }, {});

  const totalSpent = Object.values(categoryTotals).reduce((sum, val) => sum + val, 0);
  const percentages = Object.fromEntries(
    Object.entries(categoryTotals).map(([cat, amt]) => [cat, totalSpent > 0 ? ((amt / totalSpent) * 100).toFixed(2) : 0])
  );

  return { categoryTotals, percentages };
};

export const getWeeklyDailySpending = (expenses) => {
  const weekStart = getWeekStart();
  const daily = Array(7).fill(0);
  expenses.forEach(exp => {
    const dayIndex = new Date(exp.date).getDay();
    if (new Date(exp.date) >= weekStart) {
      daily[dayIndex] += exp.amount;
    }
  });
  return daily;
};