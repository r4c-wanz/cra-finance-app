import React, { useState, useEffect } from 'react';
import './AccountForm.css';

function AccountForm({ account, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    type: 'CASH',
    balance: '',
    currency: 'IDR'
  });

  useEffect(() => {
    if (account) {
      setFormData({
        name: account.name,
        type: account.type,
        balance: account.balance.toString(),
        currency: account.currency
      });
    }
  }, [account]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const submitData = {
      ...formData,
      balance: parseFloat(formData.balance) || 0
    };

    onSubmit(submitData);
  };

  const accountTypes = [
    { value: 'CASH', label: 'Cash' },
    { value: 'BANK', label: 'Bank Account' },
    { value: 'E_WALLET', label: 'E-Wallet' },
    { value: 'INVESTMENT', label: 'Investment' },
    { value: 'CREDIT_CARD', label: 'Credit Card' }
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{account ? 'Edit Account' : 'Add New Account'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Account Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., BCA Savings, Cash Wallet"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Account Type *</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="form-input"
              required
            >
              {accountTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Initial Balance</label>
            <input
              type="number"
              step="0.01"
              name="balance"
              value={formData.balance}
              onChange={handleChange}
              className="form-input"
              placeholder="0.00"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Currency</label>
            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="form-input"
            >
              <option value="IDR">IDR - Indonesian Rupiah</option>
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="SGD">SGD - Singapore Dollar</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {account ? 'Update' : 'Create'} Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AccountForm;
