import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Home = () => {
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.email === 'admin@gmail.com'; 
  return (
    <div className="container">
      <section className="heading">
        <h1>Welcome to User Management System</h1>
        {user ? (



          <div>
            <p>Hello, <strong>{user.name}</strong>!</p>
            <p>Your account is: <span className={`badge ${user.isActive ? 'bg-success' : 'bg-danger'}`}>
              {user.isActive ? 'Active' : 'Blocked'}
            </span></p>
            <div style={{ marginTop: '2rem' }}>


              <Link  to="/profile"  className="btn btn-primary me-2" >     Go to Profile    </Link>


              {isAdmin && (
                <>
                <Link  to="/admin"    className="btn btn-warning"      >    Admin Dashboard   </Link>
                </>
              ) 
            
              }

            </div>
          </div>


        ) : (
          <div>
            <p>Please login or register to continue.</p>
            <div style={{ marginTop: '2rem' }}>


              <Link   to="/login"  className="btn btn-primary me-2"  > Login   </Link>
              <Link   to="/register" className="btn btn-secondary"  >  Register </Link>


            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;