import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>📚 CourseQ&A</h1>
          <span className="subtitle">Student Q&A Community</span>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/create" className="nav-link create-btn">Create Post</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header; 