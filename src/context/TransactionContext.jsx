import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo
} from 'react';

const TransactionContext = createContext(null);
const STORAGE_KEY = 'budgetly_transactions_v1';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : seedData();
  } catch (err) {
    console.warn('Could not read transactions from localStorage:', err);
    return seedData();
  }
}

// A little starter data so the dashboard isn't empty on first load.
function seedData() {
  const today = new Date();
  const iso = (daysAgo) => {
    const d = new Date(today);
    d.setDate(d.getDate() - daysAgo);
    return d.toISOString().slice(0, 10);
  };

  return [
    { id: crypto.randomUUID(), type: 'income', amount: 3200, category: 'Salary', description: 'Monthly paycheck', date: iso(28) },
    { id: crypto.randomUUID(), type: 'expense', amount: 1200, category: 'Rent', description: 'July rent', date: iso(27) },
    { id: crypto.randomUUID(), type: 'expense', amount: 85.4, category: 'Utilities', description: 'Electricity & water', date: iso(24) },
    { id: crypto.randomUUID(), type: 'expense', amount: 62.15, category: 'Food', description: 'Groceries', date: iso(20) },
    { id: crypto.randomUUID(), type: 'expense', amount: 45, category: 'Entertainment', description: 'Movie night', date: iso(14) },
    { id: crypto.randomUUID(), type: 'income', amount: 450, category: 'Freelance', description: 'Logo design gig', date: iso(10) },
    { id: crypto.randomUUID(), type: 'expense', amount: 39.99, category: 'Shopping', description: 'New headphones cable', date: iso(6) },
    { id: crypto.randomUUID(), type: 'expense', amount: 28.5, category: 'Food', description: 'Dinner out', date: iso(3) }
  ];
}

function transactionsReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [action.payload, ...state];

    case 'UPDATE':
      return state.map((t) => (t.id === action.payload.id ? action.payload : t));

    case 'DELETE':
      return state.filter((t) => t.id !== action.payload.id);

    case 'CLEAR_ALL':
      return [];

    case 'HYDRATE':
      return action.payload;

    default:
      return state;
  }
}

export function TransactionProvider({ children }) {
  const [transactions, dispatch] = useReducer(transactionsReducer, [], loadFromStorage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (err) {
      console.warn('Could not save transactions to localStorage:', err);
    }
  }, [transactions]);

  // Keep in sync across tabs
  useEffect(() => {
    function handleStorage(e) {
      if (e.key === STORAGE_KEY) {
        dispatch({ type: 'HYDRATE', payload: e.newValue ? JSON.parse(e.newValue) : [] });
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addTransaction = (data) =>
    dispatch({ type: 'ADD', payload: { id: crypto.randomUUID(), ...data } });

  const updateTransaction = (data) => dispatch({ type: 'UPDATE', payload: data });

  const deleteTransaction = (id) => dispatch({ type: 'DELETE', payload: { id } });

  const clearAll = () => dispatch({ type: 'CLEAR_ALL' });

  const totals = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const totalExpense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    };
  }, [transactions]);

  const value = {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    clearAll,
    ...totals
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return ctx;
}
