import ErrorHandler from "../utils/errorHandler.js";
export const errorMiddleware = (err, req, res, next) => {   
    err.statusCode = err.statusCode || 500;
    err.message = err.message || "Internal Server Error";
    
    //wrong MongoDB Object ID Error
    if (err.name === "CastError") { //casterror is a type of error thrown by mongoose when it fails to
    //  cast a value to the type defined in the schema
        const message = `Resource not found. Invalid: ${err.path}`;
        err = new ErrorHandler(message, 400);
    }

    return res.status(err.statusCode).json({
        success: false,
        error: err.message,
    });
}   

