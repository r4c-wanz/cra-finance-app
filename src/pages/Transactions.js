import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import TransactionList from '../components/transactions/TransactionList';
import TransactionForm from '../components/transactions/TransactionForm';
import { transactionService } from '../services';
import './Transactions.css';

function Transactions() {
  const { state, dispatch } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({
    type: '',
    accountId: '',
    startDate: '',
    endDate: ''
  });

  const handleCreateTransaction = async (transactionData) => {
    try {
      const response = await transactionService.createTransaction(transactionData);
      dispatch({ type: 'ADD_TRANSACTION', payload: response.data.data });
      setShowForm(false);
    } catch (error) {
      console.error('Error creating transaction:', error);
      alert('Error creating transaction: ' + error.response?.data?.message || error.message);
    }
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  const handleUpdateTransaction = async (transactionData) => {
    try {
      await transactionService.updateTransaction(editingTransaction.id, transactionData);
      // Refresh data instead of updating single transaction due to balance changes
      const response = await transactionService.getTransactions();
      dispatch({ type: 'SET_TRANSACTIONS', payload: response.data.data });
      setShowForm(false);
      setEditingTransaction(null);
    } catch (error) {
      console.error('Error updating transaction:', error);
      alert('Error updating transaction: ' + error.response?.data?.message || error.message);
    }
  };

  const handleDeleteTransaction = async (transactionId) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await transactionService.deleteTransaction(transactionId);
        // Refresh data instead of deleting single transaction due to balance changes
        const response = await transactionService.getTransactions();
        dispatch({ type: 'SET_TRANSACTIONS', payload: response.data.data });
      } catch (error) {
        console.error('Error deleting transaction:', error);
        alert('Error deleting transaction: ' + error.response?.data?.message || error.message);
      }
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const applyFilters = async () => {
    try {
      const response = await transactionService.getTransactions(filters);
      dispatch({ type: 'SET_TRANSACTIONS', payload: response.data.data });
    } catch (error) {
      console.error('Error filtering transactions:', error);
    }
  };

  const clearFilters = async () => {
    setFilters({
      type: '',
      accountId: '',
      startDate: '',
      endDate: ''
    });
    const response = await transactionService.getTransactions();
    dispatch({ type: 'SET_TRANSACTIONS', payload: response.data.data });
  };

  return (
    <div className="transactions-page">
      <div className="page-header">
        <h1>Transactions</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Add Transaction
        </button>
      </div>

      {/* Filter Section */}
      <div className="filters-section card">
        <h3>Filters</h3>
        <div className="filters-grid">
          <div className="form-group">
            <label className="form-label">Type</label>
            <select 
              className="form-input"
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
            >
              <option value="">All Types</option>
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
              <option value="TRANSFER">Transfer</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Account</label>
            <select 
              className="form-input"
              value={filters.accountId}
              onChange={(e) => handleFilterChange('accountId', e.target.value)}
            >
              <option value="">All Accounts</option>
              {state.accounts.map(account => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Start Date</label>
            <input
              type="date"
              className="form-input"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">End Date</label>
            <input
              type="date"
              className="form-input"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
            />
          </div>
        </div>

        <div className="filter-actions">
          <button className="btn btn-primary" onClick={applyFilters}>
            Apply Filters
          </button>
          <button className="btn btn-secondary" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      </div>

      {showForm && (
        <TransactionForm
          transaction={editingTransaction}
          accounts={state.accounts}
          onSubmit={editingTransaction ? handleUpdateTransaction : handleCreateTransaction}
          onCancel={() => {
            setShowForm(false);
            setEditingTransaction(null);
          }}
        />
      )}

      <TransactionList
        transactions={state.transactions}
        accounts={state.accounts}
        onEdit={handleEditTransaction}
        onDelete={handleDeleteTransaction}
      />
    </div>
  );
}

export default Transactions;
