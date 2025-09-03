import React from 'react';
import { Text, View } from 'react-native';

export default function CategoryBadge({ name }) {
  return (
    <View style={{ backgroundColor: '#111827', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 999 }}>
      <Text style={{ color: '#e5e7eb', fontSize: 12 }}>{name}</Text>
    </View>
  );
}
