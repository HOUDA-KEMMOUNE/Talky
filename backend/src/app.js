import express from "express";

const   app = express();

app.use(core({
    origin: "http://localhost:3000"
}))

app.use(express.json())

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Talky walky ;D"
    })
})