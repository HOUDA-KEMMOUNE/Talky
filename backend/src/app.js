import express from "express";
import cors from "cors";

const   app = express();

app.use(cors({
    origin: "http://localhost:3000"
}))

app.use(express.json())

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Talky walky ;D"
    })
})

export default app;