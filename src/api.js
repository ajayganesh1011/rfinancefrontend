import axios from "axios";

const API = axios.create({
  baseURL: "https://rfinance-yglq.onrender.com/api", // backend URL
    // baseURL: "http://localhost:5000/api", // backend URL
});

// Attach JWT token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("raynott_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// AUTH
export const registerUser = async (data) => {
  const res = await API.post("/auth/register", data);
  return res.data;
};

export const loginUser = async (data) => {
  const res = await API.post("/auth/login", data);
  return res.data;
};

export const getProfile = async () => {
  const res = await API.get("/auth/profile");
  return res.data;
};

export const updateProfile = async (data) => {
  const res = await API.put("/auth/profile", data);
  return res.data;
};

// DASHBOARD
export const getDashboardStats = async () => {
  const res = await API.get("/dashboard/stats");
  return res.data;
};

// TRANSACTIONS
export const getTransactions = async () => {
  const res = await API.get("/dashboard/transactions");
  return res.data;
};

export default API;
