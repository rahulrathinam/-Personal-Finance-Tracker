import React, { useState, useContext } from 'react';
import { View, TextInput, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Papa from 'papaparse';
import { Share } from 'react-native';
import { ExpensesContext } from '../contexts/ExpensesContext';
import { CategoriesContext } from '../contexts/CategoriesContext';
import ConfirmModal from '../components/ConfirmModal';

export default function SettingsScreen() {
  const { categories, dispatch: catDispatch } = useContext(CategoriesContext);
  const { expenses, dispatch: expDispatch } = useContext(ExpensesContext);
  const [newCategory, setNewCategory] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const addCategory = () => {
    if (newCategory) {
      catDispatch({ type: 'ADD_CATEGORY', payload: newCategory });
      setNewCategory('');
    }
  };

  const clearData = () => {
    expDispatch({ type: 'RESET_EXPENSES' });
    catDispatch({ type: 'RESET_CATEGORIES' });
    setModalVisible(false);
  };

  const exportData = async () => {
    const csv = Papa.unparse(expenses);
    const base64 = Buffer.from(csv).toString('base64');
    await Share.share({
      message: 'Expenses CSV',
      url: `data:text/csv;base64,${base64}`,
      title: 'Export Expenses',
    });
  };

  return (
    <View style={styles.container}>
      {/* Input for categories */}
      <TextInput 
        placeholder="➕ Add new category" 
        placeholderTextColor="#94A3B8"
        value={newCategory} 
        onChangeText={setNewCategory} 
        style={styles.input} 
      />

      <TouchableOpacity style={styles.addButton} onPress={addCategory}>
        <Text style={styles.addButtonText}>Add Category</Text>
      </TouchableOpacity>

      {/* Category list */}
      <FlatList 
        data={categories} 
        keyExtractor={item => item} 
        renderItem={({ item }) => (
          <View style={styles.categoryItem}>
            <Text style={styles.categoryText}>📌 {item}</Text>
          </View>
        )} 
      />

      {/* Export button */}
      <TouchableOpacity style={styles.exportButton} onPress={exportData}>
        <Text style={styles.exportButtonText}>⬇ Export Data</Text>
      </TouchableOpacity>

      {/* Clear all button */}
      <TouchableOpacity style={styles.clearButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.clearButtonText}>🗑 Clear All Data</Text>
      </TouchableOpacity>

      <ConfirmModal 
        visible={modalVisible} 
        onConfirm={clearData} 
        onCancel={() => setModalVisible(false)} 
      />
    </View>
  );
};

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
  addButton: {
    backgroundColor: '#22C55E',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  categoryItem: {
    padding: 12,
    backgroundColor: '#1E293B',
    borderRadius: 8,
    marginBottom: 10,
  },
  categoryText: {
    color: '#F1F5F9',
    fontSize: 15,
  },
  exportButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  exportButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#EF4444',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  clearButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
