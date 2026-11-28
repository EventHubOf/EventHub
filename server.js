// Servidor local do EventHub (sem dependências). Uso:  node server.js   e abra http://localhost:3000
// Serve o site e grava automaticamente as alterações nos arquivos da pasta json/.
// Define http: carrega um módulo com "http"
const http = require("http");
// Define fs: carrega um módulo com "fs"
const fs = require("fs");
// Define path: carrega um módulo com "path"
const path = require("path");

// Define PORTA: avalia process.env.PORT || 3000
const PORTA = process.env.PORT || 3000;
// Define RAIZ: __dirname
const RAIZ = __dirname;
// Define JSONS: monta uma lista com 4 item(ns)
const JSONS = ["cadastro-usuario.json", "cadastro-empresa.json", "eventos.json", "compras.json"];
// Define TIPOS: monta um objeto com ".html", ".css", ".js", ".json", ".png", ".jpg", ".jpeg", ".gif", ".svg", ".ico", ".webp"
const TIPOS = {
    ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
    ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif",
    ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webp": "image/webp"
};

// Nesta etapa, chama http.createServer((req, res) => { const url = new URL(req.url, "http://localhost"); const caminho = decodeURIComponent(url.pa com PORTA, () => console.log("EventHub rodando em http://localhost:" + PORTA + " (alterações gravam em json/)").
http.createServer((req, res) => {
    // Define url: new URL(req.url, "http://localhost")
    const url = new URL(req.url, "http://localhost");
    // Define caminho: chama decodeURIComponent com url.pathname
    const caminho = decodeURIComponent(url.pathname);

    // Verifica req.method === "GET" && caminho === "/api/ping"; executa este ramo somente se a condição for verdadeira.
    if (req.method === "GET" && caminho === "/api/ping") {
        // Nesta etapa, define o status e os cabeçalhos HTTP com 200, { "Content-Type": "text/plain", "Cache-Control": "no-store" }.
        res.writeHead(200, { "Content-Type": "text/plain", "Cache-Control": "no-store" });
        // Encerra a função e devolve o resultado de finaliza a resposta com "eventhub".
        return res.end("eventhub");
    }

    // Verifica req.method === "POST" && caminho.startsWith("/api/json/"); executa este ramo somente se a condição for verdadeira.
    if (req.method === "POST" && caminho.startsWith("/api/json/")) {
        // Define nome: chama caminho.slice com "/api/json/".length
        const nome = caminho.slice("/api/json/".length);
        // Verifica !JSONS.includes(nome); executa este ramo somente se a condição for verdadeira.
        if (!JSONS.includes(nome)) { res.writeHead(404); return res.end("Arquivo não permitido"); }
        // Define corpo: ""
        let corpo = "";
        // Nesta etapa, chama req.on com "data", (parte) => { corpo += parte; if (corpo.length > 20e6) req.destroy(); }.
        req.on("data", (parte) => { corpo += parte; if (corpo.length > 20e6) req.destroy(); });
        // Nesta etapa, chama req.on com "end", () => { try { const dados = JSON.parse(corpo); if (!Array.isArray(dados)) throw new Error("O JSON preci.
        req.on("end", () => {
            // Executa a operação protegida para tratar possíveis exceções.
            try {
                // Define dados: converte texto JSON em dados JavaScript com corpo
                const dados = JSON.parse(corpo);
                // Verifica !Array.isArray(dados); executa este ramo somente se a condição for verdadeira.
                if (!Array.isArray(dados)) throw new Error("O JSON precisa ser uma lista");
                // Nesta etapa, chama fs.writeFileSync com path.join(RAIZ, "json", nome), JSON.stringify(dados, null, 4), "utf8".
                fs.writeFileSync(path.join(RAIZ, "json", nome), JSON.stringify(dados, null, 4), "utf8");
                // Nesta etapa, define o status e os cabeçalhos HTTP com 200.
                res.writeHead(200); res.end("ok");
            } catch (erro) { res.writeHead(400); res.end(erro.message); }
        });
        // Encerra a função sem devolver um valor.
        return;
    }

    // Verifica req.method !== "GET" && req.method !== "HEAD"; executa este ramo somente se a condição for verdadeira.
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
    // Define arquivo: chama path.join com RAIZ, caminho === "/" ? "index.html" : caminho
    let arquivo = path.join(RAIZ, caminho === "/" ? "index.html" : caminho);
    // Verifica !arquivo.startsWith(RAIZ); executa este ramo somente se a condição for verdadeira.
    if (!arquivo.startsWith(RAIZ)) { res.writeHead(403); return res.end(); }
    // Verifica fs.existsSync(arquivo) && fs.statSync(arquivo).isDirectory(); executa este ramo somente se a condição for verdadeira.
    if (fs.existsSync(arquivo) && fs.statSync(arquivo).isDirectory()) arquivo = path.join(arquivo, "index.html");
    // Nesta etapa, chama fs.readFile com arquivo, (erro, conteudo) => { if (erro) { res.writeHead(404); return res.end("Não encontrado"); } res.writeHe.
    fs.readFile(arquivo, (erro, conteudo) => {
        // Verifica erro; executa este ramo somente se a condição for verdadeira.
        if (erro) { res.writeHead(404); return res.end("Não encontrado"); }
        // Nesta etapa, define o status e os cabeçalhos HTTP com 200, { "Content-Type": TIPOS[path.extname(arquivo).toLowerCase()] || "application/octet-stream", "Cache-Contro.
        res.writeHead(200, { "Content-Type": TIPOS[path.extname(arquivo).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
        // Nesta etapa, finaliza a resposta com conteudo.
        res.end(conteudo);
    });
}).listen(PORTA, () => console.log("EventHub rodando em http://localhost:" + PORTA + "  (alterações gravam em json/)"));
