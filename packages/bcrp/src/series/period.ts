import { z } from "zod";

// Annual: YYYY. Monthly and quarterly: YYYY-N. Daily: YYYY-M-D.
export const periodSchema = z
	.string()
	.regex(
		/^\d{4}(-(0?[1-9]|1[0-2])(-(0?[1-9]|[12]\d|3[01]))?)?$/,
		"expected YYYY, YYYY-N or YYYY-M-D",
	);

function toParts(period: string): number[] {
	return period.split("-").map(Number);
}

export function haveSameShape(from: string, to: string): boolean {
	return toParts(from).length === toParts(to).length;
}

export function isOrdered(from: string, to: string): boolean {
	const end = toParts(to);
	for (const [index, start] of toParts(from).entries()) {
		const difference = (end[index] ?? 0) - start;
		if (difference !== 0) return difference > 0;
	}
	return true;
}
