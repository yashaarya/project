const sendToken = (user, statusCode, res) => {
    const token = user.getJWTToken();
    res.status(statusCode).json({
        success: true,
        token,
    });
}   

export default sendToken;



import User from '../models/userModel.js';