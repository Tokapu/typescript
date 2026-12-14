import { z } from "zod";

import { toSuccess, type Paginated, type Success } from "@tokapu/core";

import type { CatalogEntry } from "./catalog/entry.js";
import { loadCatalog } from "./catalog/load.js";
import { catalogQuerySchema, searchCatalog, type CatalogQuery } from "./catalog/search.js";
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
	/** Searches the series catalog, downloaded once per client (about 7 MB). */
	searchSeries(
		query?: CatalogQuery,
		options?: { signal?: AbortSignal },
	): Promise<Paginated<CatalogEntry>>;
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

	let catalog: CatalogEntry[] | undefined;

	return {
		async searchSeries(query = {}, { signal } = {}) {
			const parsed = validate(catalogQuerySchema, query);
			catalog ??= await loadCatalog(context.baseUrl, context, signal);
			return searchCatalog(catalog, parsed);
		},
		async getSeries(query, { signal } = {}) {
			const parsed = validate(seriesQuerySchema, query);
			return toSuccess(await getSeriesByCode(parsed.codes, parsed, context, signal));
		},
	};
}
