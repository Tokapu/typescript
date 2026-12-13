import { z } from "zod";

export const errorSchema = z.object({
	status: z.int().min(100).max(599),
	error: z.string().min(1),
	message: z.string().min(1),
});

export type ErrorBody = z.infer<typeof errorSchema>;
