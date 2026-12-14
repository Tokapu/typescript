import { describe, expect, test } from "bun:test";

import {
	BcrpHttpError,
	BcrpNetworkError,
	BcrpResponseError,
	BcrpValidationError,
	createBcrpClient,
	type Fetch,
	type SeriesQuery,
} from "@tokapu/bcrp";

import { fakeFetch } from "./fake-fetch.js";

const get = (fetch: Fetch) => createBcrpClient({ fetch }).getSeries({ codes: ["PN01"] });

const offline: Fetch = () => Promise.reject(new TypeError("offline"));

describe("errors", () => {
	const invalid: [string, SeriesQuery][] = [
		["no codes", { codes: [] }],
		["too many codes", { codes: Array.from({ length: 11 }, (_, index) => `PN${index}`) }],
		["repeated codes", { codes: ["PN01", "pn01"] }],
		["a code with a slash", { codes: ["PN01/x"] }],
		["a half range", { codes: ["PN01"], from: "2026-1" }],
		["a reversed range", { codes: ["PN01"], from: "2026-9", to: "2026-7" }],
		["mixed formats", { codes: ["PN01"], from: "2026", to: "2026-7" }],
		["an invalid period", { codes: ["PN01"], from: "abc", to: "def" }],
	];

	test.each(invalid)("rejects %s before any request", async (_, query) => {
		const { fetch, urls } = fakeFetch("1");

		await expect(createBcrpClient({ fetch }).getSeries(query)).rejects.toBeInstanceOf(
			BcrpValidationError,
		);
		expect(urls).toEqual([]);
	});

	test("rejects the HTML page returned for unknown codes", async () => {
		await expect(get(async () => new Response("<!DOCTYPE html>"))).rejects.toBeInstanceOf(
			BcrpResponseError,
		);
	});

	test("rejects redirects", async () => {
		await expect(get(async () => new Response(null, { status: 302 }))).rejects.toBeInstanceOf(
			BcrpHttpError,
		);
	});

	test("wraps network failures", async () => {
		await expect(get(offline)).rejects.toBeInstanceOf(BcrpNetworkError);
	});
});
