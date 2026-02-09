//this class is used to create custom error objects with a message and status code
//works for handling different errors in the application
class ErrorHandler extends Error{
    constructor(message, statusCode){
        super(message); // Call the parent Error constructor with the message
        this.statusCode = statusCode;

        Error.captureStackTrace(this, this.constructor);
    }
}

export default ErrorHandler;