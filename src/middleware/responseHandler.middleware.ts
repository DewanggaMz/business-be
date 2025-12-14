import { Request, Response, NextFunction } from "express"
import { ResponseHandler } from "../utils/response"

// Extend Express Response to include helper methods
declare global {
	namespace Express {
		interface Response {
			success: <T>(message: string, data?: T, statusCode?: number) => Response
			error: (
				message: string,
				errorCode?: string,
				details?: any,
				statusCode?: number
			) => Response
			badRequest: (message: string, details?: any) => Response
			unauthorized: (message?: string, details?: any) => Response
			forbidden: (message?: string, details?: any) => Response
			notFound: (message?: string, details?: any) => Response
			conflict: (message: string, details?: any) => Response
			validationError: (message: string, details?: any) => Response
		}
	}
}

export const responseMiddleware = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	res.success = <T>(message: string, data?: T, statusCode?: number) => {
		return ResponseHandler.success(res, message, data, statusCode)
	}

	res.error = (
		message: string,
		errorCode?: string,
		details?: any,
		statusCode?: number
	) => {
		return ResponseHandler.error(res, message, errorCode, details, statusCode)
	}

	res.badRequest = (message: string, details?: any) => {
		return ResponseHandler.badRequest(res, message, details)
	}

	res.unauthorized = (message?: string, details?: any) => {
		return ResponseHandler.unauthorized(res, message, details)
	}

	res.forbidden = (message?: string, details?: any) => {
		return ResponseHandler.forbidden(res, message, details)
	}

	res.notFound = (message?: string, details?: any) => {
		return ResponseHandler.notFound(res, message, details)
	}

	res.conflict = (message: string, details?: any) => {
		return ResponseHandler.conflict(res, message, details)
	}

	res.validationError = (message: string, details?: any) => {
		return ResponseHandler.validationError(res, message, details)
	}

	next()
}
