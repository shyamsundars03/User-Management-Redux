import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const isAdmin = user?.email === 'admin@gmail.com'; 

  const onLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="nav-content">
        <div>
          <Link to="/" className={isActive('/')}>Home</Link>
          {user && (
            <>
              <Link to="/profile" className={isActive('/profile')}>Profile</Link>
              
              {isAdmin && (
                <>
                  <Link to="/admin" className={isActive('/admin')}>Admin Dashboard</Link>
                  <Link to="/admin/users" className={isActive('/admin/users')}>User Management</Link>
                </>
              )}
            </>
          )}
        </div>
        
        <div className="nav-links">
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span>Welcome, {user.name}</span>
              {user.profileImage && (
                <img 
                  src={user.profileImage} 
                  alt="Profile" 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }} 
                />
              )}
              <button onClick={onLogout} className="btn btn-secondary btn-sm">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className={isActive('/login')}>Login</Link>
              <Link to="/register" className={isActive('/register')}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;