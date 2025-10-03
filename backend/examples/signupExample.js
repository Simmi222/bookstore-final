// Example usage of the signup controller

// Frontend API call example:
/*
const signupUser = async (userData) => {
  try {
    const response = await axios.post('http://localhost:5000/api/user/signup', {
      fullName: 'John Doe',
      email: 'john@example.com',
      password: 'mypassword123'
    });
    
    console.log('Signup successful:', response.data);
  } catch (error) {
    console.error('Signup error:', error.response.data);
  }
};
*/

// Test with Postman or any API client:
/*
POST http://localhost:5000/api/user/signup
Content-Type: application/json

{
  "fullName": "John Doe",
  "email": "john@example.com", 
  "password": "mypassword123"
}
*/

// Expected successful response:
/*
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "64f7b1234567890abcdef123",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2025-10-02T05:30:00.000Z"
  }
}
*/

// Expected error response (if user exists):
/*
{
  "success": false,
  "message": "User already exists"
}
*/