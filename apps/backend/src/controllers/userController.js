import { User } from "../models/User.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const publicFields = "name email role createdAt";

export const listUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select(publicFields).sort({ name: 1 });
  res.json({ users });
});

export const updateUserRole = asyncHandler(async (req, res) => {
  if (req.user._id.toString() === req.params.id) {
    throw new ApiError(400, "You cannot change your own role");
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role },
    { new: true, runValidators: true }
  ).select(publicFields);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  res.json({ user });
});
