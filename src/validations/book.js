export const validateBook = (data) => {
  const errors = {};
  if (!data.title) errors.title = 'Title is required';
  if (!data.author) errors.author = 'Author is required';
  if (!data.isbn) errors.isbn = 'ISBN is required';
  if (!data.category) errors.category = 'Category is required';
  if (!data.quantity || data.quantity < 1) errors.quantity = 'Quantity must be at least 1';
  return { errors, isValid: Object.keys(errors).length === 0 };
};
