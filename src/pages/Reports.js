import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { transactionService } from '../services';
import { formatCurrency, formatDate } from '../utils/formatters';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './Reports.css';

function Reports() {
  const { state } = useApp();
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReportData();
  }, [dateRange]);

  const loadReportData = async () => {
    setLoading(true);
    try {
      const response = await transactionService.getSummary(dateRange.startDate, dateRange.endDate);
      setSummary(response.data.data);
    } catch (error) {
      console.error('Error loading report data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Prepare data for charts
  const expenseByCategory = state.transactions
    .filter(t => t.type === 'EXPENSE' && t.category)
    .reduce((acc, transaction) => {
      const categoryName = transaction.category.name;
      if (!acc[categoryName]) {
        acc[categoryName] = 0;
      }
      acc[categoryName] += transaction.amount;
      return acc;
    }, {});

  const pieChartData = Object.entries(expenseByCategory).map(([name, value]) => ({
    name,
    value
  }));

  const monthlyData = state.transactions.reduce((acc, transaction) => {
    const month = new Date(transaction.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    });
    
    if (!acc[month]) {
      acc[month] = { month, income: 0, expense: 0 };
    }
    
    if (transaction.type === 'INCOME') {
      acc[month].income += transaction.amount;
    } else if (transaction.type === 'EXPENSE') {
      acc[month].expense += transaction.amount;
    }
    
    return acc;
  }, {});

  const barChartData = Object.values(monthlyData).slice(-6); // Last 6 months

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  return (
    <div className="reports-page">
      <div className="page-header">
        <h1>Financial Reports</h1>
        <div className="date-filter">
          <div className="form-group">
            <label className="form-label">Start Date</label>
            <input
              type="date"
              className="form-input"
              value={dateRange.startDate}
              onChange={(e) => setDateRange(prev => ({
                ...prev,
                startDate: e.target.value
              }))}
            />
          </div>
          <div className="form-group">
            <label className="form-label">End Date</label>
            <input
              type="date"
              className="form-input"
              value={dateRange.endDate}
              onChange={(e) => setDateRange(prev => ({
                ...prev,
                endDate: e.target.value
              }))}
            />
          </div>
        </div>
      </div>

      {loading && <div className="loading">Loading report data...</div>}

      {/* Summary Cards */}
      <div className="report-summary">
        <div className="summary-card">
          <h3>Total Income</h3>
          <p className="amount positive">{formatCurrency(summary.INCOME || 0)}</p>
        </div>
        <div className="summary-card">
          <h3>Total Expense</h3>
          <p className="amount negative">{formatCurrency(summary.EXPENSE || 0)}</p>
        </div>
        <div className="summary-card">
          <h3>Net Flow</h3>
          <p className={`amount ${(summary.INCOME - summary.EXPENSE) >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency((summary.INCOME || 0) - (summary.EXPENSE || 0))}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-container card">
          <h3>Income vs Expense (Last 6 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
              <Bar dataKey="income" fill="#28a745" name="Income" />
              <Bar dataKey="expense" fill="#dc3545" name="Expense" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container card">
          <h3>Expenses by Category</h3>
          {pieChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(1)}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data">No expense data available for the selected period</div>
          )}
        </div>
      </div>

      {/* Transaction Statistics */}
      <div className="statistics-section card">
        <h3>Transaction Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Total Transactions:</span>
            <span className="stat-value">{state.transactions.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Income Transactions:</span>
            <span className="stat-value">
              {state.transactions.filter(t => t.type === 'INCOME').length}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Expense Transactions:</span>
            <span className="stat-value">
              {state.transactions.filter(t => t.type === 'EXPENSE').length}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Average Income:</span>
            <span className="stat-value">
              {formatCurrency(
                state.transactions
                  .filter(t => t.type === 'INCOME')
                  .reduce((sum, t) => sum + t.amount, 0) / 
                Math.max(state.transactions.filter(t => t.type === 'INCOME').length, 1)
              )}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Average Expense:</span>
            <span className="stat-value">
              {formatCurrency(
                state.transactions
                  .filter(t => t.type === 'EXPENSE')
                  .reduce((sum, t) => sum + t.amount, 0) / 
                Math.max(state.transactions.filter(t => t.type === 'EXPENSE').length, 1)
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
