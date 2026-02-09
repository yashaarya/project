import ErrorHandler from "../utils/errorHandler.js";
import catchAsyncError from "./catchAsyncError.js";
import jwt from 'jsonwebtoken';
import User from "../models/userModel.js";

const isAuthenticatedUser = catchAsyncError(async (req, res, next) => {
    const { token } = req.cookies; // {} is for destructuring the token from the cookies
    
    if (!token) {
        return next(new ErrorHandler("Please login to access this resource", 401));
    }
    
    // Verify the token and extract user information
    const decodedData = jwt.verify(token, process.env.JWT_SECRET);
    
   req.user = await User.findById(decodedData.user.id);
   next();
})

export default isAuthenticatedUser;