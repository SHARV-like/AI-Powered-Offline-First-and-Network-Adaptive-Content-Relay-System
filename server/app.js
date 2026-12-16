import express from "express";
import dotenv from "dotenv";
import clipboardRoutes from "./routes/clipboard.routes.js";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST;

/*
 * DEVELOPER NOTE:
 * Parses incoming JSON request bodies.
 * We will need this when a sender submits text to our server.
 */

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message : "Clipboard Terminal Server is running"
    });
});

// Mounts all clipboard-related routes under the /api/clipboard base path.
app.use("/api/clipboard", clipboardRoutes); // "/api/clipboard" -> mounting prefix

app.listen(PORT, HOST, () => {
    console.log(`Server is running at http://${HOST}:${PORT}`);
})