import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './Categories.css';

function Categories() {
  const { state } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    type: 'EXPENSE',
    color: '#007bff'
  });

  // Group transactions by category for statistics
  const categoryStats = state.transactions.reduce((acc, transaction) => {
    if (transaction.category) {
      const categoryId = transaction.category.id;
      if (!acc[categoryId]) {
        acc[categoryId] = {
          ...transaction.category,
          totalAmount: 0,
          transactionCount: 0
        };
      }
      acc[categoryId].totalAmount += transaction.amount;
      acc[categoryId].transactionCount += 1;
    }
    return acc;
  }, {});

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    // In a real app, you would call categoryService.createCategory here
    console.log('Creating category:', categoryForm);
    setShowForm(false);
    setCategoryForm({ name: '', type: 'EXPENSE', color: '#007bff' });
  };

  const predefinedColors = [
    '#007bff', '#28a745', '#dc3545', '#ffc107', '#6f42c1',
    '#e83e8c', '#fd7e14', '#20c997', '#6610f2', '#6c757d'
  ];

  return (
    <div className="categories-page">
      <div className="page-header">
        <h1>Categories</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Add Category
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Add New Category</h2>
            <form onSubmit={handleCreateCategory}>
              <div className="form-group">
                <label className="form-label">Category Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm(prev => ({
                    ...prev,
                    name: e.target.value
                  }))}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Type</label>
                <select
                  className="form-input"
                  value={categoryForm.type}
                  onChange={(e) => setCategoryForm(prev => ({
                    ...prev,
                    type: e.target.value
                  }))}
                >
                  <option value="EXPENSE">Expense</option>
                  <option value="INCOME">Income</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Color</label>
                <div className="color-picker">
                  {predefinedColors.map(color => (
                    <button
                      key={color}
                      type="button"
                      className={`color-option ${categoryForm.color === color ? 'selected' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setCategoryForm(prev => ({ ...prev, color }))}
                    />
                  ))}
                </div>
              </div>

              <div className="form-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="categories-grid">
        {Object.values(categoryStats).map(category => (
          <div 
            key={category.id} 
            className="category-card card"
            style={{ borderLeftColor: category.color }}
          >
            <div className="category-header">
              <div 
                className="category-color"
                style={{ backgroundColor: category.color }}
              />
              <h3 className="category-name">{category.name}</h3>
              <span className="category-type">{category.type}</span>
            </div>
            
            <div className="category-stats">
              <div className="stat">
                <span className="stat-label">Total Amount:</span>
                <span className="stat-value">
                  ${category.totalAmount.toFixed(2)}
                </span>
              </div>
              <div className="stat">
                <span className="stat-label">Transactions:</span>
                <span className="stat-value">{category.transactionCount}</span>
              </div>
            </div>
          </div>
        ))}

        {Object.keys(categoryStats).length === 0 && (
          <div className="empty-state">
            <p>No categories with transactions found. Create categories and assign them to transactions!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Categories;
