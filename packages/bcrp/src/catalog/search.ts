import { z } from "zod";

import { paginationSchema, toPaginated, type Paginated } from "@tokapu/core";

import { type CatalogEntry, frequencySchema } from "./entry.js";

export const catalogQuerySchema = z.object({
	text: z.string().default(""),
	frequency: frequencySchema.optional(),
	limit: paginationSchema.shape.limit.default(20),
	offset: paginationSchema.shape.offset.default(0),
});

export type CatalogQuery = z.input<typeof catalogQuerySchema>;

// Ignores case and accents.
function normalize(value: string): string {
	return value
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase();
}

/** Every word of `text` must appear in the code, name, group or category. */
export function searchCatalog(
	entries: CatalogEntry[],
	{ text, frequency, limit, offset }: z.output<typeof catalogQuerySchema>,
): Paginated<CatalogEntry> {
	const words = normalize(text).split(/\s+/).filter(Boolean);
	const matches = entries.filter((entry) => {
		if (frequency && entry.frequency !== frequency) return false;
		const haystack = normalize(`${entry.code} ${entry.name} ${entry.group} ${entry.category}`);
		return words.every((word) => haystack.includes(word));
	});

	return toPaginated(matches.slice(offset, offset + limit), { limit, offset });
}
