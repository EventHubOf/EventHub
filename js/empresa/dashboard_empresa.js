// Dashboard da empresa: resumo de vendas, metas, próximos eventos e gráficos.
// Quem compra é o usuário (modal de compra) e quem vende é a empresa: aqui aparecem
// as compras feitas nos eventos que esta empresa cadastrou.
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { const CHAVE_EMPRESAS = "cadastro-empresa"; const CHAVE_USUARIOS = "cadastro-usuari.
document.addEventListener("DOMContentLoaded", () => {
    // Define CHAVE_EMPRESAS: "cadastro-empresa"
    const CHAVE_EMPRESAS = "cadastro-empresa";
    // Define CHAVE_USUARIOS: "cadastro-usuario"
    const CHAVE_USUARIOS = "cadastro-usuario";
    // Define PAGINA_LOGIN: "../login/login.html"
    const PAGINA_LOGIN = "../login/login.html";

    // Só entra quem fez login como empresa
    // Define sessao: chama exigirSessao com "empresa", PAGINA_LOGIN
    const sessao = exigirSessao("empresa", PAGINA_LOGIN);
    // Verifica !sessao; executa este ramo somente se a condição for verdadeira.
    if (!sessao) return;

    // Define pegar: define uma função executada quando chamada
    const pegar = (id) => document.getElementById(id);
    // Define formatarReais: define uma função executada quando chamada
    const formatarReais = (valor) => "R$ " + Number(valor || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    // Define formatarNumero: define uma função executada quando chamada
    const formatarNumero = (valor) => Number(valor || 0).toLocaleString("pt-BR");
    // Define escapar: define uma função executada quando chamada
    const escapar = (texto) => String(texto ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    // Define CORES: monta uma lista com 7 item(ns)
    const CORES = ["#4c4fd6", "#16a34a", "#f59e0b", "#ec4899", "#0ea5e9", "#8b5cf6", "#ef4444"];

    // Define lerLista; recebe chave e executa as etapas abaixo.
    function lerLista(chave) {
        // Executa a operação protegida para tratar possíveis exceções.
        try {
            // Define lista: converte texto JSON em dados JavaScript com localStorage.getItem(chave)
            const lista = JSON.parse(localStorage.getItem(chave));
            // Encerra a função e devolve o resultado de Array.isArray(lista) ? lista.flat(Infinity) : [].
            return Array.isArray(lista) ? lista.flat(Infinity) : [];
        } catch (erro) {
            // Encerra a função e devolve o resultado de monta uma lista com 0 item(ns).
            return [];
        }
    }

    // Cadastro mais novo da empresa (o do arquivo); se não achar, usa o da sessão
    // Define empresa: avalia lerLista(CHAVE_EMPRESAS).find((e) => String(e.id) === String(sessao.id)) || sessao
    let empresa = lerLista(CHAVE_EMPRESAS).find((e) => String(e.id) === String(sessao.id)) || sessao;
    // Define nomeEmpresa: chama obterNomeDaSessao com empresa.dadosGerais ? { tipo: "empresa", ...empresa } : sessao
    const nomeEmpresa = obterNomeDaSessao(empresa.dadosGerais ? { tipo: "empresa", ...empresa } : sessao);

    // ---------- Datas ----------
    // Define chaveDia: define uma função executada quando chamada
    const chaveDia = (data) => {
        // Define d: new Date(data)
        const d = new Date(data);
        // Encerra a função e devolve o resultado de `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`.
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    // Define hoje: new Date()
    const hoje = new Date();
    // Nesta etapa, chama hoje.setHours com 0, 0, 0, 0.
    hoje.setHours(0, 0, 0, 0);
    // Define hojeChave: chama chaveDia com hoje
    const hojeChave = chaveDia(hoje);

    // ---------- Dados ----------
    // Define carregarDados; recebe nenhum parâmetro e executa as etapas abaixo.
    function carregarDados() {
        // Define eventos: seleciona itens que satisfazem o filtro com (e) => String(e.organizador?.empresaId) === String(empresa.id)
        const eventos = obterEventos().filter((e) => String(e.organizador?.empresaId) === String(empresa.id));
        // Define ids: new Set(eventos.map((e) => String(e.id)))
        const ids = new Set(eventos.map((e) => String(e.id)));
        // Define compras: seleciona itens que satisfazem o filtro com (c) => ids.has(String(c.eventoId))
        const compras = obterCompras().filter((c) => ids.has(String(c.eventoId)));
        // Encerra a função e devolve o resultado de monta um objeto com eventos, compras.
        return { eventos, compras };
    }

    // ---------- Resumo (cartões do topo) ----------
    // Define mostrarResumo; recebe { eventos, compras } e executa as etapas abaixo.
    function mostrarResumo({ eventos, compras }) {
        // Define ingressos: chama compras.reduce com (soma, c) => soma + Number(c.quantidade || 0), 0
        const ingressos = compras.reduce((soma, c) => soma + Number(c.quantidade || 0), 0);
        // Define receita: chama compras.reduce com (soma, c) => soma + Number(c.total || 0), 0
        const receita = compras.reduce((soma, c) => soma + Number(c.total || 0), 0);
        // Define ativos: seleciona itens que satisfazem o filtro com (e) => (e.informacoes?.informacoes_data?.data_iso || "") >= hojeChave
        const ativos = eventos.filter((e) => (e.informacoes?.informacoes_data?.data_iso || "") >= hojeChave);

        // Atualiza pegar("kpi-ingressos").textContent (=) com chama formatarNumero com ingressos.
        pegar("kpi-ingressos").textContent = formatarNumero(ingressos);
        // Atualiza pegar("kpi-ingressos-detalhe").textContent (=) com compras.length ? `média de ${(ingressos / compras.length).toFixed(1).replace(".", ",")} por compra` : "nenhuma venda ainda".
        pegar("kpi-ingressos-detalhe").textContent = compras.length
            ? `média de ${(ingressos / compras.length).toFixed(1).replace(".", ",")} por compra`
            : "nenhuma venda ainda";
        // Atualiza pegar("kpi-receita").textContent (=) com chama formatarReais com receita.
        pegar("kpi-receita").textContent = formatarReais(receita);
        // Atualiza pegar("kpi-receita-detalhe").textContent (=) com compras.length ? `ticket médio ${formatarReais(receita / compras.length)}` : "nenhuma venda ainda".
        pegar("kpi-receita-detalhe").textContent = compras.length
            ? `ticket médio ${formatarReais(receita / compras.length)}`
            : "nenhuma venda ainda";
        // Atualiza pegar("kpi-pedidos").textContent (=) com chama formatarNumero com compras.length.
        pegar("kpi-pedidos").textContent = formatarNumero(compras.length);
        // Atualiza pegar("kpi-eventos").textContent (=) com chama formatarNumero com ativos.length.
        pegar("kpi-eventos").textContent = formatarNumero(ativos.length);
        // Atualiza pegar("kpi-eventos-detalhe").textContent (=) com `${eventos.length} cadastrado${eventos.length === 1 ? "" : "s"} no total`.
        pegar("kpi-eventos-detalhe").textContent = `${eventos.length} cadastrado${eventos.length === 1 ? "" : "s"} no total`;

        // Encerra a função e devolve o resultado de monta um objeto com ingressos, receita.
        return { ingressos, receita };
    }

    // ---------- Metas ----------
    // Define mostrarMetas; recebe totais e executa as etapas abaixo.
    function mostrarMetas(totais) {
        // Define metas: avalia empresa.metas || {}
        const metas = empresa.metas || {};
        // Define atualizar: define uma função executada quando chamada
        const atualizar = (idTexto, idBarra, atual, meta, formatar) => {
            // Define barra: chama pegar com idBarra
            const barra = pegar(idBarra);
            // Verifica !meta || meta <= 0; executa este ramo somente se a condição for verdadeira.
            if (!meta || meta <= 0) {
                // Atualiza pegar(idTexto).textContent (=) com `${formatar(atual)} (defina uma meta)`.
                pegar(idTexto).textContent = `${formatar(atual)} (defina uma meta)`;
                // Atualiza barra.style.width (=) com "0%".
                barra.style.width = "0%";
                // Encerra a função sem devolver um valor.
                return;
            }
            // Define pct: chama Math.min com 100, Math.round((atual / meta) * 100)
            const pct = Math.min(100, Math.round((atual / meta) * 100));
            // Atualiza pegar(idTexto).textContent (=) com `${formatar(atual)} de ${formatar(meta)} (${pct}%)`.
            pegar(idTexto).textContent = `${formatar(atual)} de ${formatar(meta)} (${pct}%)`;
            // Atualiza barra.style.width (=) com avalia pct + "%".
            barra.style.width = pct + "%";
        };
        // Nesta etapa, chama atualizar com "meta-ingressos-texto", "barra-ingressos", totais.ingressos, Number(metas.ingressos), formatarNumero.
        atualizar("meta-ingressos-texto", "barra-ingressos", totais.ingressos, Number(metas.ingressos), formatarNumero);
        // Nesta etapa, chama atualizar com "meta-receita-texto", "barra-receita", totais.receita, Number(metas.receita), formatarReais.
        atualizar("meta-receita-texto", "barra-receita", totais.receita, Number(metas.receita), formatarReais);

        // Atualiza pegar("meta-ingressos").value (=) com avalia metas.ingressos || "".
        pegar("meta-ingressos").value = metas.ingressos || "";
        // Atualiza pegar("meta-receita").value (=) com avalia metas.receita || "".
        pegar("meta-receita").value = metas.receita || "";
    }

    // Nesta etapa, registra uma reação ao evento com "submit", async (event) => { event.preventDefault(); const lista = lerLista(CHAVE_EMPRESAS); const posicao = l.
    pegar("form-metas").addEventListener("submit", async (event) => {
        // Nesta etapa, impede a ação padrão do navegador.
        event.preventDefault();

        // Define lista: chama lerLista com CHAVE_EMPRESAS
        const lista = lerLista(CHAVE_EMPRESAS);
        // Define posicao: chama lista.findIndex com (e) => String(e.id) === String(empresa.id)
        const posicao = lista.findIndex((e) => String(e.id) === String(empresa.id));
        // Verifica posicao === -1; executa este ramo somente se a condição for verdadeira.
        if (posicao === -1) {
            // Nesta etapa, chama alert com "Não encontrei o cadastro da empresa no arquivo. Faça login novamente.".
            alert("Não encontrei o cadastro da empresa no arquivo. Faça login novamente.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Define anterior: lista[posicao]
        const anterior = lista[posicao];
        // Define metas: monta um objeto com ingressos, receita
        const metas = {
            ingressos: Math.max(0, Math.floor(Number(pegar("meta-ingressos").value) || 0)),
            receita: Math.max(0, Number(pegar("meta-receita").value) || 0)
        };
        // Atualiza lista[posicao] (=) com monta um objeto com metas.
        lista[posicao] = { ...anterior, metas };
        // Nesta etapa, persiste dados no armazenamento local com CHAVE_EMPRESAS, JSON.stringify(lista).
        localStorage.setItem(CHAVE_EMPRESAS, JSON.stringify(lista));

        // Verifica !(await salvar_json(CHAVE_EMPRESAS)); executa este ramo somente se a condição for verdadeira.
        if (!(await salvar_json(CHAVE_EMPRESAS))) {
            // Atualiza lista[posicao] (=) com anterior.
            lista[posicao] = anterior;
            // Nesta etapa, persiste dados no armazenamento local com CHAVE_EMPRESAS, JSON.stringify(lista).
            localStorage.setItem(CHAVE_EMPRESAS, JSON.stringify(lista));
            // Encerra a função sem devolver um valor.
            return;
        }

        // Atualiza empresa (=) com lista[posicao].
        empresa = lista[posicao];
        // Define { senhaHash, senha, ...semSenha }: empresa
        const { senhaHash, senha, ...semSenha } = empresa;
        // Nesta etapa, persiste dados no armazenamento local com "empresaAtiva", JSON.stringify(semSenha).
        localStorage.setItem("empresaAtiva", JSON.stringify(semSenha));
        // Nesta etapa, persiste dados no armazenamento local com "usuarioLogado", JSON.stringify({ tipo: "empresa", ...semSenha }).
        localStorage.setItem("usuarioLogado", JSON.stringify({ tipo: "empresa", ...semSenha }));
        // Nesta etapa, chama atualizarTela.
        atualizarTela();
    });

    // ---------- Próximos eventos ----------
    // Define mostrarProximos; recebe { eventos, compras } e executa as etapas abaixo.
    function mostrarProximos({ eventos, compras }) {
        // Define lista: chama pegar com "lista-proximos"
        const lista = pegar("lista-proximos");
        // Nesta etapa, chama lista.replaceChildren.
        lista.replaceChildren();

        // Define futuros: chama eventos .filter((e) => (e.informacoes?.informacoes_data?.data_iso || "") >= hojeChave) .sort((a, b) => a.informacoes.informac com 0, 5
        const futuros = eventos
            .filter((e) => (e.informacoes?.informacoes_data?.data_iso || "") >= hojeChave)
            .sort((a, b) => a.informacoes.informacoes_data.data_iso.localeCompare(b.informacoes.informacoes_data.data_iso))
            .slice(0, 5);

        // Verifica futuros.length === 0; executa este ramo somente se a condição for verdadeira.
        if (futuros.length === 0) {
            // Define vazio: chama document.createElement com "li"
            const vazio = document.createElement("li");
            // Atualiza vazio.className (=) com "vazio".
            vazio.className = "vazio";
            // Atualiza vazio.textContent (=) com "Nenhum evento futuro. Cadastre o próximo evento da sua empresa!".
            vazio.textContent = "Nenhum evento futuro. Cadastre o próximo evento da sua empresa!";
            // Nesta etapa, chama lista.appendChild com vazio.
            lista.appendChild(vazio);
            // Encerra a função sem devolver um valor.
            return;
        }

        // Define meses: monta uma lista com 12 item(ns)
        const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
        // Nesta etapa, percorre os itens da lista com (evento) => { const iso = evento.informacoes.informacoes_data.data_iso; const data = new Date(iso + "T00:00:00.
        futuros.forEach((evento) => {
            // Define iso: evento.informacoes.informacoes_data.data_iso
            const iso = evento.informacoes.informacoes_data.data_iso;
            // Define data: new Date(iso + "T00:00:00")
            const data = new Date(iso + "T00:00:00");
            // Define dias: chama Math.round com (data - hoje) / 86400000
            const dias = Math.round((data - hoje) / 86400000);
            // Define vendidos: chama compras .filter((c) => String(c.eventoId) === String(evento.id)) .reduce com (soma, c) => soma + Number(c.quantidade || 0), 0
            const vendidos = compras
                .filter((c) => String(c.eventoId) === String(evento.id))
                .reduce((soma, c) => soma + Number(c.quantidade || 0), 0);
            // Define local: avalia evento.informacoes.informacoes_local || {}
            const local = evento.informacoes.informacoes_local || {};
            // Define precos: seleciona itens que satisfazem o filtro com (p) => !isNaN(p)
            const precos = (evento.ingressos || []).map((i) => Number(i.preco)).filter((p) => !isNaN(p));

            // Define item: chama document.createElement com "li"
            const item = document.createElement("li");
            // Atualiza item.innerHTML (=) com ` <div class="proximo-data"><strong>${String(data.getDate()).padStart(2, "0")}</strong><span>${meses[data.getMonth()]}</span>.
            item.innerHTML = `
                <div class="proximo-data"><strong>${String(data.getDate()).padStart(2, "0")}</strong><span>${meses[data.getMonth()]}</span></div>
                <div class="proximo-info">
                    <h4>${escapar(evento.nome)}</h4>
                    <p>${escapar(local.local)} · ${escapar(local.cidade)}/${escapar(local.estado)}</p>
                    <p>${formatarNumero(vendidos)} vendido${vendidos === 1 ? "" : "s"}${precos.length ? " · a partir de " + formatarReais(Math.min(...precos)) : ""}</p>
                </div>
                <span class="selo">${dias === 0 ? "hoje" : dias === 1 ? "amanhã" : "em " + dias + " dias"}</span>`;
            // Define editar: chama document.createElement com "a"
            const editar = document.createElement("a");
            // Atualiza editar.href (=) com avalia "../eventos/cadastro_evento.html?editar=" + encodeURIComponent(evento.id).
            editar.href = "../eventos/cadastro_evento.html?editar=" + encodeURIComponent(evento.id);
            // Atualiza editar.textContent (=) com "Editar evento".
            editar.textContent = "Editar evento";
            // Nesta etapa, chama item.appendChild com editar.
            item.appendChild(editar);
            // Nesta etapa, chama lista.appendChild com item.
            lista.appendChild(item);
        });
    }

    // ---------- Gráficos (SVG feito à mão, sem bibliotecas) ----------
    // Define graficoDias; recebe { compras } e executa as etapas abaixo.
    function graficoDias({ compras }) {
        // Define dias: monta uma lista com 0 item(ns)
        const dias = [];
        // Repete o bloco: inicialização let i = 13, condição i >= 0 e atualização i--.
        for (let i = 13; i >= 0; i--) {
            // Define d: new Date(hoje)
            const d = new Date(hoje);
            // Nesta etapa, chama d.setDate com d.getDate() - i.
            d.setDate(d.getDate() - i);
            // Nesta etapa, acrescenta um item à lista com { chave: chaveDia(d), rotulo: `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, .
            dias.push({ chave: chaveDia(d), rotulo: `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`, valor: 0 });
        }
        // Nesta etapa, percorre os itens da lista com (c) => { const dia = dias.find((d) => d.chave === chaveDia(c.dataCompra)); if (dia) dia.valor += Number(c.quan.
        compras.forEach((c) => {
            // Define dia: busca o primeiro item correspondente com (d) => d.chave === chaveDia(c.dataCompra)
            const dia = dias.find((d) => d.chave === chaveDia(c.dataCompra));
            // Verifica dia; executa este ramo somente se a condição for verdadeira.
            if (dia) dia.valor += Number(c.quantidade || 0);
        });

        // Define maximo: chama Math.max com 4, ...dias.map((d) => d.valor)
        const maximo = Math.max(4, ...dias.map((d) => d.valor));
        // Define topo: avalia Math.ceil(maximo / 4) * 4
        const topo = Math.ceil(maximo / 4) * 4;
        // Define L: 40; Define B: 28; Define T: 14; Define largura: 640; Define altura: 240
        const L = 40, B = 28, T = 14, largura = 640, altura = 240;
        // Define areaAltura: avalia altura - B - T
        const areaAltura = altura - B - T;
        // Define passo: avalia (largura - L - 10) / dias.length
        const passo = (largura - L - 10) / dias.length;

        // Define svg: `<svg viewBox="0 0 ${largura} ${altura}" role="img" aria-label="Ingressos vendidos por dia">`
        let svg = `<svg viewBox="0 0 ${largura} ${altura}" role="img" aria-label="Ingressos vendidos por dia">`;
        // Repete o bloco: inicialização let i = 0, condição i <= 4 e atualização i++.
        for (let i = 0; i <= 4; i++) {
            // Define y: avalia T + areaAltura - (areaAltura * i) / 4
            const y = T + areaAltura - (areaAltura * i) / 4;
            // Atualiza svg (+=) com `<line class="grade" x1="${L}" x2="${largura - 10}" y1="${y}" y2="${y}"/>`.
            svg += `<line class="grade" x1="${L}" x2="${largura - 10}" y1="${y}" y2="${y}"/>`;
            // Atualiza svg (+=) com `<text class="eixo-texto" x="${L - 8}" y="${y + 4}" text-anchor="end">${Math.round((topo * i) / 4)}</text>`.
            svg += `<text class="eixo-texto" x="${L - 8}" y="${y + 4}" text-anchor="end">${Math.round((topo * i) / 4)}</text>`;
        }
        // Nesta etapa, percorre os itens da lista com (d, i) => { const h = (d.valor / topo) * areaAltura; const x = L + i * passo + passo * 0.18; const y = T + are.
        dias.forEach((d, i) => {
            // Define h: avalia (d.valor / topo) * areaAltura
            const h = (d.valor / topo) * areaAltura;
            // Define x: avalia L + i * passo + passo * 0.18
            const x = L + i * passo + passo * 0.18;
            // Define y: avalia T + areaAltura - h
            const y = T + areaAltura - h;
            // Atualiza svg (+=) com `<rect class="barra-svg${d.chave === hojeChave ? " barra-hoje" : ""}" x="${x}" y="${y}" width="${passo * 0.64}" height="${Mat.
            svg += `<rect class="barra-svg${d.chave === hojeChave ? " barra-hoje" : ""}" x="${x}" y="${y}" width="${passo * 0.64}" height="${Math.max(h, 0)}" rx="4"><title>${d.rotulo}: ${d.valor} ingresso(s)</title></rect>`;
            // Verifica d.valor > 0; executa este ramo somente se a condição for verdadeira.
            if (d.valor > 0) svg += `<text class="valor-texto" x="${x + passo * 0.32}" y="${y - 5}" text-anchor="middle">${d.valor}</text>`;
            // Verifica i % 2 === 1 || i === dias.length - 1; executa este ramo somente se a condição for verdadeira.
            if (i % 2 === 1 || i === dias.length - 1) {
                // Atualiza svg (+=) com `<text class="eixo-texto" x="${x + passo * 0.32}" y="${altura - 8}" text-anchor="middle">${d.rotulo}</text>`.
                svg += `<text class="eixo-texto" x="${x + passo * 0.32}" y="${altura - 8}" text-anchor="middle">${d.rotulo}</text>`;
            }
        });
        // Atualiza svg (+=) com "</svg>".
        svg += "</svg>";

        // Define total: chama dias.reduce com (soma, d) => soma + d.valor, 0
        const total = dias.reduce((soma, d) => soma + d.valor, 0);
        // Atualiza pegar("grafico-dias").innerHTML (=) com avalia svg + `<p class="grafico-legenda">${total ? total + " ingresso(s) vendidos no período (a barra verde é hoje)." : "Nenhuma ven.
        pegar("grafico-dias").innerHTML = svg +
            `<p class="grafico-legenda">${total ? total + " ingresso(s) vendidos no período (a barra verde é hoje)." : "Nenhuma venda nos últimos 14 dias."}</p>`;
    }

    // Define graficoEventos; recebe { eventos, compras } e executa as etapas abaixo.
    function graficoEventos({ eventos, compras }) {
        // Define alvo: chama pegar com "grafico-eventos"
        const alvo = pegar("grafico-eventos");
        // Verifica eventos.length === 0; executa este ramo somente se a condição for verdadeira.
        if (eventos.length === 0) {
            // Atualiza alvo.innerHTML (=) com '<p class="vazio">Cadastre um evento para acompanhar as vendas por evento.</p>'.
            alvo.innerHTML = '<p class="vazio">Cadastre um evento para acompanhar as vendas por evento.</p>';
            // Encerra a função sem devolver um valor.
            return;
        }

        // Define linhas: chama eventos.map((e) => ({ nome: e.nome, valor: compras.filter((c) => String(c.eventoId) === String(e.id)).reduce((soma, c) => som com 0, 8
        const linhas = eventos.map((e) => ({
            nome: e.nome,
            valor: compras.filter((c) => String(c.eventoId) === String(e.id)).reduce((soma, c) => soma + Number(c.quantidade || 0), 0)
        })).sort((a, b) => b.valor - a.valor).slice(0, 8);

        // Define maximo: chama Math.max com 1, ...linhas.map((l) => l.valor)
        const maximo = Math.max(1, ...linhas.map((l) => l.valor));
        // Define largura: 440; Define rotuloLargura: 150; Define alturaLinha: 34
        const largura = 440, rotuloLargura = 150, alturaLinha = 34;
        // Define altura: avalia linhas.length * alturaLinha + 8
        const altura = linhas.length * alturaLinha + 8;

        // Define svg: `<svg viewBox="0 0 ${largura} ${altura}" role="img" aria-label="Ingressos vendidos por evento">`
        let svg = `<svg viewBox="0 0 ${largura} ${altura}" role="img" aria-label="Ingressos vendidos por evento">`;
        // Nesta etapa, percorre os itens da lista com (l, i) => { const y = i * alturaLinha + 4; const comprimento = (l.valor / maximo) * (largura - rotuloLargura -.
        linhas.forEach((l, i) => {
            // Define y: avalia i * alturaLinha + 4
            const y = i * alturaLinha + 4;
            // Define comprimento: avalia (l.valor / maximo) * (largura - rotuloLargura - 50)
            const comprimento = (l.valor / maximo) * (largura - rotuloLargura - 50);
            // Define nome: l.nome.length > 24 ? l.nome.slice(0, 23) + "…" : l.nome
            const nome = l.nome.length > 24 ? l.nome.slice(0, 23) + "…" : l.nome;
            // Atualiza svg (+=) com `<text class="eixo-texto" x="${rotuloLargura - 10}" y="${y + 18}" text-anchor="end">${escapar(nome)}</text>`.
            svg += `<text class="eixo-texto" x="${rotuloLargura - 10}" y="${y + 18}" text-anchor="end">${escapar(nome)}</text>`;
            // Atualiza svg (+=) com `<rect class="barra-svg" x="${rotuloLargura}" y="${y + 5}" width="${Math.max(comprimento, 3)}" height="22" rx="5"><title>${es.
            svg += `<rect class="barra-svg" x="${rotuloLargura}" y="${y + 5}" width="${Math.max(comprimento, 3)}" height="22" rx="5"><title>${escapar(l.nome)}: ${l.valor} ingresso(s)</title></rect>`;
            // Atualiza svg (+=) com `<text class="valor-texto" x="${rotuloLargura + Math.max(comprimento, 3) + 8}" y="${y + 20}">${l.valor}</text>`.
            svg += `<text class="valor-texto" x="${rotuloLargura + Math.max(comprimento, 3) + 8}" y="${y + 20}">${l.valor}</text>`;
        });
        // Atualiza svg (+=) com "</svg>".
        svg += "</svg>";
        // Atualiza alvo.innerHTML (=) com svg.
        alvo.innerHTML = svg;
    }

    // Define graficoSetores; recebe { compras } e executa as etapas abaixo.
    function graficoSetores({ compras }) {
        // Define alvo: chama pegar com "grafico-setores"
        const alvo = pegar("grafico-setores");
        // Define porTipo: new Map()
        const porTipo = new Map();
        // Nesta etapa, percorre os itens da lista com (c) => porTipo.set(c.tipo || "Ingresso", (porTipo.get(c.tipo || "Ingresso") || 0) + Number(c.total || 0)).
        compras.forEach((c) => porTipo.set(c.tipo || "Ingresso", (porTipo.get(c.tipo || "Ingresso") || 0) + Number(c.total || 0)));
        // Define itens: chama Array.from(porTipo, ([nome, valor]) => ({ nome, valor })).sort com (a, b) => b.valor - a.valor
        const itens = Array.from(porTipo, ([nome, valor]) => ({ nome, valor })).sort((a, b) => b.valor - a.valor);
        // Define total: chama itens.reduce com (soma, i) => soma + i.valor, 0
        const total = itens.reduce((soma, i) => soma + i.valor, 0);

        // Verifica total === 0; executa este ramo somente se a condição for verdadeira.
        if (total === 0) {
            // Atualiza alvo.innerHTML (=) com '<p class="vazio">Quando houver vendas, a receita por tipo de ingresso aparece aqui.</p>'.
            alvo.innerHTML = '<p class="vazio">Quando houver vendas, a receita por tipo de ingresso aparece aqui.</p>';
            // Encerra a função sem devolver um valor.
            return;
        }

        // Define raio: 60; Define circunferencia: avalia 2 * Math.PI * raio
        const raio = 60, circunferencia = 2 * Math.PI * raio;
        // Define acumulado: 0
        let acumulado = 0;
        // Define svg: '<svg viewBox="0 0 160 160" role="img" aria-label="Receita por tipo de ingresso"><g transform="rotate(-90 80 80)">'
        let svg = '<svg viewBox="0 0 160 160" role="img" aria-label="Receita por tipo de ingresso"><g transform="rotate(-90 80 80)">';
        // Nesta etapa, percorre os itens da lista com (item, i) => { const parte = (item.valor / total) * circunferencia; svg += `<circle cx="80" cy="80" r="${raio}.
        itens.forEach((item, i) => {
            // Define parte: avalia (item.valor / total) * circunferencia
            const parte = (item.valor / total) * circunferencia;
            // Atualiza svg (+=) com `<circle cx="80" cy="80" r="${raio}" fill="none" stroke="${CORES[i % CORES.length]}" stroke-width="26" stroke-dasharray="${pa.
            svg += `<circle cx="80" cy="80" r="${raio}" fill="none" stroke="${CORES[i % CORES.length]}" stroke-width="26" stroke-dasharray="${parte} ${circunferencia - parte}" stroke-dashoffset="${-acumulado}"><title>${escapar(item.nome)}: ${formatarReais(item.valor)}</title></circle>`;
            // Atualiza acumulado (+=) com parte.
            acumulado += parte;
        });
        // Atualiza svg (+=) com `</g><text x="80" y="76" text-anchor="middle" class="eixo-texto">Receita</text><text x="80" y="95" text-anchor="middle" class.
        svg += `</g><text x="80" y="76" text-anchor="middle" class="eixo-texto">Receita</text><text x="80" y="95" text-anchor="middle" class="valor-texto">${formatarReais(total)}</text></svg>`;

        // Define legenda: chama itens.map((item, i) => `<li><i style="background:${CORES[i % CORES.length]}"></i><span>${escapar(item.nome)}</span><strong>${ com ""
        const legenda = itens.map((item, i) =>
            `<li><i style="background:${CORES[i % CORES.length]}"></i><span>${escapar(item.nome)}</span><strong>${Math.round((item.valor / total) * 100)}%</strong></li>`
        ).join("");
        // Atualiza alvo.innerHTML (=) com avalia svg + `<ul class="legenda">${legenda}</ul>`.
        alvo.innerHTML = svg + `<ul class="legenda">${legenda}</ul>`;
    }

    // ---------- Últimas vendas ----------
    // Define mostrarVendas; recebe { compras } e executa as etapas abaixo.
    function mostrarVendas({ compras }) {
        // Define corpo: chama pegar com "tabela-vendas"
        const corpo = pegar("tabela-vendas");
        // Nesta etapa, chama corpo.replaceChildren.
        corpo.replaceChildren();

        // Verifica compras.length === 0; executa este ramo somente se a condição for verdadeira.
        if (compras.length === 0) {
            // Define linha: chama document.createElement com "tr"
            const linha = document.createElement("tr");
            // Atualiza linha.innerHTML (=) com '<td colspan="6" class="vazio">Nenhuma venda registrada ainda.</td>'.
            linha.innerHTML = '<td colspan="6" class="vazio">Nenhuma venda registrada ainda.</td>';
            // Nesta etapa, chama corpo.appendChild com linha.
            corpo.appendChild(linha);
            // Encerra a função sem devolver um valor.
            return;
        }

        // Define usuarios: chama lerLista com CHAVE_USUARIOS
        const usuarios = lerLista(CHAVE_USUARIOS);
        // Define nomeCliente: define uma função executada quando chamada
        const nomeCliente = (id) => usuarios.find((u) => String(u.id) === String(id))?.dadosPessoais?.nome || "Cliente";

        // Nesta etapa, percorre os itens da lista com (c) => { const data = new Date(c.dataCompra); const linha = document.createElement("tr"); linha.innerHTML = ` .
        compras.slice().sort((a, b) => new Date(b.dataCompra) - new Date(a.dataCompra)).slice(0, 8).forEach((c) => {
            // Define data: new Date(c.dataCompra)
            const data = new Date(c.dataCompra);
            // Define linha: chama document.createElement com "tr"
            const linha = document.createElement("tr");
            // Atualiza linha.innerHTML (=) com ` <td>${data.toLocaleDateString("pt-BR")} ${data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</td> <t.
            linha.innerHTML = `
                <td>${data.toLocaleDateString("pt-BR")} ${data.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</td>
                <td>${escapar(nomeCliente(c.clienteId))}</td>
                <td>${escapar(c.eventoNome)}</td>
                <td>${escapar(c.tipo)} × ${escapar(c.quantidade)}</td>
                <td>${formatarReais(c.total)}</td>
                <td class="codigo">${escapar(c.codigo)}</td>`;
            // Nesta etapa, chama corpo.appendChild com linha.
            corpo.appendChild(linha);
        });
    }

    // ---------- Tela ----------
    // Define atualizarTela; recebe nenhum parâmetro e executa as etapas abaixo.
    function atualizarTela() {
        // Define dados: chama carregarDados
        const dados = carregarDados();
        // Define totais: chama mostrarResumo com dados
        const totais = mostrarResumo(dados);
        // Nesta etapa, chama mostrarMetas com totais.
        mostrarMetas(totais);
        // Nesta etapa, chama mostrarProximos com dados.
        mostrarProximos(dados);
        // Nesta etapa, chama graficoDias com dados.
        graficoDias(dados);
        // Nesta etapa, chama graficoEventos com dados.
        graficoEventos(dados);
        // Nesta etapa, chama graficoSetores com dados.
        graficoSetores(dados);
        // Nesta etapa, chama mostrarVendas com dados.
        mostrarVendas(dados);
    }

    // Atualiza pegar("titulo-boas-vindas").textContent (=) com `Olá, ${nomeEmpresa}!`.
    pegar("titulo-boas-vindas").textContent = `Olá, ${nomeEmpresa}!`;
    // Define cnpj: empresa.dadosGerais?.cnpj
    const cnpj = empresa.dadosGerais?.cnpj;
    // Atualiza pegar("subtitulo-conta").textContent (=) com cnpj ? `Painel de vendas · CNPJ ${cnpj}` : "Painel de vendas".
    pegar("subtitulo-conta").textContent = cnpj ? `Painel de vendas · CNPJ ${cnpj}` : "Painel de vendas";

    // Nesta etapa, chama atualizarTela.
    atualizarTela();


});
