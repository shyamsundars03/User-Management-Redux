import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { getProfile, updateProfile, reset } from '../redux/slices/userSlice';
// import {  updateAdminProfile } from '../redux/slices/adminSlice';
import { updateUser } from '../redux/slices/authSlice';

const Profile = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [formErrors, setFormErrors] = useState({});

  const { name, email } = formData;

  const dispatch = useDispatch();
  const { user: authUser } = useSelector((state) => state.auth); 
  const { user: profileUser, isLoading, isError, message, isSuccess } = useSelector(
    (state) => state.user
  );

  const isAdminUser = authUser?.email === 'admin@gmail.com';

  useEffect(() => {
    if (isAdminUser) {

    } else {
      dispatch(getProfile());
    }
  }, [dispatch, isAdminUser]);


  useEffect(() => {
    if (isError && message) {
      toast.error(message);
      dispatch(reset());
    }

    if (isSuccess && message) {
      toast.success(message);
      dispatch(reset());
    }
  }, [isError, isSuccess, message, dispatch]);

  useEffect(() => {
    const user = profileUser || authUser;
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
      });
      if (user.profileImage) {
        setImagePreview(user.profileImage);
      }
    }
  }, [profileUser, authUser]);

  const validateForm = () => {
    const errors = {};
    
    if (!name.trim()) {
      errors.name = 'Name is required';
    } else if (name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      errors.email = 'Please enter a valid email address';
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

  const onImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error('Please select an image file (JPEG, PNG, GIF)');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }

      setProfileImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the form errors');
      return;
    }

    const userData = new FormData();
    userData.append('name', name.trim());
    userData.append('email', email.toLowerCase().trim());
    if (profileImage && !isAdminUser) {
      userData.append('profileImage', profileImage);
    }

 try {
      let result;
      if (isAdminUser) {
        result = await dispatch(updateAdminProfile(userData)).unwrap();
      } else {
        result = await dispatch(updateProfile(userData)).unwrap();
      }
      
      if (result) {
        dispatch(updateUser(result));
        toast.success('Profile updated successfully!');
        setProfileImage(null);
      }
    } catch (error) {
      toast.error(error || 'Failed to update profile');
    }
  };

  return (
    <div className="container">
      <section className="heading">
        <h1>Profile {isAdminUser && '(Admin)'}</h1>
        <p>Update your profile information</p>
      </section>

<section className="form">
        <form onSubmit={onSubmit} encType="multipart/form-data">
          {!isAdminUser && (
            <div className="form-group">
              <label htmlFor="profileImage" className="d-block mb-2">
                Profile Image
              </label>
              <input
                type="file"
                className="form-control"
                id="profileImage"
                name="profileImage"
                accept="image/*"
                onChange={onImageChange}
              />
              <small className="text-muted d-block mt-1">
                Supported formats: JPEG, PNG, GIF. Max size: 5MB
              </small>
              {imagePreview && (
                <div className="mt-3">
                  <img 
                    src={imagePreview} 
                    alt="Profile preview" 
                    style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '50%',
                      objectFit: 'cover'
                    }}
                  />
                </div>
              )}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="name" className="d-block mb-2">Name *</label>
            <input
              type="text"
              className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
              id="name"
              name="name"
              value={name}
              placeholder="Enter your name"
              onChange={onChange}
            />
            {formErrors.name && (
              <div className="invalid-feedback">{formErrors.name}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="d-block mb-2">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={email}
              placeholder="Enter your email"
              readOnly
            />
            <small className="text-muted">Email cannot be changed</small>
          </div>

          <div className="form-group">
            <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
              {isLoading ? 'Updating...' : 'Update Profile'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default Profile;