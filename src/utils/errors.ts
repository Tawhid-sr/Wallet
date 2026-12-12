export class AppError extends Error {
	constructor(
		public message: string | "Bad_Request",
		public ststus: number = 400,
	) {
		super(message);
	}
}
