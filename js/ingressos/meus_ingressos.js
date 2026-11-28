// Meus ingressos: lista as compras do usuário logado (salvas em json/compras.json)
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { const PAGINA_LOGIN = "../login/login.html"; // Só usuário compra e vê ingressos; e.
document.addEventListener("DOMContentLoaded", () => {
    // Define PAGINA_LOGIN: "../login/login.html"
    const PAGINA_LOGIN = "../login/login.html";

    // Só usuário compra e vê ingressos; empresa vai para o dashboard dela
    // Define sessao: chama obterSessao
    const sessao = obterSessao();
    // Verifica sessao && sessao.tipo === "empresa"; executa este ramo somente se a condição for verdadeira.
    if (sessao && sessao.tipo === "empresa") {
        // Nesta etapa, substitui trechos do texto com "../empresa/dashboard.html".
        window.location.replace("../empresa/dashboard.html");
        // Encerra a função sem devolver um valor.
        return;
    }
    // Verifica !exigirSessao("usuario", PAGINA_LOGIN); executa este ramo somente se a condição for verdadeira.
    if (!exigirSessao("usuario", PAGINA_LOGIN)) return;

    // Define cliente: chama obterClienteAtivo
    const cliente = obterClienteAtivo();
    // Define lista: localiza elemento(s) no HTML com "lista-ingressos"
    const lista = document.getElementById("lista-ingressos");
    // Define resumo: localiza elemento(s) no HTML com "resumo-ingressos"
    const resumo = document.getElementById("resumo-ingressos");
    // Define formatarReais: define uma função executada quando chamada
    const formatarReais = (valor) => "R$ " + Number(valor || 0).toFixed(2).replace(".", ",");

    // Define compras: cliente ? obterComprasDoCliente(cliente.id) : []
    const compras = cliente ? obterComprasDoCliente(cliente.id) : [];
    // Define eventosPorId: new Map( (typeof obterEventos === "function" ? obterEventos() : []).map((e) => [String(e.id), e]) )
    const eventosPorId = new Map(
        (typeof obterEventos === "function" ? obterEventos() : []).map((e) => [String(e.id), e])
    );

    // A saída é tratada pelo cabeçalho compartilhado.

    // Verifica compras.length === 0; executa este ramo somente se a condição for verdadeira.
    if (compras.length === 0) {
        // Atualiza resumo.textContent (=) com "Você ainda não comprou nenhum ingresso.".
        resumo.textContent = "Você ainda não comprou nenhum ingresso.";
        // Define vazio: chama document.createElement com "div"
        const vazio = document.createElement("div");
        // Atualiza vazio.className (=) com "vazio-ingressos".
        vazio.className = "vazio-ingressos";
        // Atualiza vazio.innerHTML (=) com '<p>Quando você comprar, seus ingressos aparecem aqui com o código de entrada.</p><a class="btn-primario" href="../eventos/da.
        vazio.innerHTML = '<p>Quando você comprar, seus ingressos aparecem aqui com o código de entrada.</p><a class="btn-primario" href="../eventos/dashboard.html">Explorar eventos</a>';
        // Nesta etapa, chama lista.appendChild com vazio.
        lista.appendChild(vazio);
        // Encerra a função sem devolver um valor.
        return;
    }

    // Define totalIngressos: chama compras.reduce com (soma, c) => soma + Number(c.quantidade || 0), 0
    const totalIngressos = compras.reduce((soma, c) => soma + Number(c.quantidade || 0), 0);
    // Atualiza resumo.textContent (=) com `${compras.length} compra${compras.length === 1 ? "" : "s"} · ${totalIngressos} ingresso${totalIngressos === 1 ? "" : "s"}`.
    resumo.textContent = `${compras.length} compra${compras.length === 1 ? "" : "s"} · ${totalIngressos} ingresso${totalIngressos === 1 ? "" : "s"}`;

    // Define hojeIso: chama new Date().toISOString().slice com 0, 10
    const hojeIso = new Date().toISOString().slice(0, 10);

    // Nesta etapa, percorre os itens da lista com (compra) => { const evento = eventosPorId.get(String(compra.eventoId)); const dataEvento = evento?.informacoes.
    compras.forEach((compra) => {
        // Define evento: chama eventosPorId.get com String(compra.eventoId)
        const evento = eventosPorId.get(String(compra.eventoId));
        // Define dataEvento: avalia evento?.informacoes?.informacoes_data?.data_iso || ""
        const dataEvento = evento?.informacoes?.informacoes_data?.data_iso || "";

        // Um cartão por ingresso: cada um tem código e QR Code próprios.
        // Nesta etapa, percorre os itens da lista com (item) => { const usado = ingressoUtilizado(compra, item.codigo); const cartao = document.createElement("artic.
        codigosDosIngressos(compra).forEach((item) => {
            // Define usado: chama ingressoUtilizado com compra, item.codigo
            const usado = ingressoUtilizado(compra, item.codigo);
            // Define cartao: chama document.createElement com "article"
            const cartao = document.createElement("article");
            // Atualiza cartao.className (=) com avalia "ingresso" + (dataEvento && dataEvento < hojeIso ? " passado" : "") + (usado ? " utilizado" : "").
            cartao.className = "ingresso" + (dataEvento && dataEvento < hojeIso ? " passado" : "") + (usado ? " utilizado" : "");

            // Define imagem: chama document.createElement com "div"
            const imagem = document.createElement("div");
            // Atualiza imagem.className (=) com avalia "ingresso-imagem " + classeFotoEvento(evento?.categoria_principal).
            imagem.className = "ingresso-imagem " + classeFotoEvento(evento?.categoria_principal);

            // Define corpo: chama document.createElement com "div"
            const corpo = document.createElement("div");
            // Atualiza corpo.className (=) com "ingresso-corpo".
            corpo.className = "ingresso-corpo";

            // Define titulo: chama document.createElement com "h3"
            const titulo = document.createElement("h3");
            // Atualiza titulo.textContent (=) com avalia compra.eventoNome || "Evento".
            titulo.textContent = compra.eventoNome || "Evento";
            // Define data: chama document.createElement com "p"
            const data = document.createElement("p");
            // Atualiza data.textContent (=) com avalia compra.eventoData || "".
            data.textContent = compra.eventoData || "";
            // Define local: chama document.createElement com "p"
            const local = document.createElement("p");
            // Atualiza local.textContent (=) com avalia compra.eventoLocal || "".
            local.textContent = compra.eventoLocal || "";
            // Define tipo: chama document.createElement com "p"
            const tipo = document.createElement("p");
            // Atualiza tipo.textContent (=) com avalia `${compra.tipo}` + (item.total > 1 ? ` · Ingresso ${item.numero} de ${item.total}` : "") + ` · ${compra.pagamento}`.
            tipo.textContent = `${compra.tipo}` + (item.total > 1 ? ` · Ingresso ${item.numero} de ${item.total}` : "") + ` · ${compra.pagamento}`;

            // Define qr: chama document.createElement com "div"
            const qr = document.createElement("div");
            // Atualiza qr.className (=) com "ingresso-qr".
            qr.className = "ingresso-qr";
            // Define canvas: chama document.createElement com "canvas"
            const canvas = document.createElement("canvas");
            // Atualiza canvas.width (=) com 200.
            canvas.width = 200;
            // Atualiza canvas.height (=) com 200.
            canvas.height = 200;
            // Nesta etapa, chama canvas.setAttribute com "role", "img".
            canvas.setAttribute("role", "img");
            // Nesta etapa, chama canvas.setAttribute com "aria-label", "QR Code do ingresso " + item.codigo.
            canvas.setAttribute("aria-label", "QR Code do ingresso " + item.codigo);
            // Nesta etapa, chama desenharQRCode com canvas, item.codigo.
            desenharQRCode(canvas, item.codigo);
            // Define dica: chama document.createElement com "small"
            const dica = document.createElement("small");
            // Atualiza dica.textContent (=) com usado ? "Ingresso já utilizado" : "Apresente este QR Code na entrada".
            dica.textContent = usado ? "Ingresso já utilizado" : "Apresente este QR Code na entrada";
            // Nesta etapa, chama qr.append com canvas, dica.
            qr.append(canvas, dica);

            // Define codigo: chama document.createElement com "div"
            const codigo = document.createElement("div");
            // Atualiza codigo.className (=) com "ingresso-codigo".
            codigo.className = "ingresso-codigo";
            // Atualiza codigo.textContent (=) com avalia "Código de entrada: " + item.codigo.
            codigo.textContent = "Código de entrada: " + item.codigo;

            // Define rodape: chama document.createElement com "div"
            const rodape = document.createElement("div");
            // Atualiza rodape.className (=) com "ingresso-rodape".
            rodape.className = "ingresso-rodape";
            // Define total: chama document.createElement com "strong"
            const total = document.createElement("strong");
            // Atualiza total.textContent (=) com chama formatarReais com compra.precoUnitario ?? compra.total.
            total.textContent = formatarReais(compra.precoUnitario ?? compra.total);
            // Nesta etapa, chama rodape.appendChild com total.
            rodape.appendChild(total);
            // Verifica evento; executa este ramo somente se a condição for verdadeira.
            if (evento) {
                // Define ver: chama document.createElement com "a"
                const ver = document.createElement("a");
                // Atualiza ver.href (=) com `compra_ingressos.html?id=${encodeURIComponent(evento.id)}`.
                ver.href = `compra_ingressos.html?id=${encodeURIComponent(evento.id)}`;
                // Atualiza ver.textContent (=) com "Ver evento".
                ver.textContent = "Ver evento";
                // Nesta etapa, chama rodape.appendChild com ver.
                rodape.appendChild(ver);
            }

            // Nesta etapa, chama corpo.append com titulo, data, local, tipo, qr, codigo, rodape.
            corpo.append(titulo, data, local, tipo, qr, codigo, rodape);
            // Nesta etapa, chama cartao.append com imagem, corpo.
            cartao.append(imagem, corpo);
            // Nesta etapa, chama lista.appendChild com cartao.
            lista.appendChild(cartao);
        });
    });

});
