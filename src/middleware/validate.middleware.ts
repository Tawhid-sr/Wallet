import { zValidator as honoZValidator } from "@hono/zod-validator";
import type { ValidationTargets } from "hono";
import type { ZodType } from "zod";

export const validator = <
	T extends ZodType,
	Target extends keyof ValidationTargets,
>(
	target: Target,
	schema: T,
) => {
	return honoZValidator(target, schema, (result) => {
		if (!result.success) {
			throw result.error;
		}
	});
};
