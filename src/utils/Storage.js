export const getTokenFromLocalStorage = () => localStorage.getItem('accessToken');
export const setTokenAtLocalStorage = (token) => {
  localStorage.removeItem('accessToken'); // Remove existing token first
  localStorage.setItem('accessToken', token); // Set new token
};
export const removeTokenFromLocalStorage = () => localStorage.removeItem('accessToken');
