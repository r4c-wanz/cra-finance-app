// Format currency
export const formatCurrency = (amount, currency = 'IDR') => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

// Format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Get transaction type color
export const getTransactionTypeColor = (type) => {
  switch (type) {
    case 'INCOME':
      return '#28a745';
    case 'EXPENSE':
      return '#dc3545';
    case 'TRANSFER':
      return '#007bff';
    default:
      return '#6c757d';
  }
};

// Get account type label
export const getAccountTypeLabel = (type) => {
  const types = {
    CASH: 'Cash',
    BANK: 'Bank',
    E_WALLET: 'E-Wallet',
    INVESTMENT: 'Investment',
    CREDIT_CARD: 'Credit Card'
  };
  return types[type] || type;
};
