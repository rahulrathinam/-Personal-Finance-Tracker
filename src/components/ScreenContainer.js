import React from 'react';
import { View } from 'react-native';

export default function ScreenContainer({ children, style }) {
  return (
    <View style={[{ flex: 1, padding: 16, gap: 12 }, style]}>
      {children}
    </View>
  );
}
