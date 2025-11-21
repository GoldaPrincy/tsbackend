import { Router } from "express";
import * as authController from "../controllers/authController";
import { validate } from "../middleware/validate";
import { loginSchema} from "../validation/authValidation";

const router = Router();

// Login route with Joi validation
router.post("/login", validate(loginSchema), authController.login);

// Uncomment if you enable registration
// router.post("/register", validate(registerSchema), authController.register);

export default router;
