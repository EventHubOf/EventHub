// Indicadores calculados a partir das compras do usuário logado.
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", async () => { await dadosProntos; const sessao = exigirSessao("usuario"); if (!sessao) ret.
document.addEventListener("DOMContentLoaded", async () => {
    // Nesta etapa, aguarda o resultado de dadosProntos.
    await dadosProntos;
    // Define sessao: chama exigirSessao com "usuario"
    const sessao = exigirSessao("usuario");
    // Verifica !sessao; executa este ramo somente se a condição for verdadeira.
    if (!sessao) return;
    // Define compras: recupera dados do armazenamento local com c => String(c.clienteId) === String(sessao.id)
    const compras = JSON.parse(localStorage.getItem("eventhub_compras") || "[]")
        .filter(c => String(c.clienteId) === String(sessao.id));
    // Define moeda: define uma função executada quando chamada
    const moeda = valor => valor.toLocaleString("pt-BR", {style: "currency", currency: "BRL"});
    // Atualiza document.getElementById("saudacao").textContent (=) com avalia "Olá, " + obterNomeDaSessao(sessao).
    document.getElementById("saudacao").textContent = "Olá, " + obterNomeDaSessao(sessao);
    // Atualiza document.getElementById("quantidade").textContent (=) com chama compras.reduce com (s, c) => s + Number(c.quantidade || 0), 0.
    document.getElementById("quantidade").textContent = compras.reduce((s, c) => s + Number(c.quantidade || 0), 0);
    // Atualiza document.getElementById("total").textContent (=) com chama moeda com compras.reduce((s, c) => s + Number(c.total || 0), 0).
    document.getElementById("total").textContent = moeda(compras.reduce((s, c) => s + Number(c.total || 0), 0));
    // Atualiza document.getElementById("pedidos").textContent (=) com compras.length.
    document.getElementById("pedidos").textContent = compras.length;
    // Define lista: localiza elemento(s) no HTML com "compras"
    const lista = document.getElementById("compras");
    // Verifica !compras.length; executa este ramo somente se a condição for verdadeira.
    if (!compras.length) lista.textContent = "Nenhuma compra realizada.";
    // Nesta etapa, percorre os itens da lista com c => { const item = document.createElement("li"); // Separa as informações da compra sem inserir HTML vindo do.
    compras.sort((a, b) => new Date(b.dataCompra) - new Date(a.dataCompra)).slice(0, 5).forEach(c => {
        // Define item: chama document.createElement com "li"
        const item = document.createElement("li");
        // Separa as informações da compra sem inserir HTML vindo do cadastro.
        // Define info: chama document.createElement com "div"
        const info = document.createElement("div");
        // Define titulo: chama document.createElement com "strong"
        const titulo = document.createElement("strong");
        // Atualiza titulo.textContent (=) com c.eventoNome.
        titulo.textContent = c.eventoNome;
        // Define detalhes: chama document.createElement com "span"
        const detalhes = document.createElement("span");
        // Define data: new Date(c.dataCompra)
        const data = new Date(c.dataCompra);
        // Atualiza detalhes.textContent (=) com `${c.quantidade} ingresso(s) · ${c.tipo || "Ingresso"} · ${isNaN(data) ? "Data indisponível" : data.toLocaleDateString("pt-BR.
        detalhes.textContent = `${c.quantidade} ingresso(s) · ${c.tipo || "Ingresso"} · ${isNaN(data) ? "Data indisponível" : data.toLocaleDateString("pt-BR")}`;
        // Nesta etapa, chama info.append com titulo, detalhes.
        info.append(titulo, detalhes);
        // Define valor: chama document.createElement com "strong"
        const valor = document.createElement("strong");
        // Atualiza valor.className (=) com "valor-compra".
        valor.className = "valor-compra";
        // Atualiza valor.textContent (=) com chama moeda com Number(c.total || 0).
        valor.textContent = moeda(Number(c.total || 0));
        // Nesta etapa, chama item.append com info, valor.
        item.append(info, valor);
        // Nesta etapa, chama lista.appendChild com item.
        lista.appendChild(item);
    });
});
