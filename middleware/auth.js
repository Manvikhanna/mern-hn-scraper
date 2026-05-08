import { verifyToken } from "@/lib/jwt";

export function getAuthUserId(request) {
  const authorization = request.headers.get("authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }

  try {
    const token = authorization.split(" ")[1];
    const payload = verifyToken(token);
    return payload.userId;
  } catch (error) {
    return null;
  }
}

export function requireAuth(request) {
  const userId = getAuthUserId(request);

  if (!userId) {
    throw new Error("Authentication required.");
  }

  return userId;
}
