export const storage = {
  getToken: () => localStorage.getItem('auth_token'),
  setToken: (token: string) => localStorage.setItem('auth_token', token),
  clearToken: () => localStorage.removeItem('auth_token'),
  getTheme: () => localStorage.getItem('theme') || 'dark',
  setTheme: (theme: 'light' | 'dark') => localStorage.setItem('theme', theme),
  getUser: () => {
    const value = localStorage.getItem('auth_user');
    return value ? JSON.parse(value) : null;
  },
  setUser: (user: unknown) => localStorage.setItem('auth_user', JSON.stringify(user)),
  clearUser: () => localStorage.removeItem('auth_user')
};
