import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import { postUrl, getUrl, getAll } from "./controllers/shortnerController";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.post("/shorten", postUrl);
app.get("/:shortKey", getUrl);
app.get("/all", getAll)

export default app;
