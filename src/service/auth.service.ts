import { Request, Response } from "express"
// import { Validation } from "../validation/validate"
// import { prisma } from "../lib/prisma"
// import { ResponseError } from "../error/error.response"
// import { auth } from "../auth/auth"
// import { hashPassword, verifyPassword } from "../utils/argon2id"
// import { signIn } from "../lib/auth-client"
import { UserValidation } from "../validation/user.validate"
import { prisma } from "../lib/prisma"
import { auth } from "../auth/auth"
import { logger } from "../app/logging"
import { fromNodeHeaders } from "better-auth/node"

export class AuthService {
	static async register(req: Request, res: Response) {
		const reqBody = UserValidation.schemaUserRegister.parse(req.body)
		const { email, password, name, role, phone } = reqBody

		logger.info("Registering a new user with email: " + email)

		const exsistingUser = await prisma.user.findUnique({
			where: { email: reqBody.email },
		})

		if (exsistingUser) {
			return res.badRequest("Email is already registered")
		}

		const { headers, response } = await auth.api.signUpEmail({
			returnHeaders: true,
			headers: fromNodeHeaders(req.headers),
			body: {
				email: email,
				password: password,
				name: name,
				phone: phone,
				role: role,
			},
		})

		const cookies = headers.get("set-cookie")
		if (cookies) {
			res.setHeader("Set-Cookie", cookies)
		}

		logger.info("User registered successfully with email: " + email)
		return response
	}

	static async login(req: Request, res: Response) {
		const reqBody = UserValidation.schemaUserLogin.parse(req.body)
		const { email, password } = reqBody
		console.log("Attempting to log in user with email: " + email)
		logger.info("Logging in user with email: " + email)

		const { headers: authHeaders, response } = await auth.api.signInEmail({
			body: {
				email: email,
				password: password,
			},
			headers: fromNodeHeaders(req.headers),
			returnHeaders: true,
		})

		const cookies = authHeaders.get("set-cookie")
		if (cookies) {
			res.setHeader("Set-Cookie", cookies)
		}

		logger.info("User logged in successfully with email: " + email)
		return response
	}

	static async signOut(req: Request, res: Response) {
		const { headers, response } = await auth.api.signOut({
			headers: fromNodeHeaders(req.headers),
			returnHeaders: true,
		})
		const cookies = headers.get("set-cookie")
		if (cookies) {
			res.setHeader("Set-Cookie", cookies)
		}
		return response
	}

	static async getSession(req: Request, res: Response) {
		logger.info("Fetching user session")
		const session = await auth.api.getSession({
			headers: fromNodeHeaders(req.headers),
		})
		return session
	}
}
