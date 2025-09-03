import AsyncStorage from '@react-native-async-storage/async-storage';
import { KEYS } from './keys';

export async function getExpenses() {
  const raw = await AsyncStorage.getItem(KEYS.EXPENSES);
  return raw ? JSON.parse(raw) : [];
}

export async function addExpense(expense) {
  const list = await getExpenses();
  const item = { id: String(Date.now()), ...expense };
  const next = [item, ...list];
  await AsyncStorage.setItem(KEYS.EXPENSES, JSON.stringify(next));
  return item;
}

export async function setExpenses(list) {
  await AsyncStorage.setItem(KEYS.EXPENSES, JSON.stringify(list));
}

export async function clearExpenses() {
  await AsyncStorage.removeItem(KEYS.EXPENSES);
}
