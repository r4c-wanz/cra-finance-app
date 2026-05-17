import React from 'react';
import AccountCard from './AccountCard';
import './AccountList.css';

function AccountList({ accounts, onEdit, onDelete }) {
  if (accounts.length === 0) {
    return (
      <div className="empty-state">
        <p>No accounts found. Create your first account to get started!</p>
      </div>
    );
  }

  return (
    <div className="account-list">
      {accounts.map(account => (
        <AccountCard
          key={account.id}
          account={account}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default AccountList;
