import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { prisma } from "../lib/prisma"
import { hashPassword, verifyPassword } from "../utils/argon2id"

export const auth = betterAuth({
	trustedOrigins: ["http://localhost:3003"],
	database: prismaAdapter(prisma, {
		provider: "postgresql",
	}),
	user: {
		additionalFields: {
			role: {
				type: "string",
				// required: true,
				enum: [
					"user",
					"admin",
					"customer_service",
					"editor",
					"operator",
					"packing",
				],
				defaultValue: "user",
			},
			phone: {
				type: "string",
				// required: true,
				minLength: 10,
				maxLength: 13,
				// message: "Phone number must be a number",
			},
		},
	},
	emailAndPassword: {
		enabled: true,
		minPasswordLength: 6,
		maxPasswordLength: 100,
		resetPasswordTokenExpiresIn: 60 * 60 * 1, // 1 hour
		password: {
			hash: hashPassword,
			verify: verifyPassword,
		},
	},
	session: {
		expiresIn: 60 * 60 * 24 * 7, // 7 days
		updateAge: 60 * 60 * 24, // Update session every 24 hours
		cookieCache: {
			enabled: true,
			maxAge: 5 * 60, // Cache for 5 minutes
		},
	},

	// Cookie configuration
	advanced: {
		useSecureCookies: process.env.NODE_ENV === "production",
		defaultCookieAttributes: {
			sameSite: "lax",
			path: "/",
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
		},
	},

	onAPIError: {
		throw: true,
		onError: (error: unknown, ctx) => {
			const err = error as any
			console.error("[Better Auth  RORRRR]", err.code, err.message)
		},
		errorURL: "/auth/error",
	},

	plugins: [],
})
