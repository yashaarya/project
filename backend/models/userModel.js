import mongoose from 'mongoose';
import validator from 'validator'; 
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [30, 'Username must be at most 30 characters long'],
  },
    email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    validate: [validator.isEmail, 'Please provide a valid email address'],          
    },

    password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [8, 'Password must be at least 8 characters long'],
    select: false, // Do not return password field by default 
    },
    
    avatar: {
        public_id: {
            type: String,
            required: true,
    },
    url: {
        type: String,
        required: true,
    },
},

    createdAt: {
    type: Date,
    default: Date.now,
    },

    role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
    },

resetPasswordToken: String,
resetPasswordExpire: Date,
});

// Encrypting password before saving user
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) { //avoids re-hashing password if it is not modified when updating other fields
    next();
  }
    this.password = await bcrypt.hash(this.password, 10);
});

// Compare user password for login
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

//JWT - token used to verify user identity and authorize access to protected routes
//JSON - format to send data between client and server
userSchema.methods.getJWTToken = function () {
    return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
}


const User = mongoose.model('User', userSchema);

export default User;   
        