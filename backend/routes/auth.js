import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Dummy user for demo
const DEMO_USER = {
  id: 1,
  username: 'admin',
  password: 'admin123'
};

// Login endpoint
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Validate input
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required'
    });
  }

  // Check credentials
  if (username === DEMO_USER.username && password === DEMO_USER.password) {
    // Generate JWT token
    const token = jwt.sign(
      { id: DEMO_USER.id, username: DEMO_USER.username },
      process.env.JWT_SECRET || 'your_jwt_secret_key_here',
      { expiresIn: '24h' }
    );

    return res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: DEMO_USER.id,
        username: DEMO_USER.username
      }
    });
  }

  res.status(401).json({
    success: false,
    message: 'Invalid username or password'
  });
});

// Logout endpoint
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logout successful'
  });
});

// Verify token endpoint
router.get('/verify', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your_jwt_secret_key_here'
    );
    res.json({
      success: true,
      user: decoded
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
});

export default router;
