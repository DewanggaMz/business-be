import { ZodError } from "zod"
import { Request, Response, NextFunction } from "express"

interface ValidationData {
	body: Request["body"]
	params: Request["params"]
	query: Request["query"]
}

export const validate =
	(schema: any) => (req: Request, res: Response, next: NextFunction) => {
		try {
			schema.parse({
				body: req.body,
				params: req.params,
				query: req.query,
			} as ValidationData)
			next()
		} catch (err) {
			if (err instanceof ZodError) {
				return res.status(400).json({
					message: "Validation error",
					errors: err.issues.map((issue) => ({
						path: issue.path.join("."),
						message: issue.message,
					})),
				})
			}
			next(err)
		}
	}
