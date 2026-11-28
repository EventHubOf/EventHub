// Espera o HTML carregar antes de rodar o script
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { // Ajuste este caminho para o dashboard da empresa const PAGINA_DESTINO = "../../p.
document.addEventListener("DOMContentLoaded", () => {

    // Ajuste este caminho para o dashboard da empresa
    // Define PAGINA_DESTINO: "../../paginas/empresa/dashboard.html"
    const PAGINA_DESTINO = "../../paginas/empresa/dashboard.html";
    // Define CHAVE_STORAGE: "cadastro-empresa"
    const CHAVE_STORAGE = "cadastro-empresa";
    // Define ARQUIVO_JSON: "cadastro-empresa.json"
    const ARQUIVO_JSON = "cadastro-empresa.json";

    // 1. Seleção dos elementos
    // Define form: localiza elemento(s) no HTML com "form-cadastro-empresa"
    const form = document.getElementById("form-cadastro-empresa");
    // Verifica !form; executa este ramo somente se a condição for verdadeira.
    if (!form) return;

    // Define passos: localiza elemento(s) no HTML com ".passo-cadastro"
    const passos = document.querySelectorAll(".passo-cadastro");
    // Define indicadores: localiza elemento(s) no HTML com ".etapa"
    const indicadores = document.querySelectorAll(".etapa");
    // Define barraProgresso: localiza elemento(s) no HTML com "barraProgresso"
    const barraProgresso = document.getElementById("barraProgresso");
    // Define porcentagemTexto: localiza elemento(s) no HTML com "porcentagem"
    const porcentagemTexto = document.getElementById("porcentagem");

    // Define PASSO_OPCIONAL: 3
    const PASSO_OPCIONAL = 3; // Etapa 4 (índice 3: Perfil opcional)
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

    // 3. Máscaras simples dos campos da empresa e responsável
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

    // Define maskCNPJ: define uma função executada quando chamada
    const maskCNPJ = (n) => n.slice(0, 14)
        .replace(/^(\d{2})(\d)/, "$1.$2")
        .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
        .replace(/\.(\d{3})(\d)/, ".$1/$2")
        .replace(/(\d{4})(\d)/, "$1-$2");

    // Define maskCPF: define uma função executada quando chamada
    const maskCPF = (n) => n.slice(0, 11)
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    // Define maskRG: define uma função executada quando chamada
    const maskRG = (n) => n.slice(0, 9)
        .replace(/^(\d{2})(\d)/, "$1.$2")
        .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
        .replace(/\.(\d{3})(\d{1})$/, ".$1-$2");

    // Define maskTelefone: define uma função executada quando chamada
    const maskTelefone = (n) => n.slice(0, 11)
        .replace(/^(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d{1,4})$/, "$1-$2");

    // Nesta etapa, chama aplicarMascara com form.elements["cnpj"], maskCNPJ.
    aplicarMascara(form.elements["cnpj"], maskCNPJ);
    // Nesta etapa, chama aplicarMascara com form.elements["resp_cpf"], maskCPF.
    aplicarMascara(form.elements["resp_cpf"], maskCPF);
    // Nesta etapa, chama aplicarMascara com form.elements["resp_rg"], maskRG.
    aplicarMascara(form.elements["resp_rg"], maskRG);
    // Nesta etapa, chama aplicarMascara com form.elements["telefone_empresa"], maskTelefone.
    aplicarMascara(form.elements["telefone_empresa"], maskTelefone);
    // Nesta etapa, chama aplicarMascara com form.elements["resp_telefone"], maskTelefone.
    aplicarMascara(form.elements["resp_telefone"], maskTelefone);

    // 4. Valida os campos visíveis do passo atual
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

        // Verifica passoAtual === 0; executa este ramo somente se a condição for verdadeira.
        if (passoAtual === 0) {
            // Define cnpj: form.elements["cnpj"].value
            const cnpj = form.elements["cnpj"].value;
            // Define valido: (typeof validarCNPJ === "function") ? validarCNPJ(cnpj) : cnpj.replace(/\D/g, "").length === 14
            const valido = (typeof validarCNPJ === "function")
                ? validarCNPJ(cnpj)
                : cnpj.replace(/\D/g, "").length === 14;

            // Verifica !valido; executa este ramo somente se a condição for verdadeira.
            if (!valido) {
                // Nesta etapa, chama alert com "CNPJ inválido. Verifique o número digitado.".
                alert("CNPJ inválido. Verifique o número digitado.");
                // Nesta etapa, chama form.elements["cnpj"].focus.
                form.elements["cnpj"].focus();
                // Encerra a função e devolve o resultado de false.
                return false;
            }
        }

        // Verifica passoAtual === 1 && form.elements["resp_cpf"] && typeof validarCPF === "function"; executa este ramo somente se a condição for verdadeira.
        if (passoAtual === 1 && form.elements["resp_cpf"] && typeof validarCPF === "function") {
            // Verifica !validarCPF(form.elements["resp_cpf"].value); executa este ramo somente se a condição for verdadeira.
            if (!validarCPF(form.elements["resp_cpf"].value)) {
                // Nesta etapa, chama alert com "CPF do responsável inválido. Verifique o número digitado.".
                alert("CPF do responsável inválido. Verifique o número digitado.");
                // Nesta etapa, chama form.elements["resp_cpf"].focus.
                form.elements["resp_cpf"].focus();
                // Encerra a função e devolve o resultado de false.
                return false;
            }
        }

        // Encerra a função e devolve o resultado de true.
        return true;
    }

    // 5. Funções globais chamadas pelos botões do HTML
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

    // Atualiza window.pularPasso (=) com define uma função executada quando chamada.
    window.pularPasso = function () {
        // Verifica passoAtual === PASSO_OPCIONAL; executa este ramo somente se a condição for verdadeira.
        if (passoAtual === PASSO_OPCIONAL) {
            // Nesta etapa, passoAtual++.
            passoAtual++;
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

    // 7. Exporta a lista atualizada para arquivo JSON


    // 8. Envio do formulário (Etapa 5)
    // Nesta etapa, registra uma reação ao evento com "submit", async (event) => { event.preventDefault(); await dadosProntos; if (passoAtual < passos.length - 1) {.
    form.addEventListener("submit", async (event) => {
        // Nesta etapa, impede a ação padrão do navegador.
        event.preventDefault();
        // Nesta etapa, aguarda o resultado de dadosProntos.
        await dadosProntos;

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
        const v = (nome) => (form.elements[nome]?.value || "").trim();

        // Define dadosEmpresa: monta um objeto com id, dadosGerais, responsavelLegal, endereco, perfil
        const dadosEmpresa = {
            id: Date.now(),
            dadosGerais: {
                razaoSocial: v("razao_social"),
                nomeFantasia: v("nome_fantasia"),
                cnpj: v("cnpj"),
                categoria: v("categoria"),
                porte: v("porte"),
                telefone: v("telefone_empresa"),
                email: v("email_empresa")
            },
            responsavelLegal: {
                nome: v("resp_nome"),
                cpf: v("resp_cpf"),
                rg: v("resp_rg"),
                cargo: v("resp_cargo"),
                dataNascimento: v("resp_data_nascimento"),
                telefone: v("resp_telefone"),
                email: v("resp_email")
            },
            endereco: {
                cep: v("cep"),
                rua: v("rua"),
                numero: v("numero"),
                complemento: v("complemento"),
                bairro: v("bairro"),
                cidade: v("cidade"),
                uf: v("estado"),
                referencia: v("referencia")
            },
            perfil: {
                descricao: v("descricao"),
                areaAtuacao: v("atuacao"),
                site: v("site"),
                instagram: v("instagram"),
                facebook: v("facebook"),
                linkedin: v("linkedin")
            }
        };

        // Define empresas: avalia JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || []
        const empresas = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];

        // Define cnpjNumeros: substitui trechos do texto com /\D/g, ""
        const cnpjNumeros = dadosEmpresa.dadosGerais.cnpj.replace(/\D/g, "");
        // Define emailMinusculo: chama dadosEmpresa.dadosGerais.email.toLowerCase
        const emailMinusculo = dadosEmpresa.dadosGerais.email.toLowerCase();
        // Define jaExiste: chama empresas.some com (e) => (e.dadosGerais?.cnpj || "").replace(/\D/g, "") === cnpjNumeros || (e.dadosGerais?.email || "").trim().t
        const jaExiste = empresas.some((e) =>
            (e.dadosGerais?.cnpj || "").replace(/\D/g, "") === cnpjNumeros ||
            (e.dadosGerais?.email || "").trim().toLowerCase() === emailMinusculo
        );

        // Verifica jaExiste; executa este ramo somente se a condição for verdadeira.
        if (jaExiste) {
            // Nesta etapa, chama alert com "Já existe um cadastro com esse CNPJ ou e-mail.".
            alert("Já existe um cadastro com esse CNPJ ou e-mail.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Define senhaHash: aguarda o resultado de chama gerarHash com senha
        const senhaHash = await gerarHash(senha);
        // Nesta etapa, acrescenta um item à lista com { ...dadosEmpresa, senhaHash }.
        empresas.push({ ...dadosEmpresa, senhaHash });
        // Nesta etapa, persiste dados no armazenamento local com CHAVE_STORAGE, JSON.stringify(empresas).
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(empresas));
        // Verifica !(await salvar_json(CHAVE_STORAGE)); executa este ramo somente se a condição for verdadeira.
        if (!(await salvar_json(CHAVE_STORAGE))) return;

        // Nesta etapa, chama alert com "Empresa cadastrada com sucesso!".
        alert("Empresa cadastrada com sucesso!");
        // Atualiza window.location.href (=) com PAGINA_DESTINO.
        window.location.href = PAGINA_DESTINO;
    });

    // 9. Inicializa na Etapa 1
    // Nesta etapa, chama atualizarPasso.
    atualizarPasso();
});