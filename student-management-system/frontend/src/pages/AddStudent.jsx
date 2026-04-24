import { useState } from "react";
import { createStudent } from "../services/studentService";
import { useNavigate } from "react-router-dom";

function AddStudent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    course: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    await createStudent(form);
    navigate("/students");
  };

  const styles = {
    container: { padding: "20px", fontFamily: "Arial", maxWidth: "400px" },
    input: {
      width: "100%",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "5px",
      border: "1px solid #ccc"
    },
    button: {
      width: "100%",
      padding: "10px",
      background: "#28a745",
      color: "white",
      border: "none",
      borderRadius: "5px"
    }
  };

  return (
    <div style={styles.container}>
      <h2>➕ Add Student</h2>

      <form onSubmit={submit}>
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="age"
          placeholder="Age"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="course"
          placeholder="Course"
          onChange={handleChange}
          style={styles.input}
        />

        <button style={styles.button}>Save Student</button>
      </form>
    </div>
  );
}

export default AddStudent;