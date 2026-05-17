import React from 'react';
import { formatCurrency, formatDate, getTransactionTypeColor } from '../../utils/formatters';
import './TransactionCard.css';

function TransactionCard({ 
  transaction, 
  accounts, 
  onEdit, 
  onDelete, 
  selected = false,
  onSelect 
}) {
  const account = accounts.find(acc => acc.id === transaction.accountId);
  const typeColor = getTransactionTypeColor(transaction.type);

  return (
    <div className={`transaction-card card ${selected ? 'selected' : ''}`}>
      <div className="transaction-header">
        <div className="transaction-selection">
          <input
            type="checkbox"
            checked={selected}
            onChange={onSelect}
            className="selection-checkbox"
          />
        </div>
        
        <div className="transaction-type" style={{ color: typeColor }}>
          {transaction.type}
        </div>
        
        <div className="transaction-actions">
          <button 
            className="btn-edit"
            onClick={() => onEdit(transaction)}
            title="Edit transaction"
          >
            ✏️
          </button>
          <button 
            className="btn-delete"
            onClick={() => onDelete(transaction.id)}
            title="Delete transaction"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="transaction-body">
        <div className="transaction-amount" style={{ color: typeColor }}>
          {formatCurrency(transaction.amount)}
        </div>
        
        <div className="transaction-details">
          <div className="transaction-description">
            {transaction.description || 'No description'}
          </div>
          
          <div className="transaction-meta">
            <span className="transaction-account">
              💳 {account?.name || 'Unknown Account'}
            </span>
            <span className="transaction-date">
              📅 {formatDate(transaction.date)}
            </span>
          </div>
        </div>
      </div>

      {transaction.category && (
        <div 
          className="transaction-category"
          style={{ 
            borderLeftColor: transaction.category.color,
            backgroundColor: transaction.category.color + '20'
          }}
        >
          🏷️ {transaction.category.name}
        </div>
      )}
    </div>
  );
}

export default TransactionCard;
