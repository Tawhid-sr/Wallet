import type { Context } from "hono";
import { setCookie } from "hono/cookie";
import { sendResponse } from "../../utils/response";
import { HTTP } from "../../utils/ststus-code";
import { authService } from "./auth.service";
import type { LoginRequest, SignupRequest } from "./auth.validator";

const signup = async (c: Context) => {
	const body = c.req.valid("json" as never) as SignupRequest;
	const result = await authService.signup(body);
	return sendResponse(c, HTTP.CREATED, {
		success: true,
		data: result,
	});
};

const login = async (c: Context) => {
	const body = c.req.valid("json" as never) as LoginRequest;
	const token = await authService.login(body);

	setCookie(c, "session_token", token, {
		httpOnly: true,
		sameSite: "Lax",
		path: "/",
	});

	return sendResponse(c, HTTP.OK, {
		success: true,
		data: token,
	});
};

export const authController = {
	signup,
	login,
};
