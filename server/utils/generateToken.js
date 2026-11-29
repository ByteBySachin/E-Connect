const jwt = require('jsonwebtoken');

const generateToken = (res, userId, role = 'user') => {
  const token = jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET || 'fallback_marketconnect_jwt_secret',
    { expiresIn: '7d' }
  );

  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  };

  res.cookie('token', token, cookieOptions);
  return token;
};

module.exports = generateToken;
