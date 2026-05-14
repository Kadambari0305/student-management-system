import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="brand-logo">🎓 EduManage</Link>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Students</Link>
        <Link to="/add" className="nav-link btn-primary">Add New Student</Link>
      </div>
    </nav>
  );
};

export default Navbar;
