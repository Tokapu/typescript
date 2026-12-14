import { z } from "zod";

import { haveSameShape, isOrdered, periodSchema } from "./period.js";

const codeSchema = z
	.string()
	.regex(/^[A-Za-z0-9]+$/, "a series code only has letters and digits")
	.toUpperCase();

export const seriesQuerySchema = z
	.object({
		codes: z
			.array(codeSchema)
			.min(1)
			.max(10)
			.refine((codes) => new Set(codes).size === codes.length, "codes must be unique"),
		from: periodSchema.optional(),
		to: periodSchema.optional(),
		language: z.enum(["esp", "ing"]).default("esp"),
	})
	.refine(({ from, to }) => (from === undefined) === (to === undefined), {
		message: "from and to go together",
	})
	.refine(({ from, to }) => !from || !to || haveSameShape(from, to), {
		message: "from and to must use the same period format",
		abort: true,
	})
	.refine(({ from, to }) => !from || !to || isOrdered(from, to), {
		message: "from must not be after to",
	})
	.refine(({ from, language }) => language === "esp" || from !== undefined, {
		message: "language 'ing' needs from and to",
	});

export type SeriesQuery = z.input<typeof seriesQuerySchema>;
