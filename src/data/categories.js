export const INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investment',
  'Gift',
  'Other Income'
];

export const EXPENSE_CATEGORIES = [
  'Rent',
  'Food',
  'Utilities',
  'Transportation',
  'Entertainment',
  'Healthcare',
  'Shopping',
  'Education',
  'Other Expense'
];

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];

// Stable color per category so pie/bar charts stay consistent across renders
export const CATEGORY_COLORS = {
  Salary: '#4f8a6d',
  Freelance: '#6aa87c',
  Investment: '#8fbf9b',
  Gift: '#b7d8bd',
  'Other Income': '#d9ecd9',
  Rent: '#d97757',
  Food: '#e0985f',
  Utilities: '#e8b768',
  Transportation: '#c77b8f',
  Entertainment: '#a373a8',
  Healthcare: '#7d7fb0',
  Shopping: '#5f8fc7',
  Education: '#5aa3a3',
  'Other Expense': '#9b9b9b'
};

export function categoriesForType(type) {
  if (type === 'income') return INCOME_CATEGORIES;
  if (type === 'expense') return EXPENSE_CATEGORIES;
  return ALL_CATEGORIES;
}
