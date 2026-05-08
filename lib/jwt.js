import jwt from "jsonwebtoken";

export function signToken(payload) {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured.");
  }

  return jwt.sign(payload, jwtSecret, { expiresIn: "7d" });
}

export function verifyToken(token) {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured.");
  }

  return jwt.verify(token, jwtSecret);
}
