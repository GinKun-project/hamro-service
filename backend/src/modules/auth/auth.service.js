import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import env from '../../config/env.js';
import userService from '../user/user.service.js';
import ApiError from '../../utils/apiError.js';

const SALT_ROUNDS = 10;

const hashPassword = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

const generateToken = (userId) => {
  return jwt.sign({ userId }, env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

const signup = async (userData) => {
  const { email, password, name } = userData;

  const passwordHash = await hashPassword(password);

  const user = await userService.createUser({
    email,
    passwordHash,
    name,
  });

  const token = generateToken(user._id);

  return {
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  };
};

const login = async (email, password) => {
  const user = await userService.findUserByEmail(email);

  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const isPasswordValid = await comparePassword(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const token = generateToken(user._id);

  return {
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  };
};

const forgotPassword = async (email) => {
  const user = await userService.findUserByEmail(email);

  if (!user) {
    return { message: 'If that email exists, a reset link has been sent.' };
  }

  const resetToken = crypto.randomBytes(32).toString('hex');
  const resetPasswordToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  const resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

  await userService.updateUser(user._id, {
    resetPasswordToken,
    resetPasswordExpires,
  });

  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${resetToken}`;

  console.log('Password Reset URL:', resetUrl);
  console.log('In production, send this via email to:', email);

  return {
    message: 'If that email exists, a reset link has been sent.',
    resetUrl, // Only for development - remove in production
  };
};

const resetPassword = async (token, password) => {
  const resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await userService.findUserByResetToken(resetPasswordToken);

  if (!user) {
    throw new ApiError(400, 'Invalid or expired reset token');
  }

  if (user.resetPasswordExpires < Date.now()) {
    throw new ApiError(400, 'Reset token has expired');
  }

  const passwordHash = await hashPassword(password);

  await userService.updateUser(user._id, {
    passwordHash,
    resetPasswordToken: undefined,
    resetPasswordExpires: undefined,
  });

  return { message: 'Password has been reset successfully' };
};

export default {
  signup,
  login,
  forgotPassword,
  resetPassword,
};

