// Example usage of the login controller

// Frontend API call example:
/*
const loginUser = async (credentials) => {
  try {
    const response = await axios.post('http://localhost:5000/api/user/login', {
      email: 'john@example.com',
      password: 'mypassword123'
    });
    
    console.log('Login successful:', response.data);
    // Store user info in localStorage or state management
    localStorage.setItem('user', JSON.stringify(response.data.user));
  } catch (error) {
    console.error('Login error:', error.response.data);
  }
};
*/

// Test with Postman or any API client:
/*
POST http://localhost:5000/api/user/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "mypassword123"
}
*/

// Expected successful response:
/*
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "64f7b1234567890abcdef123",
    "fullName": "John Doe",
    "email": "john@example.com"
  }
}
*/

// Expected error response (invalid credentials):
/*
{
  "success": false,
  "message": "Invalid credentials"
}
*/

// Expected error response (missing fields):
/*
{
  "success": false,
  "message": "Please provide email and password"
}
*/