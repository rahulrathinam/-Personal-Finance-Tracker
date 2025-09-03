import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { getCategories } from '../storage/categories';
import { addExpense } from '../storage/expenses';

export default function AddExpenseScreen() {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [note, setNote] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const load = async () => setCategories(await getCategories());
    load();
  }, []);

  const onSubmit = async () => {
    const val = Number(amount);
    if (!val || val <= 0) {
      Alert.alert('Invalid amount', 'Please enter a valid number greater than 0.');
      return;
    }
    await addExpense({ amount: val, category, note, date: new Date().toISOString() });
    setAmount(''); setNote('');
    Alert.alert('Saved', 'Expense added.');
  };

  return (
    <ScreenContainer style={{ backgroundColor: '#0b1220' }}>
      <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800' }}>Add Expense</Text>

      <View style={{ gap: 10 }}>
        <Text style={{ color: '#cbd5e1' }}>Amount</Text>
        <TextInput
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
          placeholder="e.g. 199.99"
          placeholderTextColor="#94a3b8"
          style={{ backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 12 }}
        />
      </View>

      <View style={{ gap: 10 }}>
        <Text style={{ color: '#cbd5e1' }}>Category</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {categories.map(c => (
            <TouchableOpacity key={c} onPress={() => setCategory(c)} style={{
              paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999,
              backgroundColor: category === c ? '#1e293b' : '#0f172a', borderWidth: 1, borderColor: '#334155'
            }}>
              <Text style={{ color: '#e5e7eb' }}>{c}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={{ gap: 10 }}>
        <Text style={{ color: '#cbd5e1' }}>Note (optional)</Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="e.g. Coffee with friends"
          placeholderTextColor="#94a3b8"
          style={{ backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 12 }}
        />
      </View>

      <TouchableOpacity onPress={onSubmit} style={{ backgroundColor: '#3b82f6', padding: 14, borderRadius: 16, alignItems: 'center', marginTop: 4 }}>
        <Text style={{ color: 'white', fontWeight: '700' }}>Save Expense</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}
