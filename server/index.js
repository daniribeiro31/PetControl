import "dotenv/config";
import express from "express";
import pool from "./db.js";

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        app: "PetControl",
        hora: new Date().toISOString()
    });
});

app.get("/api/db-test", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.json({
            status: "ok",
            mensagem: "Banco de dados conectado com sucesso!"
        });
    } catch (erro) {
        console.error("Erro na conexão com o MySQL:", erro);

        res.status(500).json({
            status: "erro",
            mensagem: "Falha na conexão com o banco de dados."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});