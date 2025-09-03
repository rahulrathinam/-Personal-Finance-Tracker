import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TotalsCard = ({ todayTotal, weekTotal, monthTotal }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>💰 Totals</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Today</Text>
        <Text style={styles.value}>${todayTotal.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>This Week</Text>
        <Text style={styles.value}>${weekTotal.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>This Month</Text>
        <Text style={styles.value}>${monthTotal.toFixed(2)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { 
    backgroundColor: '#1E293B', // dark slate background
    padding: 20, 
    borderRadius: 15, 
    marginBottom: 20, 
    shadowColor: '#000', 
    shadowOpacity: 0.25, 
    shadowRadius: 6, 
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  title: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginBottom: 15,
    color: '#FACC15', // yellow accent
    textAlign: 'center'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#334155'
  },
  label: { 
    fontSize: 16, 
    color: '#E2E8F0' 
  },
  value: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#38BDF8' // sky blue values
  }
});

export default TotalsCard;
