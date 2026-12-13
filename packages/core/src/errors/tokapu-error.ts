import type { ErrorBody } from "./schema.js";

/** Base class of every SDK error. Each SDK extends it with its own errors. */
export abstract class TokapuError extends Error {
	readonly status: number;
	readonly error: string;

	constructor({ status, error, message }: ErrorBody, options?: ErrorOptions) {
		super(message, options);
		this.name = new.target.name;
		this.status = status;
		this.error = error;
	}

	toJSON(): ErrorBody {
		return { status: this.status, error: this.error, message: this.message };
	}
}
