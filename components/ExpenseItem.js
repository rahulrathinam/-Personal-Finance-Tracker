import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ExpenseItem = ({ expense }) => {
  return (
    <View style={styles.item}>
      <Text>${expense.amount.toFixed(2)} - {expense.category}</Text>
      <Text style={styles.note}>{expense.note}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  item: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  note: { color: 'gray', fontSize: 12 },
});

export default ExpenseItem;