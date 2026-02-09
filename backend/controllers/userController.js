import ErrorHandler from '../utils/errorHandler.js';
import catchAsyncErrors from '../middlewares/catchAsyncError.js';
import User from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import sendToken from '../utils/jwtToken.js';
import jwt from 'jsonwebtoken';

//register a user => /api/v1/register - post
export const registerUser = catchAsyncErrors(async (req, res, next) => {
  const { username, email, password } = req.body;
   
   const user = await User.create({
    username,
    email,
    password,   
    avatar: {
      public_id: 'sample_id',
      url: 'https://example.com/default-avatar.png',
    },
  });
   sendToken(user, 201, res); //user is the user object that we just created in file userModel.js, 
   // 201 is the status code for created, 
   // res is the response object that we will use to send the token in the response.
});

//login user => /api/v1/login - post 
export const loginUser = catchAsyncErrors(async (req, res, next) => {
  const { email, password } = req.body;
    //check if email and password is entered by user
    if (!email || !password) {  
    return next(new ErrorHandler('Please enter email and password', 400));
    }
    //finding user in database
    const user = await User.findOne({ email }).select('+password');//+ is we want to include password field which is excluded by default
    if (!user) {
    return next(new ErrorHandler('Invalid email or password', 401));
    }
    //check if password is correct
    const isPasswordMatched = await user.comparePassword(password);
    if (!isPasswordMatched) {
    return next(new ErrorHandler('Invalid email or password', 401));
    }  
   
    sendToken(user, 200, res);
  });


//logout user => /api/v1/logout - get
export const logoutUser = catchAsyncErrors(async (req, res, next) => {
  res.cookie('token', null, {
    expires: new Date(Date.now()),
    httpOnly: true,
  });   
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
});

//get user details => /api/v1/me - get
export const getUserDetails = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.user.id);   
    res.status(200).json({
    success: true,
    user,
  });
});
