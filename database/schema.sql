-- PetControl
-- Sistema de Gestão de Resgate e Adoção Animal
-- ONG Patinhas do Bem
-- Estrutura do banco de dados

CREATE DATABASE IF NOT EXISTS petcontrol
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE petcontrol;

-- Tabela de voluntários
CREATE TABLE IF NOT EXISTS voluntario (
    id_voluntario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    funcao VARCHAR(50),
    senha_hash VARCHAR(255) NOT NULL
);

-- Tabela de coordenadores
CREATE TABLE IF NOT EXISTS coordenador (
    id_coordenador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefone VARCHAR(20) NOT NULL,
    senha_hash VARCHAR(255) NOT NULL
);

-- Tabela de animais
CREATE TABLE IF NOT EXISTS animal (
    id_animal INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(100),
    sexo VARCHAR(20) NOT NULL,
    idade INT,
    status VARCHAR(30) NOT NULL DEFAULT 'Resgatado',
    data_resgate DATE NOT NULL,
    foto VARCHAR(255),
    id_voluntario INT NOT NULL,
    FOREIGN KEY (id_voluntario)
        REFERENCES voluntario(id_voluntario)
);

-- Tabela de tratamentos
CREATE TABLE IF NOT EXISTS tratamento (
    id_tratamento INT AUTO_INCREMENT PRIMARY KEY,
    data_tratamento DATE NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    medicamento VARCHAR(150),
    observacoes TEXT,
    id_animal INT NOT NULL,
    FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal)
);

-- Tabela de doadores
CREATE TABLE IF NOT EXISTS doador (
    id_doador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100) UNIQUE,
    endereco VARCHAR(255)
);

-- Tabela de doações
CREATE TABLE IF NOT EXISTS doacao (
    id_doacao INT AUTO_INCREMENT PRIMARY KEY,
    tipo VARCHAR(50) NOT NULL,
    quantidade DECIMAL(10,2) NOT NULL,
    data_doacao DATE NOT NULL,
    id_doador INT NOT NULL,
    FOREIGN KEY (id_doador)
        REFERENCES doador(id_doador)
);

-- Tabela de adotantes
CREATE TABLE IF NOT EXISTS adotante (
    id_adotante INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    endereco VARCHAR(255) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE
);

-- Tabela de adoções
CREATE TABLE IF NOT EXISTS adocao (
    id_adocao INT AUTO_INCREMENT PRIMARY KEY,
    data_adocao DATE NOT NULL,
    status VARCHAR(30) NOT NULL,
    id_animal INT NOT NULL UNIQUE,
    id_adotante INT NOT NULL,
    id_coordenador INT NOT NULL,
    FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal),
    FOREIGN KEY (id_adotante)
        REFERENCES adotante(id_adotante),
    FOREIGN KEY (id_coordenador)
        REFERENCES coordenador(id_coordenador)
);