import { z } from "zod";

import { request, type Transport, unexpectedResponse } from "../request.js";
import { decodeCatalog } from "./decode.js";
import { type CatalogEntry, rowSchema } from "./entry.js";

const catalogSchema = z
	.string()
	.startsWith("Código de serie;")
	.transform((csv) =>
		csv
			.split("\n")
			.slice(1)
			.filter((line) => line.trim() !== "")
			.map((line) => line.replace(/\r$/, "").split(";")),
	)
	.pipe(z.array(rowSchema).min(1));

export async function loadCatalog(
	baseUrl: string,
	transport: Transport,
	signal?: AbortSignal,
): Promise<CatalogEntry[]> {
	const url = `${baseUrl}/estadisticas/series/metadata`;
	const csv = await request(
		url,
		async (response) => decodeCatalog(new Uint8Array(await response.arrayBuffer())),
		transport,
		signal,
	);
	const result = catalogSchema.safeParse(csv);
	if (!result.success) throw unexpectedResponse(url, { cause: result.error });
	return result.data;
}
