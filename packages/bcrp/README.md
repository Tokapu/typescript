# @tokapu/bcrp

TypeScript SDK for the APIs of the Banco Central de Reserva del Perú (BCRP).

> In development: not published yet.

## Usage

```ts
import { createBcrpClient } from "@tokapu/bcrp";

const bcrp = createBcrpClient(); // options: baseUrl, timeoutMs, fetch

const { data } = await bcrp.getSeries({
	codes: ["PD04637PD"],
	from: "2026-10-1",
	to: "2026-10-6",
});
// [{ code, title, name, decimals, observations: [{ period: "01.Oct.26", date: "2026-10-01", value: 3.452... }] }]
```

| Field | Value |
| --- | --- |
| `codes` | 1 to 10 unique series codes. One request is sent per code. |
| `from`, `to` | Both or neither (latest data). Annual `YYYY`, monthly `YYYY-M`, quarterly `YYYY-Q`, daily `YYYY-M-D`. |
| `language` | `esp` (default) or `ing`; `ing` needs `from` and `to`. It only changes month names. |

`period` is the name BCRP sends and `date` is the day the period starts: `Ago.2026` is
`2026-08-01` and `T3.25` is `2025-07-01`.

Pass `{ signal }` as the second argument to cancel.

Empty `observations` means BCRP has no data for that range. BCRP also answers this way when the
period format does not match the frequency of the series.

## Search the catalog

```ts
const { data, limit, offset } = await bcrp.searchSeries({ text: "tipo de cambio", frequency: "daily" });
// data: [{ code, category, group, name, unit, source, frequency, updatedAt, startDate, endDate }]
```

| Field | Value |
| --- | --- |
| `text` | Words that must all appear in the code, name, group or category. Ignores case and accents. |
| `frequency` | `daily`, `monthly`, `quarterly` or `annual`. |
| `limit`, `offset` | 20 and 0 by default. |

The first search downloads the catalog (about 7 MB); the client keeps it in memory. Create a new
client to refresh it.

## Errors

All extend `BcrpError`, with `status`, `error` and `message`.

| Class | When |
| --- | --- |
| `BcrpValidationError` | Invalid options or query |
| `BcrpResponseError` | Unexpected response: unknown code, or request blocked |
| `BcrpPeriodError` | BCRP sent a period name the SDK does not know |
| `BcrpHttpError` | Status other than 200 |
| `BcrpNetworkError` | BCRP could not be reached |
| `BcrpTimeoutError` | No answer in `timeoutMs` |
| `BcrpAbortError` | Cancelled with `signal` |

## Source

Data from BCRPData. Cite the source when you reproduce it.

## License

MIT
