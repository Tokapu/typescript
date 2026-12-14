import { TokapuError } from "@tokapu/core";

/** Base class of every error thrown by this SDK. */
export abstract class BcrpError extends TokapuError {}

export class BcrpValidationError extends BcrpError {
	constructor(message: string) {
		super({ status: 400, error: "INVALID_INPUT", message });
	}
}

export class BcrpResponseError extends BcrpError {
	constructor(message: string, options?: ErrorOptions) {
		super({ status: 502, error: "INVALID_RESPONSE", message }, options);
	}
}

export class BcrpPeriodError extends BcrpError {
	constructor(period: string, options?: ErrorOptions) {
		super(
			{ status: 502, error: "UNKNOWN_PERIOD", message: `Unknown period "${period}"` },
			options,
		);
	}
}

export class BcrpHttpError extends BcrpError {
	constructor(status: number) {
		super({ status, error: "HTTP_ERROR", message: `BCRP answered with status ${status}` });
	}
}

export class BcrpNetworkError extends BcrpError {
	constructor(options?: ErrorOptions) {
		super({ status: 503, error: "NETWORK_ERROR", message: "Could not reach BCRP" }, options);
	}
}

export class BcrpTimeoutError extends BcrpError {
	constructor(timeoutMs: number) {
		super({ status: 408, error: "TIMEOUT", message: `No answer after ${timeoutMs} ms` });
	}
}

export class BcrpAbortError extends BcrpError {
	constructor() {
		super({ status: 499, error: "ABORTED", message: "The request was cancelled" });
	}
}
