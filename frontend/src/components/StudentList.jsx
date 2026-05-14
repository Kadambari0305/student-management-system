import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStudents, deleteStudent } from '../services/api';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await getStudents();
      setStudents(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching students:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent(id);
        setStudents(students.filter(student => student._id !== id));
      } catch (error) {
        console.error('Error deleting student:', error);
      }
    }
  };

  if (loading) return <div className="loader">Loading...</div>;

  return (
    <div className="student-list-container fade-in">
      <div className="page-header">
        <h2>Student Directory</h2>
        <p>Manage and view all enrolled students.</p>
      </div>
      
      {students.length === 0 ? (
        <div className="empty-state">
          <p>No students found. Add some to get started!</p>
          <Link to="/add" className="btn-primary mt-4">Add Student</Link>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Grade</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>
                    <div className="student-name-cell">
                      <div className="avatar">{student.name.charAt(0).toUpperCase()}</div>
                      <span className="name">{student.name}</span>
                    </div>
                  </td>
                  <td>{student.email}</td>
                  <td>{student.age}</td>
                  <td><span className="badge">{student.grade}</span></td>
                  <td className="actions-cell">
                    <Link to={`/edit/${student._id}`} className="btn-icon edit">
                      ✎ Edit
                    </Link>
                    <button onClick={() => handleDelete(student._id)} className="btn-icon delete">
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
