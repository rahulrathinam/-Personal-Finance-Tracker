import React, { useState, useContext } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { ExpensesContext } from '../contexts/ExpensesContext';
import { CategoriesContext } from '../contexts/CategoriesContext';

export default function AddExpenseScreen() {
  const { dispatch } = useContext(ExpensesContext);
  const { categories } = useContext(CategoriesContext);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [note, setNote] = useState('');

  const addExpense = () => {
    if (amount) {
      dispatch({
        type: 'ADD_EXPENSE',
        payload: { amount: parseFloat(amount), category, note },
      });
      setAmount('');
      setNote('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput 
        placeholder="💰 Amount" 
        placeholderTextColor="#94A3B8"
        value={amount} 
        onChangeText={setAmount} 
        keyboardType="numeric" 
        style={styles.input} 
      />
      
      <View style={styles.pickerContainer}>
        <Picker 
          selectedValue={category} 
          onValueChange={setCategory} 
          dropdownIconColor="#A78BFA"
          style={styles.picker}
        >
          {categories.map(cat => (
            <Picker.Item key={cat} label={cat} value={cat} color="#000000ff" />
          ))}
        </Picker>
      </View>

      <TextInput 
        placeholder="📝 Note (optional)" 
        placeholderTextColor="#94A3B8"
        value={note} 
        onChangeText={setNote} 
        style={styles.input} 
      />

      <TouchableOpacity style={styles.addButton} onPress={addExpense}>
        <Text style={styles.addButtonText}>+ Add Expense</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#0F172A' // dark background
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#334155', 
    padding: 12, 
    borderRadius: 10, 
    marginBottom: 15, 
    backgroundColor: '#1E293B',
    color: '#F1F5F9',
    fontSize: 16,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: '#1E293B',
  },
  picker: { 
    color: '#000000ff',
    height: 50,
  },
  addButton: {
    backgroundColor: '#7C3AED', // violet accent
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  addButtonText: {
    color: '#060606ff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
