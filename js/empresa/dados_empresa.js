
// Exibe os grupos do cadastro original, preservando ID, documentos e senha.
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", async () => { await dadosProntos; const sessao = exigirSessao("empresa"); if (!sessao) ret.
document.addEventListener("DOMContentLoaded", async () => {
    // Nesta etapa, aguarda o resultado de dadosProntos.
    await dadosProntos;

    // Define sessao: chama exigirSessao com "empresa"
    const sessao = exigirSessao("empresa");
    // Verifica !sessao; executa este ramo somente se a condição for verdadeira.
    if (!sessao) return;

    // Define ler: define uma função executada quando chamada
    const ler = () => JSON.parse(localStorage.getItem("cadastro-empresa") || "[]").flat(Infinity);

    // Define empresa: busca o primeiro item correspondente com e => String(e.id) === String(sessao.id)
    const empresa = ler().find(e => String(e.id) === String(sessao.id));
    // Verifica !empresa; executa este ramo somente se a condição for verdadeira.
    if (!empresa) return;

    // Define grupos: monta um objeto com dadosGerais, responsavelLegal, endereco, perfil
    const grupos = {
        dadosGerais: "Dados gerais",
        responsavelLegal: "Responsável legal",
        endereco: "Endereço",
        perfil: "Perfil"
    };

    // Define nomesCampos: monta um objeto com razaoSocial, nomeFantasia, cnpj, categoria, porte, telefone, email, nome, cpf, rg, cargo, dataNascimento, cep, rua, nume
    const nomesCampos = {
    razaoSocial: "Razão social",
    nomeFantasia: "Nome fantasia",
    cnpj: "CNPJ",
    categoria: "Categoria",
    porte: "Porte",
    telefone: "Telefone",
    email: "E-mail",
    nome: "Nome",
    cpf: "CPF",
    rg: "RG",
    cargo: "Cargo",
    dataNascimento: "Data de nascimento",
    cep: "CEP",
    rua: "Rua",
    numero: "Número",
    complemento: "Complemento",
    bairro: "Bairro",
    cidade: "Cidade",
    estado: "Estado",
    uf: "UF",
    referencia: "Referência",
    descricao: "Descrição",
    areaAtuacao: "Área de atuação",
    site: "Site",
    instagram: "Instagram",
    facebook: "Facebook",
    linkedin: "LinkedIn"
};

    // Define campos: localiza elemento(s) no HTML com "campos-empresa"
    const campos = document.getElementById("campos-empresa");
    // Define entradas: monta uma lista com 0 item(ns)
    const entradas = [];

    // Percorre Object.entries(grupos) usando const [grupo, titulo] em cada iteração.
    for (const [grupo, titulo] of Object.entries(grupos)) {
        // Define secao: chama document.createElement com "fieldset"
        const secao = document.createElement("fieldset");

        // Define legenda: chama document.createElement com "legend"
        const legenda = document.createElement("legend");
        // Atualiza legenda.textContent (=) com titulo.
        legenda.textContent = titulo;
        // Nesta etapa, chama secao.appendChild com legenda.
        secao.appendChild(legenda);

        // Percorre Object.entries(empresa[grupo] || {}) usando const [chave, valor] em cada iteração.
        for (const [chave, valor] of Object.entries(empresa[grupo] || {})) {
            // Define label: chama document.createElement com "label"
            const label = document.createElement("label");

            // Atualiza label.textContent (=) com avalia nomesCampos[chave] || chave.replace(/([A-Z])/g, " $1").
            label.textContent = nomesCampos[chave] || chave.replace(/([A-Z])/g, " $1");

            // Define input: chama document.createElement com "input"
            const input = document.createElement("input");

            // Atualiza input.value (=) com avalia valor || "".
            input.value = valor || "";
            // Atualiza input.type (=) com chave === "email" ? "email" : chave === "dataNascimento" ? "date" : "text".
            input.type = chave === "email" ? "email" : chave === "dataNascimento" ? "date" : "text";
            // Atualiza input.readOnly (=) com chama ["cnpj", "cpf", "rg"].includes com chave.
            input.readOnly = ["cnpj", "cpf", "rg"].includes(chave);

            // Atualiza input.required (=) com avalia grupo === "dadosGerais" && ["razaoSocial", "email"].includes(chave).
            input.required = grupo === "dadosGerais" &&
                ["razaoSocial", "email"].includes(chave);

            // Nesta etapa, chama label.appendChild com input.
            label.appendChild(input);
            // Nesta etapa, chama secao.appendChild com label.
            secao.appendChild(label);

            // Nesta etapa, acrescenta um item à lista com { grupo, chave, input }.
            entradas.push({ grupo, chave, input });
        }

        // Nesta etapa, chama campos.appendChild com secao.
        campos.appendChild(secao);
    }

    // Nesta etapa, localiza elemento(s) no HTML com "submit", async event => { event.preventDefault(); const lista = ler(); const atual = lista.find(e => String(e.
    document.getElementById("perfil-empresa").addEventListener("submit", async event => {
        // Nesta etapa, impede a ação padrão do navegador.
        event.preventDefault();

        // Define lista: chama ler
        const lista = ler();

        // Define atual: busca o primeiro item correspondente com e => String(e.id) === String(sessao.id)
        const atual = lista.find(e => String(e.id) === String(sessao.id));
        // Verifica !atual; executa este ramo somente se a condição for verdadeira.
        if (!atual) return;

        // Define email: remove espaços nas extremidades
        const email = entradas
            .find(e => e.grupo === "dadosGerais" && e.chave === "email")
            .input.value.trim();

        // Verifica lista.some(e => e !== atual && e.dadosGerais?.email?.toLowerCase() === email.toLowerCase() ); executa este ramo somente se a condição for verdadeira.
        if (lista.some(e =>
            e !== atual &&
            e.dadosGerais?.email?.toLowerCase() === email.toLowerCase()
        )) {
            // Nesta etapa, chama alert com "E-mail já cadastrado.".
            alert("E-mail já cadastrado.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Nesta etapa, percorre os itens da lista com ({ grupo, chave, input }) => { if (!input.readOnly) { atual[grupo][chave] = input.value.trim(); } }.
        entradas.forEach(({ grupo, chave, input }) => {
            // Verifica !input.readOnly; executa este ramo somente se a condição for verdadeira.
            if (!input.readOnly) {
                // Atualiza atual[grupo][chave] (=) com remove espaços nas extremidades.
                atual[grupo][chave] = input.value.trim();
            }
        });

        // Nesta etapa, persiste dados no armazenamento local com "cadastro-empresa", JSON.stringify(lista).
        localStorage.setItem("cadastro-empresa", JSON.stringify(lista));

        // Verifica !(await salvar_json("cadastro-empresa")); executa este ramo somente se a condição for verdadeira.
        if (!(await salvar_json("cadastro-empresa"))) return;

        // Define { senha, senhaHash, ...dados }: atual
        const { senha, senhaHash, ...dados } = atual;

        // Nesta etapa, persiste dados no armazenamento local com "empresaAtiva", JSON.stringify(dados).
        localStorage.setItem("empresaAtiva", JSON.stringify(dados));

        // Nesta etapa, persiste dados no armazenamento local com "usuarioLogado", JSON.stringify({ ...dados, tipo: "empresa" }).
        localStorage.setItem("usuarioLogado", JSON.stringify({
            ...dados,
            tipo: "empresa"
        }));

        // Nesta etapa, chama alert com "Dados atualizados!".
        alert("Dados atualizados!");
    });
});
