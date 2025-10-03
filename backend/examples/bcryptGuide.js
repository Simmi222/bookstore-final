// Bcrypt Security Guide and Best Practices

import bcrypt from 'bcryptjs';

/*
=== BCRYPT PASSWORD SECURITY IMPLEMENTATION ===

1. INSTALLATION:
npm install bcryptjs

2. IMPORT:
import bcrypt from 'bcryptjs';

3. HASHING PASSWORD (Signup):
*/

// Example 1: Basic password hashing
const hashPasswordExample = async (plainPassword) => {
  try {
    // Use bcrypt to hash passwords before saving them in the database
    const hashedPassword = await bcrypt.hash(plainPassword, 10);
    console.log('Original:', plainPassword);
    console.log('Hashed:', hashedPassword);
    return hashedPassword;
  } catch (error) {
    console.error('Hashing error:', error);
  }
};

// Example 2: Password comparison (Login)
const comparePasswordExample = async (plainPassword, hashedPassword) => {
  try {
    // Use bcrypt.compare in login to validate password
    const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
    console.log('Password match:', isMatch);
    return isMatch;
  } catch (error) {
    console.error('Comparison error:', error);
  }
};

/*
=== SALT ROUNDS EXPLANATION ===

Salt Rounds = 10 (recommended for most applications)
- Higher rounds = more secure but slower
- Lower rounds = faster but less secure

Salt Round Examples:
- 8 rounds = ~40 hashes per second
- 10 rounds = ~10 hashes per second  
- 12 rounds = ~3 hashes per second

For most web applications, 10-12 rounds is optimal.
*/

/*
=== COMPLETE CONTROLLER IMPLEMENTATION ===
*/

// Signup with bcrypt hashing
export const signupWithBcrypt = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Hash password with 10 salt rounds
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user with hashed password
    const user = new User({
      fullName,
      email,
      password: hashedPassword // Store hashed, never plain text
    });
    
    await user.save();
    
    res.status(201).json({
      success: true,
      user: { id: user._id, fullName: user.fullName, email: user.email }
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Login with bcrypt comparison
export const loginWithBcrypt = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Compare password with hashed version
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    res.status(200).json({
      success: true,
      user: { id: user._id, fullName: user.fullName, email: user.email }
    });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

/*
=== SECURITY BENEFITS ===

1. SALTED HASHING:
   - Each password gets unique salt
   - Prevents rainbow table attacks
   - Same password = different hashes

2. SLOW HASHING:
   - Intentionally slow algorithm
   - Makes brute force attacks impractical
   - Configurable difficulty (salt rounds)

3. NEVER STORE PLAIN TEXT:
   - Original password never saved
   - Even developers can't see user passwords
   - Database breach doesn't expose passwords

=== EXAMPLE USAGE ===

// Test the functions
const testBcrypt = async () => {
  const password = 'mySecretPassword123';
  
  // Hash password
  const hashed = await hashPasswordExample(password);
  
  // Compare passwords
  await comparePasswordExample(password, hashed);          // true
  await comparePasswordExample('wrongPassword', hashed);   // false
};

testBcrypt();
*/