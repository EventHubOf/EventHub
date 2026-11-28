// QR Code e validação de entrada dos ingressos.
// Carregue DEPOIS de qrcode.js, compras_anteriores.js e armazenamento_eventos.js.
//
// Regra: o QR Code contém EXATAMENTE o texto do "Código de entrada" mostrado no ingresso.
// Cada ingresso tem um código próprio:
//   - compra de 1 ingresso  -> o código da compra (ex.: EVT-2026-000001)
//   - compra de N ingressos -> código da compra + número (ex.: EVT-2026-000002-01, -02 ...)

// Lista os ingressos individuais de uma compra, cada um com seu código único.
// Define codigosDosIngressos; recebe compra e executa as etapas abaixo.
function codigosDosIngressos(compra) {
    // Define total: chama Math.max com 1, Number(compra.quantidade) || 1
    const total = Math.max(1, Number(compra.quantidade) || 1);
    // Define lista: monta uma lista com 0 item(ns)
    const lista = [];
    // Repete o bloco: inicialização let n = 1, condição n <= total e atualização n++.
    for (let n = 1; n <= total; n++) {
        // Nesta etapa, acrescenta um item à lista com { numero: n, total: total, codigo: total === 1 ? compra.codigo : compra.codigo + '-' + String(n).padStart(2, '.
        lista.push({
            numero: n,
            total: total,
            codigo: total === 1 ? compra.codigo : compra.codigo + '-' + String(n).padStart(2, '0')
        });
    }
    // Encerra a função e devolve o resultado de lista.
    return lista;
}

// Desenha o QR Code do texto dentro de um <canvas>.
// Define desenharQRCode; recebe canvas, texto e executa as etapas abaixo.
function desenharQRCode(canvas, texto) {
    // Define qr: null
    let qr = null;
    // Repete o bloco: inicialização let tipo = 2, condição tipo <= 12 && !qr e atualização tipo++.
    for (let tipo = 2; tipo <= 12 && !qr; tipo++) {
        // Executa a operação protegida para tratar possíveis exceções.
        try {
            // Define tentativa: new QRCodeEventHub(tipo, 0)
            const tentativa = new QRCodeEventHub(tipo, 0); // nível M de correção de erro
            // Nesta etapa, chama tentativa.addData com texto.
            tentativa.addData(texto);
            // Nesta etapa, chama tentativa.make.
            tentativa.make();
            // Atualiza qr (=) com tentativa.
            qr = tentativa;
        } catch (erro) { /* texto grande demais para este tamanho: tenta o próximo */ }
    }
    // Verifica !qr; executa este ramo somente se a condição for verdadeira.
    if (!qr) return false;
    // Define n: chama qr.getModuleCount
    const n = qr.getModuleCount();
    // Define tamanho: chama Math.floor com canvas.width / (n + 8)
    const tamanho = Math.floor(canvas.width / (n + 8)); // 4 módulos de margem de cada lado
    // Define margem: chama Math.floor com (canvas.width - n * tamanho) / 2
    const margem = Math.floor((canvas.width - n * tamanho) / 2);
    // Define ctx: chama canvas.getContext com '2d'
    const ctx = canvas.getContext('2d');
    // Atualiza ctx.fillStyle (=) com '#fff'.
    ctx.fillStyle = '#fff';
    // Nesta etapa, chama ctx.fillRect com 0, 0, canvas.width, canvas.height.
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Atualiza ctx.fillStyle (=) com '#000'.
    ctx.fillStyle = '#000';
    // Repete o bloco: inicialização let linha = 0, condição linha < n e atualização linha++.
    for (let linha = 0; linha < n; linha++) {
        // Repete o bloco: inicialização let coluna = 0, condição coluna < n e atualização coluna++.
        for (let coluna = 0; coluna < n; coluna++) {
            // Verifica qr.isDark(linha, coluna); executa este ramo somente se a condição for verdadeira.
            if (qr.isDark(linha, coluna)) {
                // Nesta etapa, chama ctx.fillRect com margem + coluna * tamanho, margem + linha * tamanho, tamanho, tamanho.
                ctx.fillRect(margem + coluna * tamanho, margem + linha * tamanho, tamanho, tamanho);
            }
        }
    }
    // Encerra a função e devolve o resultado de true.
    return true;
}

