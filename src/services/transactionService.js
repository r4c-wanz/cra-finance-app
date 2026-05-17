import api from './api';

export const transactionService = {
  // Get all transactions with optional filters
  getTransactions: (filters = {}) => api.get('/transactions', { params: filters }),

  // Get transaction by ID
  getTransaction: (id) => api.get(`/transactions/${id}`),

  // Create new transaction
  createTransaction: (transactionData) => api.post('/transactions', transactionData),

  // Update transaction
  updateTransaction: (id, transactionData) => api.put(`/transactions/${id}`, transactionData),

  // Delete transaction
  deleteTransaction: (id) => api.delete(`/transactions/${id}`),

  // Get transaction summary
  getSummary: (startDate, endDate) => api.get('/transactions/summary', {
    params: { startDate, endDate }
  }),
};

export default transactionService;
