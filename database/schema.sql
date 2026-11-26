-- PetControl
-- Sistema de Gestão de Resgate e Adoção Animal
-- ONG Patinhas do Bem - Getulina/SP
-- Projeto Integrador Extensionista II - Atividade 2
-- Autora: Daniele Ribeiro Cunha

SET NAMES utf8mb4;

-- Criação do banco de dados
DROP DATABASE IF EXISTS petcontrol;

CREATE DATABASE petcontrol
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE petcontrol;

-- 1. Tabela de voluntários
CREATE TABLE voluntario (
    id_voluntario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    funcao VARCHAR(50),
    senha_hash VARCHAR(255) NOT NULL
);

-- 2. Tabela de coordenadores
CREATE TABLE coordenador (
    id_coordenador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefone VARCHAR(20) NOT NULL,
    senha_hash VARCHAR(255) NOT NULL
);

-- 3. Tabela de animais
CREATE TABLE animal (
    id_animal INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(50) NOT NULL,
    raca VARCHAR(100),
    sexo VARCHAR(20) NOT NULL,
    idade INT CHECK (idade >= 0),
    status VARCHAR(30) NOT NULL DEFAULT 'Resgatado',
    data_resgate DATE NOT NULL,
    foto VARCHAR(255),
    id_voluntario INT NOT NULL,

    FOREIGN KEY (id_voluntario)
        REFERENCES voluntario(id_voluntario)
        ON DELETE RESTRICT
);

-- 4. Tabela de tratamentos
CREATE TABLE tratamento (
    id_tratamento INT AUTO_INCREMENT PRIMARY KEY,
    data_tratamento DATE NOT NULL,
    descricao VARCHAR(255) NOT NULL,
    medicamento VARCHAR(150),
    observacoes TEXT,
    id_animal INT NOT NULL,

    FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal)
        ON DELETE RESTRICT
);

-- 5. Tabela de doadores
CREATE TABLE doador (
    id_doador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100) UNIQUE
);

-- 6. Tabela de doações
CREATE TABLE doacao (
    id_doacao INT AUTO_INCREMENT PRIMARY KEY,
    tipo VARCHAR(50) NOT NULL,
    quantidade DECIMAL(10,2) NOT NULL
        CHECK (quantidade > 0),
    data_doacao DATE NOT NULL,
    id_doador INT NOT NULL,

    FOREIGN KEY (id_doador)
        REFERENCES doador(id_doador)
        ON DELETE RESTRICT
);

-- 7. Tabela de adotantes
CREATE TABLE adotante (
    id_adotante INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL
);

-- 8. Tabela de adoções
CREATE TABLE adocao (
    id_adocao INT AUTO_INCREMENT PRIMARY KEY,
    data_adocao DATE NOT NULL,
    status VARCHAR(30) NOT NULL,
    id_animal INT NOT NULL UNIQUE,
    id_adotante INT NOT NULL,
    id_coordenador INT NOT NULL,

    FOREIGN KEY (id_animal)
        REFERENCES animal(id_animal)
        ON DELETE RESTRICT,

    FOREIGN KEY (id_adotante)
        REFERENCES adotante(id_adotante)
        ON DELETE RESTRICT,

    FOREIGN KEY (id_coordenador)
        REFERENCES coordenador(id_coordenador)
        ON DELETE RESTRICT
);