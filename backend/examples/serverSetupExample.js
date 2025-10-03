// Express Server Setup - Usage Examples

// How to start the server:
/*
Method 1: Direct execution
node server4001.js

Method 2: Using npm script
npm run auth-server

Method 3: Development mode with auto-restart
npm run auth-dev
*/

// Available endpoints after server starts:
/*
Health Check:
GET http://localhost:4001/health

Authentication Routes:
POST http://localhost:4001/user/signup
POST http://localhost:4001/user/login
*/

// Frontend API calls example:
/*
// Signup
const signup = async () => {
  try {
    const response = await axios.post('http://localhost:4001/user/signup', {
      fullName: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    });
    console.log('Signup:', response.data);
  } catch (error) {
    console.error('Error:', error.response.data);
  }
};

// Login
const login = async () => {
  try {
    const response = await axios.post('http://localhost:4001/user/login', {
      email: 'john@example.com',
      password: 'password123'
    });
    console.log('Login:', response.data);
  } catch (error) {
    console.error('Error:', error.response.data);
  }
};
*/

// Test with curl:
/*
# Health check
curl http://localhost:4001/health

# Signup
curl -X POST http://localhost:4001/user/signup \
  -H "Content-Type: application/json" \
  -d '{"fullName":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:4001/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
*/