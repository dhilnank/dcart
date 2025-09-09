let token = null;

// Set token in memory and localStorage
export const setToken = (newToken) => {
  token = newToken;
  localStorage.setItem('authToken', newToken);
};

// Get token from memory or localStorage
export const getToken = () => {
  if (token) return token;

  const storedToken = localStorage.getItem('authToken');
  token = storedToken;
  return token;
};

// Clear token from memory and localStorage
export const clearToken = () => {
  token = null;
  localStorage.removeItem('authToken');
};
