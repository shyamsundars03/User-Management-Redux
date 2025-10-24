import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { getUsers, createUser, updateUser, deleteUser, reset } from '../redux/slices/adminSlice';
import { decrement, increment } from '../redux/slices/counterSlice';

const UserManagement = () => {



const count= useSelector((s)=>s.counter.count)



const handleIncre = ()=>{
  dispatch(increment())
}

const handledecre = ()=>{
  dispatch(decrement())
}









  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    isActive: true
  });
  const [formErrors, setFormErrors] = useState({});

  const dispatch = useDispatch();
  const { users, pagination, isLoading, isError, message } = useSelector((state) => state.admin);

  useEffect(() => {
    console.log(' Dispatching getUsers...');
    dispatch(getUsers({ page: 1, search: searchTerm }));
  }, [dispatch, searchTerm]);


  useEffect(() => {
    if (isError && message) {
      toast.error(`Error: ${message}`);
      dispatch(reset());
    }
  }, [isError, message, dispatch]);


  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    } else if (formData.name.length > 50) {
      errors.name = 'Name cannot exceed 50 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!editingUser && !formData.password) {
      errors.password = 'Password is required';
    } else if (!editingUser && formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      if (editingUser) {
        const result = await dispatch(updateUser({ 
          id: editingUser._id, 
          userData: formData 
        })).unwrap();
        
        toast.success(result.message || 'User updated successfully');
      } else {
        await dispatch(createUser(formData)).unwrap();
        toast.success('User created successfully');
      }
      
      handleCloseModal();
      dispatch(getUsers({ page: 1, search: searchTerm }));
    } catch (error) {
      toast.error(error || 'Something went wrong');
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      isActive: user.isActive
    });
    setShowModal(true);
  };

  const handleStatusToggle = async (user) => {
    try {
      const updatedUserData = {
        isActive: !user.isActive
      };

      await dispatch(updateUser({ 
        id: user._id, 
        userData: updatedUserData 
      })).unwrap();
      
      toast.success(`User ${!user.isActive ? 'activated' : 'blocked'} successfully`);
      dispatch(getUsers({ page: 1, search: searchTerm }));
    } catch (error) {
      toast.error(error || 'Failed to update user status');
    }
  };

  const handleDelete = async (id, userName) => {
    if (window.confirm(`Are you sure you want to block ${userName}? This user will no longer be able to login.`)) {
      try {
        await dispatch(deleteUser(id)).unwrap();
        toast.success('User blocked successfully');
        dispatch(getUsers({ page: 1, search: searchTerm }));
      } catch (error) {
        toast.error(error || 'Failed to block user');
      }
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({ name: '', email: '', password: '', isActive: true });
    setFormErrors({});
  };

  return (
    <>
    <div className="container">
      <div className="header">
        <h1>User Management</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowModal(true)}
        >
          Add New User
        </button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control"
          style={{ maxWidth: '400px' }}
        />
      </div>

      {isError && (
        <div className="alert alert-danger">
          Error: {message}
        </div>
      )}

      <div className="table-responsive">
        {isLoading ? (
          <div className="text-center p-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading users...</p>
          </div>
        ) : !users || users.length === 0 ? (
          <div className="text-center p-5">
            <p>No users found.</p>
            <button 
              className="btn btn-primary mt-2"
              onClick={() => dispatch(getUsers({ page: 1, search: searchTerm }))}
            >
              Retry Loading Users
            </button>
          </div>
        ) : (
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div className="d-flex align-items-center gap-4">
                      {/* {user.profileImage && (
                        <img 
                          src={user.profileImage} 
                          alt={user.name}
                          className="rounded-circle"
                          style={{ 
                            width: '40px', 
                            height: '40px', 
                            objectFit: 'cover',
                            marginRight: '10px' 
                          }} 
                        />
                      )} */}
                      <span>{user.name}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge ${user.isActive ? 'bg-success' : 'bg-danger'}`}>
                      {user.isActive ? 'Active' : 'Blocked'}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </button>
                    <button
                      className={`btn btn-sm me-2 ${user.isActive ? 'btn-secondary' : 'btn-success'}`}
                      onClick={() => handleStatusToggle(user)}
                    >
                      {user.isActive ? 'Block' : 'Activate'}
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(user._id, user.name)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>


      {showModal && (
        <div className="modal show d-block"   style={{
    backgroundColor: 'rgba(0,0,0,0.5)',
    position: 'fixed',                 
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',          
    alignItems: 'center',              
    zIndex: 1050            
  }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingUser ? 'Edit User' : 'Add New User'}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleCloseModal}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Name *</label>
                    <input
                      type="text"
                      className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter user's full name"
                    />
                    {formErrors.name && (
                      <div className="invalid-feedback">{formErrors.name}</div>
                    )}
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter user's email address"
                    />
                    {formErrors.email && (
                      <div className="invalid-feedback">{formErrors.email}</div>
                    )}
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">
                      Password {!editingUser && '*'}
                    </label>
                    <input
                      type="password"
                      className={`form-control ${formErrors.password ? 'is-invalid' : ''}`}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder={editingUser ? 'Leave blank to keep current password' : 'Enter password'}
                    />
                    {formErrors.password && (
                      <div className="invalid-feedback">{formErrors.password}</div>
                    )}
                  </div>
                  
                  <div className="form-check mb-3">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label">
                      Active User
                    </label>
                    <div className="form-text">
                      Uncheck to block this user from logging in
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCloseModal}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Saving...' : editingUser ? 'Update User' : 'Create User'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>

<div>
<h1>counter</h1>
{count}
<button onClick={handleIncre}   >increment</button>
<button onClick={handledecre}   >decrement</button>


</div>


</>




  );
};

export default UserManagement;