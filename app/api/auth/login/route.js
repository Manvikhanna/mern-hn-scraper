import { loginUser } from "@/controllers/authController";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { parseRequestBody } from "@/lib/request";

export async function POST(request) {
  try {
    const body = await parseRequestBody(request);
    const result = await loginUser(body);
    return successResponse(result);
  } catch (error) {
    const status = error.message.includes("Invalid") || error.message.includes("required") ? 401 : 500;
    return errorResponse(error.message || "Login failed.", status);
  }
}
