import type { z } from "zod";

import { requestJson, type Transport } from "../request.js";
import type { seriesQuerySchema } from "./query.js";
import { seriesResponseSchema } from "./response.js";
import type { Series } from "./series.js";

type ParsedQuery = z.output<typeof seriesQuerySchema>;

type Context = Transport & { baseUrl: string };

/**
 * BCRP returns series without codes and in its own order, so each code is
 * requested on its own, one after the other.
 */
export async function getSeriesByCode(
	codes: string[],
	query: ParsedQuery,
	context: Context,
	signal?: AbortSignal,
): Promise<Series[]> {
	const [code, ...rest] = codes;
	if (code === undefined) return [];

	const range = query.from && query.to ? `/${query.from}/${query.to}/${query.language}` : "";
	const url = `${context.baseUrl}/estadisticas/series/api/${code}/json${range}`;
	const { config, periods } = await requestJson(url, seriesResponseSchema, context, signal);
	const series: Series = {
		code,
		title: config.title,
		name: config.series[0].name,
		decimals: config.series[0].dec,
		observations: periods.map(({ name, values }) => ({ period: name, value: values[0] })),
	};

	return [series, ...(await getSeriesByCode(rest, query, context, signal))];
}
