import { NextFunction, Request, Response } from "express"
import { AuthService } from "../service/auth.service"
import { auth } from "../auth/auth"
import { fromNodeHeaders } from "better-auth/node"
import { logger } from "../app/logging"

export class AuthController {
	static async register(req: Request, res: Response, next: NextFunction) {
		try {
			const user = await AuthService.register(req, res)
			return res.success("User registered successfully", user, 201)
		} catch (error) {
			next(error)
		}
	}

	static async login(req: Request, res: Response, next: NextFunction) {
		try {
			logger.info("Logging in user")
			const result = await AuthService.login(req, res)
			return res.success("User logged in successfully", result, 200)
		} catch (error) {
			next(error)
		}
	}

	static async logout(req: Request, res: Response, next: NextFunction) {
		try {
			logger.info("Logging out user")
			const result = await AuthService.signOut(req, res)
			return res.success("User logged out successfully", result, 200)
		} catch (error) {
			next(error)
		}
	}

	static async getSession(req: Request, res: Response, next: NextFunction) {
		try {
			logger.info("Fetching user session")
			const session = await AuthService.getSession(req, res)
			return res.success("User session fetched successfully", session, 200)
		} catch (error) {
			next(error)
		}
	}
}
