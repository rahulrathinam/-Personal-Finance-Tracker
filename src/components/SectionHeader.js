import React from 'react';
import { View, Text } from 'react-native';

export default function SectionHeader({ title }) {
  return (
    <View style={{ paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: '#1f2937' }}>
      <Text style={{ color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1 }}>{title}</Text>
    </View>
  );
}
