import type { Pagination } from "./schemas.js";

export type Success<TData> = { data: TData };

export type Paginated<TItem> = Success<TItem[]> & Pagination;

export function toSuccess<TData>(data: TData): Success<TData> {
	return { data };
}

export function toPaginated<TItem>(data: TItem[], { limit, offset }: Pagination): Paginated<TItem> {
	return { data, limit, offset };
}
