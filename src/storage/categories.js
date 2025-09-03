import AsyncStorage from '@react-native-async-storage/async-storage';
import { KEYS } from './keys';

const DEFAULTS = ['Food', 'Transport', 'Shopping', 'Bills', 'Other'];

export async function ensureDefaultCategories() {
  const current = await AsyncStorage.getItem(KEYS.CATEGORIES);
  if (!current) {
    await AsyncStorage.setItem(KEYS.CATEGORIES, JSON.stringify(DEFAULTS));
  }
}

export async function getCategories() {
  const raw = await AsyncStorage.getItem(KEYS.CATEGORIES);
  return raw ? JSON.parse(raw) : [...DEFAULTS];
}

export async function addCategory(name) {
  const list = await getCategories();
  if (!list.includes(name)) {
    const next = [...list, name];
    await AsyncStorage.setItem(KEYS.CATEGORIES, JSON.stringify(next));
    return next;
  }
  return list;
}

export async function removeCategory(name) {
  const list = await getCategories();
  const filtered = list.filter(c => c !== name);
  await AsyncStorage.setItem(KEYS.CATEGORIES, JSON.stringify(filtered));
  return filtered;
}

export async function clearCategories() {
  await AsyncStorage.removeItem(KEYS.CATEGORIES);
}
