import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import AccountList from '../components/accounts/AccountList';
import AccountForm from '../components/accounts/AccountForm';
import { accountService } from '../services';
import './Accounts.css';

function Accounts() {
  const { state, dispatch } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);

  const handleCreateAccount = async (accountData) => {
    try {
      const response = await accountService.createAccount(accountData);
      dispatch({ type: 'ADD_ACCOUNT', payload: response.data.data });
      setShowForm(false);
    } catch (error) {
      console.error('Error creating account:', error);
      alert('Error creating account: ' + error.response?.data?.message || error.message);
    }
  };

  const handleEditAccount = (account) => {
    setEditingAccount(account);
    setShowForm(true);
  };

  const handleUpdateAccount = async (accountData) => {
    try {
      const response = await accountService.updateAccount(editingAccount.id, accountData);
      dispatch({ type: 'UPDATE_ACCOUNT', payload: response.data.data });
      setShowForm(false);
      setEditingAccount(null);
    } catch (error) {
      console.error('Error updating account:', error);
      alert('Error updating account: ' + error.response?.data?.message || error.message);
    }
  };

  const handleDeleteAccount = async (accountId) => {
    if (window.confirm('Are you sure you want to delete this account?')) {
      try {
        await accountService.deleteAccount(accountId);
        dispatch({ type: 'DELETE_ACCOUNT', payload: accountId });
      } catch (error) {
        console.error('Error deleting account:', error);
        alert('Error deleting account: ' + error.response?.data?.message || error.message);
      }
    }
  };

  return (
    <div className="accounts-page">
      <div className="page-header">
        <h1>Accounts</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Add Account
        </button>
      </div>

      {showForm && (
        <AccountForm
          account={editingAccount}
          onSubmit={editingAccount ? handleUpdateAccount : handleCreateAccount}
          onCancel={() => {
            setShowForm(false);
            setEditingAccount(null);
          }}
        />
      )}

      <AccountList
        accounts={state.accounts}
        onEdit={handleEditAccount}
        onDelete={handleDeleteAccount}
      />
    </div>
  );
}

export default Accounts;
