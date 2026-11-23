import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate(); 
  const handleLogout = () => {
    logout();
    navigate('/'); 
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <span>Auto<span className="logo-text-accent">Premium</span></span>
        </Link>
        
        <div className="navbar-links">
          <NavLink to="/catalog" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Каталог</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>О нас</NavLink>
          <NavLink to="/contacts" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Контакты</NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Избранное</NavLink>
          
          {user ? (
            <div className="user-profile">
              <span className="user-name">
                <span>{user.name}</span>
              </span>
              <button onClick={handleLogout} className="logout-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                Выйти
              </button>
            </div>
          ) : (
            <NavLink to="/login" className="login-btn">
              Войти
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}