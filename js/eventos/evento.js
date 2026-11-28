// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { const form = document.getElementById("form-evento"); const tituloModal = document..
document.addEventListener("DOMContentLoaded", () => {
    // Define form: localiza elemento(s) no HTML com "form-evento"
    const form = document.getElementById("form-evento");
    // Define tituloModal: localiza elemento(s) no HTML com "titulo-modal-evento"
    const tituloModal = document.getElementById("titulo-modal-evento");
    // Define btnSalvarEvento: localiza elemento(s) no HTML com "btn-salvar-evento"
    const btnSalvarEvento = document.getElementById("btn-salvar-evento");
    // Define setores: localiza elemento(s) no HTML com "lista-setores"
    const setores = document.getElementById("lista-setores");
    // Define adicionarSetor: localiza elemento(s) no HTML com "adicionar-setor"
    const adicionarSetor = document.getElementById("adicionar-setor");
    // Define listaEventos: localiza elemento(s) no HTML com "lista-eventos-empresa"
    const listaEventos = document.getElementById("lista-eventos-empresa");
    // Define modalCadastro: localiza elemento(s) no HTML com "modal-cadastro-evento"
    const modalCadastro = document.getElementById("modal-cadastro-evento");
    // Define abrirModal: localiza elemento(s) no HTML com "abrir-modal-evento"
    const abrirModal = document.getElementById("abrir-modal-evento");
    // Define fecharModal: localiza elemento(s) no HTML com "fechar-modal-evento"
    const fecharModal = document.getElementById("fechar-modal-evento");
    // Define cancelarModal: localiza elemento(s) no HTML com "cancelar-modal-evento"
    const cancelarModal = document.getElementById("cancelar-modal-evento");
    // Define empresa: converte texto JSON em dados JavaScript com localStorage.getItem("empresaAtiva") || "null"
    const empresa = JSON.parse(localStorage.getItem("empresaAtiva") || "null");

    // Define eventoEditandoId: null
    let eventoEditandoId = null;

    // Verifica !empresa; executa este ramo somente se a condição for verdadeira.
    if (!empresa) {
        // Nesta etapa, substitui trechos do texto com "../login/login.html".
        window.location.replace("../login/login.html");
        // Encerra a função sem devolver um valor.
        return;
    }

    // Nesta etapa, registra uma reação ao evento com "pageshow", () => { if (!localStorage.getItem("empresaAtiva")) { window.location.replace("../login/login.html".
    window.addEventListener("pageshow", () => {
        // Verifica !localStorage.getItem("empresaAtiva"); executa este ramo somente se a condição for verdadeira.
        if (!localStorage.getItem("empresaAtiva")) {
            // Nesta etapa, substitui trechos do texto com "../login/login.html".
            window.location.replace("../login/login.html");
        }
    });

    // Define nomeEmpresa: avalia empresa.dadosGerais?.nomeFantasia || empresa.dadosGerais?.razaoSocial || "Empresa"
    const nomeEmpresa = empresa.dadosGerais?.nomeFantasia
        || empresa.dadosGerais?.razaoSocial
        || "Empresa";
    // Atualiza document.getElementById("nome-empresa").textContent (=) com nomeEmpresa.
    document.getElementById("nome-empresa").textContent = nomeEmpresa;

    // Define dataInput: form.elements["data"]
    const dataInput = form.elements["data"];
    // Define hoje: new Date()
    const hoje = new Date();
    // Define dataHoje: `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`
    const dataHoje = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
    // Atualiza dataInput.min (=) com dataHoje.
    dataInput.min = dataHoje;

    // Define resetarModalNovo; recebe nenhum parâmetro e executa as etapas abaixo.
    function resetarModalNovo() {
        // Atualiza eventoEditandoId (=) com null.
        eventoEditandoId = null;
        // Nesta etapa, chama form.reset.
        form.reset();
        // Nesta etapa, chama setores.replaceChildren.
        setores.replaceChildren();
        // Nesta etapa, chama criarLinhaSetor.
        criarLinhaSetor();
        // Atualiza dataInput.min (=) com dataHoje.
        dataInput.min = dataHoje;
        // Verifica tituloModal; executa este ramo somente se a condição for verdadeira.
        if (tituloModal) tituloModal.textContent = "Novo evento";
        // Verifica btnSalvarEvento; executa este ramo somente se a condição for verdadeira.
        if (btnSalvarEvento) btnSalvarEvento.textContent = "Publicar evento";
    }

    // Define abrirEdicao; recebe evento e executa as etapas abaixo.
    function abrirEdicao(evento) {
        // Atualiza eventoEditandoId (=) com evento.id.
        eventoEditandoId = evento.id;
        // Nesta etapa, chama form.reset.
        form.reset();
        // Nesta etapa, chama setores.replaceChildren.
        setores.replaceChildren();

        // Atualiza form.elements["nome"].value (=) com avalia evento.nome || "".
        form.elements["nome"].value = evento.nome || "";
        // Atualiza form.elements["categoria"].value (=) com avalia evento.categoria_principal || "Música".
        form.elements["categoria"].value = evento.categoria_principal || "Música";
        // Atualiza form.elements["classificacao"].value (=) com avalia evento.informacoes?.informacoes_gerais?.classificacao || "Livre".
        form.elements["classificacao"].value = evento.informacoes?.informacoes_gerais?.classificacao || "Livre";

        // Define dataIso: avalia evento.informacoes?.informacoes_data?.data_iso || ""
        const dataIso = evento.informacoes?.informacoes_data?.data_iso || "";
        // Atualiza dataInput.min (=) com dataIso && dataIso < dataHoje ? dataIso : dataHoje.
        dataInput.min = dataIso && dataIso < dataHoje ? dataIso : dataHoje;
        // Atualiza dataInput.value (=) com dataIso.
        dataInput.value = dataIso;

        // Atualiza form.elements["horario"].value (=) com avalia evento.informacoes?.informacoes_data?.horario || "".
        form.elements["horario"].value = evento.informacoes?.informacoes_data?.horario || "";
        // Atualiza form.elements["duracao"].value (=) com evento.informacoes?.informacoes_gerais?.duracao === "Não informado" ? "" : (evento.informacoes?.informacoes_gerais?.duracao |.
        form.elements["duracao"].value = evento.informacoes?.informacoes_gerais?.duracao === "Não informado"
            ? ""
            : (evento.informacoes?.informacoes_gerais?.duracao || "");
        // Atualiza form.elements["local"].value (=) com avalia evento.informacoes?.informacoes_local?.local || "".
        form.elements["local"].value = evento.informacoes?.informacoes_local?.local || "";
        // Atualiza form.elements["cidade"].value (=) com avalia evento.informacoes?.informacoes_local?.cidade || "".
        form.elements["cidade"].value = evento.informacoes?.informacoes_local?.cidade || "";
        // Atualiza form.elements["estado"].value (=) com avalia evento.informacoes?.informacoes_local?.estado || "".
        form.elements["estado"].value = evento.informacoes?.informacoes_local?.estado || "";
        // Atualiza form.elements["descricao"].value (=) com avalia evento.informacoes?.informacoes_gerais?.descricao || "".
        form.elements["descricao"].value = evento.informacoes?.informacoes_gerais?.descricao || "";

        // Define listaIngressos: Array.isArray(evento.ingressos) && evento.ingressos.length > 0 ? evento.ingressos : [{ setor: "", preco: "" }]
        const listaIngressos = Array.isArray(evento.ingressos) && evento.ingressos.length > 0
            ? evento.ingressos
            : [{ setor: "", preco: "" }];
        // Nesta etapa, percorre os itens da lista com (item) => criarLinhaSetor(item.setor, item.preco).
        listaIngressos.forEach((item) => criarLinhaSetor(item.setor, item.preco));

        // Verifica tituloModal; executa este ramo somente se a condição for verdadeira.
        if (tituloModal) tituloModal.textContent = "Editar evento";
        // Verifica btnSalvarEvento; executa este ramo somente se a condição for verdadeira.
        if (btnSalvarEvento) btnSalvarEvento.textContent = "Salvar alterações";
        // Nesta etapa, chama modalCadastro.showModal.
        modalCadastro.showModal();
    }

    // Nesta etapa, registra uma reação ao evento com "click", () => { resetarModalNovo(); modalCadastro.showModal(); }.
    abrirModal.addEventListener("click", () => {
        // Nesta etapa, chama resetarModalNovo.
        resetarModalNovo();
        // Nesta etapa, chama modalCadastro.showModal.
        modalCadastro.showModal();
    });
    // Nesta etapa, registra uma reação ao evento com "click", () => modalCadastro.close().
    fecharModal.addEventListener("click", () => modalCadastro.close());
    // Nesta etapa, registra uma reação ao evento com "click", () => modalCadastro.close().
    cancelarModal.addEventListener("click", () => modalCadastro.close());
    // Nesta etapa, registra uma reação ao evento com "click", (evento) => { if (evento.target === modalCadastro) modalCadastro.close(); }.
    modalCadastro.addEventListener("click", (evento) => {
        // Verifica evento.target === modalCadastro; executa este ramo somente se a condição for verdadeira.
        if (evento.target === modalCadastro) modalCadastro.close();
    });
    // Nesta etapa, registra uma reação ao evento com "close", () => { eventoEditandoId = null; abrirModal.focus(); }.
    modalCadastro.addEventListener("close", () => {
        // Atualiza eventoEditandoId (=) com null.
        eventoEditandoId = null;
        // Nesta etapa, chama abrirModal.focus.
        abrirModal.focus();
    });

    // Define criarLinhaSetor; recebe nome, preco e executa as etapas abaixo.
    function criarLinhaSetor(nome = "", preco = "") {
        // Define linha: chama document.createElement com "div"
        const linha = document.createElement("div");
        // Atualiza linha.className (=) com "setor-linha".
        linha.className = "setor-linha";

        // Define nomeLabel: chama document.createElement com "label"
        const nomeLabel = document.createElement("label");
        // Atualiza nomeLabel.textContent (=) com "Nome do setor".
        nomeLabel.textContent = "Nome do setor";
        // Define nomeInput: chama document.createElement com "input"
        const nomeInput = document.createElement("input");
        // Atualiza nomeInput.name (=) com "setor".
        nomeInput.name = "setor";
        // Atualiza nomeInput.required (=) com true.
        nomeInput.required = true;
        // Atualiza nomeInput.maxLength (=) com 60.
        nomeInput.maxLength = 60;
        // Atualiza nomeInput.placeholder (=) com "Ex.: Pista".
        nomeInput.placeholder = "Ex.: Pista";
        // Atualiza nomeInput.value (=) com nome.
        nomeInput.value = nome;
        // Nesta etapa, chama nomeLabel.appendChild com nomeInput.
        nomeLabel.appendChild(nomeInput);

        // Define precoLabel: chama document.createElement com "label"
        const precoLabel = document.createElement("label");
        // Atualiza precoLabel.textContent (=) com "Preço (R$)".
        precoLabel.textContent = "Preço (R$)";
        // Define precoInput: chama document.createElement com "input"
        const precoInput = document.createElement("input");
        // Atualiza precoInput.name (=) com "preco".
        precoInput.name = "preco";
        // Atualiza precoInput.type (=) com "number".
        precoInput.type = "number";
        // Atualiza precoInput.required (=) com true.
        precoInput.required = true;
        // Atualiza precoInput.min (=) com "0.01".
        precoInput.min = "0.01";
        // Atualiza precoInput.step (=) com "0.01".
        precoInput.step = "0.01";
        // Atualiza precoInput.placeholder (=) com "50,00".
        precoInput.placeholder = "50,00";
        // Atualiza precoInput.value (=) com preco.
        precoInput.value = preco;
        // Nesta etapa, chama precoLabel.appendChild com precoInput.
        precoLabel.appendChild(precoInput);

        // Define remover: chama document.createElement com "button"
        const remover = document.createElement("button");
        // Atualiza remover.type (=) com "button".
        remover.type = "button";
        // Atualiza remover.className (=) com "remover-setor".
        remover.className = "remover-setor";
        // Atualiza remover.textContent (=) com "Remover setor".
        remover.textContent = "Remover setor";
        // Nesta etapa, registra uma reação ao evento com "click", () => { if (setores.children.length > 1) linha.remove(); }.
        remover.addEventListener("click", () => {
            // Verifica setores.children.length > 1; executa este ramo somente se a condição for verdadeira.
            if (setores.children.length > 1) linha.remove();
        });

        // Nesta etapa, chama linha.append com nomeLabel, precoLabel, remover.
        linha.append(nomeLabel, precoLabel, remover);
        // Nesta etapa, chama setores.appendChild com linha.
        setores.appendChild(linha);
    }

    // Define obterEventosDaEmpresa; recebe nenhum parâmetro e executa as etapas abaixo.
    function obterEventosDaEmpresa() {
        // Define idEmpresa: chama String com empresa.id
        const idEmpresa = String(empresa.id);
        // Encerra a função e devolve o resultado de seleciona itens que satisfazem o filtro com (evento) => String(evento.organizador?.empresaId) === idEmpresa.
        return obterEventos().filter((evento) => String(evento.organizador?.empresaId) === idEmpresa);
    }

    // Define formatarData; recebe dataIso e executa as etapas abaixo.
    function formatarData(dataIso) {
        // Define data: new Date(`${dataIso}T00:00:00`)
        const data = new Date(`${dataIso}T00:00:00`);
        // Encerra a função e devolve o resultado de monta um objeto com completa, reduzida.
        return {
            completa: data.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }),
            reduzida: data.toLocaleDateString("pt-BR")
        };
    }

    // Define exibirEventos; recebe nenhum parâmetro e executa as etapas abaixo.
    function exibirEventos() {
        // Nesta etapa, chama listaEventos.replaceChildren.
        listaEventos.replaceChildren();
        // Define eventos: chama obterEventosDaEmpresa
        const eventos = obterEventosDaEmpresa();

        // Verifica eventos.length === 0; executa este ramo somente se a condição for verdadeira.
        if (eventos.length === 0) {
            // Define vazio: chama document.createElement com "p"
            const vazio = document.createElement("p");
            // Atualiza vazio.textContent (=) com "Você ainda não cadastrou eventos.".
            vazio.textContent = "Você ainda não cadastrou eventos.";
            // Nesta etapa, chama listaEventos.appendChild com vazio.
            listaEventos.appendChild(vazio);
            // Encerra a função sem devolver um valor.
            return;
        }

        // Nesta etapa, percorre os itens da lista com (evento) => { const cartao = document.createElement("article"); cartao.className = "evento-publicado"; const t.
        eventos.forEach((evento) => {
            // Define cartao: chama document.createElement com "article"
            const cartao = document.createElement("article");
            // Atualiza cartao.className (=) com "evento-publicado".
            cartao.className = "evento-publicado";

            // Define titulo: chama document.createElement com "h3"
            const titulo = document.createElement("h3");
            // Atualiza titulo.textContent (=) com evento.nome.
            titulo.textContent = evento.nome;

            // Define data: chama document.createElement com "p"
            const data = document.createElement("p");
            // Atualiza data.textContent (=) com evento.informacoes.informacoes_data.data_completo.
            data.textContent = evento.informacoes.informacoes_data.data_completo;

            // Define local: chama document.createElement com "p"
            const local = document.createElement("p");
            // Define dadosLocal: evento.informacoes.informacoes_local
            const dadosLocal = evento.informacoes.informacoes_local;
            // Atualiza local.textContent (=) com `${dadosLocal.local}, ${dadosLocal.cidade} - ${dadosLocal.estado}`.
            local.textContent = `${dadosLocal.local}, ${dadosLocal.cidade} - ${dadosLocal.estado}`;

            // Define editar: chama document.createElement com "button"
            const editar = document.createElement("button");
            // Atualiza editar.type (=) com "button".
            editar.type = "button";
            // Atualiza editar.className (=) com "btn-secundario editar-evento".
            editar.className = "btn-secundario editar-evento";
            // Atualiza editar.textContent (=) com "Editar evento".
            editar.textContent = "Editar evento";
            // Nesta etapa, registra uma reação ao evento com "click", () => abrirEdicao(evento).
            editar.addEventListener("click", () => abrirEdicao(evento));

            // Define remover: chama document.createElement com "button"
            const remover = document.createElement("button");
            // Atualiza remover.type (=) com "button".
            remover.type = "button";
            // Atualiza remover.className (=) com "remover-evento".
            remover.className = "remover-evento";
            // Atualiza remover.textContent (=) com "Excluir evento".
            remover.textContent = "Excluir evento";
            // Nesta etapa, registra uma reação ao evento com "click", async () => { if (!window.confirm(`Excluir o evento "${evento.nome}"?`)) return; const atualizados = .
            remover.addEventListener("click", async () => {
                // Verifica !window.confirm(`Excluir o evento "${evento.nome}"?`); executa este ramo somente se a condição for verdadeira.
                if (!window.confirm(`Excluir o evento "${evento.nome}"?`)) return;
                // Define atualizados: seleciona itens que satisfazem o filtro com (item) => item.id !== evento.id
                const atualizados = obterEventos().filter((item) => item.id !== evento.id);
                // Verifica !await salvarEventos(atualizados); executa este ramo somente se a condição for verdadeira.
                if (!await salvarEventos(atualizados)) {
                    // Nesta etapa, chama alert com "Não foi possível salvar as alterações neste navegador.".
                    alert("Não foi possível salvar as alterações neste navegador.");
                    // Encerra a função sem devolver um valor.
                    return;
                }
                // Nesta etapa, chama exibirEventos.
                exibirEventos();
            });

            // Nesta etapa, chama cartao.append com titulo, data, local, editar, remover.
            cartao.append(titulo, data, local, editar, remover);
            // Nesta etapa, chama listaEventos.appendChild com cartao.
            listaEventos.appendChild(cartao);
        });
    }

    // Nesta etapa, registra uma reação ao evento com "click", () => { if (setores.children.length >= 5) { alert("Cada evento pode ter até 5 setores."); return; } c.
    adicionarSetor.addEventListener("click", () => {
        // Verifica setores.children.length >= 5; executa este ramo somente se a condição for verdadeira.
        if (setores.children.length >= 5) {
            // Nesta etapa, chama alert com "Cada evento pode ter até 5 setores.".
            alert("Cada evento pode ter até 5 setores.");
            // Encerra a função sem devolver um valor.
            return;
        }
        // Nesta etapa, chama criarLinhaSetor.
        criarLinhaSetor();
    });

    // Nesta etapa, registra uma reação ao evento com "submit", async (event) => { event.preventDefault(); if (!form.reportValidity()) return; const data = formatar.
    form.addEventListener("submit", async (event) => {
        // Nesta etapa, impede a ação padrão do navegador.
        event.preventDefault();
        // Verifica !form.reportValidity(); executa este ramo somente se a condição for verdadeira.
        if (!form.reportValidity()) return;

        // Define data: chama formatarData com dataInput.value
        const data = formatarData(dataInput.value);
        // Define camposSetor: chama Array.from com setores.querySelectorAll(".setor-linha")
        const camposSetor = Array.from(setores.querySelectorAll(".setor-linha"));
        // Define ingressos: transforma os itens da lista com (linha) => ({ setor: linha.querySelector('[name="setor"]').value.trim(), preco: Number(linha.querySelector('[n
        const ingressos = camposSetor.map((linha) => ({
            setor: linha.querySelector('[name="setor"]').value.trim(),
            preco: Number(linha.querySelector('[name="preco"]').value)
        }));
        // Define titulo: remove espaços nas extremidades
        const titulo = form.elements["nome"].value.trim();
        // Define categoria: form.elements["categoria"].value
        const categoria = form.elements["categoria"].value;
        // Define cidade: remove espaços nas extremidades
        const cidade = form.elements["cidade"].value.trim();
        // Define estado: form.elements["estado"].value
        const estado = form.elements["estado"].value;
        // Define local: remove espaços nas extremidades
        const local = form.elements["local"].value.trim();
        // Define descricao: remove espaços nas extremidades
        const descricao = form.elements["descricao"].value.trim();

        // Define eventos: chama obterEventos
        const eventos = obterEventos();
        // Define eventoExistente: eventoEditandoId ? eventos.find((item) => item.id === eventoEditandoId) : null
        const eventoExistente = eventoEditandoId
            ? eventos.find((item) => item.id === eventoEditandoId)
            : null;
        // Define id: eventoExistente ? eventoExistente.id : (window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random
        const id = eventoExistente
            ? eventoExistente.id
            : (window.crypto?.randomUUID
                ? window.crypto.randomUUID()
                : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);

        // Define evento: monta um objeto com id, nome, valor_botao, categoria_principal, informacoes, tags, ingressos, organizador
        const evento = {
            ...(eventoExistente || {}),
            id,
            nome: titulo,
            valor_botao: titulo,
            categoria_principal: categoria,
            informacoes: {
                ...(eventoExistente?.informacoes || {}),
                informacoes_local: { cidade, estado, local },
                informacoes_data: {
                    ...(eventoExistente?.informacoes?.informacoes_data || {}),
                    data_iso: dataInput.value,
                    data_reduzida: data.reduzida,
                    data_completo: data.completa,
                    horario: form.elements["horario"].value
                },
                informacoes_gerais: {
                    ...(eventoExistente?.informacoes?.informacoes_gerais || {}),
                    duracao: form.elements["duracao"].value.trim() || "Não informado",
                    classificacao: form.elements["classificacao"].value,
                    descricao
                }
            },
            tags: {
                primeira_tag: categoria,
                segunda_tag: eventoExistente?.tags?.segunda_tag || "",
                terceira_tag: eventoExistente?.tags?.terceira_tag || "",
                quarta_tag: eventoExistente?.tags?.quarta_tag || "",
                quinta_tag: eventoExistente?.tags?.quinta_tag || ""
            },
            ingressos,
            organizador: {
                ...(eventoExistente?.organizador || {}),
                empresaId: empresa.id,
                nome: nomeEmpresa,
                link: eventoExistente?.organizador?.link || "",
                estrelas: eventoExistente?.organizador?.estrelas || "",
                avaliacoes: eventoExistente?.organizador?.avaliacoes || ""
            }
        };

        // Define editando: chama Boolean com eventoExistente
        const editando = Boolean(eventoExistente);
        // Verifica editando; executa este ramo somente se a condição for verdadeira.
        if (editando) {
            // Define indice: chama eventos.findIndex com (item) => item.id === eventoEditandoId
            const indice = eventos.findIndex((item) => item.id === eventoEditandoId);
            // Atualiza eventos[indice] (=) com evento.
            eventos[indice] = evento;
        } else {
            // Nesta etapa, acrescenta um item à lista com evento.
            eventos.push(evento);
        }

        // Verifica !await salvarEventos(eventos); executa este ramo somente se a condição for verdadeira.
        if (!await salvarEventos(eventos)) {
            // Nesta etapa, chama alert com "Não foi possível salvar o evento. Verifique o espaço disponível no navegador.".
            alert("Não foi possível salvar o evento. Verifique o espaço disponível no navegador.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Nesta etapa, chama resetarModalNovo.
        resetarModalNovo();
        // Nesta etapa, chama exibirEventos.
        exibirEventos();
        // Nesta etapa, chama modalCadastro.close.
        modalCadastro.close();
        // Nesta etapa, chama alert com editando ? "Evento atualizado com sucesso!" : "Evento cadastrado! Ele já está disponível na página inicial e n.
        alert(
            editando
                ? "Evento atualizado com sucesso!"
                : "Evento cadastrado! Ele já está disponível na página inicial e na lista de eventos deste navegador."
        );
    });

    // A saída é tratada pelo cabeçalho compartilhado.

    // Nesta etapa, chama criarLinhaSetor.
    criarLinhaSetor();
    // Nesta etapa, chama exibirEventos.
    exibirEventos();
    // Abre a edição solicitada pelo dashboard da empresa.
    // Define id: chama new URLSearchParams(location.search).get com "editar"
    const id = new URLSearchParams(location.search).get("editar");
    // Define evento: busca o primeiro item correspondente com e => String(e.id) === id
    const evento = obterEventosDaEmpresa().find(e => String(e.id) === id);
    // Verifica evento; executa este ramo somente se a condição for verdadeira.
    if (evento) abrirEdicao(evento);
});