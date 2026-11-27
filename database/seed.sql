-- PetControl
-- Dados iniciais para demonstração
-- ONG Patinhas do Bem - Getulina/SP
-- Projeto Integrador Extensionista II

SET NAMES utf8mb4;

USE petcontrol;

-- Usuário de demonstração: Voluntário
INSERT INTO voluntario (
    nome,
    telefone,
    email,
    funcao,
    senha_hash
) VALUES (
    'Voluntário Demo',
    '00000000000',
    'voluntario@petcontrol.com',
    'Resgate animal',
    '$2b$12$uRlPDqCBr6NkaEHHKKCahuMnl3NXUAgo1uPCMgbYYuG7.j582mhg.'
);

-- Usuário de demonstração: Coordenador
INSERT INTO coordenador (
    nome,
    email,
    telefone,
    senha_hash
) VALUES (
    'Coordenador Demo',
    'coordenador@petcontrol.com',
    '00000000000',
    '$2b$12$uRlPDqCBr6NkaEHHKKCahuMnl3NXUAgo1uPCMgbYYuG7.j582mhg.'
);