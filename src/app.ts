import { Hono } from "hono";
import { authMiddleware, type Env } from "./middleware/auth.middleware";
import { errorHandler } from "./middleware/error.middleware";
import { authRouter } from "./modules/auth/auth.routes";

const app = new Hono<Env>();

app.get("/", (c) => {
	return c.text("Hello from Hono");
});

app.get("/auth-test", authMiddleware, (c) => {
	const user = c.get("user");
	return c.json({
		data: user,
	});
});

app.route("/api/v1/auth", authRouter);

app.onError(errorHandler);
export default app;
