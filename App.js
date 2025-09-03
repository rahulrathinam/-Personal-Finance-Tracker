import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './navigation/index';
import { ExpensesProvider } from './contexts/ExpensesContext';
import { CategoriesProvider } from './contexts/CategoriesContext';

export default function App() {
  return (
    <ExpensesProvider>
      <CategoriesProvider>
        <NavigationContainer>
          <TabNavigator />
        </NavigationContainer>
      </CategoriesProvider>
    </ExpensesProvider>
  );
}