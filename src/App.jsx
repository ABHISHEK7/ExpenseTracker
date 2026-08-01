import React, { useMemo, useState } from 'react';
import { useTransactions } from './context/TransactionContext.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import TransactionList from './components/TransactionList.jsx';
import Filters from './components/Filters.jsx';
import CategoryPieChart from './components/CategoryPieChart.jsx';
import MonthlyBarChart from './components/MonthlyBarChart.jsx';

const defaultFilters = {
  type: 'all',
  category: 'All',
  startDate: '',
  endDate: ''
};

export default function App() {
  const {
    transactions,
    totalIncome,
    totalExpense,
    balance,
    deleteTransaction
  } = useTransactions();

  const [filters, setFilters] = useState(defaultFilters);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (filters.type !== 'all' && t.type !== filters.type) return false;
      if (filters.category !== 'All' && t.category !== filters.category) return false;
      if (filters.startDate && t.date < filters.startDate) return false;
      if (filters.endDate && t.date > filters.endDate) return false;
      return true;
    });
  }, [transactions, filters]);

  // Sort most recent first for the list view
  const sortedTransactions = useMemo(
    () => [...filteredTransactions].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [filteredTransactions]
  );

  const handleDelete = (id) => {
    deleteTransaction(id);
    if (editingTransaction?.id === id) setEditingTransaction(null);
  };

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <h1>💰 Budgetly</h1>
        <p className="dashboard__tagline">Your personal expense & budget tracker</p>
      </header>

      <SummaryCards totalIncome={totalIncome} totalExpense={totalExpense} balance={balance} />

      <div className="dashboard__charts">
        <CategoryPieChart transactions={filteredTransactions} />
        <MonthlyBarChart transactions={transactions} />
      </div>

      <div className="dashboard__main">
        <aside className="dashboard__form-panel">
          <TransactionForm
            editingTransaction={editingTransaction}
            onDoneEditing={() => setEditingTransaction(null)}
          />
        </aside>

        <section className="dashboard__list-panel">
          <h2>Transactions</h2>
          <Filters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(defaultFilters)}
          />
          <TransactionList
            transactions={sortedTransactions}
            onEdit={setEditingTransaction}
            onDelete={handleDelete}
          />
        </section>
      </div>
    </div>
  );
}
