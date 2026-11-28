// ============================================================
// SESSÃO (login) vale só enquanto o navegador estiver aberto.
// Quem abre o site pela URL começa DESLOGADO e precisa fazer o login.
// As chaves de sessão são redirecionadas para o sessionStorage (apagado ao fechar o navegador);
// os cadastros, eventos e compras continuam no localStorage.
// Este bloco precisa ser o PRIMEIRO a rodar em cada página.
// ============================================================
// Nesta etapa, chama (function () { if (window.__sessaoEmSessionStorage) return; window.__sessaoEmSessionStorage = true; const CHAVES_SESSAO = ["u.
(function () {
    // Verifica window.__sessaoEmSessionStorage; executa este ramo somente se a condição for verdadeira.
    if (window.__sessaoEmSessionStorage) return;
    // Atualiza window.__sessaoEmSessionStorage (=) com true.
    window.__sessaoEmSessionStorage = true;
    // Define CHAVES_SESSAO: monta uma lista com 3 item(ns)
    const CHAVES_SESSAO = ["usuarioLogado", "clienteAtivo", "empresaAtiva"];
    // Define original: monta um objeto com getItem, setItem, removeItem
    const original = {
        getItem: Storage.prototype.getItem,
        setItem: Storage.prototype.setItem,
        removeItem: Storage.prototype.removeItem
    };
    // Define destino: define uma função executada quando chamada
    const destino = (armazenamento, chave) =>
        (armazenamento === window.localStorage && CHAVES_SESSAO.includes(chave)) ? window.sessionStorage : armazenamento;
    // Atualiza Storage.prototype.getItem (=) com define uma função executada quando chamada.
    Storage.prototype.getItem = function (chave) { return original.getItem.call(destino(this, chave), chave); };
    // Atualiza Storage.prototype.setItem (=) com define uma função executada quando chamada.
    Storage.prototype.setItem = function (chave, valor) { return original.setItem.call(destino(this, chave), chave, valor); };
    // Atualiza Storage.prototype.removeItem (=) com define uma função executada quando chamada.
    Storage.prototype.removeItem = function (chave) { return original.removeItem.call(destino(this, chave), chave); };
    // Apaga logins antigos que ficaram gravados de forma permanente em versões anteriores.
    // Nesta etapa, percorre os itens da lista com (chave) => original.removeItem.call(window.localStorage, chave).
    CHAVES_SESSAO.forEach((chave) => original.removeItem.call(window.localStorage, chave));
})();

// Sincroniza os arquivos da pasta json/ com o localStorage, sem botão e sem escolher pasta.
//
// SUBIR (json -> localStorage): acontece sozinho ao abrir qualquer página.
//
// GRAVAR (localStorage -> json): acontece sozinho quando o projeto roda com "node server.js".
//   - Com o server.js ligado: o arquivo json/ é a fonte da verdade e cada alteração é gravada nele.
//   - Sem o server.js (Live Server etc.): o navegador não pode escrever em arquivos, então o
//     localStorage guarda as alterações. Se você editar o arquivo .json, a mudança sobe sozinha
//     para o localStorage na próxima vez que abrir a página.

// Define arquivosJSON: monta um objeto com "cadastro-usuario", "cadastro-empresa", eventos, eventhub_compras
const arquivosJSON = {
    "cadastro-usuario": "cadastro-usuario.json",
    "cadastro-empresa": "cadastro-empresa.json",
    eventos: "eventos.json",
    eventhub_compras: "compras.json"
};
// Define raizJSON: new URL("../../json/", document.currentScript.src)
const raizJSON = new URL("../../json/", document.currentScript.src);
// Define copiasJSON: monta um objeto com 
const copiasJSON = {};
// Define filaJSON: chama Promise.resolve
let filaJSON = Promise.resolve();
// Define servidorGravaJSON: false
let servidorGravaJSON = false;

// As fotos dos eventos NÃO ficam no JSON: ficam em css/eventos/imagens_eventos.css (por categoria).
// Define semImagens; recebe item e executa as etapas abaixo.
function semImagens(item) {
    // Verifica item && typeof item === "object" && !Array.isArray(item); executa este ramo somente se a condição for verdadeira.
    if (item && typeof item === "object" && !Array.isArray(item)) {
        // Nesta etapa, delete item.imagem.
        delete item.imagem;
        // Nesta etapa, delete item.eventoImagem.
        delete item.eventoImagem;
    }
    // Encerra a função e devolve o resultado de item.
    return item;
}

// Pequeno "carimbo" do texto do arquivo, para saber se o .json mudou desde a última vez.
// Define carimbo; recebe texto e executa as etapas abaixo.
function carimbo(texto) {
    // Define h: 5381
    let h = 5381;
    // Repete o bloco: inicialização let i = 0, condição i < texto.length e atualização i++.
    for (let i = 0; i < texto.length; i++) h = ((h << 5) + h + texto.charCodeAt(i)) | 0;
    // Encerra a função e devolve o resultado de avalia String(h) + ":" + texto.length.
    return String(h) + ":" + texto.length;
}

// Copia a lista para o localStorage (é isto que "sobe" o JSON).
// Define atualizarCopia; recebe chave, dados e executa as etapas abaixo.
function atualizarCopia(chave, dados) {
    // Verifica !Array.isArray(dados); executa este ramo somente se a condição for verdadeira.
    if (!Array.isArray(dados)) throw new Error("JSON inválido");
    // Atualiza copiasJSON[chave] (=) com serializa dados em texto JSON com dados.flat(Infinity).map(semImagens).
    copiasJSON[chave] = JSON.stringify(dados.flat(Infinity).map(semImagens));
    // Nesta etapa, persiste dados no armazenamento local com chave, copiasJSON[chave].
    localStorage.setItem(chave, copiasJSON[chave]);
}

