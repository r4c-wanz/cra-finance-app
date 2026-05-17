import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { transactionService } from '../services';
import { formatCurrency } from '../utils/formatters';
import SummaryCards from '../components/dashboard/SummaryCards';
import ExpenseChart from '../components/dashboard/ExpenseChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import './Dashboard.css';

function Dashboard() {
  const { state } = useApp();
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSummary();
  }, []);

  const loadSummary = async () => {
    try {
      const response = await transactionService.getSummary();
      setSummary(response.data.data);
    } catch (error) {
      console.error('Error loading summary:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalBalance = state.accounts.reduce((sum, account) => sum + account.balance, 0);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="total-balance">
          Total Balance: <span className="balance-amount">{formatCurrency(totalBalance)}</span>
        </div>
      </div>

      <SummaryCards summary={summary} accounts={state.accounts} />
      
      <div className="dashboard-charts">
        <div className="chart-section">
          <ExpenseChart transactions={state.transactions} />
        </div>
        <div className="recent-section">
          <RecentTransactions transactions={state.transactions.slice(0, 5)} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
