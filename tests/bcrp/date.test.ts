import { describe, expect, test } from "bun:test";

import { BcrpPeriodError, createBcrpClient } from "@tokapu/bcrp";

import { fakeFetch } from "./fake-fetch.js";

async function dateOf(period: string): Promise<string | undefined> {
	const { fetch } = fakeFetch("1", period);
	const { data } = await createBcrpClient({ fetch }).getSeries({ codes: ["PN01"] });
	return data[0]?.observations[0]?.date;
}

describe("observation date", () => {
	test.each([
		["01.Oct.26", "2026-10-01"],
		["15.Set.25", "2025-09-15"],
		["01.Jan.91", "1991-01-01"],
		["Ago.2026", "2026-08-01"],
		["Dec.2024", "2024-12-01"],
		["T3.25", "2025-07-01"],
		["Q1.78", "1978-01-01"],
		["2022", "2022-01-01"],
	])("reads %s", async (period, date) => {
		expect(await dateOf(period)).toBe(date);
	});

	test.each(["31.Feb.25", "T5.25", "Foo.2025", "2025-01"])("rejects %s", async (period) => {
		await expect(dateOf(period)).rejects.toBeInstanceOf(BcrpPeriodError);
	});
});
