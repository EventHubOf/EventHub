// Define gerarHash; recebe texto e executa as etapas abaixo.
async function gerarHash(texto) {
    // Verifica window.crypto && window.crypto.subtle; executa este ramo somente se a condição for verdadeira.
    if (window.crypto && window.crypto.subtle) {
        // Define bytes: chama new TextEncoder().encode com texto
        const bytes = new TextEncoder().encode(texto);
        // Define hash: aguarda o resultado de chama window.crypto.subtle.digest com "SHA-256", bytes
        const hash = await window.crypto.subtle.digest("SHA-256", bytes);
        // Encerra a função e devolve o resultado de chama Array.from(new Uint8Array(hash)) .map((b) => b.toString(16).padStart(2, "0")) .join com "".
        return Array.from(new Uint8Array(hash))
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("");
    }
    // Encerra a função e devolve o resultado de "".
    return "";
}

// Define lerLista; recebe chave e executa as etapas abaixo.
function lerLista(chave) {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Define bruto: recupera dados do armazenamento local com chave
        const bruto = localStorage.getItem(chave);
        // Verifica !bruto; executa este ramo somente se a condição for verdadeira.
        if (!bruto) return [];
        // Define parsed: converte texto JSON em dados JavaScript com bruto
        const parsed = JSON.parse(bruto);
        // Encerra a função e devolve o resultado de Array.isArray(parsed) ? parsed : [].
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        // Nesta etapa, chama console.error com "Erro ao ler", chave, e.
        console.error("Erro ao ler", chave, e);
        // Encerra a função e devolve o resultado de monta uma lista com 0 item(ns).
        return [];
    }
}

