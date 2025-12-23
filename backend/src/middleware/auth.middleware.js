import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import userService from '../modules/user/user.service.js';
import ApiError from '../utils/apiError.js';

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Unauthorized - No token provided');
    }

    const token = authHeader.substring(7);

    const decoded = jwt.verify(token, env.JWT_SECRET);

    const user = await userService.findUserById(decoded.userId);

    if (!user) {
      throw new ApiError(401, 'Unauthorized - User not found');
    }

    req.user = {
      id: user._id,
      email: user.email,
      name: user.name,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(new ApiError(401, 'Unauthorized - Invalid token'));
    }
    next(error);
  }
};

export default authMiddleware;

