import express from "express";
import dotenv from "dotenv";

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

app.listen(PORT, HOST, () => {
    console.log(`Server is running at http://${HOST}:${PORT}`);
})