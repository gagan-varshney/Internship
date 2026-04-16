import axios from "axios";

const API = axios.create({
  baseURL: "https://task-flow-api-mju4.onrender.com/api/v1"
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = token;
  }
  return req;
});

export default API;