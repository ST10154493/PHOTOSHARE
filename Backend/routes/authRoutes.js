import express from 'express';
//import authController from '../controller/authController.js';
import { signup, login } from '../controller/authController.js';
import {validateSignup, validateLogin} from '../middleware/valadators.js';
import requireAdmin from '../middleware/auth.js';

const router = express.Router();

//Test route
router.post("/signup",requireAdmin,validateSignup,signup);
router.post("/login",validateLogin,login);


export default router;