import React from 'react';
import { View, Picker, StyleSheet } from 'react-native';

const FilterSortBar = ({ categories, filterCategory, setFilterCategory, sortBy, setSortBy }) => {
  return (
    <View style={styles.bar}>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={filterCategory}
          onValueChange={setFilterCategory}
          style={styles.picker}
          dropdownIconColor="#F8FAFC" // white dropdown arrow
        >
          <Picker.Item label="All" value="All" />
          {categories.map(cat => (
            <Picker.Item key={cat} label={cat} value={cat} />
          ))}
        </Picker>
      </View>

      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={sortBy}
          onValueChange={setSortBy}
          style={styles.picker}
          dropdownIconColor="#F8FAFC"
        >
          <Picker.Item label="Latest First" value="date" />
          <Picker.Item label="Highest Amount First" value="amount" />
        </Picker>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bar: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 15 
  },
  pickerWrapper: {
    flex: 1,
    backgroundColor: '#1E293B', // dark card bg
    marginHorizontal: 5,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  picker: { 
    color: '#000000ff', // white text
    fontSize: 14,
  },
});

export default FilterSortBar;
