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

export async function requestJson<TSchema extends z.ZodType>(
	url: string,
	schema: TSchema,
	{ fetch, timeoutMs }: Transport,
	signal?: AbortSignal,
): Promise<z.output<TSchema>> {
	const timeout = AbortSignal.timeout(timeoutMs);
	const toFailure = (options: ErrorOptions, fallback: Error): Error => {
		if (signal?.aborted) return new BcrpAbortError();
		if (timeout.aborted) return new BcrpTimeoutError(timeoutMs);
		return options.cause instanceof SyntaxError ? fallback : new BcrpNetworkError(options);
	};
	const unexpected = `Unexpected response from ${url}: unknown series code, or request blocked`;

	let response: Response;
	try {
		response = await fetch(url, {
			redirect: "manual",
			signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
		});
	} catch (cause) {
		throw toFailure({ cause }, new BcrpNetworkError({ cause }));
	}
	if (response.status !== 200) throw new BcrpHttpError(response.status);

	let result: z.ZodSafeParseResult<z.output<TSchema>>;
	try {
		result = schema.safeParse(await response.json());
	} catch (cause) {
		throw toFailure({ cause }, new BcrpResponseError(unexpected, { cause }));
	}
	if (!result.success) throw new BcrpResponseError(unexpected, { cause: result.error });
	return result.data;
}
