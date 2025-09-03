import React, { useEffect } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screens/HomeScreen';
import AddExpenseScreen from './screens/AddExpenseScreen';
import SettingsScreen from './screens/SettingsScreen';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ensureDefaultCategories } from './storage/categories';

const Tab = createBottomTabNavigator();

export default function App() {
  const scheme = useColorScheme();

  useEffect(() => {
    ensureDefaultCategories();
  }, []);

  return (
    <NavigationContainer theme={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { borderTopColor: 'transparent', paddingTop: 6, paddingBottom: 6, height: 64 },
          tabBarLabelStyle: { fontSize: 12 },
          tabBarIcon: ({ focused, size }) => {
            const map = { Home: 'home', Add: 'add-circle', Settings: 'settings' };
            const name = map[route.name] || 'ellipse';
            return <Ionicons name={focused ? name : name + '-outline'} size={size} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Add" component={AddExpenseScreen} options={{ title: 'Add Expense' }} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
