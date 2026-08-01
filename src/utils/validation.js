/**
 * Validates a transaction form's field values.
 * Returns an object keyed by field name -> error message.
 * An empty object means the form is valid.
 */
export function validateTransaction({ type, amount, category, date, description }) {
  const errors = {};

  if (type !== 'income' && type !== 'expense') {
    errors.type = 'Please select income or expense.';
  }

  const numericAmount = Number(amount);
  if (amount === '' || amount === null || amount === undefined) {
    errors.amount = 'Amount is required.';
  } else if (Number.isNaN(numericAmount)) {
    errors.amount = 'Amount must be a number.';
  } else if (numericAmount <= 0) {
    errors.amount = 'Amount must be greater than zero.';
  } else if (numericAmount > 10_000_000) {
    errors.amount = 'Amount seems unrealistically large.';
  }

  if (!category) {
    errors.category = 'Please choose a category.';
  }

  if (!date) {
    errors.date = 'Date is required.';
  } else {
    const parsed = new Date(date);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (Number.isNaN(parsed.getTime())) {
      errors.date = 'Enter a valid date.';
    } else if (parsed > today) {
      errors.date = 'Date cannot be in the future.';
    }
  }

  if (description && description.length > 120) {
    errors.description = 'Description must be 120 characters or fewer.';
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
