import type { Context } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

export interface SendResponse<T, M = Record<string, unknown>> {
	success: boolean;
	data: T;
	meta?: M;
}

export const sendResponse = <T, M = Record<string, unknown>>(
	c: Context,
	statusCode: ContentfulStatusCode,
	response: SendResponse<T, M>,
) => {
	const payload: SendResponse<T, M> = {
		success: response.success,
		data: response.data,
		...(response?.meta !== undefined ? { meta: response.meta } : {}),
	};
	return c.json(payload, statusCode);
};
