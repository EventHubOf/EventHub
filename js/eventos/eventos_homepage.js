// Pesquisa de eventos da home-page.html
// (mesma lógica do home_pagina_inicial.html, adaptada para a barra que já existe na página)
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { // 1. Seleção dos elementos const campoPesquisa = document.getElementById("pesquis.
document.addEventListener("DOMContentLoaded", () => {

    // 1. Seleção dos elementos
    // Define campoPesquisa: localiza elemento(s) no HTML com "pesquisa-eventos"
    const campoPesquisa = document.getElementById("pesquisa-eventos");
    // Define container: localiza elemento(s) no HTML com ".eventos-container"
    const container = document.querySelector(".eventos-container");
    // Define tituloSecao: localiza elemento(s) no HTML com ".titulo-eventos p"
    const tituloSecao = document.querySelector(".titulo-eventos p");

    // Verifica !campoPesquisa || !container || !tituloSecao; executa este ramo somente se a condição for verdadeira.
    if (!campoPesquisa || !container || !tituloSecao) return;

    // Define tituloOriginal: tituloSecao.textContent
    const tituloOriginal = tituloSecao.textContent; // "Principais eventos"

    // 2. Mensagem de "nenhum evento encontrado" (criada aqui, não precisa mexer no HTML)
    // Define semResultados: chama document.createElement com "div"
    const semResultados = document.createElement("div");
    // Atualiza semResultados.style.cssText (=) com "display: none; text-align: center; padding: 40px 20px; color: #64748b;".
    semResultados.style.cssText =
        "display: none; text-align: center; padding: 40px 20px; color: #64748b;";
    // Atualiza semResultados.innerHTML (=) com ` <h3 style="font-family: 'Poppins', sans-serif; font-size: 20px; margin-bottom: 8px;"> Nenhum evento encontrado </h3> <p sty.
    semResultados.innerHTML = `
        <h3 style="font-family: 'Poppins', sans-serif; font-size: 20px; margin-bottom: 8px;">
            Nenhum evento encontrado
        </h3>
        <p style="font-size: 14px;">Tente pesquisar por outro termo, como "música" ou "SP".</p>
    `;
    // Nesta etapa, chama container.insertAdjacentElement com "afterend", semResultados.
    container.insertAdjacentElement("afterend", semResultados);

    // 3. Deixa o texto sem acento, minúsculo e com espaços simples
    //    (assim "musica" também encontra "Música")
    // Define normalizar; recebe texto e executa as etapas abaixo.
    function normalizar(texto) {
        // Encerra a função e devolve o resultado de remove espaços nas extremidades.
        return texto
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, " ")
            .toLowerCase()
            .trim();
    }

    // Texto pesquisável do card: título, categoria/local e data (sem o texto do botão)
    // Define textoDoCard; recebe card e executa as etapas abaixo.
    function textoDoCard(card) {
        // Encerra a função e devolve o resultado de localiza elemento(s) no HTML com " ".
        return Array.from(card.querySelectorAll("h1, p"))
            .map((el) => el.textContent)
            .join(" ");
    }

    // 4. Filtra os cards pelo título, categoria, local e data (tudo que aparece no card)
    // Define filtrarEventos; recebe nenhum parâmetro e executa as etapas abaixo.
    function filtrarEventos() {
        // Define termoOriginal: remove espaços nas extremidades
        const termoOriginal = campoPesquisa.value.trim();
        // Define termo: chama normalizar com termoOriginal
        const termo = normalizar(termoOriginal);
        // Define encontrados: 0
        let encontrados = 0;

        // Define cards: localiza elemento(s) no HTML com ".event-card"
        const cards = container.querySelectorAll(".event-card");
        // Nesta etapa, percorre os itens da lista com (card) => { const corresponde = normalizar(textoDoCard(card)).includes(termo); card.style.display = correspond.
        cards.forEach((card) => {
            // Define corresponde: chama normalizar(textoDoCard(card)).includes com termo
            const corresponde = normalizar(textoDoCard(card)).includes(termo);
            // Atualiza card.style.display (=) com corresponde ? "" : "none".
            card.style.display = corresponde ? "" : "none";
            // Verifica corresponde; executa este ramo somente se a condição for verdadeira.
            if (corresponde) encontrados++;
        });

        // Com poucos resultados, alinha os cards à esquerda em vez de espalhar nas pontas
        // Atualiza container.style.justifyContent (=) com termo ? "flex-start" : "".
        container.style.justifyContent = termo ? "flex-start" : "";

        // Atualiza semResultados.style.display (=) com (encontrados === 0) ? "block" : "none".
        semResultados.style.display = (encontrados === 0) ? "block" : "none";

        // Verifica termo === ""; executa este ramo somente se a condição for verdadeira.
        if (termo === "") {
            // Atualiza tituloSecao.textContent (=) com tituloOriginal.
            tituloSecao.textContent = tituloOriginal;
        } else if (encontrados === 0) {
            // Atualiza tituloSecao.textContent (=) com "Resultados da busca".
            tituloSecao.textContent = "Resultados da busca";
        } else {
            // Atualiza tituloSecao.textContent (=) com `Resultados para "${termoOriginal}"`.
            tituloSecao.textContent = `Resultados para "${termoOriginal}"`;
        }
    }

    // 5. Eventos: ao digitar, ao apertar Enter e ao clicar no "X" do campo de busca
    // Nesta etapa, registra uma reação ao evento com "input", filtrarEventos.
    campoPesquisa.addEventListener("input", filtrarEventos);
    // Nesta etapa, registra uma reação ao evento com "search", filtrarEventos.
    campoPesquisa.addEventListener("search", filtrarEventos);
    // Nesta etapa, chama new MutationObserver(filtrarEventos).observe com container, { childList: true }.
    new MutationObserver(filtrarEventos).observe(container, { childList: true });
    // Nesta etapa, registra uma reação ao evento com "keydown", (event) => { if (event.key === "Enter") filtrarEventos(); }.
    campoPesquisa.addEventListener("keydown", (event) => {
        // Verifica event.key === "Enter"; executa este ramo somente se a condição for verdadeira.
        if (event.key === "Enter") filtrarEventos();
    });
});