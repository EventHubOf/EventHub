
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { // Captura os elementos HTML utilizados na página const container = document.getEl.
document.addEventListener("DOMContentLoaded", () => {

    // Captura os elementos HTML utilizados na página
    // Define container: localiza elemento(s) no HTML com "container-eventos"
    const container = document.getElementById("container-eventos");
    // Define pesquisa: localiza elemento(s) no HTML com "pesquisa-eventos"
    const pesquisa = document.getElementById("pesquisa-eventos");
    // Define filtroTag: localiza elemento(s) no HTML com "filtro-tag"
    const filtroTag = document.getElementById("filtro-tag");
    // Define filtroData: localiza elemento(s) no HTML com "filtro-data"
    const filtroData = document.getElementById("filtro-data");
    // Define filtroLocal: localiza elemento(s) no HTML com "filtro-local"
    const filtroLocal = document.getElementById("filtro-local");
    // Define quantidadeResultados: localiza elemento(s) no HTML com "quantidade-resultados"
    const quantidadeResultados = document.getElementById("quantidade-resultados");
    // Define verMais: localiza elemento(s) no HTML com "ver-mais"
    const verMais = document.getElementById("ver-mais");
    // Define anterior: localiza elemento(s) no HTML com "pagina-anterior"
    const anterior = document.getElementById("pagina-anterior");

    // Verifica se todos os elementos necessários existem
    // Verifica !container || !pesquisa || !filtroTag || !filtroData || !filtroLocal || !quantidadeResultados || !verMais || !anterior; executa este ramo somente se a condição for verdadeira.
    if (!container || !pesquisa || !filtroTag || !filtroData ||
        !filtroLocal || !quantidadeResultados || !verMais || !anterior) return;

    // Define a quantidade de eventos exibidos por página
    // Define eventosPorPagina: 6
    const eventosPorPagina = 6;

    // Guarda o número da página atual
    // Define paginaAtual: 0
    let paginaAtual = 0;

    // Remove acentos, transforma o texto em minúsculo e retira espaços extras
    // Define normalizar: define uma função executada quando chamada
    const normalizar = (texto) => String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

    // Relaciona os nomes dos meses aos seus números
    // Define meses: monta um objeto com jan, janeiro, fev, fevereiro, mar, marco, abr, abril, mai, maio, jun, junho, jul, julho, ago, agosto, set, setembro, out
    const meses = {
        jan: "01", janeiro: "01",
        fev: "02", fevereiro: "02",
        mar: "03", marco: "03",
        abr: "04", abril: "04",
        mai: "05", maio: "05",
        jun: "06", junho: "06",
        jul: "07", julho: "07",
        ago: "08", agosto: "08",
        set: "09", setembro: "09",
        out: "10", outubro: "10",
        nov: "11", novembro: "11",
        dez: "12", dezembro: "12"
    };

    // Converte as datas para o formato AAAA-MM-DD
    // Define obterChaveData; recebe valor e executa as etapas abaixo.
    function obterChaveData(valor) {
        // Define data: remove espaços nas extremidades
        const data = String(valor || "").trim();

        // Se a data já estiver no formato correto, retorna sem alterações
        // Verifica /^\d{4}-\d{2}-\d{2}$/.test(data); executa este ramo somente se a condição for verdadeira.
        if (/^\d{4}-\d{2}-\d{2}$/.test(data)) return data;

        // Normaliza o texto da data
        // Define texto: substitui trechos do texto com /\./g, ""
        const texto = normalizar(data).replace(/\./g, "");

        // Identifica o dia, o mês e o ano
        // Define partes: chama texto.match com /(\d{1,2})\s*(?:de\s*)?([a-z]+)\s*(?:de\s*)?(\d{4})/
        const partes = texto.match(/(\d{1,2})\s*(?:de\s*)?([a-z]+)\s*(?:de\s*)?(\d{4})/);

        // Verifica se a data foi identificada corretamente
        // Verifica !partes || !meses[partes[2]]; executa este ramo somente se a condição for verdadeira.
        if (!partes || !meses[partes[2]]) return texto;

        // Monta a data no formato AAAA-MM-DD
        // Encerra a função e devolve o resultado de `${partes[3]}-${meses[partes[2]]}-${partes[1].padStart(2, "0")}`.
        return `${partes[3]}-${meses[partes[2]]}-${partes[1].padStart(2, "0")}`;
    }

    // Retorna todos os cartões de eventos existentes
    // Define obterCartoes; recebe nenhum parâmetro e executa as etapas abaixo.
    function obterCartoes() {
        // Encerra a função e devolve o resultado de chama Array.from com container.querySelectorAll(".event-card").
        return Array.from(container.querySelectorAll(".event-card"));
    }

    // Adiciona opções dentro dos campos de seleção
    // Define adicionarOpcoes; recebe select, opcoes, textoInicial e executa as etapas abaixo.
    function adicionarOpcoes(select, opcoes, textoInicial) {
        // Nesta etapa, chama select.replaceChildren com new Option(textoInicial, "").
        select.replaceChildren(new Option(textoInicial, ""));

        // Nesta etapa, percorre os itens da lista com ({ valor, texto }) => { select.add(new Option(texto, valor)); }.
        opcoes.forEach(({ valor, texto }) => {
            // Nesta etapa, chama select.add com new Option(texto, valor).
            select.add(new Option(texto, valor));
        });
    }

    // Prepara as opções de tags e localidades com base nos eventos cadastrados
    // Define prepararFiltros; recebe cartoes e executa as etapas abaixo.
    function prepararFiltros(cartoes) {
        // Define tags: new Map([ ["musica", "Música"], ["festival", "Festival"], ["teatro", "Teatro"], ["esportes", "Esportes"], ["comedia", "Comédi
        const tags = new Map([
            ["musica", "Música"],
            ["festival", "Festival"],
            ["teatro", "Teatro"],
            ["esportes", "Esportes"],
            ["comedia", "Comédia"],
            ["outro", "Outro"]
        ]);

        // Define locais: new Map()
        const locais = new Map();

        // Percorre os cartões para encontrar as tags e localidades disponíveis
        // Nesta etapa, percorre os itens da lista com (cartao) => { JSON.parse(cartao.dataset.tags || "[]").forEach((tag) => { const valor = normalizar(tag); // Adi.
        cartoes.forEach((cartao) => {
            // Nesta etapa, converte texto JSON em dados JavaScript com (tag) => { const valor = normalizar(tag); // Adiciona novas tags, evitando duplicações e a tag de teste if (va.
            JSON.parse(cartao.dataset.tags || "[]").forEach((tag) => {
                // Define valor: chama normalizar com tag
                const valor = normalizar(tag);

                // Adiciona novas tags, evitando duplicações e a tag de teste
                // Verifica valor && valor !== "teste" && !tags.has(valor); executa este ramo somente se a condição for verdadeira.
                if (valor && valor !== "teste" && !tags.has(valor)) {
                    // Nesta etapa, chama tags.set com valor, tag.trim().
                    tags.set(valor, tag.trim());
                }
            });

            // Obtém a localidade do evento
            // Define local: remove espaços nas extremidades
            const local = (cartao.dataset.location || "").trim();
            // Define localNormalizado: chama normalizar com local
            const localNormalizado = normalizar(local);

            // Adiciona a localidade se ela ainda não estiver na lista
            // Verifica localNormalizado && !locais.has(localNormalizado); executa este ramo somente se a condição for verdadeira.
            if (localNormalizado && !locais.has(localNormalizado)) {
                // Nesta etapa, chama locais.set com localNormalizado, local.
                locais.set(localNormalizado, local);
            }
        });

        // Organiza as tags em ordem alfabética e adiciona ao filtro
        // Nesta etapa, chama adicionarOpcoes com filtroTag, Array.from(tags, ([valor, texto]) => ({ valor, texto })) .sort((a, b) => a.texto.localeCompare(b.te.
        adicionarOpcoes(
            filtroTag,
            Array.from(tags, ([valor, texto]) => ({ valor, texto }))
                .sort((a, b) => a.texto.localeCompare(b.texto, "pt-BR")),
            "Todas as tags"
        );

        // Organiza as localidades em ordem alfabética e adiciona ao filtro
        // Nesta etapa, chama adicionarOpcoes com filtroLocal, Array.from(locais, ([valor, texto]) => ({ valor, texto })) .sort((a, b) => a.texto.localeCompare(.
        adicionarOpcoes(
            filtroLocal,
            Array.from(locais, ([valor, texto]) => ({ valor, texto }))
                .sort((a, b) => a.texto.localeCompare(b.texto, "pt-BR")),
            "Todas as cidades/estados"
        );
    }

    // Cria uma mensagem para quando nenhum evento for encontrado
    // Define mensagemVazia: chama document.createElement com "p"
    const mensagemVazia = document.createElement("p");
    // Atualiza mensagemVazia.className (=) com "sem-eventos".
    mensagemVazia.className = "sem-eventos";
    // Atualiza mensagemVazia.textContent (=) com "Nenhum evento encontrado com esses filtros.".
    mensagemVazia.textContent = "Nenhum evento encontrado com esses filtros.";
    // Atualiza mensagemVazia.hidden (=) com true.
    mensagemVazia.hidden = true;

    // Insere a mensagem logo depois do container de eventos
    // Nesta etapa, chama container.insertAdjacentElement com "afterend", mensagemVazia.
    container.insertAdjacentElement("afterend", mensagemVazia);

    // Função responsável por filtrar e organizar os eventos nas páginas
    // Define filtrar; recebe nenhum parâmetro e executa as etapas abaixo.
    function filtrar() {

        // Obtém os valores digitados ou selecionados nos filtros
        // Define termo: chama normalizar com pesquisa.value
        const termo = normalizar(pesquisa.value);
        // Define tagSelecionada: filtroTag.value
        const tagSelecionada = filtroTag.value;
        // Define dataSelecionada: filtroData.value
        const dataSelecionada = filtroData.value;
        // Define localSelecionado: filtroLocal.value
        const localSelecionado = filtroLocal.value;

        // Obtém todos os cartões de eventos
        // Define cartoes: chama obterCartoes
        const cartoes = obterCartoes();

        // Separa somente os eventos que correspondem aos filtros
        // Define encontrados: seleciona itens que satisfazem o filtro com (cartao) => { const tags = JSON.parse(cartao.dataset.tags || "[]").map(normalizar); return (!termo || normaliz
        const encontrados = cartoes.filter((cartao) => {
            // Define tags: converte texto JSON em dados JavaScript com normalizar
            const tags = JSON.parse(cartao.dataset.tags || "[]").map(normalizar);

            // Encerra a função e devolve o resultado de avalia (!termo || normalizar(cartao.dataset.searchText).includes(termo)) && (!tagSelecionada || tags.includes(tagSelecionada)) && (!.
            return (!termo || normalizar(cartao.dataset.searchText).includes(termo))
                && (!tagSelecionada || tags.includes(tagSelecionada))
                && (!dataSelecionada || obterChaveData(cartao.dataset.date) === dataSelecionada)
                && (!localSelecionado || normalizar(cartao.dataset.location) === localSelecionado);
        });

        // Calcula a quantidade total de páginas
        // Define totalPaginas: chama Math.ceil com encontrados.length / eventosPorPagina
        const totalPaginas = Math.ceil(encontrados.length / eventosPorPagina);

        // Evita permanecer em uma página que deixou de existir
        // Verifica paginaAtual >= totalPaginas && paginaAtual > 0; executa este ramo somente se a condição for verdadeira.
        if (paginaAtual >= totalPaginas && paginaAtual > 0) {
            // Atualiza paginaAtual (=) com avalia totalPaginas - 1.
            paginaAtual = totalPaginas - 1;
        }

        // Calcula a posição inicial e final dos eventos da página atual
        // Define inicio: avalia paginaAtual * eventosPorPagina
        const inicio = paginaAtual * eventosPorPagina;
        // Define fim: avalia inicio + eventosPorPagina
        const fim = inicio + eventosPorPagina;

        // Esconde todos os cartões antes de mostrar os eventos da página atual
        // Nesta etapa, percorre os itens da lista com (cartao) => { cartao.style.display = "none"; }.
        cartoes.forEach((cartao) => {
            // Atualiza cartao.style.display (=) com "none".
            cartao.style.display = "none";
        });

        // Exibe somente os seis eventos correspondentes à página atual
        // Nesta etapa, percorre os itens da lista com (cartao) => { cartao.style.display = ""; }.
        encontrados.slice(inicio, fim).forEach((cartao) => {
            // Atualiza cartao.style.display (=) com "".
            cartao.style.display = "";
        });

        // Atualiza a quantidade de eventos exibidos
        // Atualiza quantidadeResultados.textContent (=) com `Exibindo ${Math.min(eventosPorPagina, encontrados.length - inicio)} de ${encontrados.length} eventos`.
        quantidadeResultados.textContent =
            `Exibindo ${Math.min(eventosPorPagina, encontrados.length - inicio)} de ${encontrados.length} eventos`;

        // Esconde o botão Anterior quando estiver na primeira página
        // Atualiza anterior.hidden (=) com avalia paginaAtual === 0.
        anterior.hidden = paginaAtual === 0;
        // Atualiza anterior.disabled (=) com avalia paginaAtual === 0.
        anterior.disabled = paginaAtual === 0;

        // Esconde o botão Ver mais quando chegar à última página
        // Atualiza verMais.hidden (=) com avalia paginaAtual >= totalPaginas - 1 || encontrados.length === 0.
        verMais.hidden = paginaAtual >= totalPaginas - 1 || encontrados.length === 0;

        // Mostra a mensagem quando nenhum evento for encontrado
        // Atualiza mensagemVazia.hidden (=) com avalia encontrados.length > 0.
        mensagemVazia.hidden = encontrados.length > 0;
    }

    // Prepara os filtros e exibe a primeira página de eventos
    // Define cartoes: chama obterCartoes
    const cartoes = obterCartoes();
    // Nesta etapa, chama prepararFiltros com cartoes.
    prepararFiltros(cartoes);
    // Nesta etapa, chama filtrar.
    filtrar();

    // Avança para a próxima página ao clicar em Ver mais
    // Nesta etapa, registra uma reação ao evento com "click", () => { paginaAtual++; filtrar(); }.
    verMais.addEventListener("click", () => {
        // Nesta etapa, paginaAtual++.
        paginaAtual++;
        // Nesta etapa, chama filtrar.
        filtrar();
    });

    // Volta para a página anterior ao clicar em Anterior
    // Nesta etapa, registra uma reação ao evento com "click", () => { if (paginaAtual > 0) { paginaAtual--; filtrar(); } }.
    anterior.addEventListener("click", () => {
        // Verifica paginaAtual > 0; executa este ramo somente se a condição for verdadeira.
        if (paginaAtual > 0) {
            // Nesta etapa, paginaAtual--.
            paginaAtual--;
            // Nesta etapa, chama filtrar.
            filtrar();
        }
    });

    // Volta para a primeira página sempre que um filtro for alterado
    // Define reiniciar: define uma função executada quando chamada
    const reiniciar = () => {
        // Atualiza paginaAtual (=) com 0.
        paginaAtual = 0;
        // Nesta etapa, chama filtrar.
        filtrar();
    };

    // Atualiza os resultados conforme a pesquisa é realizada
    // Nesta etapa, registra uma reação ao evento com "input", reiniciar.
    pesquisa.addEventListener("input", reiniciar);
    // Nesta etapa, registra uma reação ao evento com "search", reiniciar.
    pesquisa.addEventListener("search", reiniciar);

    // Atualiza os resultados quando uma tag, data ou localidade é selecionada
    // Nesta etapa, registra uma reação ao evento com "change", reiniciar.
    filtroTag.addEventListener("change", reiniciar);
    // Nesta etapa, registra uma reação ao evento com "change", reiniciar.
    filtroData.addEventListener("change", reiniciar);
    // Nesta etapa, registra uma reação ao evento com "change", reiniciar.
    filtroLocal.addEventListener("change", reiniciar);
});
