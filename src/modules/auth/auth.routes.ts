import { Hono } from "hono";
import { validator } from "../../middleware/validate.middleware";
import { authController } from "./auth.controller";
import { authValidator } from "./auth.validator";

const router = new Hono();

router.post(
	"/signup",
	validator("json", authValidator.Signup),
	authController.signup,
);

router.post(
	"/login",
	validator("json", authValidator.Login),
	authController.login,
);

export const authRouter = router;
