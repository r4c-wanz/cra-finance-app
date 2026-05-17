import React from 'react';
import { formatCurrency, getAccountTypeLabel } from '../../utils/formatters';
import './AccountCard.css';

function AccountCard({ account, onEdit, onDelete }) {
  const getAccountIcon = (type) => {
    const icons = {
      CASH: '💵',
      BANK: '🏦',
      E_WALLET: '📱',
      INVESTMENT: '📈',
      CREDIT_CARD: '💳'
    };
    return icons[type] || '💼';
  };

  return (
    <div className="account-card card">
      <div className="account-header">
        <div className="account-icon">
          {getAccountIcon(account.type)}
        </div>
        <div className="account-info">
          <h3 className="account-name">{account.name}</h3>
          <p className="account-type">{getAccountTypeLabel(account.type)}</p>
        </div>
        <div className="account-actions">
          <button 
            className="btn-edit"
            onClick={() => onEdit(account)}
          >
            Edit
          </button>
          <button 
            className="btn-delete"
            onClick={() => onDelete(account.id)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="account-balance">
        <span className="balance-label">Current Balance:</span>
        <span className="balance-amount">
          {formatCurrency(account.balance, account.currency)}
        </span>
      </div>

      {account.transactions && account.transactions.length > 0 && (
        <div className="recent-transactions">
          <h4>Recent Transactions</h4>
          {account.transactions.slice(0, 3).map(transaction => (
            <div key={transaction.id} className="transaction-item">
              <span className="transaction-desc">
                {transaction.description || 'No description'}
              </span>
              <span 
                className={`transaction-amount ${transaction.type.toLowerCase()}`}
              >
                {formatCurrency(transaction.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AccountCard;
