import api from "./utils/api";

const authProvider = {
  login: ({ username, password }) => {
    return api.post("/auth/login", { email: username, password }).then(({ data }) => {
      localStorage.setItem(process.env.REACT_APP_JWT_STORAGE_KEY, data.token);
    });
  },
  logout: () => {
    localStorage.removeItem(process.env.REACT_APP_JWT_STORAGE_KEY);
    return Promise.resolve();
  },
  checkAuth: () => {
    return localStorage.getItem(process.env.REACT_APP_JWT_STORAGE_KEY)
      ? Promise.resolve()
      : Promise.reject();
  },
  checkError: (error) => {
    const status = error.status || error.response?.status;
    if (status === 401 || status === 403) {
      localStorage.removeItem(process.env.REACT_APP_JWT_STORAGE_KEY);
      return Promise.reject();
    }
    return Promise.resolve();
  },
  getPermissions: () => Promise.resolve(),
};

export default authProvider;
