// Hardcoded admin credentials
const ADMIN_CREDENTIALS = {
  email: 'admin@gmail.com',
  password: '0987654321',
  name: 'System Administrator'
};


const verifyAdmin = (email, password) => {
  return email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;
};


const isAdmin = (email) => {
  return email === ADMIN_CREDENTIALS.email;
};

module.exports = {
  ADMIN_CREDENTIALS,
  verifyAdmin,
  isAdmin
};