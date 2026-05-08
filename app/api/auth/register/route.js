import { registerUser } from "@/controllers/authController";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { parseRequestBody } from "@/lib/request";

export async function POST(request) {
  try {
    const body = await parseRequestBody(request);
    const result = await registerUser(body);
    return successResponse(result, 201);
  } catch (error) {
    const status = error.message.includes("exists") || error.message.includes("required") ? 400 : 500;
    return errorResponse(error.message || "Registration failed.", status);
  }
}
