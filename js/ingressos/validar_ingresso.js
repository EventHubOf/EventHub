// Página "Validar entrada": só empresas. Confere o código (digitado ou lido do QR) e libera a entrada.
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { const sessao = exigirSessao("empresa", "../login/login.html"); if (!sessao) return.
document.addEventListener("DOMContentLoaded", () => {
    // Define sessao: chama exigirSessao com "empresa", "../login/login.html"
    const sessao = exigirSessao("empresa", "../login/login.html");
    // Verifica !sessao; executa este ramo somente se a condição for verdadeira.
    if (!sessao) return;

    // Define form: localiza elemento(s) no HTML com "form-validar"
    const form = document.getElementById("form-validar");
    // Define campo: localiza elemento(s) no HTML com "codigo-entrada"
    const campo = document.getElementById("codigo-entrada");
    // Define resultado: localiza elemento(s) no HTML com "resultado-validacao"
    const resultado = document.getElementById("resultado-validacao");
    // Define botaoCamera: localiza elemento(s) no HTML com "botao-camera"
    const botaoCamera = document.getElementById("botao-camera");
    // Define video: localiza elemento(s) no HTML com "video-camera"
    const video = document.getElementById("video-camera");
    // Define stream: null
    let stream = null;
    // Define timer: null
    let timer = null;

    // Define mostrar; recebe r e executa as etapas abaixo.
    function mostrar(r) {
        // Atualiza resultado.hidden (=) com false.
        resultado.hidden = false;
        // Atualiza resultado.className (=) com avalia "validador-resultado " + (r.ok ? "ok" : "erro").
        resultado.className = "validador-resultado " + (r.ok ? "ok" : "erro");
        // Nesta etapa, chama resultado.replaceChildren.
        resultado.replaceChildren();
        // Define titulo: chama document.createElement com "h2"
        const titulo = document.createElement("h2");
        // Atualiza titulo.textContent (=) com avalia (r.ok ? "✔ " : "✖ ") + r.motivo.
        titulo.textContent = (r.ok ? "✔ " : "✖ ") + r.motivo;
        // Nesta etapa, chama resultado.appendChild com titulo.
        resultado.appendChild(titulo);
        // Verifica r.compra && r.item; executa este ramo somente se a condição for verdadeira.
        if (r.compra && r.item) {
            // Nesta etapa, chama [ r.compra.eventoNome, r.compra.tipo + (r.item.total > 1 ? " · Ingresso " + r.item.numero + " de " + r.item.total : ""), "Cód com (texto) => { const p = document.createElement("p"); p.textContent = texto; resultado.appendChild(p); }.
            [
                r.compra.eventoNome,
                r.compra.tipo + (r.item.total > 1 ? " · Ingresso " + r.item.numero + " de " + r.item.total : ""),
                "Código: " + r.item.codigo
            ].forEach((texto) => {
                // Define p: chama document.createElement com "p"
                const p = document.createElement("p");
                // Atualiza p.textContent (=) com texto.
                p.textContent = texto;
                // Nesta etapa, chama resultado.appendChild com p.
                resultado.appendChild(p);
            });
        }
    }

    // Define validar; recebe texto e executa as etapas abaixo.
    async function validar(texto) {
        // Nesta etapa, chama mostrar com await validarEntrada(texto, sessao.id).
        mostrar(await validarEntrada(texto, sessao.id));
    }

    // Nesta etapa, registra uma reação ao evento com "submit", (e) => { e.preventDefault(); validar(campo.value); }.
    form.addEventListener("submit", (e) => {
        // Nesta etapa, impede a ação padrão do navegador.
        e.preventDefault();
        // Nesta etapa, chama validar com campo.value.
        validar(campo.value);
    });

    // Leitura por câmera (só em navegadores com BarcodeDetector, como Chrome/Edge; exige localhost ou https)
    // Define pararCamera; recebe nenhum parâmetro e executa as etapas abaixo.
    function pararCamera() {
        // Nesta etapa, chama clearInterval com timer.
        clearInterval(timer);
        // Verifica stream; executa este ramo somente se a condição for verdadeira.
        if (stream) stream.getTracks().forEach((t) => t.stop());
        // Atualiza stream (=) com null.
        stream = null;
        // Atualiza video.hidden (=) com true.
        video.hidden = true;
        // Atualiza botaoCamera.textContent (=) com "Ler QR Code com a câmera".
        botaoCamera.textContent = "Ler QR Code com a câmera";
    }

    // Verifica "BarcodeDetector" in window && navigator.mediaDevices?.getUserMedia; executa este ramo somente se a condição for verdadeira.
    if ("BarcodeDetector" in window && navigator.mediaDevices?.getUserMedia) {
        // Atualiza botaoCamera.hidden (=) com false.
        botaoCamera.hidden = false;
        // Nesta etapa, registra uma reação ao evento com "click", async () => { if (stream) return pararCamera(); try { const detector = new BarcodeDetector({ formats:.
        botaoCamera.addEventListener("click", async () => {
            // Verifica stream; executa este ramo somente se a condição for verdadeira.
            if (stream) return pararCamera();
            // Executa a operação protegida para tratar possíveis exceções.
            try {
                // Define detector: new BarcodeDetector({ formats: ["qr_code"] })
                const detector = new BarcodeDetector({ formats: ["qr_code"] });
                // Atualiza stream (=) com aguarda o resultado de chama navigator.mediaDevices.getUserMedia com { video: { facingMode: "environment" } }.
                stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
                // Atualiza video.srcObject (=) com stream.
                video.srcObject = stream;
                // Atualiza video.hidden (=) com false.
                video.hidden = false;
                // Nesta etapa, aguarda o resultado de chama video.play.
                await video.play();
                // Atualiza botaoCamera.textContent (=) com "Parar câmera".
                botaoCamera.textContent = "Parar câmera";
                // Atualiza timer (=) com chama setInterval com async () => { try { const codigos = await detector.detect(video); if (codigos.length) { const lido = codigos[0.
                timer = setInterval(async () => {
                    // Executa a operação protegida para tratar possíveis exceções.
                    try {
                        // Define codigos: aguarda o resultado de chama detector.detect com video
                        const codigos = await detector.detect(video);
                        // Verifica codigos.length; executa este ramo somente se a condição for verdadeira.
                        if (codigos.length) {
                            // Define lido: codigos[0].rawValue
                            const lido = codigos[0].rawValue;
                            // Nesta etapa, chama pararCamera.
                            pararCamera();
                            // Atualiza campo.value (=) com lido.
                            campo.value = lido;
                            // Nesta etapa, chama validar com lido.
                            validar(lido);
                        }
                    } catch (erro) { /* quadro sem QR: segue lendo */ }
                }, 400);
            } catch (erro) {
                // Nesta etapa, chama pararCamera.
                pararCamera();
                // Nesta etapa, chama alert com "Não foi possível usar a câmera. Digite o código manualmente.".
                alert("Não foi possível usar a câmera. Digite o código manualmente.");
            }
        });
    }
});
