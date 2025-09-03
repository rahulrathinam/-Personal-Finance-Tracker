import React, { createContext, useReducer, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { loadExpenses, saveExpenses } from '../storage/expenses';

const expensesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_EXPENSES':
      return action.payload;
    case 'ADD_EXPENSE':
      return [...state, { ...action.payload, id: uuidv4(), date: new Date().toISOString() }];
    case 'DELETE_EXPENSE':
      return state.filter(exp => exp.id !== action.payload);
    case 'RESET_EXPENSES':
      return [];
    default:
      return state;
  }
};

export const ExpensesContext = createContext();

export const ExpensesProvider = ({ children }) => {
  const [expenses, dispatch] = useReducer(expensesReducer, []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpenses = async () => {
      const loaded = await loadExpenses();
      dispatch({ type: 'SET_EXPENSES', payload: loaded });
      setLoading(false);
    };
    fetchExpenses();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveExpenses(expenses);
    }
  }, [expenses, loading]);

  return (
    <ExpensesContext.Provider value={{ expenses, dispatch, loading }}>
      {children}
    </ExpensesContext.Provider>
  );
};