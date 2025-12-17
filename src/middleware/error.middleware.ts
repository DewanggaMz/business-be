import { Request, Response, NextFunction } from "express"
import { success, ZodError } from "zod"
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
			success: false,
			status: "error",
			errors: {
				validation: err.issues.map((e) => ({
					path: e.path.join("."),
					message: e.message,
				})),
				message: "Validation failed",
			},
		})
	}

	if (err instanceof ResponseError) {
		return res.status(err.status).json({
			success: false,
			status: "error",
			errors: {
				message: err.message,
			},
		})
	}

	if (err instanceof Prisma.PrismaClientKnownRequestError) {
		return res.status(500).json({
			success: false,
			status: "error",
			errors: {
				message: "Database error occurred",
				code: err.code,
				meta: err.meta,
			},
		})
	}

	if (err instanceof APIError) {
		return res.status(err.statusCode || 500).json({
			success: false,
			status: err.status,
			errors: {
				code: err.body?.code,
				message: err.body?.message ?? err.message,
			},
		})
	}

	return res.status(500).json({
		success: false,
		status: "error",
		errors: {
			code: "INTERNAL_ERROR",
			message: "Internal server error",
		},
	})
}
