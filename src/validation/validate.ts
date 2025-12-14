import { ZodType } from "zod"

export function Validation<T>(schema: ZodType<T>, data: T): T {
	return schema.parse(data)
}
