import React, { createContext, useReducer, useEffect, useState } from 'react';
import { loadCategories, saveCategories } from '../storage/categories';

const initialCategories = ['Food', 'Transport', 'Shopping', 'Bills', 'Other'];

const categoriesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CATEGORIES':
      return action.payload;
    case 'ADD_CATEGORY':
      return [...state, action.payload];
    case 'RESET_CATEGORIES':
      return initialCategories;
    default:
      return state;
  }
};

export const CategoriesContext = createContext();

export const CategoriesProvider = ({ children }) => {
  const [categories, dispatch] = useReducer(categoriesReducer, initialCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      const loaded = await loadCategories();
      dispatch({ type: 'SET_CATEGORIES', payload: loaded.length ? loaded : initialCategories });
      setLoading(false);
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (!loading) {
      saveCategories(categories);
    }
  }, [categories, loading]);

  return (
    <CategoriesContext.Provider value={{ categories, dispatch, loading }}>
      {children}
    </CategoriesContext.Provider>
  );
};