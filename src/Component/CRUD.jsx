import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


const CRUD = ({ students = [], setStudents, setFormData, setEditIndex }) => {
  // Edit student
  const handleEdit = (index) => {
    setFormData(students[index]);
    setEditIndex(index);
  };

  // Delete student
  const handleDelete = (index) => {
    const filtered = students.filter((_, i) => i !== index);
    setStudents(filtered);
  };

  return (
    <div className="mt-5">
      <h2 className="mb-3">Registered Students</h2>
      {!students && students.length === 0 ? (
        <p className="text-muted">No students registered yet.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Roll No</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.roll}</td>
                <td>
                  <button
                    onClick={() => handleEdit(index)}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CRUD;
