import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, SectionList, TextInput, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import StatCard from '../components/StatCard';
import ExpenseItem from '../components/ExpenseItem';
import SectionHeader from '../components/SectionHeader';
import Chip from '../components/Chip';
import { getExpenses } from '../storage/expenses';
import { getCategories } from '../storage/categories';
import { totals, groupByDate, monthlyCategoryBreakdown, weekDailyTotals } from '../utils/calc';
import { fmtDate } from '../utils/date';
import { VictoryPie, VictoryBar, VictoryChart, VictoryAxis } from 'victory-native';

export default function HomeScreen() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('All');
  const [sort, setSort] = useState('latest');

  useEffect(() => {
    const unsubscribe = () => {};
    const load = async () => {
      const e = await getExpenses();
      const c = await getCategories();
      setExpenses(e);
      setCategories(c);
    };
    const interval = setInterval(load, 600); // simple poll to refresh after add
    load();
    return () => { clearInterval(interval); unsubscribe(); };
  }, []);

  const filtered = useMemo(() => {
    let list = [...expenses];
    if (activeCat !== 'All') list = list.filter(e => e.category === activeCat);
    if (search) list = list.filter(e => (e.note || '').toLowerCase().includes(search.toLowerCase()));
    if (sort === 'latest') list.sort((a,b) => new Date(b.date) - new Date(a.date));
    if (sort === 'amount') list.sort((a,b) => b.amount - a.amount);
    return list;
  }, [expenses, search, activeCat, sort]);

  const sections = useMemo(() => groupByDate(filtered), [filtered]);
  const t = totals(expenses);
  const breakdown = monthlyCategoryBreakdown(expenses);
  const weekBars = weekDailyTotals(expenses);

  return (
    <ScreenContainer style={{ backgroundColor: '#0b1220' }}>
      <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800' }}>Overview</Text>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <StatCard label="Today" value={t.today} />
        <StatCard label="This Week" value={t.week} />
        <StatCard label="This Month" value={t.month} />
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <TextInput
          placeholder="Search notes..."
          placeholderTextColor="#94a3b8"
          value={search}
          onChangeText={setSearch}
          style={{ flex: 1, backgroundColor: '#111827', color: 'white', padding: 12, borderRadius: 12 }}
        />
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Chip label="All" active={activeCat === 'All'} onPress={() => setActiveCat('All')} />
        {categories.map(c => (
          <Chip key={c} label={c} active={activeCat === c} onPress={() => setActiveCat(c)} />
        ))}
      </View>

      <View style={{ flexDirection: 'row' }}>
        <Chip label="Latest first" active={sort === 'latest'} onPress={() => setSort('latest')} />
        <Chip label="Highest amount" active={sort === 'amount'} onPress={() => setSort('amount')} />
      </View>

      <SectionList
        sections={sections.map(s => ({ title: fmtDate(s.title), data: s.data }))}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section: { title } }) => <SectionHeader title={title} />}
        renderItem={({ item }) => <ExpenseItem item={item} />}
        style={{ flex: 1 }}
      />

      <View style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 16, gap: 12 }}>
        <Text style={{ color: '#e5e7eb', fontWeight: '700', fontSize: 16 }}>This Month by Category</Text>
        <VictoryPie
          data={breakdown.items.map(i => ({ x: i.name, y: i.value }))}
          labelRadius={({ innerRadius }) => innerRadius + 30 }
          style={{ labels: { fill: 'white', fontSize: 10 } }}
          innerRadius={70}
          height={220}
        />
        <View>
          {breakdown.items.map(i => (
            <Text key={i.name} style={{ color: '#9ca3af' }}>{i.name}: ₹{i.value.toFixed(2)} ({i.pct.toFixed(0)}%)</Text>
          ))}
        </View>
      </View>

      <View style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 16 }}>
        <Text style={{ color: '#e5e7eb', fontWeight: '700', fontSize: 16, marginBottom: 6 }}>This Week (Daily)</Text>
        <VictoryChart height={220} domainPadding={20}>
          <VictoryAxis />
          <VictoryAxis dependentAxis />
          <VictoryBar data={weekBars} x="day" y="total" />
        </VictoryChart>
      </View>
    </ScreenContainer>
  );
}
