import { Router } from "express";
import { registerUser, loginUser, refreshToken, logout, getMe, verifyEmail, resendVeriftEmail, sendResetPassword, resetPassword, googleSignIn } from "../../controllers/auth/auth.controller";
import { authMiddleware } from "../../middlewares/auth.middleware";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/verify-google-token", googleSignIn);
router.post("/refresh-token", refreshToken); 
router.get('/me', authMiddleware, getMe);
router.post("/verify-email",verifyEmail)
router.get("/resend-verify-email",authMiddleware,resendVeriftEmail)
router.post("/send-reset-password",sendResetPassword)
router.post("/reset-password",resetPassword)

router.post("/logout", logout);

export default router;