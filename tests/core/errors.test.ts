import { describe, expect, test } from "bun:test";

import { errorSchema, TokapuError } from "@tokapu/core";

class NotFoundError extends TokapuError {}

describe("TokapuError", () => {
	const error = new NotFoundError({ status: 404, error: "NOT_FOUND", message: "Missing series" });

	test("can be caught by its classes", () => {
		expect(error).toBeInstanceOf(TokapuError);
		expect(error).toBeInstanceOf(Error);
		expect(error.name).toBe("NotFoundError");
	});

	test("serializes to the shared error shape", () => {
		expect(errorSchema.parse(error.toJSON())).toEqual({
			status: 404,
			error: "NOT_FOUND",
			message: "Missing series",
		});
	});
});
