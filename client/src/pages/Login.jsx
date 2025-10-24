import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { login, reset } from '../redux/slices/authSlice';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [formErrors, setFormErrors] = useState({});

  const { email, password } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isError) {
      toast.error(message);
    }

    if (isSuccess || user) {
      navigate('/');
    }

    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);

  const validateForm = () => {
    const errors = {};
    
    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const userData = {
      email: email.toLowerCase().trim(),
      password,
    };

    dispatch(login(userData));
  };

  return (
    <div className="container">
      <section className="heading">
        <h1>Login</h1>
        <p>Login to your account</p>
      </section>

      <section className="form">
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <input
              type="email"
              className={`form-control ${formErrors.email ? 'error' : ''}`}
              id="email"
              name="email"
              value={email}
              placeholder="Enter your email"
              onChange={onChange}
              
            />
            {formErrors.email && (
              <div className="text-danger small">{formErrors.email}</div>
            )}
          </div>
          
          <div className="form-group">
            <input
              type="password"
              className={`form-control ${formErrors.password ? 'error' : ''}`}
              id="password"
              name="password"
              value={password}
              placeholder="Enter your password"
              onChange={onChange}
              
            />
            {formErrors.password && (
              <div className="text-danger small">{formErrors.password}</div>
            )}
          </div>

          <div className="form-group">
            <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </div>
        </form>
        <p className="text-center">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </section>
    </div>
  );
};

export default Login;