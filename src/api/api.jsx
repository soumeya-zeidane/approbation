import axios from "axios";

const api = axios.create({
  baseURL: "https://192.168.0.32:50000/b1s/v2",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});
export default api;
