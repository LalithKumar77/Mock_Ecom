import express from 'express';
import {
    createUserHandler,
    loginHandler,
    updatePassword,
    signoutHandler
} from '../controllers/authController.js';

const router = express.Router();

router.post('/register', createUserHandler);
router.post('/login', loginHandler);
router.post('/update-password', updatePassword);
router.post('/logout', signoutHandler);


export default router;

