import { describe, expect, test } from "bun:test";

import { createBcrpClient } from "@tokapu/bcrp";

import { fakeFetch } from "./fake-fetch.js";

describe("getSeries", () => {
	test("requests one code at a time and keeps each code with its data", async () => {
		const { fetch, urls } = fakeFetch("1.5");

		const { data } = await createBcrpClient({ fetch }).getSeries({
			codes: ["pn02", "PN01"],
			from: "2026-8",
			to: "2026-9",
		});

		expect(urls).toEqual([
			"https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN02/json/2026-8/2026-9/esp",
			"https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01/json/2026-8/2026-9/esp",
		]);
		expect(data.map(({ code, name }) => [code, name])).toEqual([
			["PN02", urls[0] ?? ""],
			["PN01", urls[1] ?? ""],
		]);
		expect(data[0]?.observations).toEqual([
			{ period: "Ago.2026", date: "2026-08-01", value: 1.5 },
		]);
	});

	test("turns missing data into null", async () => {
		const { fetch } = fakeFetch("n.d.");

		const { data } = await createBcrpClient({ fetch }).getSeries({ codes: ["PN01"] });

		expect(data[0]?.observations[0]?.value).toBeNull();
	});
});
