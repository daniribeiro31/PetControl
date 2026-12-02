
import "./style.css";

const app = document.querySelector("#app");

let token = localStorage.getItem("token");
let usuario = JSON.parse(localStorage.getItem("usuario") || "null");

async function api(rota, metodo = "GET", dados) {
    const resposta = await fetch(`/api${rota}`, {
        method: metodo,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: dados ? JSON.stringify(dados) : undefined
    });

    const resultado = await resposta.json();

    if (!resposta.ok) {
        throw new Error(resultado.mensagem || "Erro na operação.");
    }

    return resultado;
}

function mostrarLogin() {
    app.innerHTML = `
        <div class="login-container">
            <h1>🐾 PetControl</h1>
            <p>Sistema de Gestão de Resgate e Adoção Animal</p>
            <p>ONG Patinhas do Bem</p>

            <form id="login">
                <label>Perfil</label>
                <select name="perfil" required>
                    <option value="voluntario">Voluntário</option>
                    <option value="coordenador">Coordenador</option>
                </select>

                <label>E-mail</label>
                <input type="email" name="email" required>

                <label>Senha</label>
                <input type="password" name="senha" required>

                <button type="submit">Entrar</button>
            </form>

            <p id="mensagem"></p>
        </div>
    `;

    document.querySelector("#login").onsubmit = async (evento) => {
        evento.preventDefault();

        const dados = Object.fromEntries(
            new FormData(evento.target)
        );

        try {
            const resultado = await api("/auth/login", "POST", dados);

            token = resultado.token;
            usuario = resultado.usuario;

            localStorage.setItem("token", token);
            localStorage.setItem("usuario", JSON.stringify(usuario));

            mostrarPainel();

        } catch (erro) {
            document.querySelector("#mensagem").textContent = erro.message;
        }
    };
}

function sair() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");

    token = null;
    usuario = null;

    mostrarLogin();
}

function mostrarPainel() {
    app.innerHTML = `
        <header>
            <h1>🐾 PetControl</h1>
            <p>ONG Patinhas do Bem</p>
            <button id="sair">Sair</button>
        </header>

        <main>
            <h2>Painel principal</h2>
            <p id="boas-vindas"></p>

            ${usuario.perfil === "voluntario" ? `
                <section>
                    <h2>Cadastro de animais</h2>

                    <form id="cadastro-animal">
                        <label>Nome do animal</label>
                        <input name="nome" maxlength="100" required>

                        <label>Espécie</label>
                        <select name="especie" required>
                            <option value="Cão">Cão</option>
                            <option value="Gato">Gato</option>
                            <option value="Outro">Outro</option>
                        </select>

                        <label>Raça</label>
                        <input name="raca" maxlength="100">

                        <label>Sexo</label>
                        <select name="sexo" required>
                            <option value="Macho">Macho</option>
                            <option value="Fêmea">Fêmea</option>
                        </select>

                        <label>Idade aproximada em anos</label>
                        <input type="number" name="idade" min="0">

                        <label>Data do resgate</label>
                        <input type="date" name="data_resgate" required>

                        <button type="submit">Cadastrar animal</button>
                    </form>

                    <p id="mensagem"></p>
                </section>
            ` : ""}

            <section>
                <h2>Animais cadastrados</h2>
                <p id="total"></p>
                <div id="lista-animais"></div>
            </section>
        </main>

        <footer>
            PetControl — Projeto Integrador Extensionista II
        </footer>
    `;

    document.querySelector("#boas-vindas").textContent =
        `Bem-vindo(a), ${usuario.nome}! Perfil: ${usuario.perfil}`;

    document.querySelector("#sair").onclick = sair;

    const formulario = document.querySelector("#cadastro-animal");

    if (formulario) {
        formulario.onsubmit = async (evento) => {
            evento.preventDefault();

            const dados = Object.fromEntries(
                new FormData(evento.target)
            );

            try {
                const resultado = await api("/animais", "POST", dados);

                document.querySelector("#mensagem").textContent =
                    resultado.mensagem;

                formulario.reset();

                listarAnimais();

            } catch (erro) {
                document.querySelector("#mensagem").textContent =
                    erro.message;
            }
        };
    }

    listarAnimais();
}

async function listarAnimais() {
    const lista = document.querySelector("#lista-animais");

    try {
        const animais = await api("/animais");

        lista.replaceChildren();

        document.querySelector("#total").textContent =
            `Total de animais: ${animais.length}`;

        if (animais.length === 0) {
            lista.textContent = "Nenhum animal cadastrado.";
            return;
        }

        for (const animal of animais) {
            const item = document.createElement("article");
            item.className = "animal-card";

            const titulo = document.createElement("h3");
            titulo.textContent = animal.nome;

            const descricao = document.createElement("p");
            descricao.textContent =
                `${animal.especie} | ${animal.sexo} | ${animal.status}`;

            const raca = document.createElement("p");
            raca.textContent =
                `Raça: ${animal.raca || "Não informada"}`;

            item.append(titulo, descricao, raca);
            lista.appendChild(item);
        }

    } catch (erro) {
        lista.textContent = erro.message;
    }
}

if (token && usuario) {
    mostrarPainel();
} else {
    mostrarLogin();
}
