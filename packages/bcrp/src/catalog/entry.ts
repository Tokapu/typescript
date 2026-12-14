import { z } from "zod";

const frequencies = {
	Diaria: "daily",
	Mensual: "monthly",
	Trimestral: "quarterly",
	Anual: "annual",
} as const;

export const frequencySchema = z.enum(["daily", "monthly", "quarterly", "annual"]);

export type Frequency = z.infer<typeof frequencySchema>;

const text = z.string().trim();

// Columns in the order of the CSV, which ends every line with ";".
export const rowSchema = z
	.tuple([
		text.min(1), // code
		text, // category
		text, // group
		text, // name
		text, // description
		text, // methodology
		text, // unit
		text, // scale
		text, // geography
		text, // source
		z.enum(["Diaria", "Mensual", "Trimestral", "Anual"]), // frequency
		text, // created
		text, // publication group
		text, // area
		text, // updated
		text, // start
		text, // end
		text, // memo
		z.literal(""),
	])
	.transform((row) => ({
		code: row[0],
		category: row[1],
		group: row[2],
		name: row[3],
		unit: row[6],
		source: row[9],
		frequency: frequencies[row[10]],
		updatedAt: row[14],
		startDate: row[15],
		endDate: row[16],
	}));

export type CatalogEntry = z.output<typeof rowSchema>;
