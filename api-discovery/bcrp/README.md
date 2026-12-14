# bcrp

Time series of the Banco Central de Reserva del Perú (BCRPData).

- Base URL: https://estadisticas.bcrp.gob.pe
- Kind: REST (path parameters)
- Source: documented at https://estadisticas.bcrp.gob.pe/estadisticas/series/ayuda/api
- Checked: 2026-12-13

## Authentication

None. Status: verified

## Endpoints

| Operation | Method and path | Status | Notes |
| --- | --- | --- | --- |
| getLatestSeries | GET /estadisticas/series/api/{codes}/json | verified | Latest periods |
| getSeriesPeriod | GET /estadisticas/series/api/{codes}/json/{period} | verified | One period |
| getSeriesRange | GET /estadisticas/series/api/{codes}/json/{start}/{end} | verified | Period range |
| getSeriesRangeByLanguage | GET /estadisticas/series/api/{codes}/json/{start}/{end}/{language} | verified | Period range with language |
| getSeriesXml | GET /estadisticas/series/api/{codes}/xml/{start}/{end} | verified | Period range as xml |
| getSeriesJsonp | GET /estadisticas/series/api/{codes}/jsonp/{start}/{end} | verified | Period range as jsonp |
| getSeriesCsv | GET /estadisticas/series/api/{codes}/csv/{start}/{end} | verified | Period range as csv |
| getSeriesTxt | GET /estadisticas/series/api/{codes}/txt/{start}/{end} | verified | Period range as txt |
| getSeriesChart | GET /estadisticas/series/api/{codes}/grafico/{start}/{end} | verified | Period range as grafico |
| getSeriesHtml | GET /estadisticas/series/api/{codes}/html/{start}/{end} | verified | Redirects to a web page instead of returning a table |
| getSeriesXls | GET /estadisticas/series/api/{codes}/xls/{start}/{end} | unverified: answers 200 with application/vnd.ms-excel, but request.sh cannot keep binary bodies, so the file was not checked | Period range as XLS |
| querySeries | POST /estadisticas/series/api/ | unverified: POST needs the user's approval and was not sent | POST query with series, formato, fechaini, fechafin, idioma |
| getSeriesMetadata | GET /estadisticas/series/metadata | verified | Full series catalog as ';' separated CSV, not UTF-8 |

## Data

- JSON: `config.title`, `config.series[] {name, dec}`, `periods[] {name, values[]}`. `values` follows the order of `series`, which is NOT the order of the requested codes: request one code at a time to map data to codes. Values and `dec` are strings. Missing data is `"n.d."`.
- JSON does not return series codes.
- Period names in JSON:

| Frequency | `esp` | `ing` |
| --- | --- | --- |
| Daily | `01.Set.25` | `01.Set.25`, `01.Jan.25` |
| Monthly | `Sep.2024`, `Ene.2024` | `Sep.2024`, `Jan.2024` |
| Quarterly | `T1.78` | `Q1.78` |
| Annual | `2022` | `2022` |

- Months: `Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov Dic` and `Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec`. Daily September is `Set` in both languages.
- XML monthly uses `Ago.26`.
- `ing` changes month and quarter names only; series names stay in Spanish.
- Catalog start dates: daily from 1991, quarterly from 1978, so two digit years span less than a century.
- Quarterly request periods were probed as `2025-1/2025-4`, annual as `2020/2022`, daily as `2026-10-1/2026-10-6`.
- Catalog columns: code, category, group, name, description, methodology, unit, scale, geography, source, frequency, creation date, publication group, area, update date, start date, end date, memo. Observed: 17167 series (monthly 8177, annual 6144, quarterly 2727, daily 119).

## Errors

Errors do not use HTTP status codes. Every case below was observed.

| Case | Response |
| --- | --- |
| Unknown code | 200, HTML page with a bot protection script, or an empty HTML page |
| Intermittent bot protection | 200, HTML page for a valid request that answered JSON when repeated |
| Range with no data, reversed range, invalid period | 200, `periods: []` |
| Mixed frequencies | 200, only the series of the first code's frequency |
| Valid and unknown codes | 200, only the valid series |
| Unknown format | 200, empty body |
| Unknown language | 200, PHP notices followed by JSON with empty names |
| No codes | 302 to the help page |

## Limits

- Ten series per request: unverified: documented, but a request with 11 codes returned 11 series.
- Rate limits: unverified: none published and none looked for.
- Pagination: none; verified requests return the whole range.

## Terms of use

[Condiciones de uso](https://estadisticas.bcrp.gob.pe/estadisticas/series/ayuda/condiciones-de-uso): informative content, used at the visitor's responsibility; it may be reproduced without express authorization if the source is cited; the portal may change without notice. Nothing about automated access.

`robots.txt` could not be read: the request got HTTP 577 with an Imperva error page. The site sits behind Imperva protection.

## Differences from the documentation

- HTML is documented as the default format, but no format and `html` answer 302 to `/estadisticas/series/mensuales/`.
- The limit of ten series is not enforced.
- JSON, JSONP and CSV are served as `text/html`. CSV separates rows with `<br>` and escapes the header with HTML entities.
- The chart is an HTML page; the documentation says Flash.

## Pending

- POST queries: need approval to send them.
- XLS content: needs a binary-safe download.
- [API guide PDF](https://estadisticas.bcrp.gob.pe/estadisticas/series/documentos/bcrpdataapi.pdf) was not read: it could not be downloaded intact.
