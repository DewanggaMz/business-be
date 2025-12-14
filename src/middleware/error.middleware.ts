import { Request, Response, NextFunction } from "express"
import { ZodError } from "zod"
import { Prisma } from "../generated/prisma/client"
import { ResponseError } from "../error/error.response"
import { APIError } from "better-auth"

export const errorHandler = (
	err: Error,
	req: Request,
	res: Response,
	next: NextFunction
) => {
	console.error("ERRORRR", err)

	if (err instanceof ZodError) {
		return res.status(400).json({
			status: "error",
			message: "Validation failed",
			errors: err.issues.map((e) => ({
				path: e.path.join("."),
				message: e.message,
			})),
		})
	}

	if (err instanceof ResponseError) {
		return res.status(err.status).json({
			status: "error",
			message: err.message,
		})
	}

	if (err instanceof Prisma.PrismaClientKnownRequestError) {
		return res.status(400).json({
			status: "error",
			message: "Database error",
			code: err.code,
			meta: err.meta,
		})
	}

	if ((err as any).code === "BetterAuthError") {
		return res.status(400).json({
			status: "error",
			message: err.message,
		})
	}

	if (err instanceof APIError) {
		return res.status(err.statusCode || 500).json({
			success: false,
			status: err.status,
			error: {
				code: err.body?.code,
				message: err.body?.message ?? err.message,
			},
		})
	}

	return res.status(500).json({
		status: "error",
		message: "Internal server error",
	})
}
