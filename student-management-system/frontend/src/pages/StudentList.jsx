import { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/studentService";
import { Link } from "react-router-dom";

function StudentList() {
  const [students, setStudents] = useState([]);

  const load = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    await deleteStudent(id);
    load();
  };

  const styles = {
    container: { padding: "20px", fontFamily: "Arial" },
    header: { display: "flex", justifyContent: "space-between", marginBottom: "20px" },
    table: { width: "100%", borderCollapse: "collapse" },
    thtd: { border: "1px solid #ddd", padding: "10px" },
    button: {
      padding: "6px 10px",
      margin: "2px",
      border: "none",
      cursor: "pointer",
      borderRadius: "5px"
    },
    deleteBtn: { background: "#ff4d4d", color: "white" },
    editBtn: { background: "#4d79ff", color: "white" }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>👨‍🎓 Students</h2>
        <Link to="/add">
          <button style={{ ...styles.button, background: "#28a745", color: "white" }}>
            + Add Student
          </button>
        </Link>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.thtd}>Name</th>
            <th style={styles.thtd}>Age</th>
            <th style={styles.thtd}>Course</th>
            <th style={styles.thtd}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td style={styles.thtd}>{s.name}</td>
              <td style={styles.thtd}>{s.age}</td>
              <td style={styles.thtd}>{s.course}</td>
              <td style={styles.thtd}>
                <button
                  style={{ ...styles.button, ...styles.deleteBtn }}
                  onClick={() => remove(s._id)}
                >
                  Delete
                </button>

                <Link to={`/update/${s._id}`}>
                  <button style={{ ...styles.button, ...styles.editBtn }}>
                    Edit
                  </button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;