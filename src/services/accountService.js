import api from './api';

export const accountService = {
  // Get all accounts
  getAccounts: () => api.get('/accounts'),

  // Get account by ID
  getAccount: (id) => api.get(`/accounts/${id}`),

  // Create new account
  createAccount: (accountData) => api.post('/accounts', accountData),

  // Update account
  updateAccount: (id, accountData) => api.put(`/accounts/${id}`, accountData),

  // Delete account
  deleteAccount: (id) => api.delete(`/accounts/${id}`),
};

export default accountService;
