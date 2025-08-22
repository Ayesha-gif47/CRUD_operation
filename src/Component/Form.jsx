import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import CRUD from "./CRUD"; // import child component

const Form = () => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    roll: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  // Load data from localStorage on page load
  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);
  }, []);

  // Save data to localStorage whenever students change
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add / Update student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.course || !formData.roll) {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      // Update student
      const updatedStudents = students.map((s, i) =>
        i === editIndex ? formData : s
      );
      setStudents(updatedStudents);
      setEditIndex(null);
    } else {
      // Add new student
      setStudents([...students, formData]);
    }

    // Reset form
    setFormData({ name: "", email: "", course: "", roll: "" });
  };

  return (
    <div className=" py-5 bg-light min-vh-100">
      <h1 className="text-center mb-4">Student Registration</h1>

      {/* Registration Form */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto bg-white p-4 rounded shadow-sm"
        style={{ maxWidth: "600px" }}
      >
        <div className="mb-3">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            name="roll"
            placeholder="Roll Number"
            value={formData.roll}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          {editIndex !== null ? "Update Student" : "Register Student"}
        </button>
      </form>

      {/* Pass props to CRUD Component */}
      <CRUD
        students={students}
        setStudents={setStudents}
        setFormData={setFormData}
        setEditIndex={setEditIndex}
      />
    </div>
  );
};

export default Form;
