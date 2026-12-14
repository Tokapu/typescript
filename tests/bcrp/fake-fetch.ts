import type { Fetch } from "@tokapu/bcrp";

/** Answers with one series per code and records the requested URLs. */
export function fakeFetch(value: string, period = "Ago.2026"): { fetch: Fetch; urls: string[] } {
	const urls: string[] = [];
	const fetch: Fetch = async (url) => {
		urls.push(url);
		return Response.json({
			config: { title: "Title", series: [{ name: url, dec: "3" }] },
			periods: [{ name: period, values: [value] }],
		});
	};
	return { fetch, urls };
}