// O server.js responde a este endereço; Live Server e afins não.
// Define detectarServidor; recebe nenhum parâmetro e executa as etapas abaixo.
function detectarServidor() {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Define pedido: new XMLHttpRequest()
        const pedido = new XMLHttpRequest();
        // Nesta etapa, chama pedido.open com "GET", new URL("/api/ping?v=" + Date.now(), location.origin), false.
        pedido.open("GET", new URL("/api/ping?v=" + Date.now(), location.origin), false);
        // Nesta etapa, chama pedido.send.
        pedido.send();
        // Encerra a função e devolve o resultado de avalia pedido.status === 200 && pedido.responseText.trim() === "eventhub".
        return pedido.status === 200 && pedido.responseText.trim() === "eventhub";
    } catch (erro) { return false; }
}

// Leitura inicial síncrona para os módulos que renderizam imediatamente.
// Atualiza servidorGravaJSON (=) com avalia location.protocol.startsWith("http") && detectarServidor().
servidorGravaJSON = location.protocol.startsWith("http") && detectarServidor();
// Percorre Object.entries(arquivosJSON) usando const [chave, arquivo] em cada iteração.
for (const [chave, arquivo] of Object.entries(arquivosJSON)) {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Define pedido: new XMLHttpRequest()
        const pedido = new XMLHttpRequest();
        // Nesta etapa, chama pedido.open com "GET", new URL(arquivo + "?v=" + Date.now(), raizJSON), false.
        pedido.open("GET", new URL(arquivo + "?v=" + Date.now(), raizJSON), false);
        // Nesta etapa, chama pedido.send.
        pedido.send();
        // Verifica pedido.status !== 200; executa este ramo somente se a condição for verdadeira.
        if (pedido.status !== 200) throw new Error("JSON indisponível");
        // Define marca: chama carimbo com pedido.responseText
        const marca = carimbo(pedido.responseText);
        // Define chaveMarca: avalia "__json_marca_" + chave
        const chaveMarca = "__json_marca_" + chave;
        // Define jaTemLocal: avalia localStorage.getItem(chave) !== null
        const jaTemLocal = localStorage.getItem(chave) !== null;
        // Com servidor: o arquivo sempre vence. Sem servidor: só sobrescreve se o .json mudou
        // (ou se o localStorage ainda está vazio), para não perder o que foi feito no site.
        // Verifica servidorGravaJSON || !jaTemLocal || localStorage.getItem(chaveMarca) !== marca; executa este ramo somente se a condição for verdadeira.
        if (servidorGravaJSON || !jaTemLocal || localStorage.getItem(chaveMarca) !== marca) {
            // Nesta etapa, chama atualizarCopia com chave, JSON.parse(pedido.responseText).
            atualizarCopia(chave, JSON.parse(pedido.responseText));
            // Nesta etapa, persiste dados no armazenamento local com chaveMarca, marca.
            localStorage.setItem(chaveMarca, marca);
        } else {
            // Atualiza copiasJSON[chave] (=) com recupera dados do armazenamento local com chave.
            copiasJSON[chave] = localStorage.getItem(chave);
        }
    } catch (erro) { console.warn(arquivo, erro); }
}

// Mantido porque várias páginas fazem "await dadosProntos".
// Define dadosProntos: chama Promise.resolve
const dadosProntos = Promise.resolve();

// Chamado após cada alteração. Grava no arquivo quando o server.js está ligado.
// Define salvar_json; recebe chave e executa as etapas abaixo.
function salvar_json(chave) {
    // Define dados: recupera dados do armazenamento local com chave
    const dados = localStorage.getItem(chave);
    // Define tarefa: chama filaJSON.then com async () => { if (!servidorGravaJSON) { copiasJSON[chave] = dados; return true; } try { const resposta = await
    const tarefa = filaJSON.then(async () => {
        // Verifica !servidorGravaJSON; executa este ramo somente se a condição for verdadeira.
        if (!servidorGravaJSON) { copiasJSON[chave] = dados; return true; }
        // Executa a operação protegida para tratar possíveis exceções.
        try {
            // Define resposta: aguarda o resultado de realiza uma requisição com "/api/json/" + encodeURIComponent(arquivosJSON[chave]), { method: "POST", headers: { "Content-Type": "applicat
            const resposta = await fetch("/api/json/" + encodeURIComponent(arquivosJSON[chave]), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(JSON.parse(dados))
            });
            // Verifica !resposta.ok; executa este ramo somente se a condição for verdadeira.
            if (!resposta.ok) throw new Error("Servidor respondeu " + resposta.status);
            // Atualiza copiasJSON[chave] (=) com dados.
            copiasJSON[chave] = dados;
            // Encerra a função e devolve o resultado de true.
            return true;
        } catch (erro) {
            // Verifica copiasJSON[chave] !== undefined; executa este ramo somente se a condição for verdadeira.
            if (copiasJSON[chave] !== undefined) localStorage.setItem(chave, copiasJSON[chave]);
            else localStorage.removeItem(chave);
            // Nesta etapa, chama alert com "Não foi possível gravar o JSON. " + erro.message.
            alert("Não foi possível gravar o JSON. " + erro.message);
            // Encerra a função e devolve o resultado de false.
            return false;
        }
    });
    // Atualiza filaJSON (=) com tarefa.
    filaJSON = tarefa;
    // Encerra a função e devolve o resultado de tarefa.
    return tarefa;
}
