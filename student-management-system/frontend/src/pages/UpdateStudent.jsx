import { useEffect, useState } from "react";
import { getStudents, updateStudent } from "../services/studentService";
import { useNavigate, useParams } from "react-router-dom";

function UpdateStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    course: ""
  });

  useEffect(() => {
    const load = async () => {
      const res = await getStudents();
      const student = res.data.find((s) => s._id === id);
      if (student) setForm(student);
    };
    load();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    await updateStudent(id, form);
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
      background: "#4d79ff",
      color: "white",
      border: "none",
      borderRadius: "5px"
    }
  };

  return (
    <div style={styles.container}>
      <h2>✏️ Update Student</h2>

      <form onSubmit={submit}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="age"
          value={form.age}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="course"
          value={form.course}
          onChange={handleChange}
          style={styles.input}
        />

        <button style={styles.button}>Update Student</button>
      </form>
    </div>
  );
}

export default UpdateStudent;