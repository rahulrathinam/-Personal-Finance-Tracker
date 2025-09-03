import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

const SearchBar = ({ value, onChange }) => {
  return (
    <TextInput
      placeholder="🔍 Search by note"
      placeholderTextColor="#94A3B8" // subtle gray for placeholder
      value={value}
      onChangeText={onChange}
      style={styles.input}
    />
  );
};

const styles = StyleSheet.create({
  input: { 
    backgroundColor: '#1E293B', // dark slate bg
    padding: 12, 
    borderRadius: 12,
    marginBottom: 15, 
    color: '#F8FAFC', // white text
    fontSize: 16,
    shadowColor: '#000', 
    shadowOpacity: 0.15, 
    shadowRadius: 4, 
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
});

export default SearchBar;