// Define verificarLogin; recebe nenhum parâmetro e executa as etapas abaixo.
async function verificarLogin() {
    // Nesta etapa, aguarda o resultado de dadosProntos.
    await dadosProntos;
    // Ajuste os caminhos abaixo conforme os arquivos reais dos dashboards
    // Define DASHBOARD_USUARIO: "../../paginas/usuario/dashboard.html"
    const DASHBOARD_USUARIO = "../../paginas/usuario/dashboard.html";
    // Define DASHBOARD_EMPRESA: "../../paginas/empresa/dashboard.html"
    const DASHBOARD_EMPRESA = "../../paginas/empresa/dashboard.html";

    // Define inputUsuario: localiza elemento(s) no HTML com "usuario"
    const inputUsuario = document.getElementById("usuario");
    // Define inputSenha: localiza elemento(s) no HTML com "senha"
    const inputSenha = document.getElementById("senha");

    // Define loginDigitado: inputUsuario ? inputUsuario.value.trim() : ""
    const loginDigitado = inputUsuario ? inputUsuario.value.trim() : "";
    // Define senhaDigitada: inputSenha ? inputSenha.value : ""
    const senhaDigitada = inputSenha ? inputSenha.value : "";

    // Verifica !loginDigitado || !senhaDigitada; executa este ramo somente se a condição for verdadeira.
    if (!loginDigitado || !senhaDigitada) {
        // Nesta etapa, chama alert com "Preencha o e-mail/CPF/CNPJ e a senha.".
        alert("Preencha o e-mail/CPF/CNPJ e a senha.");
        // Encerra a função sem devolver um valor.
        return;
    }

    // Define hashDigitado: aguarda o resultado de chama gerarHash com senhaDigitada
    const hashDigitado = await gerarHash(senhaDigitada);
    // Define loginMinusculo: chama loginDigitado.toLowerCase
    const loginMinusculo = loginDigitado.toLowerCase();
    // Define loginNumeros: substitui trechos do texto com /\D/g, ""
    const loginNumeros = loginDigitado.replace(/\D/g, "");

    // Define usuarios: chama lerLista com "cadastro-usuario"
    const usuarios = lerLista("cadastro-usuario");
    // Define empresas: chama lerLista com "cadastro-empresa"
    const empresas = lerLista("cadastro-empresa");

    // Define senhaConfere: define uma função executada quando chamada
    const senhaConfere = (registro) => {
        // Verifica !registro; executa este ramo somente se a condição for verdadeira.
        if (!registro) return false;
        // Verifica hashDigitado && registro.senhaHash && registro.senhaHash === hashDigitado; executa este ramo somente se a condição for verdadeira.
        if (hashDigitado && registro.senhaHash && registro.senhaHash === hashDigitado) {
            // Encerra a função e devolve o resultado de true.
            return true;
        }
        // Verifica registro.senha && registro.senha === senhaDigitada; executa este ramo somente se a condição for verdadeira.
        if (registro.senha && registro.senha === senhaDigitada) {
            // Encerra a função e devolve o resultado de true.
            return true;
        }
        // Encerra a função e devolve o resultado de false.
        return false;
    };

    // 1. Verifica se o e-mail ou CPF pertence a um usuário cadastrado
    // Define usuarioAchado: busca o primeiro item correspondente com (u) => { const email = (u.contato?.email || u.email || "").trim().toLowerCase(); const cpf = (u.dadosPessoais?
    const usuarioAchado = usuarios.find((u) => {
        // Define email: chama (u.contato?.email || u.email || "").trim().toLowerCase
        const email = (u.contato?.email || u.email || "").trim().toLowerCase();
        // Define cpf: substitui trechos do texto com /\D/g, ""
        const cpf = (u.dadosPessoais?.cpf || u.cpf || "").replace(/\D/g, "");
        // Define bateLogin: avalia (email && email === loginMinusculo) || (loginNumeros.length === 11 && cpf === loginNumeros)
        const bateLogin =
            (email && email === loginMinusculo) ||
            (loginNumeros.length === 11 && cpf === loginNumeros);

        // Encerra a função e devolve o resultado de avalia bateLogin && senhaConfere(u).
        return bateLogin && senhaConfere(u);
    });

    // Verifica usuarioAchado; executa este ramo somente se a condição for verdadeira.
    if (usuarioAchado) {
        // Define { senhaHash, senha, ...dadosLimpos }: usuarioAchado
        const { senhaHash, senha, ...dadosLimpos } = usuarioAchado;
        // Nesta etapa, chama localStorage.removeItem com "empresaAtiva".
        localStorage.removeItem("empresaAtiva");
        // Nesta etapa, persiste dados no armazenamento local com "clienteAtivo", JSON.stringify({ id: dadosLimpos.id, nome: dadosLimpos.dadosPessoais?.nome, email: dadosLimpos.
        localStorage.setItem("clienteAtivo", JSON.stringify({ id: dadosLimpos.id, nome: dadosLimpos.dadosPessoais?.nome, email: dadosLimpos.contato?.email }));
        // Nesta etapa, persiste dados no armazenamento local com "usuarioLogado", JSON.stringify({ tipo: "usuario", ...dadosLimpos }).
        localStorage.setItem("usuarioLogado", JSON.stringify({
            tipo: "usuario",
            ...dadosLimpos
        }));
        // Atualiza window.location.href (=) com DASHBOARD_USUARIO.
        window.location.href = DASHBOARD_USUARIO;
        // Encerra a função sem devolver um valor.
        return;
    }

    // 2. Verifica se o e-mail ou CNPJ pertence a uma empresa cadastrada
    // Define empresaAchada: busca o primeiro item correspondente com (emp) => { const email = (emp.dadosGerais?.email || emp.email_empresa || emp.email || "").trim().toLowerCase()
    const empresaAchada = empresas.find((emp) => {
        // Define email: chama (emp.dadosGerais?.email || emp.email_empresa || emp.email || "").trim().toLowerCase
        const email = (emp.dadosGerais?.email || emp.email_empresa || emp.email || "").trim().toLowerCase();
        // Define cnpj: substitui trechos do texto com /\D/g, ""
        const cnpj = (emp.dadosGerais?.cnpj || emp.cnpj || "").replace(/\D/g, "");
        // Define bateLogin: avalia (email && email === loginMinusculo) || (loginNumeros.length === 14 && cnpj === loginNumeros)
        const bateLogin =
            (email && email === loginMinusculo) ||
            (loginNumeros.length === 14 && cnpj === loginNumeros);

        // Encerra a função e devolve o resultado de avalia bateLogin && senhaConfere(emp).
        return bateLogin && senhaConfere(emp);
    });

    // Verifica empresaAchada; executa este ramo somente se a condição for verdadeira.
    if (empresaAchada) {
        // Define { senhaHash, senha, ...dadosLimpos }: empresaAchada
        const { senhaHash, senha, ...dadosLimpos } = empresaAchada;
        // Nesta etapa, chama localStorage.removeItem com "clienteAtivo".
        localStorage.removeItem("clienteAtivo");
        // Nesta etapa, persiste dados no armazenamento local com "empresaAtiva", JSON.stringify(dadosLimpos).
        localStorage.setItem("empresaAtiva", JSON.stringify(dadosLimpos));
        // Nesta etapa, persiste dados no armazenamento local com "usuarioLogado", JSON.stringify({ tipo: "empresa", ...dadosLimpos }).
        localStorage.setItem("usuarioLogado", JSON.stringify({
            tipo: "empresa",
            ...dadosLimpos
        }));
        // Atualiza window.location.href (=) com DASHBOARD_EMPRESA.
        window.location.href = DASHBOARD_EMPRESA;
        // Encerra a função sem devolver um valor.
        return;
    }

    // Nesta etapa, chama alert com "E-mail/documento ou senha incorretos.".
    alert("E-mail/documento ou senha incorretos.");
}

