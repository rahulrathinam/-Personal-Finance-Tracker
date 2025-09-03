import React from 'react';
import { View, Text } from 'react-native';

export default function StatCard({ label, value }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#1f2937', padding: 14, borderRadius: 16, shadowOpacity: 0.1 }}>
      <Text style={{ color: '#9ca3af', fontSize: 12 }}>{label}</Text>
      <Text style={{ color: '#fff', fontSize: 20, marginTop: 4, fontWeight: '700' }}>₹{value.toFixed(2)}</Text>
    </View>
  );
}
