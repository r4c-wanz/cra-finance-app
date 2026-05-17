import React, { useState, useMemo } from 'react';
import TransactionCard from './TransactionCard';
import LoadingSpinner from '../common/LoadingSpinner';
import { formatCurrency, formatDate } from '../../utils/formatters';
import './TransactionList.css';

function TransactionList({ transactions, accounts, onEdit, onDelete, loading = false }) {
  const [selectedTransactions, setSelectedTransactions] = useState(new Set());
  const [groupByDate, setGroupByDate] = useState(false);

  // Group transactions by date
  const groupedTransactions = useMemo(() => {
    if (!groupByDate) return null;

    return transactions.reduce((groups, transaction) => {
      const date = new Date(transaction.date).toDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(transaction);
      return groups;
    }, {});
  }, [transactions, groupByDate]);

  // Calculate statistics
  const stats = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'INCOME')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expense = transactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      income,
      expense,
      total: transactions.length,
      net: income - expense
    };
  }, [transactions]);

  const handleSelectTransaction = (transactionId) => {
    const newSelected = new Set(selectedTransactions);
    if (newSelected.has(transactionId)) {
      newSelected.delete(transactionId);
    } else {
      newSelected.add(transactionId);
    }
    setSelectedTransactions(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedTransactions.size === transactions.length) {
      setSelectedTransactions(new Set());
    } else {
      setSelectedTransactions(new Set(transactions.map(t => t.id)));
    }
  };

  const clearSelection = () => {
    setSelectedTransactions(new Set());
  };

  if (loading) {
    return <LoadingSpinner text="Loading transactions..." />;
  }

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="icon">💸</div>
        <p>No transactions found. Create your first transaction to get started!</p>
      </div>
    );
  }

  return (
    <div className="transaction-list">
      {/* Header with stats and controls */}
      <div className="transaction-list-header">
        <h2 className="transaction-list-title">Transactions</h2>
        <div className="transaction-stats">
          <span className="stat-badge total">{stats.total} total</span>
          <span className="stat-badge income">{formatCurrency(stats.income)}</span>
          <span className="stat-badge expense">{formatCurrency(stats.expense)}</span>
        </div>
      </div>

      {/* Quick actions */}
      <div className="quick-actions">
        <button
          className={`quick-action-btn ${groupByDate ? 'active' : ''}`}
          onClick={() => setGroupByDate(!groupByDate)}
        >
          {groupByDate ? '📅 Grouped by Date' : '📅 Group by Date'}
        </button>
        
        {selectedTransactions.size > 0 && (
          <div className="bulk-actions">
            <span>{selectedTransactions.size} selected</span>
            <button className="btn-cancel" onClick={clearSelection}>
              Clear
            </button>
          </div>
        )}
      </div>

      {/* Grouped transactions view */}
      {groupByDate && groupedTransactions ? (
        Object.entries(groupedTransactions)
          .sort(([dateA], [dateB]) => new Date(dateB) - new Date(dateA))
          .map(([date, dayTransactions]) => {
            const dayTotal = dayTransactions.reduce((sum, t) => {
              if (t.type === 'INCOME') return sum + t.amount;
              if (t.type === 'EXPENSE') return sum - t.amount;
              return sum;
            }, 0);

            return (
              <div key={date} className="transaction-group">
                <div className="group-header">
                  <h3 className="group-date">{formatDate(date)}</h3>
                  <p className="group-total">
                    Daily net: <span className="amount" style={{ 
                      color: dayTotal >= 0 ? 'var(--success-color)' : 'var(--danger-color)' 
                    }}>
                      {formatCurrency(Math.abs(dayTotal))} {dayTotal >= 0 ? '+' : '-'}
                    </span>
                  </p>
                </div>
                {dayTransactions.map(transaction => (
                  <TransactionCard
                    key={transaction.id}
                    transaction={transaction}
                    accounts={accounts}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    selected={selectedTransactions.has(transaction.id)}
                    onSelect={() => handleSelectTransaction(transaction.id)}
                  />
                ))}
              </div>
            );
          })
      ) : (
        /* Regular list view */
        transactions.map(transaction => (
          <TransactionCard
            key={transaction.id}
            transaction={transaction}
            accounts={accounts}
            onEdit={onEdit}
            onDelete={onDelete}
            selected={selectedTransactions.has(transaction.id)}
            onSelect={() => handleSelectTransaction(transaction.id)}
          />
        ))
      )}
    </div>
  );
}

export default TransactionList;
