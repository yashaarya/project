import { get } from "mongoose";
import { registerUser, loginUser, logoutUser, getUserDetails } from "../controllers/userController.js";
import express from "express";
const router = express.Router();

router.route('/register').post(registerUser);

router.route('/login').post(loginUser);

router.route('/logout').get(logoutUser);

router.route('/me').get(getUserDetails);

export default router;
