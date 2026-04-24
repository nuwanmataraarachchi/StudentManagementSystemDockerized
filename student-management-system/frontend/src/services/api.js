import axios from "axios";

const API = axios.create({
  baseURL: "/students"
});

export default API;