export type ErrorCode =
  | "INVALID_JSON"
  | "INVALID_INPUT"
  | "AI_AUTH_FAILED"
  | "AI_RATE_LIMITED"
  | "AI_UNAVAILABLE"
  | "AI_TIMEOUT"
  | "INTERNAL_ERROR";

export type AppError = {
  code: ErrorCode;
  status: number;
  message: string;
};

export function createAppError(
  code: ErrorCode,
  status: number,
  message: string,
): AppError {
  return { code, status, message };
}

export function isAppError(error: unknown): error is AppError {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    "status" in error &&
    "message" in error &&
    typeof error.code === "string" &&
    typeof error.status === "number" &&
    typeof error.message === "string"
  );
}
