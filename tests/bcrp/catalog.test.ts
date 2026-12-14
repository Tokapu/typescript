import { describe, expect, test } from "bun:test";

import { BcrpResponseError, BcrpValidationError, createBcrpClient, type Fetch } from "@tokapu/bcrp";

const header = "Código de serie;Categoría de serie;Grupo de serie;Nombre de serie;\n";

function row(code: string, name: string, frequency: string): string {
	const columns = [code, "Cat", "Grupo", name, "", "", "", "", "", "BCRP", frequency];
	return `${[...columns, "", "", "", "", "", "", ""].join(";")};\n`;
}

// Windows-1252 text with one UTF-8 name, as BCRP serves it.
const bytes = Buffer.concat([
	Buffer.from(header + row("PN01", "Índice de precios", "Mensual"), "latin1"),
	Buffer.from(row("PD02", "Índice bursátil", "Diaria"), "utf8"),
]);

function catalogClient() {
	const urls: string[] = [];
	const fetch: Fetch = async (url) => {
		urls.push(url);
		return new Response(bytes);
	};
	return { client: createBcrpClient({ fetch }), urls };
}

describe("searchSeries", () => {
	test("decodes both encodings and ignores accents", async () => {
		const { data } = await catalogClient().client.searchSeries({ text: "indice" });

		expect(data.map(({ name }) => name)).toEqual(["Índice de precios", "Índice bursátil"]);
	});

	test("filters, paginates and downloads once", async () => {
		const { client, urls } = catalogClient();

		const daily = await client.searchSeries({ frequency: "daily" });
		const second = await client.searchSeries({ limit: 1, offset: 1 });

		expect(daily.data.map(({ code }) => code)).toEqual(["PD02"]);
		expect(second).toMatchObject({ data: [{ code: "PD02" }], limit: 1, offset: 1 });
		expect(urls).toHaveLength(1);
	});

	test("rejects invalid pagination", async () => {
		await expect(catalogClient().client.searchSeries({ limit: 0 })).rejects.toBeInstanceOf(
			BcrpValidationError,
		);
	});

	test("rejects a page that is not the catalog", async () => {
		const client = createBcrpClient({ fetch: async () => new Response("<!DOCTYPE html>") });

		await expect(client.searchSeries()).rejects.toBeInstanceOf(BcrpResponseError);
	});
});
