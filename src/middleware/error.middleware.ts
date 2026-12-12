import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { ZodError } from "zod";
import { AppError } from "../utils/errors";
import { HTTP } from "../utils/ststus-code";

export const errorHandler: ErrorHandler = (err, c) => {
	if (err instanceof ZodError) {
		console.error(err);
		return c.json(
			{
				success: false,
				error: {
					message: "Inavalid Input",
					details: err.issues[0]?.message as string,
				},
			},
			HTTP.UNPROCESSABLE,
		);
	}
	if (err instanceof HTTPException) {
		return c.json(
			{
				success: false,
				error: {
					message: err.message,
				},
			},
			err.status,
		);
	}
	if (err instanceof AppError) {
		console.error(err);
		return c.json(
			{
				success: false,
				error: {
					message: err.message,
				},
			},
			err.ststus as ContentfulStatusCode,
		);
	}
	console.error(err);
	return c.json(
		{
			success: false,
			error: {
				message: "Someting went wrong",
			},
		},
		HTTP.INTERNAL_ERROR,
	);
};
