// Espera o HTML carregar antes de rodar o script
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { // Altere este caminho para a página inicial ou dashboard do usuário const PAGINA_.
document.addEventListener("DOMContentLoaded", () => {

    // Altere este caminho para a página inicial ou dashboard do usuário
    // Define PAGINA_DESTINO: "../../paginas/usuario/dashboard.html"
    const PAGINA_DESTINO = "../../paginas/usuario/dashboard.html";
    // Define CHAVE_STORAGE: "cadastro-usuario"
    const CHAVE_STORAGE = "cadastro-usuario";

    // 1. Seleção dos elementos do formulário de usuário
    // Define form: localiza elemento(s) no HTML com "form-cadastro"
    const form = document.getElementById("form-cadastro");
    // Verifica !form; executa este ramo somente se a condição for verdadeira.
    if (!form) return;

    // Define passos: localiza elemento(s) no HTML com ".passo-cadastro"
    const passos = document.querySelectorAll(".passo-cadastro");   // 4 seções (passos 1 a 4)
    // Define indicadores: localiza elemento(s) no HTML com ".etapa"
    const indicadores = document.querySelectorAll(".etapa");       // 4 etapas no topo
    // Define barraProgresso: localiza elemento(s) no HTML com "barraProgresso"
    const barraProgresso = document.getElementById("barraProgresso");
    // Define porcentagemTexto: localiza elemento(s) no HTML com "porcentagem"
    const porcentagemTexto = document.getElementById("porcentagem");

    // Define passoAtual: 0
    let passoAtual = 0;

    // 2. Mostra só o passo atual, atualiza indicadores e barra de progresso
    // Define atualizarPasso; recebe nenhum parâmetro e executa as etapas abaixo.
    function atualizarPasso() {
        // Nesta etapa, percorre os itens da lista com (passo, index) => { passo.style.display = (index === passoAtual) ? "block" : "none"; }.
        passos.forEach((passo, index) => {
            // Atualiza passo.style.display (=) com (index === passoAtual) ? "block" : "none".
            passo.style.display = (index === passoAtual) ? "block" : "none";
        });

        // Nesta etapa, percorre os itens da lista com (indicador, index) => { indicador.classList.remove("ativa", "concluida"); if (index < passoAtual) indicador.cl.
        indicadores.forEach((indicador, index) => {
            // Nesta etapa, atualiza as classes CSS do elemento com "ativa", "concluida".
            indicador.classList.remove("ativa", "concluida");
            // Verifica index < passoAtual; executa este ramo somente se a condição for verdadeira.
            if (index < passoAtual) indicador.classList.add("concluida");
            else if (index === passoAtual) indicador.classList.add("ativa");
        });

        // Define porcentagem: chama Math.round com ((passoAtual + 1) / passos.length) * 100
        const porcentagem = Math.round(((passoAtual + 1) / passos.length) * 100);
        // Verifica barraProgresso; executa este ramo somente se a condição for verdadeira.
        if (barraProgresso) barraProgresso.style.width = porcentagem + "%";
        // Verifica porcentagemTexto; executa este ramo somente se a condição for verdadeira.
        if (porcentagemTexto) porcentagemTexto.textContent = porcentagem + "%";

        // Nesta etapa, chama window.scrollTo com { top: 0, behavior: "smooth" }.
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // 3. Máscaras simples (só deixam os números formatados)
    // Define aplicarMascara; recebe campo, formatar e executa as etapas abaixo.
    function aplicarMascara(campo, formatar) {
        // Verifica !campo; executa este ramo somente se a condição for verdadeira.
        if (!campo) return;
        // Nesta etapa, registra uma reação ao evento com "input", () => { campo.value = formatar(campo.value.replace(/\D/g, "")); }.
        campo.addEventListener("input", () => {
            // Atualiza campo.value (=) com chama formatar com campo.value.replace(/\D/g, "").
            campo.value = formatar(campo.value.replace(/\D/g, ""));
        });
    }

    // Define maskCPF: define uma função executada quando chamada
    const maskCPF = (n) => n.slice(0, 11)
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    // Formato 00.000.000-0 (10 caracteres, respeitando maxlength="10" do HTML)
    // Define maskRG: define uma função executada quando chamada
    const maskRG = (n) => n.slice(0, 9)
        .replace(/^(\d{2})(\d)/, "$1.$2")
        .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
        .replace(/\.(\d{3})(\d{1})$/, ".$1-$2");

    // Define maskTelefone: define uma função executada quando chamada
    const maskTelefone = (n) => n.slice(0, 11)
        .replace(/^(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d{1,4})$/, "$1-$2");

    // Nesta etapa, chama aplicarMascara com form.elements["cpf"], maskCPF.
    aplicarMascara(form.elements["cpf"], maskCPF);
    // Nesta etapa, chama aplicarMascara com form.elements["rg"], maskRG.
    aplicarMascara(form.elements["rg"], maskRG);
    // Nesta etapa, chama aplicarMascara com form.elements["telefone"], maskTelefone.
    aplicarMascara(form.elements["telefone"], maskTelefone);

    // 4. Valida os campos do passo atual
    // Define validarPassoAtual; recebe nenhum parâmetro e executa as etapas abaixo.
    function validarPassoAtual() {
        // Define campos: localiza elemento(s) no HTML com "input, select, textarea"
        const campos = passos[passoAtual].querySelectorAll("input, select, textarea");

        // Percorre campos usando const campo em cada iteração.
        for (const campo of campos) {
            // Verifica !campo.checkValidity(); executa este ramo somente se a condição for verdadeira.
            if (!campo.checkValidity()) {
                // Nesta etapa, chama campo.reportValidity.
                campo.reportValidity();
                // Encerra a função e devolve o resultado de false.
                return false;
            }
        }

        // Validação extra do CPF (passo 1 -> índice 0). Usa validarCPF() se existir em validarDocumentos.js
        // Verifica passoAtual === 0; executa este ramo somente se a condição for verdadeira.
        if (passoAtual === 0) {
            // Define cpf: form.elements["cpf"].value
            const cpf = form.elements["cpf"].value;
            // Define valido: (typeof validarCPF === "function") ? validarCPF(cpf) : cpf.replace(/\D/g, "").length === 11
            const valido = (typeof validarCPF === "function")
                ? validarCPF(cpf)
                : cpf.replace(/\D/g, "").length === 11;

            // Verifica !valido; executa este ramo somente se a condição for verdadeira.
            if (!valido) {
                // Nesta etapa, chama alert com "CPF inválido. Verifique o número digitado.".
                alert("CPF inválido. Verifique o número digitado.");
                // Nesta etapa, chama form.elements["cpf"].focus.
                form.elements["cpf"].focus();
                // Encerra a função e devolve o resultado de false.
                return false;
            }
        }

        // Encerra a função e devolve o resultado de true.
        return true;
    }

    // 5. Avançar e voltar (globais: o HTML chama via onclick)
    // Atualiza window.proximoPasso (=) com define uma função executada quando chamada.
    window.proximoPasso = function () {
        // Verifica validarPassoAtual() && passoAtual < passos.length - 1; executa este ramo somente se a condição for verdadeira.
        if (validarPassoAtual() && passoAtual < passos.length - 1) {
            // Nesta etapa, passoAtual++.
            passoAtual++;
            // Nesta etapa, chama atualizarPasso.
            atualizarPasso();
        }
    };

    // Atualiza window.passoAnterior (=) com define uma função executada quando chamada.
    window.passoAnterior = function () {
        // Verifica passoAtual > 0; executa este ramo somente se a condição for verdadeira.
        if (passoAtual > 0) {
            // Nesta etapa, passoAtual--.
            passoAtual--;
            // Nesta etapa, chama atualizarPasso.
            atualizarPasso();
        }
    };

    // 6. Hash SHA-256 da senha
    // Define gerarHash; recebe texto e executa as etapas abaixo.
    async function gerarHash(texto) {
        // Define bytes: chama new TextEncoder().encode com texto
        const bytes = new TextEncoder().encode(texto);
        // Define hash: aguarda o resultado de chama crypto.subtle.digest com "SHA-256", bytes
        const hash = await crypto.subtle.digest("SHA-256", bytes);
        // Encerra a função e devolve o resultado de chama Array.from(new Uint8Array(hash)) .map((b) => b.toString(16).padStart(2, "0")) .join com "".
        return Array.from(new Uint8Array(hash))
            .map((b) => b.toString(16).padStart(2, "0"))
            .join("");
    }

    // 7. Envio do formulário
    // Nesta etapa, registra uma reação ao evento com "submit", async (event) => { event.preventDefault(); await dadosProntos; // Se apertar Enter antes do último p.
    form.addEventListener("submit", async (event) => {
        // Nesta etapa, impede a ação padrão do navegador.
        event.preventDefault();
        // Nesta etapa, aguarda o resultado de dadosProntos.
        await dadosProntos;

        // Se apertar Enter antes do último passo, apenas avança a etapa
        // Verifica passoAtual < passos.length - 1; executa este ramo somente se a condição for verdadeira.
        if (passoAtual < passos.length - 1) {
            // Nesta etapa, chama window.proximoPasso.
            window.proximoPasso();
            // Encerra a função sem devolver um valor.
            return;
        }

        // Verifica !validarPassoAtual(); executa este ramo somente se a condição for verdadeira.
        if (!validarPassoAtual()) return;

        // Define senha: form.elements["senha"].value
        const senha = form.elements["senha"].value;
        // Verifica senha !== form.elements["confirmar_senha"].value; executa este ramo somente se a condição for verdadeira.
        if (senha !== form.elements["confirmar_senha"].value) {
            // Nesta etapa, chama alert com "As senhas não coincidem! Por favor, verifique.".
            alert("As senhas não coincidem! Por favor, verifique.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Define v: define uma função executada quando chamada
        const v = (nome) => form.elements[nome].value.trim();

        // Todos os campos do formulário de usuário (a senha pura NÃO entra aqui)
        // Define dadosUsuario: monta um objeto com id, dadosPessoais, contato, endereco
        const dadosUsuario = {
            id: Date.now(),
            dadosPessoais: {
                nome: v("nome"),
                dataNascimento: v("data_nascimento"),
                cpf: v("cpf"),
                rg: v("rg")
            },
            contato: {
                email: v("email"),
                telefone: v("telefone")
            },
            endereco: {
                cep: v("cep"),
                bairro: v("bairro"),
                rua: v("rua"),
                cidade: v("cidade"),
                numero: v("numero"),
                uf: v("estado")
            }
        };

        // "Banco de dados" simulado em localStorage, em formato de lista
        // Define usuarios: avalia JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || []
        const usuarios = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];

        // Não deixa cadastrar o mesmo CPF ou e-mail duas vezes
        // Define cpfNumeros: substitui trechos do texto com /\D/g, ""
        const cpfNumeros = dadosUsuario.dadosPessoais.cpf.replace(/\D/g, "");
        // Define emailMinusculo: chama dadosUsuario.contato.email.toLowerCase
        const emailMinusculo = dadosUsuario.contato.email.toLowerCase();
        // Define jaExiste: chama usuarios.some com (u) => (u.dadosPessoais?.cpf || "").replace(/\D/g, "") === cpfNumeros || (u.contato?.email || "").trim().toLow
        const jaExiste = usuarios.some((u) =>
            (u.dadosPessoais?.cpf || "").replace(/\D/g, "") === cpfNumeros ||
            (u.contato?.email || "").trim().toLowerCase() === emailMinusculo
        );

        // Verifica jaExiste; executa este ramo somente se a condição for verdadeira.
        if (jaExiste) {
            // Nesta etapa, chama alert com "Já existe um cadastro com esse CPF ou e-mail.".
            alert("Já existe um cadastro com esse CPF ou e-mail.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Só o hash da senha é guardado, usado pelo login
        // Define senhaHash: aguarda o resultado de chama gerarHash com senha
        const senhaHash = await gerarHash(senha);
        // Nesta etapa, acrescenta um item à lista com { ...dadosUsuario, senhaHash }.
        usuarios.push({ ...dadosUsuario, senhaHash });
        // Nesta etapa, persiste dados no armazenamento local com CHAVE_STORAGE, JSON.stringify(usuarios).
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(usuarios));
        // Verifica !(await salvar_json(CHAVE_STORAGE)); executa este ramo somente se a condição for verdadeira.
        if (!(await salvar_json(CHAVE_STORAGE))) return;

        // Nesta etapa, chama alert com "Cadastro realizado com sucesso!".
        alert("Cadastro realizado com sucesso!");
        // Atualiza window.location.href (=) com PAGINA_DESTINO.
        window.location.href = PAGINA_DESTINO;
    });

    // 8. Inicializa o primeiro passo
    // Nesta etapa, chama atualizarPasso.
    atualizarPasso();
});
