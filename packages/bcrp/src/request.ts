import type { z } from "zod";

import {
	BcrpAbortError,
	BcrpHttpError,
	BcrpNetworkError,
	BcrpResponseError,
	BcrpTimeoutError,
} from "./errors.js";

export type Fetch = (url: string, init: RequestInit) => Promise<Response>;

export type Transport = { fetch: Fetch; timeoutMs: number };

export function unexpectedResponse(url: string, options?: ErrorOptions): BcrpResponseError {
	return new BcrpResponseError(
		`Unexpected response from ${url}: unknown series code, or request blocked`,
		options,
	);
}

/** Sends a GET and reads its body, turning every failure into a `BcrpError`. */
export async function request<TBody>(
	url: string,
	read: (response: Response) => Promise<TBody>,
	{ fetch, timeoutMs }: Transport,
	signal?: AbortSignal,
): Promise<TBody> {
	const timeout = AbortSignal.timeout(timeoutMs);
	const toFailure = (cause: ErrorOptions["cause"]): Error => {
		if (signal?.aborted) return new BcrpAbortError();
		if (timeout.aborted) return new BcrpTimeoutError(timeoutMs);
		return cause instanceof SyntaxError
			? unexpectedResponse(url, { cause })
			: new BcrpNetworkError({ cause });
	};

	let response: Response;
	try {
		response = await fetch(url, {
			redirect: "manual",
			signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
		});
	} catch (cause) {
		throw toFailure(cause);
	}
	if (response.status !== 200) throw new BcrpHttpError(response.status);

	try {
		return await read(response);
	} catch (cause) {
		throw toFailure(cause);
	}
}

export async function requestJson<TSchema extends z.ZodType>(
	url: string,
	schema: TSchema,
	transport: Transport,
	signal?: AbortSignal,
): Promise<z.output<TSchema>> {
	const result = await request(
		url,
		async (response) => schema.safeParse(await response.json()),
		transport,
		signal,
	);
	if (!result.success) throw unexpectedResponse(url, { cause: result.error });
	return result.data;
}
