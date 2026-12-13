import { z } from "zod";

export const paginationSchema = z.object({
	limit: z.int().positive(),
	offset: z.int().nonnegative(),
});

export type Pagination = z.infer<typeof paginationSchema>;

export function successSchema<TData extends z.ZodType>(data: TData): z.ZodObject<{ data: TData }> {
	return z.object({ data });
}

export function paginatedSchema<TItem extends z.ZodType>(
	item: TItem,
): z.ZodObject<{ data: z.ZodArray<TItem>; limit: z.ZodInt; offset: z.ZodInt }> {
	return z.object({ data: z.array(item), ...paginationSchema.shape });
}
