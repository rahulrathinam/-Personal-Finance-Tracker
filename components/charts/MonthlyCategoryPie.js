import React from 'react';
import { View, Text } from 'react-native';

export default function MonthlyCategoryPie({ categoryTotals = {} }) {
  let PieChart = null;
  try {
    PieChart = require('react-native-gifted-charts').PieChart;
  } catch (e) {
    PieChart = null;
  }

  const entries = Object.entries(categoryTotals || {});
  if (!PieChart || entries.length === 0) {
    return <Text style={{color:'#777'}}>No data for this month.</Text>;
  }

  const colors = ['#4CAF50', '#2196F3', '#FF9800', '#F44336', '#9C27B0'];
  const data = entries.map(([label, value], index) => ({ value, color: colors[index % colors.length], text: label }));

  return <PieChart data={data} donut showText textColor="#000" radius={120} textSize={12} focusOnPress />;
}