// Define ativarBotoesLogin; recebe nenhum parâmetro e executa as etapas abaixo.
function ativarBotoesLogin() {
    // Define btnToggle: localiza elemento(s) no HTML com "btn-toggle-senha"
    const btnToggle = document.getElementById("btn-toggle-senha");
    // Define inputSenha: localiza elemento(s) no HTML com "senha"
    const inputSenha = document.getElementById("senha");

    // Verifica btnToggle && inputSenha; executa este ramo somente se a condição for verdadeira.
    if (btnToggle && inputSenha) {
        // Atualiza btnToggle.onclick (=) com define uma função executada quando chamada.
        btnToggle.onclick = (e) => {
            // Nesta etapa, impede a ação padrão do navegador.
            e.preventDefault();
            // Atualiza inputSenha.type (=) com inputSenha.type === "password" ? "text" : "password".
            inputSenha.type = inputSenha.type === "password" ? "text" : "password";
            // Atualiza btnToggle.textContent (=) com inputSenha.type === "text" ? "Ocultar" : "Mostrar".
            btnToggle.textContent = inputSenha.type === "text" ? "Ocultar" : "Mostrar";
            // Nesta etapa, chama btnToggle.setAttribute com "aria-pressed", String(inputSenha.type === "text").
            btnToggle.setAttribute("aria-pressed", String(inputSenha.type === "text"));
        };
    }

    // Define menuBtn: localiza elemento(s) no HTML com "menu-btn"
    const menuBtn = document.getElementById("menu-btn");
    // Define closeBtn: localiza elemento(s) no HTML com "close-btn"
    const closeBtn = document.getElementById("close-btn");
    // Define sidebar: localiza elemento(s) no HTML com "sidebar"
    const sidebar = document.getElementById("sidebar");
    // Define overlay: localiza elemento(s) no HTML com "overlay"
    const overlay = document.getElementById("overlay");

    // Verifica menuBtn && sidebar; executa este ramo somente se a condição for verdadeira.
    if (menuBtn && sidebar) {
        // Atualiza menuBtn.onclick (=) com define uma função executada quando chamada.
        menuBtn.onclick = () => {
            // Nesta etapa, atualiza as classes CSS do elemento com "active".
            sidebar.classList.add("active");
            // Verifica overlay; executa este ramo somente se a condição for verdadeira.
            if (overlay) overlay.classList.add("active");
        };
    }

    // Verifica closeBtn && sidebar; executa este ramo somente se a condição for verdadeira.
    if (closeBtn && sidebar) {
        // Atualiza closeBtn.onclick (=) com define uma função executada quando chamada.
        closeBtn.onclick = () => {
            // Nesta etapa, atualiza as classes CSS do elemento com "active".
            sidebar.classList.remove("active");
            // Verifica overlay; executa este ramo somente se a condição for verdadeira.
            if (overlay) overlay.classList.remove("active");
        };
    }

    // Verifica overlay && sidebar; executa este ramo somente se a condição for verdadeira.
    if (overlay && sidebar) {
        // Atualiza overlay.onclick (=) com define uma função executada quando chamada.
        overlay.onclick = () => {
            // Nesta etapa, atualiza as classes CSS do elemento com "active".
            sidebar.classList.remove("active");
            // Nesta etapa, atualiza as classes CSS do elemento com "active".
            overlay.classList.remove("active");
        };
    }
}

// Verifica document.readyState === "loading"; executa este ramo somente se a condição for verdadeira.
if (document.readyState === "loading") {
    // Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", ativarBotoesLogin.
    document.addEventListener("DOMContentLoaded", ativarBotoesLogin);
} else {
    // Nesta etapa, chama ativarBotoesLogin.
    ativarBotoesLogin();
}