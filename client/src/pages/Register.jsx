import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { register, reset } from '../redux/slices/authSlice';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: '',
  });

  const [formErrors, setFormErrors] = useState({});

  const { name, email, password, password2 } = formData;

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
    
    if (!name.trim()) {
      errors.name = 'Name is required';
    } else if (name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    } else if (name.length > 50) {
      errors.name = 'Name cannot exceed 50 characters';
    }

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

    if (!password2) {
      errors.password2 = 'Please confirm your password';
    } else if (password !== password2) {
      errors.password2 = 'Passwords do not match';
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
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
    };

    dispatch(register(userData));
  };

  return (
    <div className="container">
      <section className="heading">
        <h1>Register</h1>
        <p>Create your account</p>
      </section>

      <section className="form">
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <input
              type="text"
              className={`form-control ${formErrors.name ? 'error' : ''}`}
              id="name"
              name="name"
              value={name}
              placeholder="Enter your full name"
              onChange={onChange}
             
            />
            {formErrors.name && (
              <div className="text-danger small">{formErrors.name}</div>
            )}
          </div>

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
              placeholder="Enter password"
              onChange={onChange}
              
            />
            {formErrors.password && (
              <div className="text-danger small">{formErrors.password}</div>
            )}
          </div>

          <div className="form-group">
            <input
              type="password"
              className={`form-control ${formErrors.password2 ? 'error' : ''}`}
              id="password2"
              name="password2"
              value={password2}
              placeholder="Confirm password"
              onChange={onChange}
              
            />
            {formErrors.password2 && (
              <div className="text-danger small">{formErrors.password2}</div>
            )}
          </div>

          <div className="form-group">
            <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
              {isLoading ? 'Creating Account...' : 'Register'}
            </button>
          </div>
        </form>
        <p className="text-center">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </section>
    </div>
  );
};

export default Register;