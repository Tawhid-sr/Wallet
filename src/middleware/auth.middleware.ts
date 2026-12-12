import { getCookie } from "hono/cookie";
import { createMiddleware } from "hono/factory";
import { verify } from "hono/jwt";
import { env } from "../env";
import { AppError } from "../utils/errors";
import { HTTP } from "../utils/ststus-code";

type AuthPayload = {
	id: string;
	email: string;
};

export type Env = {
	Variables: {
		user: AuthPayload;
	};
};

export const authMiddleware = createMiddleware<Env>(async (c, next) => {
	const cookieToken = getCookie(c, "session_token");
	const bearerHeader = c.req.header("Authorization");
	const bearerToken = bearerHeader?.startsWith("Bearer ")
		? bearerHeader.slice(7)
		: undefined;

	const token = cookieToken || bearerToken;
	if (!token) {
		throw new AppError("Unauthorized: No token found", HTTP.UNAUTHORIZED);
	}

	try {
		const payload = (await verify(
			token,
			env.JWT_SECRET,
			"HS256",
		)) as AuthPayload;
		c.set("user", payload);
		await next();
	} catch (err) {
		const error = err as Error;
		throw new AppError(error.message, HTTP.UNAUTHORIZED);
	}
});
