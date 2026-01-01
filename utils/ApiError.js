
export class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

    // export const ApiError = (statusCode, message) => {
    //   const error = new Error(message)
    
    //   error.statusCode = statusCode
    //   error.isOperational = true;
    
    //   return error;
   // }