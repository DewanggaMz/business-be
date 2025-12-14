import { Response } from "express"

export interface ApiResponse<T = any> {
	success: boolean
	message: string
	data?: T
	error?: {
		code: string
		details?: any
	}
}

export class ResponseHandler {
	static success<T>(
		res: Response,
		message: string,
		data?: T,
		statusCode: number = 200
	): Response {
		const response: ApiResponse<T> = {
			success: true,
			message,
			...(data !== undefined && { data }),
		}
		return res.status(statusCode).json(response)
	}

	static error(
		res: Response,
		message: string,
		errorCode: string = "INTERNAL_ERROR",
		details?: any,
		statusCode: number = 500
	): Response {
		const response: ApiResponse = {
			success: false,
			message,
			error: {
				code: errorCode,
				...(details && { details }),
			},
		}
		return res.status(statusCode).json(response)
	}

	static badRequest(res: Response, message: string, details?: any): Response {
		return this.error(res, message, "BAD_REQUEST", details, 400)
	}

	static unauthorized(
		res: Response,
		message: string = "Unauthorized",
		details?: any
	): Response {
		return this.error(res, message, "UNAUTHORIZED", details, 401)
	}

	static forbidden(
		res: Response,
		message: string = "Forbidden",
		details?: any
	): Response {
		return this.error(res, message, "FORBIDDEN", details, 403)
	}

	static notFound(
		res: Response,
		message: string = "Resource not found",
		details?: any
	): Response {
		return this.error(res, message, "NOT_FOUND", details, 404)
	}

	static conflict(res: Response, message: string, details?: any): Response {
		return this.error(res, message, "CONFLICT", details, 409)
	}

	static validationError(
		res: Response,
		message: string,
		details?: any
	): Response {
		return this.error(res, message, "VALIDATION_ERROR", details, 422)
	}
}
