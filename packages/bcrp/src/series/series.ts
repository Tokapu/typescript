export type Observation = {
	/** Period as named by BCRP, such as "Ago.2026", "T3.25" or "01.Oct.26". */
	period: string;
	/** Start of the period as `YYYY-MM-DD`. */
	date: string;
	/** `null` when BCRP has no data ("n.d."). */
	value: number | null;
};

export type Series = {
	code: string;
	title: string;
	name: string;
	decimals: number;
	observations: Observation[];
};
