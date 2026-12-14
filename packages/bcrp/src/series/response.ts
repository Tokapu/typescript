import { z } from "zod";

// One code is requested at a time, so the response must hold exactly one series.
export const seriesResponseSchema = z.object({
	config: z.object({
		title: z.string().min(1),
		series: z.tuple([z.object({ name: z.string().min(1), dec: z.coerce.number().int() })]),
	}),
	periods: z.array(
		z.object({
			name: z.string().min(1),
			values: z.tuple([
				z.union([
					z.literal("n.d.").transform(() => null),
					z.string().trim().min(1).pipe(z.coerce.number()),
				]),
			]),
		}),
	),
});
