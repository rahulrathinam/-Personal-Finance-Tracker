import React from 'react';
import { View, Text } from 'react-native';
import CategoryBadge from './CategoryBadge';

export default function ExpenseItem({ item }) {
  const dt = new Date(item.date);
  const time = dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 }}>
      <View style={{ gap: 6, flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '600', color: '#fff' }}>₹{item.amount.toFixed(2)}</Text>
        {item.note ? <Text style={{ color: '#9ca3af' }}>{item.note}</Text> : null}
        <CategoryBadge name={item.category} />
      </View>
      <Text style={{ color: '#9ca3af' }}>{time}</Text>
    </View>
  );
}
