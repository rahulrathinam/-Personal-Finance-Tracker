import { format, startOfToday, startOfWeek, startOfMonth, isSameDay, isSameWeek, isSameMonth } from 'date-fns';

export const formatDate = (date) => format(new Date(date), 'yyyy-MM-dd');

export const getTodayStart = () => startOfToday();

export const getWeekStart = () => startOfWeek(new Date());

export const getMonthStart = () => startOfMonth(new Date());

export const isToday = (date) => isSameDay(new Date(date), new Date());

export const isThisWeek = (date) => isSameWeek(new Date(date), new Date());

export const isThisMonth = (date) => isSameMonth(new Date(date), new Date());