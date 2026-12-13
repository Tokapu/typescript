import { describe, expect, test } from "bun:test";
import { z } from "zod";

import { paginatedSchema, successSchema, toPaginated, toSuccess } from "@tokapu/core";

describe("responses", () => {
	test("builds a success response", () => {
		const response = toSuccess([1, 2]);

		expect(successSchema(z.array(z.number())).parse(response)).toEqual({ data: [1, 2] });
	});

	test("builds a paginated response", () => {
		const response = toPaginated(["a"], { limit: 10, offset: 0 });

		expect(paginatedSchema(z.string()).parse(response)).toEqual({
			data: ["a"],
			limit: 10,
			offset: 0,
		});
	});

	test("rejects invalid pagination", () => {
		const result = paginatedSchema(z.string()).safeParse({ data: [], limit: 0, offset: -1 });

		expect(result.success).toBe(false);
	});
});
