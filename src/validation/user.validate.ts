import { z } from "zod"

export class UserValidation {
	static schemaUserRegister = z
		.object({
			email: z.email({ message: "Invalid email address" }),
			password: z
				.string()
				.min(6, "Password must be at least 6 characters long")
				.max(100, "Password is too long"),
			confirmPassword: z
				.string()
				.min(6, "Please confirm your password")
				.max(100, "Password is too long"),
			name: z
				.string()
				.min(3, "Name must be at least 3 characters long")
				.max(50, "Name is too long")
				.transform((value) => value.trim().replace(/[<>]/g, "")),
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
				.min(10, "Phone number invalid")
				.max(14, "Phone number invalid")
				.transform((value) =>
					value.replace(/[a-zA-Z]/g, "").replace(/^(\+62|62)/, "0")
				),
		})
		.refine((data) => data.password === data.confirmPassword, {
			message: "Passwords do not match",
			path: ["confirmPassword"],
		})

	static schemaUserLogin = z.object({
		email: z.email({ message: "Invalid email address" }),
		password: z.string().min(6, "Password must be at least 6 characters long"),
		rememberMe: z.boolean().default(false).optional(),
	})
}
