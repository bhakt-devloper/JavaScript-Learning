// Custom error classes carry extra information
class ValidationError extends Error {
  constructor(field, message, options) {
    super(message, options);
    this.name = "ValidationError";
    this.field = field;
  }
}
try {
  throw new ValidationError("email", "Email is invalid", { cause: "missing @" });
} catch (e) {
  console.log(e instanceof ValidationError, e instanceof Error); // => true true
  console.log(e.field, e.cause); // => email missing @
}
