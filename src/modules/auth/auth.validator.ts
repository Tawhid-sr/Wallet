import * as z from "zod";

const Signup = z.object({
	first_name: z.string().min(1),
	last_name: z.string().min(1),
	email: z.email(),
	password: z.string().min(8),
});

const Login = Signup.omit({ first_name: true, last_name: true });

export type SignupRequest = z.infer<typeof Signup>;
export type LoginRequest = z.infer<typeof Login>;

export const authValidator = {
	Signup,
	Login,
};
