import path from "node:path";
import dotenv from "dotenv";

dotenv.config({
	path: path.join(process.cwd(), ".env"),
});

export const env = {
	DATABASE_URL: process.env.DATABASE_URL as string,
	JWT_SECRET: process.env.JWT_SECRET as string,
	BCRYPT_SALT_ROUND: process.env.BCRYPT_SALT_ROUND,
};
