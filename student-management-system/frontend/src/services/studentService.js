import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/students"
});

export const getStudents = () => API.get("/");
export const createStudent = (data) => API.post("/", data);
export const deleteStudent = (id) => API.delete(`/${id}`);
export const updateStudent = (id, data) => API.put(`/${id}`, data);