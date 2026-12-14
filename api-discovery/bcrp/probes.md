# Probes: bcrp

Newest last. Secrets are written as `<redacted>`.

| # | Date | Request | Status | What it shows |
| --- | --- | --- | --- | --- |
| 1 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/robots.txt` | 577 | Imperva error page |
| 2 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/ayuda/api` | 200 | API documentation |
| 3 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/ayuda/condiciones-de-uso` | 200 | Terms of use |
| 4 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/documentos/bcrpdataapi.pdf` | 200 | PDF, not saved intact (first attempt) |
| 5 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/documentos/bcrpdataapi.pdf` | 200 | PDF, not saved intact (second attempt) |
| 6 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01288PM/json` | 200 | Latest periods, JSON as text/html |
| 7 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01288PM/json/2025-1/2025-3` | 200 | No data: periods empty |
| 8 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01288PM-PN01289PM/json/2025-1/2025-2/ing` | 200 | Two series |
| 9 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01288PM/json/2025-1` | 200 | Single period, empty |
| 10 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/XXXXXXXXX/json` | 200 | Unknown code: HTML with bot protection script |
| 11 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01288PM/json/1900-1/1900-3` | 200 | No data: periods empty |
| 12 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01288PM/json/abc/def` | 200 | Invalid period: periods empty |
| 13 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/index` | 200 | Series listing |
| 14 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/ayuda/metadatos` | 200 | Catalog description |
| 15 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/metadata` | 200 | Series catalog CSV, 6.9 MB |
| 16 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04637PD/json/2026-10-1/2026-10-6` | 200 | Daily data |
| 17 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04637PD/json` | 200 | Daily latest; "n.d." values |
| 18 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api//json/2025-1/2025-4` | 302 | Empty code: redirect to help |
| 19 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04746FA/json/2020/2022` | 200 | Annual data |
| 20 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01270PM/json/2025-1/2025-3` | 200 | Discontinued series: empty |
| 21 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01270PM-PD04637PD/json/2025-1/2025-2` | 200 | Mixed frequency: only first |
| 22 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01270PM/json/2025-3/2025-1` | 200 | Reversed range: empty |
| 23 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01270PM-XXXXXXXXX/json/2025-1/2025-2` | 200 | Unknown code dropped |
| 24 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01270PM-PN01271PM-PN01272PM-PN01273PM-PN01274PM-PN01275PM-PN01276PM-PN01277PM-PN01278PM-PN01279PM-PN01280PM/json/2025-1/2025-2` | 200 | 11 series accepted |
| 25 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01270PM/foo` | 200 | Unknown format: empty body |
| 26 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01270PM/json/2025-1/2025-2/fra` | 200 | Unknown language: PHP notices |
| 27 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/pn01270pm/json/2025-1/2025-2` | 200 | Lowercase code accepted |
| 28 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/` | 302 | No codes: redirect to help |
| 29 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN02436FQ/json/2025-1/2025-4` | 200 | Quarterly data |
| 30 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/json/2026-7/2026-9` | 200 | Monthly data |
| 31 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/json/2026-7/2026-9/ing` | 200 | English month names |
| 32 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04637PD/json/2026-10-1/2026-10-2/ing` | 200 | Daily with language |
| 33 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/json/2026-8` | 200 | Single period |
| 34 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/json/2026-9/2026-7` | 200 | Reversed range: empty |
| 35 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/json/abc/def` | 200 | Invalid period: empty |
| 36 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/xml/2026-8/2026-9` | 200 | XML |
| 37 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/jsonp/2026-8/2026-9` | 200 | JSON in parentheses |
| 38 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/csv/2026-8/2026-9` | 200 | CSV with <br> |
| 39 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/txt/2026-8/2026-9` | 200 | Tab separated text |
| 40 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/html/2026-8/2026-9` | 302 | Redirect to /mensuales/ |
| 41 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/xls/2026-8/2026-9` | 200 | XLS content type, binary not checked |
| 42 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM/grafico/2026-8/2026-9` | 200 | HTML chart page |
| 43 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN43620MM` | 302 | Redirect to /mensuales/ |
| 44 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN99999ZZ/json` | 200 | Unknown code: empty HTML page |
| 56 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01273PM-PN01271PM/json/2015-1/2015-1` | 200 | Same series order for both code orders |
| 57 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN01271PM-PN01273PM/json/2015-1/2015-1` | 200 | Same series order for both code orders |
| 58 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/metadata` | 200 | Catalog start dates per frequency |
| 59 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN00001MM/json/2024-1/2024-12/esp` | 200 | Monthly names |
| 60 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN00001MM/json/2024-1/2024-12/ing` | 200 | Monthly names |
| 61 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04637PD/json/2025-1-1/2025-12-31/esp` | 200 | Daily names, September is Set |
| 62 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04637PD/json/2025-1-1/2025-12-31/ing` | 200 | Daily names, September is Set |
| 63 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN02436FQ/json/1998-1/2001-4/esp` | 200 | Outside the series range: empty |
| 64 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PN02436FQ/json/1998-1/2001-4/ing` | 200 | Outside the series range: empty |
| 65 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api//json/1978-1/2001-4/esp` | 302 | Empty code |
| 66 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api//json/1978-1/2001-4/ing` | 302 | Empty code |
| 67 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD38022MQ/json/1978-1/2001-4/esp` | 200 | Quarters are T1 to T4 |
| 68 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD38022MQ/json/1978-1/2001-4/ing` | 200 | Quarters are Q1 to Q4 |
| 69 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD04746FA/json/2020/2022/ing` | 200 | Annual names |
| 71 | 2026-12-13 | `GET https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PD38022MQ/json/1978-1/2018-4/ing` | 200 | JSON; the same request had just returned an HTML page |
