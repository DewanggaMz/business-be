import express from "express"
import cors from "cors"
import { errorHandler } from "../middleware/error.middleware"
import router from "../routes/routes"
import { responseMiddleware } from "../middleware/responseHandler.middleware"

const app = express()
const port = 5006

app.use(
	cors({
		origin: "http://localhost:3003",
		credentials: true,
		methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
		allowedHeaders: ["Content-Type", "Authorization"],
	})
)

// app.all("/api/auth/*splat", toNodeHandler(auth))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(responseMiddleware)

app.use("/api", router)

app.use(errorHandler)

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`)
})
