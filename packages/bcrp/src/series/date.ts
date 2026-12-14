import { z } from "zod";

// Daily September is "Set", monthly is "Sep".
const months = {
	Ene: 1,
	Jan: 1,
	Feb: 2,
	Mar: 3,
	Abr: 4,
	Apr: 4,
	May: 5,
	Jun: 6,
	Jul: 7,
	Ago: 8,
	Aug: 8,
	Sep: 9,
	Set: 9,
	Oct: 10,
	Nov: 11,
	Dic: 12,
	Dec: 12,
} as const;

const month = z
	.enum([
		"Ene",
		"Jan",
		"Feb",
		"Mar",
		"Abr",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Ago",
		"Aug",
		"Sep",
		"Set",
		"Oct",
		"Nov",
		"Dic",
		"Dec",
	])
	.transform((name) => months[name]);

const quarter = z
	.string()
	.regex(/^[TQ][1-4]$/)
	.transform((name) => Number(name.slice(1)) * 3 - 2);

const day = z
	.string()
	.regex(/^\d{2}$/)
	.transform(Number);

const longYear = z
	.string()
	.regex(/^\d{4}$/)
	.transform(Number);

// The most recent century that is not in the future. BCRP uses two digits only
// for daily and quarterly series, which start in 1991 and 1978.
const shortYear = z
	.string()
	.regex(/^\d{2}$/)
	.transform((digits) => {
		const currentYear = new Date().getUTCFullYear();
		const year = currentYear - (currentYear % 100) + Number(digits);
		return year > currentYear ? year - 100 : year;
	});

function pad(value: number): string {
	return String(value).padStart(2, "0");
}

function toIsoDate(year: number, monthNumber: number, dayNumber: number): string {
	return `${year}-${pad(monthNumber)}-${pad(dayNumber)}`;
}

/** Turns a period name of BCRP into the date on which the period starts. */
export const periodDateSchema = z
	.string()
	.transform((name) => name.split("."))
	.pipe(
		z.union([
			z.tuple([day, month, shortYear]).transform(([d, m, y]) => toIsoDate(y, m, d)),
			z.tuple([month, longYear]).transform(([m, y]) => toIsoDate(y, m, 1)),
			z.tuple([quarter, shortYear]).transform(([m, y]) => toIsoDate(y, m, 1)),
			z.tuple([longYear]).transform(([y]) => toIsoDate(y, 1, 1)),
		]),
	)
	.pipe(z.iso.date());
