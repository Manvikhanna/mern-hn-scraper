import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db";
import { signToken } from "@/lib/jwt";
import User from "@/models/User";

function buildAuthResponse(user) {
  return {
    token: signToken({ userId: user._id.toString(), email: user.email }),
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  };
}

export async function registerUser({ name, email, password }) {
  await connectToDatabase();

  if (!name || !email || !password) {
    throw new Error("Name, email, and password are required.");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });

  if (existingUser) {
    throw new Error("A user with this email already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword
  });

  return buildAuthResponse(user);
}

export async function loginUser({ email, password }) {
  await connectToDatabase();

  if (!email || !password) {
    throw new Error("Email and password are required.");
  }

  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    throw new Error("Invalid credentials.");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials.");
  }

  return buildAuthResponse(user);
}
