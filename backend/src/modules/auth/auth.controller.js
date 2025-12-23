import asyncHandler from '../../utils/asyncHandler.js';
import ApiResponse from '../../utils/apiResponse.js';
import authService from './auth.service.js';

const signup = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;

  const result = await authService.signup({ email, password, name });

  return res
    .status(201)
    .json(new ApiResponse(201, result, 'User created successfully'));
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const result = await authService.login(email, password);

  return res
    .status(200)
    .json(new ApiResponse(200, result, 'Login successful'));
});

const getMe = asyncHandler(async (req, res) => {
  const user = req.user;

  return res
    .status(200)
    .json(new ApiResponse(200, user, 'User retrieved successfully'));
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const result = await authService.forgotPassword(email);

  return res
    .status(200)
    .json(new ApiResponse(200, result, result.message));
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;

  const result = await authService.resetPassword(token, password);

  return res
    .status(200)
    .json(new ApiResponse(200, result, result.message));
});

export default {
  signup,
  login,
  getMe,
  forgotPassword,
  resetPassword,
};

