import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createStudent } from '../services/api';

const AddStudent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    grade: ''
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createStudent(formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating student');
      setLoading(false);
    }
  };

  return (
    <div className="form-container fade-in">
      <div className="form-card glass-panel">
        <div className="form-header">
          <h2>Add New Student</h2>
          <p>Enter the details to enroll a new student.</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="e.g. John Doe"
              required 
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="e.g. john@example.com"
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Age</label>
              <input 
                type="number" 
                name="age" 
                value={formData.age} 
                onChange={handleChange} 
                placeholder="e.g. 20"
                required 
                min="0"
              />
            </div>
            <div className="form-group half">
              <label>Grade/Class</label>
              <input 
                type="text" 
                name="grade" 
                value={formData.grade} 
                onChange={handleChange} 
                placeholder="e.g. Sophomore"
                required 
              />
            </div>
          </div>

          <div className="form-actions">
            <Link to="/" className="btn-secondary">Cancel</Link>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudent;
