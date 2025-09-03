import React, { useState, useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { ExpensesContext } from '../contexts/ExpensesContext';
import { CategoriesContext } from '../contexts/CategoriesContext';
import { computeTotals, groupExpensesByDate, computeCategoryBreakdown, getWeeklyDailySpending } from '../utils/compute';
import { formatDate } from '../utils/date';
import TotalsCard from '../components/TotalsCard';
import SearchBar from '../components/SearchBar';
import FilterSortBar from '../components/FilterSortBar';
import ExpenseItem from '../components/ExpenseItem';
import CategoryPill from '../components/CategoryPill';
import EmptyState from '../components/EmptyState';
import MonthlyCategoryPie from '../components/charts/MonthlyCategoryPie';
import WeeklyBar from '../components/charts/WeeklyBar';

export default function HomeScreen() {
  const { expenses, loading: expLoading } = useContext(ExpensesContext);
  const { categories, loading: catLoading } = useContext(CategoriesContext);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date');

  if (expLoading || catLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>⏳ Loading...</Text>
      </View>
    );
  }

  let filteredExpenses = expenses.filter(exp => 
    (filterCategory === 'All' || exp.category === filterCategory) &&
    (!search || exp.note.toLowerCase().includes(search.toLowerCase()))
  );

  if (sortBy === 'amount') {
    filteredExpenses.sort((a, b) => b.amount - a.amount);
  } else {
    filteredExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  const grouped = groupExpensesByDate(filteredExpenses);
  const { todayTotal, weekTotal, monthTotal } = computeTotals(filteredExpenses);
  const { categoryTotals, percentages } = computeCategoryBreakdown(filteredExpenses);
  const dailySpending = getWeeklyDailySpending(filteredExpenses);

  return (
    <View style={styles.container}>
      <TotalsCard todayTotal={todayTotal} weekTotal={weekTotal} monthTotal={monthTotal} />
      
      <SearchBar value={search} onChange={setSearch} />
      <FilterSortBar 
        categories={categories} 
        filterCategory={filterCategory} 
        setFilterCategory={setFilterCategory} 
        sortBy={sortBy} 
        setSortBy={setSortBy} 
      />

      {Object.keys(grouped).length === 0 ? (
        <EmptyState message="No expenses yet. Add some!" />
      ) : (
        <FlatList
          data={Object.entries(grouped)}
          keyExtractor={([date]) => date}
          renderItem={({ item: [date, exps] }) => (
            <View style={styles.expenseGroup}>
              <Text style={styles.dateHeader}>{formatDate(date)}</Text>
              {exps.map(exp => <ExpenseItem key={exp.id} expense={exp} />)}
            </View>
          )}
        />
      )}

      <Text style={styles.sectionTitle}>📊 Monthly Breakdown</Text>
      <View style={styles.chipRow}>
        {Object.entries(percentages).map(([cat, perc]) => (
          <CategoryPill key={cat} category={cat} percentage={perc} />
        ))}
      </View>
      <MonthlyCategoryPie categoryTotals={categoryTotals} />

      <Text style={styles.sectionTitle}>📅 Weekly Spending</Text>
      <WeeklyBar dailySpending={dailySpending} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 0, 
    backgroundColor: '#07132dff' // dark navy background
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
  },
  loadingText: {
    color: '#CBD5E1',
    fontSize: 16,
  },
  expenseGroup: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  dateHeader: { 
    fontWeight: '600', 
    fontSize: 15,
    color: '#F1F5F9',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
    paddingBottom: 4,
    marginBottom: 6,
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginTop: 20, 
    marginBottom: 10,
    color: '#7C3AED', // violet accent
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
});
