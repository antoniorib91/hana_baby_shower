import { json } from "@sveltejs/kit";
import { ErrorValidation } from "../validators/index.ts";

function createResponse<T = string>(data: T, status: number) {
  return json(data, { status });
}

const catchErrorResponse = (error: unknown) => {
  if (error instanceof ErrorValidation) {
    return createResponse({ success: false, error: error.message }, 400);
  }
  return createResponse(
    { success: false, error: "Internal Server Error" },
    500,
  );
};

export { catchErrorResponse, createResponse };
