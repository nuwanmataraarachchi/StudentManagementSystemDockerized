import { Routes, Route, Link } from "react-router-dom";

import Home from "../pages/Home";
import StudentList from "../pages/StudentList";
import AddStudent from "../pages/AddStudent";
import UpdateStudent from "../pages/UpdateStudent";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/students">Students</Link> |{" "}
        <Link to="/add">Add Student</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/update/:id" element={<UpdateStudent />} />
      </Routes>

    </div>
  );
}

export default App;