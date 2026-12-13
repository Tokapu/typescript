# @tokapu/core

Shared response, pagination and error behaviour for the Tokapu SDKs.

> In development: not published yet.

## Responses

```ts
import { toPaginated, toSuccess } from "@tokapu/core";

toSuccess(items); // { data: items }
toPaginated(items, { limit: 10, offset: 0 }); // { data: items, limit: 10, offset: 0 }
```

`successSchema`, `paginatedSchema` and `paginationSchema` validate these shapes with zod.

## Errors

Each SDK defines its own errors by extending `TokapuError`.

```ts
import { TokapuError } from "@tokapu/core";

class NotFoundError extends TokapuError {}

throw new NotFoundError({ status: 404, error: "NOT_FOUND", message: "Series not found" });
```

`toJSON()` returns `{ status, error, message }`, validated by `errorSchema`.

## License

MIT
