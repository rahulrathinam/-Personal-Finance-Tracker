import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export default function Chip({ label, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{
      paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, borderWidth: 1,
      borderColor: active ? '#60a5fa' : '#334155', backgroundColor: active ? '#1e293b' : 'transparent', marginRight: 8
    }}>
      <Text style={{ color: active ? '#93c5fd' : '#cbd5e1' }}>{label}</Text>
    </TouchableOpacity>
  );
}
