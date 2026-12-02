
import "dotenv/config";
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "./db.js";

const app = express();

app.use(express.json());

// Verificação da API
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        app: "PetControl",
        hora: new Date().toISOString()
    });
});

// Verificação do banco de dados
app.get("/api/db-test", async (req, res) => {
    try {
        await pool.query("SELECT 1");
        res.json({
            status: "ok",
            mensagem: "Banco de dados conectado com sucesso!"
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: "Falha na conexão com o banco de dados."
        });
    }
});

// Login
app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, senha, perfil } = req.body;

        if (!email || !senha ||
            !["voluntario", "coordenador"].includes(perfil)) {
            return res.status(400).json({
                mensagem: "Preencha todos os campos."
            });
        }

        const consulta = perfil === "voluntario"
            ? "SELECT id_voluntario AS id, nome, email, senha_hash FROM voluntario WHERE email = ?"
            : "SELECT id_coordenador AS id, nome, email, senha_hash FROM coordenador WHERE email = ?";

        const [usuarios] = await pool.query(consulta, [email]);
        const usuario = usuarios[0];

        if (!usuario ||
            !(await bcrypt.compare(senha, usuario.senha_hash))) {
            return res.status(401).json({
                mensagem: "E-mail ou senha inválidos."
            });
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                nome: usuario.nome,
                perfil
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "8h"
            }
        );

        res.json({
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                perfil
            }
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: "Erro ao realizar login."
        });
    }
});

// Proteção das rotas
function autenticar(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            mensagem: "Acesso não autorizado."
        });
    }

    try {
        const token = authorization.split(" ")[1];

        req.usuario = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        next();

    } catch {
        res.status(401).json({
            mensagem: "Token inválido ou expirado."
        });
    }
}

// Listagem de animais
app.get("/api/animais", autenticar, async (req, res) => {
    try {
        const [animais] = await pool.query(
            "SELECT * FROM animal ORDER BY id_animal DESC"
        );

        res.json(animais);

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: "Erro ao listar animais."
        });
    }
});

// Cadastro de animais
app.post("/api/animais", autenticar, async (req, res) => {
    try {
        if (req.usuario.perfil !== "voluntario") {
            return res.status(403).json({
                mensagem: "Somente voluntários podem cadastrar animais."
            });
        }

        const {
            nome,
            especie,
            raca,
            sexo,
            idade,
            data_resgate
        } = req.body;

        if (!nome || !especie || !sexo || !data_resgate) {
            return res.status(400).json({
                mensagem: "Preencha os campos obrigatórios."
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO animal
            (nome, especie, raca, sexo, idade, status,
            data_resgate, id_voluntario)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                nome,
                especie,
                raca || null,
                sexo,
                idade === "" || idade == null ? null : idade,
                "Resgatado",
                data_resgate,
                req.usuario.id
            ]
        );

        res.status(201).json({
            mensagem: "Animal cadastrado com sucesso!",
            id: resultado.insertId
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            mensagem: "Erro ao cadastrar animal."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
