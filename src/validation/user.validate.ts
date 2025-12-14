import { z } from "zod"

export class UserValidation {
	static schemaUserRegister = z.object({
		email: z.email({ message: "Invalid email address" }),
		password: z.string().min(6),
		confirmPassword: z.string().min(6),
		name: z.string().min(3),
		role: z.enum([
			"user",
			"admin",
			"customer_service",
			"editor",
			"operator",
			"packing",
		]),
		phone: z
			.string()
			.min(10)
			.max(20)
			.transform((value) =>
				value.replace(/[a-zA-Z]/g, "").replace(/^(\+62|62)/, "0")
			),
	}).refine((data) => data.password === data.confirmPassword, {
		message: "Passwords do not match",
		path: ["confirmPassword"],
	})

	static schemaUserLogin = z.object({
		email: z.email({ message: "Invalid email address" }),
		password: z.string().min(6),
	})
}
