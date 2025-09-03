import React from 'react';
import { Text, StyleSheet } from 'react-native';

const emojis = {
  Food: '🍔',
  Transport: '🚗',
  Shopping: '🛒',
  Bills: '💳',
  Other: '🤷',
};

const CategoryPill = ({ category, percentage }) => {
  return (
    <Text style={styles.pill}>
      {emojis[category] || ''} {category}: {percentage}%
    </Text>
  );
};

const styles = StyleSheet.create({
  pill: { backgroundColor: '#e0f7fa', padding: 5, borderRadius: 15, margin: 5 },
});

export default CategoryPill;