const ApiError = require('../utils/ApiError');

const authorizeAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    next(new ApiError(403, 'Forbidden. Administrator privileges are required.'));
  }
};

module.exports = { authorizeAdmin };
