import React from 'react';

export default function WeeklyBar({ dailySpending = [] }) {
  let BarChart = null;
  try {
    BarChart = require('react-native-gifted-charts').BarChart;
  } catch (e) {
    BarChart = null;
  }

  if (!Array.isArray(dailySpending) || dailySpending.length === 0 || !BarChart) {
    return <></>;
  }

  const labels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const data = dailySpending.map((value, index) => ({ value, label: labels[index] }));

  return (
    <BarChart
      data={data}
      barWidth={22}
      spacing={24}
      roundedTop
      roundedBottom
      hideRules
      xAxisThickness={2}
      yAxisThickness={2}
      noOfSections={5}
      maxValue={Math.max(...dailySpending, 10)}
    />
  );
}