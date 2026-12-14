import { z } from "zod";

import { toSuccess, type Success } from "@tokapu/core";

import { BcrpValidationError } from "./errors.js";
import type { Fetch } from "./request.js";
import { getSeriesByCode } from "./series/get-series.js";
import { seriesQuerySchema, type SeriesQuery } from "./series/query.js";
import type { Series } from "./series/series.js";

const optionsSchema = z.object({
	baseUrl: z.url().default("https://estadisticas.bcrp.gob.pe"),
	timeoutMs: z.int().positive().default(30_000),
});

export type BcrpClientOptions = z.input<typeof optionsSchema> & { fetch?: Fetch };

export type BcrpClient = {
	getSeries(query: SeriesQuery, options?: { signal?: AbortSignal }): Promise<Success<Series[]>>;
};

function validate<TSchema extends z.ZodType>(
	schema: TSchema,
	input: z.input<TSchema>,
): z.output<TSchema> {
	const result = schema.safeParse(input);
	if (!result.success) throw new BcrpValidationError(z.prettifyError(result.error));
	return result.data;
}

export function createBcrpClient(options: BcrpClientOptions = {}): BcrpClient {
	const { baseUrl, timeoutMs } = validate(optionsSchema, options);
	const context = {
		baseUrl: baseUrl.replace(/\/+$/, ""),
		timeoutMs,
		fetch: options.fetch ?? ((url, init) => fetch(url, init)),
	} satisfies Parameters<typeof getSeriesByCode>[2];

	return {
		async getSeries(query, { signal } = {}) {
			const parsed = validate(seriesQuerySchema, query);
			return toSuccess(await getSeriesByCode(parsed.codes, parsed, context, signal));
		},
	};
}
