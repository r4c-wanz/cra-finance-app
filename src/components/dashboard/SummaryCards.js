import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import './SummaryCards.css';

function SummaryCards({ summary, accounts }) {
  const totalIncome = summary.INCOME || 0;
  const totalExpense = summary.EXPENSE || 0;
  const netFlow = totalIncome - totalExpense;

  return (
    <div className="summary-cards">
      <div className="summary-card income">
        <div className="summary-icon">📥</div>
        <div className="summary-info">
          <h3>Total Income</h3>
          <p className="summary-amount positive">{formatCurrency(totalIncome)}</p>
        </div>
      </div>

      <div className="summary-card expense">
        <div className="summary-icon">📤</div>
        <div className="summary-info">
          <h3>Total Expense</h3>
          <p className="summary-amount negative">{formatCurrency(totalExpense)}</p>
        </div>
      </div>

      <div className="summary-card net">
        <div className="summary-icon">⚖️</div>
        <div className="summary-info">
          <h3>Net Flow</h3>
          <p className={`summary-amount ${netFlow >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(netFlow)}
          </p>
        </div>
      </div>

      <div className="summary-card accounts">
        <div className="summary-icon">💳</div>
        <div className="summary-info">
          <h3>Total Accounts</h3>
          <p className="summary-count">{accounts.length}</p>
        </div>
      </div>
    </div>
  );
}

export default SummaryCards;
