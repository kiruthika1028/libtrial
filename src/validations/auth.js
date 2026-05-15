export const validateRegister = (data) => {
  const errors = {};
  if (!data.name || data.name.length < 2) errors.name = 'Name must be at least 2 characters';
  if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) errors.email = 'Invalid email address';
  if (!data.password || data.password.length < 6) errors.password = 'Password must be at least 6 characters';
  return { errors, isValid: Object.keys(errors).length === 0 };
};

export const validateLogin = (data) => {
  const errors = {};
  if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) errors.email = 'Invalid email address';
  if (!data.password) errors.password = 'Password is required';
  return { errors, isValid: Object.keys(errors).length === 0 };
};
