import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, FlatList, Modal } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { getCategories, addCategory, removeCategory, clearCategories, ensureDefaultCategories } from '../storage/categories';
import { clearExpenses } from '../storage/expenses';

export default function SettingsScreen() {
  const [categories, setCategories] = useState([]);
  const [newCat, setNewCat] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const load = async () => setCategories(await getCategories());
  useEffect(() => { load(); }, []);

  const onAdd = async () => {
    const name = newCat.trim();
    if (!name) return;
    await addCategory(name);
    setNewCat('');
    load();
  };

  const onRemove = async (name) => {
    await removeCategory(name);
    load();
  };

  const onResetDefaults = async () => {
    await clearCategories();
    await ensureDefaultCategories();
    load();
  };

  const onClearAllData = async () => {
    setConfirmClear(false);
    await clearExpenses();
    await clearCategories();
    await ensureDefaultCategories();
    Alert.alert('Cleared', 'All data removed.');
  };

  return (
    <ScreenContainer style={{ backgroundColor: '#0b1220' }}>
      <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800' }}>Settings</Text>

      <View style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 16, gap: 10 }}>
        <Text style={{ color: '#e5e7eb', fontWeight: '700', fontSize: 16 }}>Manage Categories</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput
            placeholder="New category..."
            placeholderTextColor="#94a3b8"
            value={newCat}
            onChangeText={setNewCat}
            style={{ flex: 1, backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 12 }}
          />
          <TouchableOpacity onPress={onAdd} style={{ backgroundColor: '#22c55e', padding: 12, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: 'white', fontWeight: '700' }}>Add</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }}>
              <Text style={{ color: '#e5e7eb' }}>{item}</Text>
              <TouchableOpacity onPress={() => onRemove(item)}>
                <Text style={{ color: '#f87171' }}>Remove</Text>
              </TouchableOpacity>
            </View>
          )}
        />
        <TouchableOpacity onPress={onResetDefaults} style={{ backgroundColor: '#334155', padding: 10, borderRadius: 12, alignItems: 'center' }}>
          <Text style={{ color: '#e5e7eb' }}>Reset to Defaults</Text>
        </TouchableOpacity>
      </View>

      <View style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 16 }}>
        <Text style={{ color: '#e5e7eb', fontWeight: '700', fontSize: 16, marginBottom: 8 }}>Danger Zone</Text>
        <TouchableOpacity onPress={() => setConfirmClear(true)} style={{ backgroundColor: '#ef4444', padding: 12, borderRadius: 12, alignItems: 'center' }}>
          <Text style={{ color: 'white', fontWeight: '700' }}>Clear All Data</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={confirmClear} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ backgroundColor: '#0f172a', padding: 16, borderRadius: 16, width: '85%', gap: 12 }}>
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>Confirm</Text>
            <Text style={{ color: '#cbd5e1' }}>This will delete all expenses and categories. Continue?</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 8 }}>
              <TouchableOpacity onPress={() => setConfirmClear(false)} style={{ padding: 10 }}>
                <Text style={{ color: '#93c5fd' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onClearAllData} style={{ backgroundColor: '#ef4444', padding: 10, borderRadius: 12 }}>
                <Text style={{ color: 'white' }}>Yes, Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
