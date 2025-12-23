import User from './user.model.js';
import ApiError from '../../utils/apiError.js';

const createUser = async (userData) => {
  const { email, passwordHash, name } = userData;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'Email already exists');
  }

  const user = await User.create({
    email,
    passwordHash,
    name: name || undefined,
  });

  return user;
};

const findUserByEmail = async (email) => {
  const user = await User.findOne({ email });
  return user;
};

const findUserById = async (id) => {
  const user = await User.findById(id);
  return user;
};

const findUserByResetToken = async (resetToken) => {
  const user = await User.findOne({
    resetPasswordToken: resetToken,
    resetPasswordExpires: { $gt: Date.now() },
  });
  return user;
};

const updateUser = async (userId, updateData) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { $set: updateData },
    { new: true, runValidators: true }
  );
  return user;
};

export default {
  createUser,
  findUserByEmail,
  findUserById,
  findUserByResetToken,
  updateUser,
};

