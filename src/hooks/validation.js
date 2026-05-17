import { z } from 'zod';

// Validation schemas
export const accountSchema = z.object({
  name: z.string().min(1, 'Account name is required'),
  type: z.enum(['CASH', 'BANK', 'E_WALLET', 'INVESTMENT', 'CREDIT_CARD']),
  balance: z.number().min(0, 'Balance cannot be negative'),
  currency: z.string().min(1, 'Currency is required')
});

export const transactionSchema = z.object({
  amount: z.number().positive('Amount must be positive'),
  description: z.string().optional(),
  date: z.string().datetime('Invalid date format'),
  type: z.enum(['INCOME', 'EXPENSE', 'TRANSFER']),
  accountId: z.string().min(1, 'Account is required'),
  categoryId: z.string().optional()
});

export const categorySchema = z.object({
  name: z.string().min(1, 'Category name is required'),
  type: z.enum(['INCOME', 'EXPENSE']),
  color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Invalid color format')
});

// Validation functions
export const validateAccount = (data) => {
  try {
    accountSchema.parse(data);
    return { isValid: true, errors: null };
  } catch (error) {
    return { 
      isValid: false, 
      errors: error.errors.map(err => ({
        path: err.path[0],
        message: err.message
      }))
    };
  }
};

export const validateTransaction = (data) => {
  try {
    transactionSchema.parse(data);
    return { isValid: true, errors: null };
  } catch (error) {
    return { 
      isValid: false, 
      errors: error.errors.map(err => ({
        path: err.path[0],
        message: err.message
      }))
    };
  }
};

export const validateCategory = (data) => {
  try {
    categorySchema.parse(data);
    return { isValid: true, errors: null };
  } catch (error) {
    return { 
      isValid: false, 
      errors: error.errors.map(err => ({
        path: err.path[0],
        message: err.message
      }))
    };
  }
};
