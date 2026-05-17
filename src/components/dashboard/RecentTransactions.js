import React from 'react';
import { formatCurrency, formatDate, getTransactionTypeColor } from '../../utils/formatters';

function RecentTransactions({ transactions }) {
  return (
    <div className="recent-transactions card">
      <h3>Recent Transactions</h3>
      {transactions.length === 0 ? (
        <p className="no-transactions">No recent transactions</p>
      ) : (
        <div className="transactions-list">
          {transactions.map(transaction => (
            <div key={transaction.id} className="transaction-item">
              <div className="transaction-info">
                <div className="transaction-description">
                  {transaction.description || 'No description'}
                </div>
                <div className="transaction-meta">
                  <span className="transaction-date">
                    {formatDate(transaction.date)}
                  </span>
                  <span className="transaction-account">
                    {transaction.account?.name}
                  </span>
                </div>
              </div>
              <div 
                className="transaction-amount"
                style={{ color: getTransactionTypeColor(transaction.type) }}
              >
                {formatCurrency(transaction.amount)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecentTransactions;
