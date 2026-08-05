import "../styles/home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="hero-container">
      <div className="hero-card">
        <p className="hero-badge">MERN SaaS Learning Project</p>

        <h1 className="hero-title">
          Welcome to Venkat Book Dashboard 📚
        </h1>

        <p className="hero-subtitle">
          A modern full-stack MERN application for managing books with JWT
          authentication, protected routes, search, pagination, and a clean
          dashboard experience.
        </p>

        <div className="hero-grid">
          <div>
            <h3>What You Can Do</h3>
            <ul>
              <li>Register and login securely</li>
              <li>Create, update, and delete books</li>
              <li>Search books by title or author</li>
              <li>Browse data with backend pagination</li>
              <li>Use a responsive dashboard layout</li>
            </ul>
          </div>

          <div>
            <h3>Tech Stack</h3>
            <ul>
              <li><strong>Frontend:</strong> React 18 + Vite</li>
              <li><strong>State:</strong> Context API</li>
              <li><strong>HTTP:</strong> Axios</li>
              <li><strong>Backend:</strong> Node.js + Express</li>
              <li><strong>Database:</strong> MongoDB + Mongoose</li>
              <li><strong>Auth:</strong> JWT</li>
            </ul>
          </div>
        </div>

        <p className="hero-footer">
          New users should register first, then log in to access the dashboard.
        </p>

        <div className="hero-actions">
          <Link to="/register" className="auth-btn">
            Register
          </Link>

          <Link to="/login" className="auth-btn auth-btn-secondary">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;