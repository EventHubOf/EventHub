// Dashboard do usuário: exibe e atualiza os dados cadastrais salvos no localStorage / arquivo JSON
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { const CHAVE_STORAGE = "cadastro-usuario"; const PAGINA_LOGIN = "../login/login.htm.
document.addEventListener("DOMContentLoaded", () => {
    // Define CHAVE_STORAGE: "cadastro-usuario"
    const CHAVE_STORAGE = "cadastro-usuario";
    // Define PAGINA_LOGIN: "../login/login.html"
    const PAGINA_LOGIN = "../login/login.html";

    // Bloqueia o acesso se não houver sessão ativa do tipo "usuario"
    // Define sessao: chama exigirSessao com "usuario", PAGINA_LOGIN
    const sessao = exigirSessao("usuario", PAGINA_LOGIN);
    // Verifica !sessao; executa este ramo somente se a condição for verdadeira.
    if (!sessao) return;

    // Atalho para buscar elementos pelo id no DOM
    // Define pegar: define uma função executada quando chamada
    const pegar = (id) => document.getElementById(id);

    // Lê a lista de usuários do localStorage e achata eventuais arrays aninhados
    // Define lerUsuarios; recebe nenhum parâmetro e executa as etapas abaixo.
    function lerUsuarios() {
        // Executa a operação protegida para tratar possíveis exceções.
        try {
            // Define lista: converte texto JSON em dados JavaScript com localStorage.getItem(CHAVE_STORAGE)
            const lista = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
            // Encerra a função e devolve o resultado de Array.isArray(lista) ? lista.flat(Infinity) : [].
            return Array.isArray(lista) ? lista.flat(Infinity) : [];
        } catch (erro) {
            // Encerra a função e devolve o resultado de monta uma lista com 0 item(ns).
            return [];
        }
    }

    // Busca o cadastro atualizado na lista; se não encontrar, usa os dados da sessão
    // Define usuarios: chama lerUsuarios
    const usuarios = lerUsuarios();
    // Define cadastro: avalia usuarios.find((u) => String(u.id) === String(sessao.id)) || sessao
    const cadastro = usuarios.find((u) => String(u.id) === String(sessao.id)) || sessao;

    // Preenche os cards de resumo e os campos do formulário com os dados do usuário
    // Define preencherTela; recebe u e executa as etapas abaixo.
    function preencherTela(u) {
        // Define nome: avalia u.dadosPessoais?.nome || ""
        const nome = u.dadosPessoais?.nome || "";
        // Define primeiroNome: avalia nome.split(" ")[0] || ""
        const primeiroNome = nome.split(" ")[0] || "";
        // Atualiza pegar("titulo-boas-vindas").textContent (=) com primeiroNome ? `Olá, ${primeiroNome}!` : "Olá!".
        pegar("titulo-boas-vindas").textContent = primeiroNome ? `Olá, ${primeiroNome}!` : "Olá!";
        // Atualiza pegar("subtitulo-conta").textContent (=) com "Gerencie seus dados e acompanhe seus ingressos.".
        pegar("subtitulo-conta").textContent = "Gerencie seus dados e acompanhe seus ingressos.";

        // Atualiza pegar("resumo-email").textContent (=) com avalia u.contato?.email || "-".
        pegar("resumo-email").textContent = u.contato?.email || "-";
        // Atualiza pegar("resumo-telefone").textContent (=) com avalia u.contato?.telefone || "-".
        pegar("resumo-telefone").textContent = u.contato?.telefone || "-";
        // Define cidade: avalia u.endereco?.cidade || ""
        const cidade = u.endereco?.cidade || "";
        // Define uf: avalia u.endereco?.uf || ""
        const uf = u.endereco?.uf || "";
        // Atualiza pegar("resumo-localizacao").textContent (=) com cidade ? `${cidade} / ${uf}` : "-".
        pegar("resumo-localizacao").textContent = cidade ? `${cidade} / ${uf}` : "-";

        // Atualiza pegar("perfil-nome").value (=) com nome.
        pegar("perfil-nome").value = nome;
        // Atualiza pegar("perfil-email").value (=) com avalia u.contato?.email || "".
        pegar("perfil-email").value = u.contato?.email || "";
        // Atualiza pegar("perfil-telefone").value (=) com avalia u.contato?.telefone || "".
        pegar("perfil-telefone").value = u.contato?.telefone || "";
        // Atualiza pegar("perfil-cpf").value (=) com avalia u.dadosPessoais?.cpf || "".
        pegar("perfil-cpf").value = u.dadosPessoais?.cpf || "";
        // Atualiza pegar("perfil-nascimento").value (=) com avalia u.dadosPessoais?.dataNascimento || "".
        pegar("perfil-nascimento").value = u.dadosPessoais?.dataNascimento || "";
        // Atualiza pegar("perfil-cep").value (=) com avalia u.endereco?.cep || "".
        pegar("perfil-cep").value = u.endereco?.cep || "";
        // Atualiza pegar("perfil-numero").value (=) com avalia u.endereco?.numero || "".
        pegar("perfil-numero").value = u.endereco?.numero || "";
        // Atualiza pegar("perfil-rua").value (=) com avalia u.endereco?.rua || "".
        pegar("perfil-rua").value = u.endereco?.rua || "";
        // Atualiza pegar("perfil-bairro").value (=) com avalia u.endereco?.bairro || "".
        pegar("perfil-bairro").value = u.endereco?.bairro || "";
        // Atualiza pegar("perfil-cidade").value (=) com cidade.
        pegar("perfil-cidade").value = cidade;
        // Atualiza pegar("perfil-uf").value (=) com uf.
        pegar("perfil-uf").value = uf;
    }

    // Carrega os dados iniciais assim que a página abre
    // Nesta etapa, chama preencherTela com cadastro.
    preencherTela(cadastro);

    // Atualiza o indicador de sincronização com o arquivo JSON, se existir na tela
    // Define status: chama pegar com "status-sync"
    const status = pegar("status-sync");
    // Verifica status; executa este ramo somente se a condição for verdadeira.
    if (status) {
        // Atualiza status.textContent (=) com "Local Storage (JSON físico se autorizado)".
        status.textContent = "Local Storage (JSON físico se autorizado)";
    }

    // Envia o formulário, valida o e-mail, salva no localStorage/JSON e atualiza a sessão
    // Nesta etapa, registra uma reação ao evento com "submit", async (event) => { event.preventDefault(); const v = (id) => pegar(id).value.trim(); const lista = l.
    pegar("form-perfil-usuario").addEventListener("submit", async (event) => {
        // Nesta etapa, impede a ação padrão do navegador.
        event.preventDefault();

        // Define v: define uma função executada quando chamada
        const v = (id) => pegar(id).value.trim();
        // Define lista: chama lerUsuarios
        const lista = lerUsuarios();
        // Define posicao: chama lista.findIndex com (u) => String(u.id) === String(cadastro.id)
        const posicao = lista.findIndex((u) => String(u.id) === String(cadastro.id));
        // Verifica posicao === -1; executa este ramo somente se a condição for verdadeira.
        if (posicao === -1) {
            // Nesta etapa, chama alert com "Não encontrei seu cadastro no arquivo. Faça login novamente.".
            alert("Não encontrei seu cadastro no arquivo. Faça login novamente.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Impede que o usuário use um e-mail já cadastrado por outra conta
        // Define emailNovo: chama v("perfil-email").toLowerCase
        const emailNovo = v("perfil-email").toLowerCase();
        // Define emailEmUso: chama lista.some com (u, i) => i !== posicao && (u.contato?.email || "").trim().toLowerCase() === emailNovo
        const emailEmUso = lista.some((u, i) =>
            i !== posicao && (u.contato?.email || "").trim().toLowerCase() === emailNovo
        );
        // Verifica emailEmUso; executa este ramo somente se a condição for verdadeira.
        if (emailEmUso) {
            // Nesta etapa, chama alert com "Já existe outro cadastro com esse e-mail.".
            alert("Já existe outro cadastro com esse e-mail.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Monta o objeto atualizado preservando campos que não estão no formulário
        // Define anterior: lista[posicao]
        const anterior = lista[posicao];
        // Define atualizado: monta um objeto com dadosPessoais, contato, endereco
        const atualizado = {
            ...anterior,
            dadosPessoais: {
                ...anterior.dadosPessoais,
                nome: v("perfil-nome"),
                dataNascimento: pegar("perfil-nascimento").value
            },
            contato: {
                ...anterior.contato,
                email: v("perfil-email"),
                telefone: v("perfil-telefone")
            },
            endereco: {
                ...anterior.endereco,
                cep: v("perfil-cep"),
                numero: v("perfil-numero"),
                rua: v("perfil-rua"),
                bairro: v("perfil-bairro"),
                cidade: v("perfil-cidade"),
                uf: v("perfil-uf").toUpperCase()
            }
        };

        // Salva no localStorage e tenta sincronizar com o arquivo JSON
        // Atualiza lista[posicao] (=) com atualizado.
        lista[posicao] = atualizado;
        // Nesta etapa, persiste dados no armazenamento local com CHAVE_STORAGE, JSON.stringify(lista).
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));

        // Se falhar ao salvar no arquivo JSON, desfaz a alteração no localStorage
        // Verifica !(await salvar_json(CHAVE_STORAGE)); executa este ramo somente se a condição for verdadeira.
        if (!(await salvar_json(CHAVE_STORAGE))) {
            // Atualiza lista[posicao] (=) com anterior.
            lista[posicao] = anterior;
            // Nesta etapa, persiste dados no armazenamento local com CHAVE_STORAGE, JSON.stringify(lista).
            localStorage.setItem(CHAVE_STORAGE, JSON.stringify(lista));
            // Encerra a função sem devolver um valor.
            return;
        }

        // Atualiza os dados da sessão (removendo senha/hash) e reexibe na tela
        // Define { senhaHash, senha, ...semSenha }: atualizado
        const { senhaHash, senha, ...semSenha } = atualizado;
        // Nesta etapa, persiste dados no armazenamento local com "usuarioLogado", JSON.stringify({ tipo: "usuario", ...semSenha }).
        localStorage.setItem("usuarioLogado", JSON.stringify({ tipo: "usuario", ...semSenha }));
        // Nesta etapa, persiste dados no armazenamento local com "clienteAtivo", JSON.stringify({ id: atualizado.id, nome: atualizado.dadosPessoais.nome, email: atualizado.con.
        localStorage.setItem("clienteAtivo", JSON.stringify({
            id: atualizado.id,
            nome: atualizado.dadosPessoais.nome,
            email: atualizado.contato.email
        }));
        // Nesta etapa, chama preencherTela com atualizado.
        preencherTela(atualizado);
        // Nesta etapa, chama alert com "Dados atualizados com sucesso!".
        alert("Dados atualizados com sucesso!");
    });

    // Encerra a sessão e redireciona para a tela de login
    // A saída é tratada pelo cabeçalho compartilhado.
});