// Procura um ingresso pelo código lido (digitado ou vindo do QR).
// Define localizarIngresso; recebe texto e executa as etapas abaixo.
function localizarIngresso(texto) {
    // Define lido: chama String(texto || '').trim().toUpperCase
    const lido = String(texto || '').trim().toUpperCase();
    // Verifica !lido; executa este ramo somente se a condição for verdadeira.
    if (!lido) return null;
    // Percorre obterCompras() usando const compra em cada iteração.
    for (const compra of obterCompras()) {
        // Percorre codigosDosIngressos(compra) usando const item em cada iteração.
        for (const item of codigosDosIngressos(compra)) {
            // Verifica String(item.codigo).toUpperCase() === lido; executa este ramo somente se a condição for verdadeira.
            if (String(item.codigo).toUpperCase() === lido) return { compra: compra, item: item };
        }
    }
    // Encerra a função e devolve o resultado de null.
    return null;
}

// Define ingressoUtilizado; recebe compra, codigo e executa as etapas abaixo.
function ingressoUtilizado(compra, codigo) {
    // Encerra a função e devolve o resultado de avalia Array.isArray(compra.utilizados) && compra.utilizados.includes(codigo).
    return Array.isArray(compra.utilizados) && compra.utilizados.includes(codigo);
}

// Valida a entrada: confere o código, confere se o evento é da empresa e marca como utilizado
// (um mesmo ingresso não entra duas vezes). Retorna { ok, motivo, compra, item, evento }.
// Define validarEntrada; recebe texto, empresaId e executa as etapas abaixo.
async function validarEntrada(texto, empresaId) {
    // Define achado: chama localizarIngresso com texto
    const achado = localizarIngresso(texto);
    // Verifica !achado; executa este ramo somente se a condição for verdadeira.
    if (!achado) return { ok: false, motivo: 'Código não encontrado. Ingresso inválido.' };
    // Define { compra, item }: achado
    const { compra, item } = achado;
    // Define evento: busca o primeiro item correspondente com (e) => String(e.id) === String(compra.eventoId)
    const evento = obterEventos().find((e) => String(e.id) === String(compra.eventoId));
    // Define base: monta um objeto com compra, item, evento
    const base = { compra: compra, item: item, evento: evento };

    // Verifica !evento; executa este ramo somente se a condição for verdadeira.
    if (!evento) return { ...base, ok: false, motivo: 'O evento deste ingresso não existe mais.' };
    // Verifica empresaId != null && String(evento.organizador?.empresaId) !== String(empresaId); executa este ramo somente se a condição for verdadeira.
    if (empresaId != null && String(evento.organizador?.empresaId) !== String(empresaId)) {
        // Encerra a função e devolve o resultado de monta um objeto com ok, motivo.
        return { ...base, ok: false, motivo: 'Este ingresso é de um evento de outra empresa.' };
    }
    // Verifica ingressoUtilizado(compra, item.codigo); executa este ramo somente se a condição for verdadeira.
    if (ingressoUtilizado(compra, item.codigo)) {
        // Encerra a função e devolve o resultado de monta um objeto com ok, motivo.
        return { ...base, ok: false, motivo: 'Ingresso já utilizado. Entrada negada.' };
    }

    // Define lista: chama obterCompras
    const lista = obterCompras();
    // Define alvo: busca o primeiro item correspondente com (c) => c.codigo === compra.codigo
    const alvo = lista.find((c) => c.codigo === compra.codigo);
    // Atualiza alvo.utilizados (=) com chama (alvo.utilizados || []).concat com item.codigo.
    alvo.utilizados = (alvo.utilizados || []).concat(item.codigo);
    // Nesta etapa, persiste dados no armazenamento local com CHAVE_COMPRAS, JSON.stringify(lista).
    localStorage.setItem(CHAVE_COMPRAS, JSON.stringify(lista));
    // Verifica !(await salvar_json(CHAVE_COMPRAS)); executa este ramo somente se a condição for verdadeira.
    if (!(await salvar_json(CHAVE_COMPRAS))) return { ...base, ok: false, motivo: 'Não foi possível registrar a entrada.' };
    // Encerra a função e devolve o resultado de monta um objeto com ok, motivo.
    return { ...base, ok: true, motivo: 'Entrada liberada!' };
}
