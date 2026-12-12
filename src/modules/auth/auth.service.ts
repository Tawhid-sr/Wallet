import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { sign } from "hono/jwt";
import { db } from "../../db";
import { user_table } from "../../db/schemas/user.table";
import { env } from "../../env";
import { AppError } from "../../utils/errors";
import { HTTP } from "../../utils/ststus-code";
import type { LoginRequest, SignupRequest } from "./auth.validator";

const signup = async (payload: SignupRequest) => {
	const { first_name, last_name, email, password } = payload;

	const [isUserExists] = await db
		.select({ email: user_table.email })
		.from(user_table)
		.where(eq(user_table.email, email.toLocaleLowerCase()))
		.limit(1);

	if (isUserExists) {
		throw new AppError("User already exists", HTTP.CONFLICT);
	}

	const hashedPassword = await bcrypt.hash(
		password,
		Number(env.BCRYPT_SALT_ROUND),
	);
	const [user] = await db
		.insert(user_table)
		.values({
			first_name,
			last_name,
			email,
			password: hashedPassword,
		})
		.returning({
			id: user_table.id,
			first_name: user_table.first_name,
			last_name: user_table.last_name,
			email: user_table.email,
		});

	if (!user) {
		throw new AppError("Failed to insert user", HTTP.INTERNAL_ERROR);
	}

	return user;
};

const login = async (payload: LoginRequest): Promise<string> => {
	const SECRET = env.JWT_SECRET;
	const { email, password } = payload;

	const [user] = await db
		.select()
		.from(user_table)
		.where(eq(user_table.email, email));
	if (!user) {
		throw new AppError("Invalid user or password", HTTP.NOT_FOUND);
	}

	const verifyPassword = await bcrypt.compare(password, user.password);
	if (!verifyPassword) {
		throw new AppError("Invalid user or password", HTTP.NOT_FOUND);
	}

	const token = await sign({ id: user.id, email: user.email }, SECRET, "HS256");
	return token;
};

export const authService = {
	signup,
	login,
};
