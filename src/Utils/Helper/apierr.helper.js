class APIERR extends Error {
  constructor(
    statusCode,
    message = "Something Went Wrong",
    data = null,
    error = [],
    stack,
  ) {
    ((this.statusCode = statusCode),
      (this.message = message),
      (this.data = data),
      (this.error = error));
    this.stack = stack;
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace = (this, this.constructor);
    }
  }
}
export { APIERR };
