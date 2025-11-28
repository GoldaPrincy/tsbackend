import { Router } from "express";
import * as authController from "../controllers/authController";
import { validate } from "../middleware/validate";
import { loginSchema } from "../validation/authValidation";


const router = Router();


router.post("/login", validate(loginSchema), authController.login);




router.post("/refresh", authController.refreshToken);

router.post("/logout", authController.logout);


router.get("/me", authController.getMe);

export default router;
