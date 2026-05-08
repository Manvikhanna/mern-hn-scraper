export async function parseRequestBody(request) {
  try {
    return await request.json();
  } catch (error) {
    return {};
  }
}
