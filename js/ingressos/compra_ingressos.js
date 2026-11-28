// Modal de compra de ingressos, em 3 etapas: ingressos → pagamento → confirmação.
//
// Como usar em qualquer página (precisa de estilos/modal-compra.css e do Font Awesome):
//   abrirCompraModal(
//       { titulo: "Show do Coldplay", data: "12 de Setembro de 2025 - 21:00",
//         imagem: "imagens/foto.png", local: "Nubank Parque - SP", precoBase: 180 },
//       { aoConcluir: function () { /* roda depois do botão "Concluir" */ } }
//   );
// Nesta etapa, chama (function () { // HTML das 3 etapas (indicador, ingressos, pagamento e confirmação) const CORPO_HTML = ` <!-- Indicador de Et.
(function () {

    // HTML das 3 etapas (indicador, ingressos, pagamento e confirmação)
    // Define CORPO_HTML: ` <!-- Indicador de Etapas --> <div class="steps-indicator" id="stepsIndicator"> <div class="step-dot active" id="stepDot1">1
    const CORPO_HTML = `
        <!-- Indicador de Etapas -->
                            <div class="steps-indicator" id="stepsIndicator">
                                <div class="step-dot active" id="stepDot1">1</div>
                                <div class="step-line" id="stepLine1"></div>
                                <div class="step-dot" id="stepDot2">2</div>
                                <div class="step-line" id="stepLine2"></div>
                                <div class="step-dot" id="stepDot3">3</div>
                            </div>

                            <!-- ETAPA 1: Escolha dos Ingressos -->
                            <div id="step1Content">
                                <div class="ticket-event-summary">
                                    <div id="ticketEventImage" class="foto-evento" role="img" aria-label="Evento"></div>
                                    <div class="ticket-event-summary-info">
                                        <h3 id="ticketEventTitle">Show do Coldplay</h3>
                                        <p><i class="far fa-calendar-alt"></i> <span id="ticketEventDate">12 de Setembro de 2025 - 21:00</span></p>
                                        <p><i class="fas fa-map-marker-alt"></i> <span id="ticketEventLocal"></span></p>
                                    </div>
                                </div>

                                <div class="ticket-section-title">
                                    <i class="fas fa-layer-group"></i> Escolha o tipo de ingresso
                                </div>

                                <div class="ticket-types" id="ticketTypes"></div>

                                <div class="ticket-section-title">
                                    <i class="fas fa-sort-numeric-up"></i> Quantidade
                                </div>

                                <div style="display: flex; justify-content: center; margin-bottom: 30px;">
                                    <div class="quantity-selector">
                                        <button class="quantity-btn" id="decreaseQty" data-acao="qty-menos">
                                            <i class="fas fa-minus"></i>
                                        </button>
                                        <span class="quantity-value" id="quantityValue">1</span>
                                        <button class="quantity-btn" id="increaseQty" data-acao="qty-mais">
                                            <i class="fas fa-plus"></i>
                                        </button>
                                    </div>
                                </div>

                                <div class="order-summary">
                                    <h4><i class="fas fa-receipt"></i> Resumo do Pedido</h4>
                                    <div id="orderLines"></div>
                                    <div class="order-line total">
                                        <span>Total</span>
                                        <span id="orderTotal">R$ 180,00</span>
                                    </div>
                                </div>

                                <button class="btn-finalizar" data-acao="ir-pagamento">
                                    <i class="fas fa-arrow-right"></i> Ir para Pagamento
                                </button>
                            </div>

                            <!-- ETAPA 2: Forma de Pagamento -->
                            <div id="step2Content" style="display: none;">
                                <div class="ticket-section-title">
                                    <i class="fas fa-credit-card"></i> Forma de Pagamento
                                </div>

                                <div class="order-summary" style="margin-bottom: 20px;">
                                    <div class="order-line">
                                        <span id="paymentSummaryItems">Inteira x 1</span>
                                        <span id="paymentSummarySubtotal">R$ 180,00</span>
                                    </div>
                                    <div class="order-line total">
                                        <span>Total a pagar</span>
                                        <span id="paymentSummaryTotal">R$ 180,00</span>
                                    </div>
                                </div>

                                <div class="payment-methods">
                                    <div class="payment-method" id="methodPix" data-acao="pagamento" data-metodo="pix">
                                        <div class="payment-method-icon pix">
                                            <i class="fa-brands fa-pix"></i>
                                        </div>
                                        <div class="payment-method-info">
                                            <h4>PIX</h4>
                                            <p>Aprovação imediata</p>
                                        </div>
                                        <div class="payment-method-radio"></div>
                                    </div>

                                    <div class="payment-method" id="methodDebito" data-acao="pagamento" data-metodo="debito">
                                        <div class="payment-method-icon debito">
                                            <i class="fas fa-credit-card"></i>
                                        </div>
                                        <div class="payment-method-info">
                                            <h4>Cartão de Débito</h4>
                                            <p>Débito à vista</p>
                                        </div>
                                        <div class="payment-method-radio"></div>
                                    </div>

                                    <div class="payment-method" id="methodCredito" data-acao="pagamento" data-metodo="credito">
                                        <div class="payment-method-icon credito">
                                            <i class="fas fa-credit-card"></i>
                                        </div>
                                        <div class="payment-method-info">
                                            <h4>Cartão de Crédito</h4>
                                            <p>Parcele em até 12x</p>
                                        </div>
                                        <div class="payment-method-radio"></div>
                                    </div>
                                </div>

                                <!-- Detalhes: PIX -->
                                <div class="payment-details" id="detailsPix">
                                    <div class="pix-box">
                                        <div class="pix-icon">
                                            <i class="fa-brands fa-pix"></i>
                                        </div>
                                        <h4>Pix demonstrativo</h4>
                                        <p>Simulação acadêmica. Não utilize um aplicativo bancário para pagar.</p>
                                        <canvas id="pixQr" width="240" height="240" aria-label="QR Code de demonstração"></canvas>
                                        <p id="pixValor"></p>
                                        <div class="pix-code" id="pixCode"></div>
                                        <button class="btn-copiar-pix" data-acao="copiar-pix">
                                            <i class="fas fa-copy"></i> Copiar código de teste
                                        </button>
                                    </div>
                                </div>

                                <!-- Detalhes: Cartão -->
                                <div class="payment-details" id="detailsCartao">
                                    <div class="card-form">
                                        <div class="form-group">
                                            <label>Número do Cartão</label>
                                            <div class="card-number-group">
                                                <input type="text" id="cardNumber" placeholder="0000 0000 0000 0000" maxlength="19" data-mascara="cartao">
                                                <i class="fas fa-credit-card card-brand" id="cardBrandIcon"></i>
                                            </div>
                                        </div>
                                        <div class="form-group">
                                            <label>Nome do Titular</label>
                                            <input type="text" id="cardName" placeholder="Como está impresso no cartão">
                                        </div>
                                        <div class="form-row">
                                            <div class="form-group">
                                                <label>Validade</label>
                                                <input type="text" id="cardExpiry" placeholder="MM/AA" maxlength="5" data-mascara="validade">
                                            </div>
                                            <div class="form-group">
                                                <label>CVV</label>
                                                <input type="text" id="cardCvv" placeholder="123" maxlength="4" data-mascara="numeros">
                                            </div>
                                        </div>
                                        <div class="form-group" id="installmentsGroup" style="display: none;">
                                            <label>Parcelas</label>
                                            <select id="installments"></select>
                                        </div>
                                        <div class="installments-info" id="installmentsInfo" style="display: none;">
                                            <i class="fas fa-info-circle"></i>
                                            <span>Parcele sua compra em até 12x no cartão de crédito.</span>
                                        </div>
                                    </div>
                                </div>

                                <button class="btn-finalizar" data-acao="finalizar" id="btnConfirmarPagamento">
                                    <i class="fas fa-lock"></i> Confirmar Pagamento
                                </button>
                                <button class="btn-voltar-etapa" data-acao="voltar-ingressos">
                                    <i class="fas fa-arrow-left"></i> Voltar
                                </button>
                            </div>

                            <!-- ETAPA 3: Confirmação -->
                            <div class="ticket-success" id="ticketSuccess">
                                <div class="success-icon">
                                    <i class="fas fa-check"></i>
                                </div>
                                <h3>Compra realizada!</h3>
                                <p>Seu ingresso foi confirmado. Apresente o código abaixo na entrada.</p>

                                <div class="success-details">
                                    <div class="order-line">
                                        <span>Evento</span>
                                        <span id="successEventTitle">Show do Coldplay</span>
                                    </div>
                                    <div class="order-line">
                                        <span>Ingressos</span>
                                        <span id="successItems">Inteira x 1</span>
                                    </div>
                                    <div class="order-line">
                                        <span>Pagamento</span>
                                        <span id="successPayment">PIX</span>
                                    </div>
                                    <div class="order-line total">
                                        <span>Total pago</span>
                                        <span id="successTotal">R$ 180,00</span>
                                    </div>
                                </div>

                                <div class="code" id="ticketCode">EVT-2026-XXXX</div>
                                <button class="btn-finalizar" data-acao="concluir">
                                    <i class="fas fa-check"></i> Concluir
                                </button>
                            </div>
    `;

    // Tipos de ingresso usados só quando o evento não traz a lista "ingressos"
    // (multiplicador de preço sobre o preço base)
    // Define tiposPadrao: monta uma lista com 3 item(ns)
    const tiposPadrao = [
        { nome: "Inteira", descricao: "Ingresso sem desconto", multiplicador: 1.0 },
        { nome: "Meia-Entrada", descricao: "Estudantes e idosos (50% off)", multiplicador: 0.5 },
        { nome: "VIP", descricao: "Acesso à área VIP + open bar", multiplicador: 2.5 }
    ];

    // Define overlay: null
    let overlay = null; // fundo escurecido que cobre a página
    // Define modal: null
    let modal = null;   // a janela de compra
    // Define evento: monta um objeto com id, titulo, data, categoria, local, precoBase, ingressos
    let evento = { id: "", titulo: "", data: "", categoria: "", local: "", precoBase: 0, ingressos: [] };
    // Define tipos: monta uma lista com 0 item(ns)
    let tipos = [];     // lista final de tipos: [{ nome, descricao, preco }]
    // Define tipoSelecionado: 0
    let tipoSelecionado = 0; // posição do tipo escolhido dentro de "tipos"
    // Define quantidade: 1
    let quantidade = 1;
    // Define formaPagamento: ""
    let formaPagamento = "";
    // Define aoConcluir: null
    let aoConcluir = null;
    // Define overflowAnterior: ""
    let overflowAnterior = "";

    // Define el: define uma função executada quando chamada
    const el = (id) => document.getElementById(id);

    // Define formatarReais; recebe valor e executa as etapas abaixo.
    function formatarReais(valor) {
        // Encerra a função e devolve o resultado de avalia "R$ " + valor.toFixed(2).replace(".", ",").
        return "R$ " + valor.toFixed(2).replace(".", ",");
    }

    // =========================================
    // CRIAÇÃO DO MODAL (uma vez só)
    // =========================================
    // Define criar; recebe nenhum parâmetro e executa as etapas abaixo.
    function criar() {
        // Verifica overlay; executa este ramo somente se a condição for verdadeira.
        if (overlay) return;

        // Atualiza overlay (=) com chama document.createElement com "div".
        overlay = document.createElement("div");
        // Atualiza overlay.className (=) com "ticket-modal-overlay".
        overlay.className = "ticket-modal-overlay";
        // Atualiza overlay.id (=) com "compraOverlay".
        overlay.id = "compraOverlay";
        // Nesta etapa, chama overlay.setAttribute com "aria-hidden", "true".
        overlay.setAttribute("aria-hidden", "true");
        // Atualiza overlay.innerHTML (=) com ` <div class="ticket-modal" id="compraModal" role="dialog" aria-modal="true" aria-label="Comprar ingressos"> <div class="tick.
        overlay.innerHTML = `
            <div class="ticket-modal" id="compraModal" role="dialog" aria-modal="true" aria-label="Comprar ingressos">
                <div class="ticket-modal-inner" id="compraCorpo">
                    <div class="ticket-modal-header">
                        <h2><i class="fas fa-ticket-alt"></i> Comprar Ingressos</h2>
                        <button type="button" class="close-ticket" data-acao="fechar" aria-label="Fechar">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="ticket-modal-body">${CORPO_HTML}</div>
                </div>
            </div>
        `;
        // Nesta etapa, chama document.body.appendChild com overlay.
        document.body.appendChild(overlay);
        // Atualiza modal (=) com localiza elemento(s) no HTML com "#compraModal".
        modal = overlay.querySelector("#compraModal");

        // Clique fora da janela fecha
        // Nesta etapa, registra uma reação ao evento com "click", (event) => { if (event.target === overlay) fechar(); }.
        overlay.addEventListener("click", (event) => {
            // Verifica event.target === overlay; executa este ramo somente se a condição for verdadeira.
            if (event.target === overlay) fechar();
        });

        // Cliques nos botões (cada botão tem um data-acao)
        // Nesta etapa, registra uma reação ao evento com "click", (event) => { const alvo = event.target.closest("[data-acao]"); if (!alvo) return; switch (alvo.datase.
        modal.addEventListener("click", (event) => {
            // Define alvo: chama event.target.closest com "[data-acao]"
            const alvo = event.target.closest("[data-acao]");
            // Verifica !alvo; executa este ramo somente se a condição for verdadeira.
            if (!alvo) return;

            // Seleciona o ramo correspondente ao valor de alvo.dataset.acao.
            switch (alvo.dataset.acao) {
                case "fechar": fechar(); break;
                case "qty-menos": alterarQuantidade(-1); break;
                case "qty-mais": alterarQuantidade(1); break;
                case "tipo": selecionarTipo(alvo.dataset.tipo); break;
                case "ir-pagamento": irParaPagamento(); break;
                case "voltar-ingressos": voltarParaIngressos(); break;
                case "pagamento": selecionarPagamento(alvo.dataset.metodo); break;
                case "copiar-pix": copiarPix(alvo); break;
                case "finalizar": finalizarCompra(); break;
                case "concluir": concluir(); break;
            }
        });

        // Máscaras dos campos do cartão
        // Nesta etapa, registra uma reação ao evento com "input", (event) => { const mascara = event.target.dataset.mascara; if (mascara === "cartao") formatarCartao(e.
        modal.addEventListener("input", (event) => {
            // Define mascara: event.target.dataset.mascara
            const mascara = event.target.dataset.mascara;
            // Verifica mascara === "cartao"; executa este ramo somente se a condição for verdadeira.
            if (mascara === "cartao") formatarCartao(event.target);
            else if (mascara === "validade") formatarValidade(event.target);
            else if (mascara === "numeros") apenasNumeros(event.target);
        });

        // Esc fecha a janela (preventDefault avisa os outros scripts que o Esc já foi usado)
        // Nesta etapa, registra uma reação ao evento com "keydown", (event) => { if (event.key === "Escape" && overlay && overlay.classList.contains("active")) { event.
        document.addEventListener("keydown", (event) => {
            // Verifica event.key === "Escape" && overlay && overlay.classList.contains("active"); executa este ramo somente se a condição for verdadeira.
            if (event.key === "Escape" && overlay && overlay.classList.contains("active")) {
                // Nesta etapa, impede a ação padrão do navegador.
                event.preventDefault();
                // Nesta etapa, chama fechar.
                fechar();
            }
        });
    }

    // =========================================
    // ABRIR / FECHAR
    // =========================================
    // Monta a lista de tipos: usa os setores do evento (evento.ingressos) e,
    // se não tiver, cai nos tipos padrão calculados a partir do preço base.
    // Define montarTipos; recebe nenhum parâmetro e executa as etapas abaixo.
    function montarTipos() {
        // Verifica Array.isArray(evento.ingressos) && evento.ingressos.length > 0; executa este ramo somente se a condição for verdadeira.
        if (Array.isArray(evento.ingressos) && evento.ingressos.length > 0) {
            // Atualiza tipos (=) com transforma os itens da lista com (i) => ({ nome: i.setor, descricao: i.descricao || "", preco: Number(i.preco) || 0 }).
            tipos = evento.ingressos.map((i) => ({
                nome: i.setor,
                descricao: i.descricao || "",
                preco: Number(i.preco) || 0
            }));
        } else {
            // Atualiza tipos (=) com transforma os itens da lista com (t) => ({ nome: t.nome, descricao: t.descricao, preco: evento.precoBase * t.multiplicador }).
            tipos = tiposPadrao.map((t) => ({
                nome: t.nome,
                descricao: t.descricao,
                preco: evento.precoBase * t.multiplicador
            }));
        }
    }

    // Exige login para comprar: sem cliente ativo, manda para o login e volta depois
    // Define exigirLogin; recebe nenhum parâmetro e executa as etapas abaixo.
    function exigirLogin() {
        // Verifica typeof obterClienteAtivo !== "function" || obterClienteAtivo(); executa este ramo somente se a condição for verdadeira.
        if (typeof obterClienteAtivo !== "function" || obterClienteAtivo()) return true;

        // Quem compra é o usuário; a empresa só vende (cadastra eventos e ingressos)
        // Verifica localStorage.getItem("empresaAtiva"); executa este ramo somente se a condição for verdadeira.
        if (localStorage.getItem("empresaAtiva")) {
            // Nesta etapa, chama alert com "Contas de empresa não compram ingressos. Entre com uma conta de usuário para comprar.".
            alert("Contas de empresa não compram ingressos. Entre com uma conta de usuário para comprar.");
            // Encerra a função e devolve o resultado de false.
            return false;
        }

        // Nesta etapa, chama alert com "Faça login para comprar ingressos.".
        alert("Faça login para comprar ingressos.");
        // Define paginaAtual: avalia window.location.pathname + window.location.search
        const paginaAtual = window.location.pathname + window.location.search;
        // Atualiza window.location.href (=) com avalia "../login/login.html?redirect=" + encodeURIComponent(paginaAtual).
        window.location.href = "../login/login.html?redirect=" + encodeURIComponent(paginaAtual);
        // Encerra a função e devolve o resultado de false.
        return false;
    }

    // Define abrir; recebe dadosEvento, opcoes e executa as etapas abaixo.
    function abrir(dadosEvento, opcoes) {
        // Verifica !exigirLogin(); executa este ramo somente se a condição for verdadeira.
        if (!exigirLogin()) return;
        // Nesta etapa, chama criar.
        criar();

        // Atualiza evento (=) com chama Object.assign com { id: "", titulo: "", data: "", categoria: "", local: "", precoBase: 0, ingressos: [] }, dadosEvento.
        evento = Object.assign({ id: "", titulo: "", data: "", categoria: "", local: "", precoBase: 0, ingressos: [] }, dadosEvento);
        // Atualiza aoConcluir (=) com avalia (opcoes && opcoes.aoConcluir) || null.
        aoConcluir = (opcoes && opcoes.aoConcluir) || null;
        // Nesta etapa, chama montarTipos.
        montarTipos();

        // Resumo do evento no topo da etapa 1
        // Define imagem: chama el com "ticketEventImage"
        const imagem = el("ticketEventImage");
        // Atualiza imagem.className (=) com chama classeFotoEvento com evento.categoria.
        imagem.className = classeFotoEvento(evento.categoria);
        // Atualiza el("ticketEventTitle").textContent (=) com evento.titulo.
        el("ticketEventTitle").textContent = evento.titulo;
        // Atualiza el("ticketEventDate").textContent (=) com evento.data.
        el("ticketEventDate").textContent = evento.data;
        // Atualiza el("ticketEventLocal").textContent (=) com evento.local.
        el("ticketEventLocal").textContent = evento.local;

        // Começa sempre do zero na etapa 1
        // Atualiza tipoSelecionado (=) com 0.
        tipoSelecionado = 0;
        // Atualiza quantidade (=) com 1.
        quantidade = 1;
        // Atualiza el("quantityValue").textContent (=) com "1".
        el("quantityValue").textContent = "1";
        // Nesta etapa, chama renderizarTipos.
        renderizarTipos();
        // Nesta etapa, chama atualizarResumo.
        atualizarResumo();
        // Nesta etapa, chama voltarParaIngressos.
        voltarParaIngressos();
        // Atualiza el("compraCorpo").scrollTop (=) com 0.
        el("compraCorpo").scrollTop = 0;

        // Atualiza overflowAnterior (=) com document.body.style.overflow.
        overflowAnterior = document.body.style.overflow;
        // Atualiza document.body.style.overflow (=) com "hidden".
        document.body.style.overflow = "hidden";

        // Nesta etapa, atualiza as classes CSS do elemento com "active".
        overlay.classList.add("active");
        // Nesta etapa, chama overlay.setAttribute com "aria-hidden", "false".
        overlay.setAttribute("aria-hidden", "false");
    }

    // Define fechar; recebe nenhum parâmetro e executa as etapas abaixo.
    function fechar() {
        // Verifica !overlay; executa este ramo somente se a condição for verdadeira.
        if (!overlay) return;
        // Nesta etapa, atualiza as classes CSS do elemento com "active".
        overlay.classList.remove("active");
        // Nesta etapa, chama overlay.setAttribute com "aria-hidden", "true".
        overlay.setAttribute("aria-hidden", "true");
        // Atualiza document.body.style.overflow (=) com overflowAnterior.
        document.body.style.overflow = overflowAnterior;
    }

    // Define concluir; recebe nenhum parâmetro e executa as etapas abaixo.
    function concluir() {
        // Nesta etapa, chama fechar.
        fechar();
        // Verifica typeof aoConcluir === "function"; executa este ramo somente se a condição for verdadeira.
        if (typeof aoConcluir === "function") aoConcluir();
    }

    // =========================================
    // ETAPA 1: INGRESSOS
    // =========================================
    // Define renderizarTipos; recebe nenhum parâmetro e executa as etapas abaixo.
    function renderizarTipos() {
        // Define container: chama el com "ticketTypes"
        const container = el("ticketTypes");
        // Atualiza container.innerHTML (=) com "".
        container.innerHTML = "";

        // Nesta etapa, percorre os itens da lista com (tipo, posicao) => { const card = document.createElement("div"); card.className = "ticket-type-card" + (posica.
        tipos.forEach((tipo, posicao) => {
            // Define card: chama document.createElement com "div"
            const card = document.createElement("div");
            // Atualiza card.className (=) com avalia "ticket-type-card" + (posicao === tipoSelecionado ? " selected" : "").
            card.className = "ticket-type-card" + (posicao === tipoSelecionado ? " selected" : "");
            // Atualiza card.dataset.acao (=) com "tipo".
            card.dataset.acao = "tipo";
            // Atualiza card.dataset.tipo (=) com posicao.
            card.dataset.tipo = posicao;

            // textContent (e não innerHTML) nos textos, pois o setor pode vir do cadastro do evento
            // Define info: chama document.createElement com "div"
            const info = document.createElement("div");
            // Atualiza info.className (=) com "ticket-type-info".
            info.className = "ticket-type-info";
            // Define titulo: chama document.createElement com "h4"
            const titulo = document.createElement("h4");
            // Atualiza titulo.textContent (=) com tipo.nome.
            titulo.textContent = tipo.nome;
            // Define descricao: chama document.createElement com "p"
            const descricao = document.createElement("p");
            // Atualiza descricao.textContent (=) com tipo.descricao.
            descricao.textContent = tipo.descricao;
            // Nesta etapa, chama info.append com titulo, descricao.
            info.append(titulo, descricao);

            // Define preco: chama document.createElement com "div"
            const preco = document.createElement("div");
            // Atualiza preco.className (=) com "ticket-type-price".
            preco.className = "ticket-type-price";
            // Atualiza preco.textContent (=) com chama formatarReais com tipo.preco.
            preco.textContent = formatarReais(tipo.preco);

            // Nesta etapa, chama card.append com info, preco.
            card.append(info, preco);
            // Nesta etapa, chama container.appendChild com card.
            container.appendChild(card);
        });
    }

    // Define selecionarTipo; recebe posicao e executa as etapas abaixo.
    function selecionarTipo(posicao) {
        // Atualiza tipoSelecionado (=) com chama Number com posicao.
        tipoSelecionado = Number(posicao);
        // Nesta etapa, chama renderizarTipos.
        renderizarTipos();
        // Nesta etapa, chama atualizarResumo.
        atualizarResumo();
    }

    // Define alterarQuantidade; recebe delta e executa as etapas abaixo.
    function alterarQuantidade(delta) {
        // Define novaQtd: avalia quantidade + delta
        const novaQtd = quantidade + delta;
        // Verifica novaQtd >= 1 && novaQtd <= 10; executa este ramo somente se a condição for verdadeira.
        if (novaQtd >= 1 && novaQtd <= 10) {
            // Atualiza quantidade (=) com novaQtd.
            quantidade = novaQtd;
            // Atualiza el("quantityValue").textContent (=) com quantidade.
            el("quantityValue").textContent = quantidade;
            // Nesta etapa, chama atualizarResumo.
            atualizarResumo();
        }
    }

    // Define calcularSubtotal; recebe nenhum parâmetro e executa as etapas abaixo.
    function calcularSubtotal() {
        // Encerra a função e devolve o resultado de avalia tipos[tipoSelecionado].preco * quantidade.
        return tipos[tipoSelecionado].preco * quantidade;
    }

    // Define atualizarResumo; recebe nenhum parâmetro e executa as etapas abaixo.
    function atualizarResumo() {
        // Define tipo: tipos[tipoSelecionado]
        const tipo = tipos[tipoSelecionado];
        // Define subtotal: chama calcularSubtotal
        const subtotal = calcularSubtotal();

        // Define linha: chama document.createElement com "div"
        const linha = document.createElement("div");
        // Atualiza linha.className (=) com "order-line".
        linha.className = "order-line";
        // Define rotulo: chama document.createElement com "span"
        const rotulo = document.createElement("span");
        // Atualiza rotulo.textContent (=) com `${tipo.nome} x ${quantidade}`.
        rotulo.textContent = `${tipo.nome} x ${quantidade}`;
        // Define valor: chama document.createElement com "span"
        const valor = document.createElement("span");
        // Atualiza valor.textContent (=) com chama formatarReais com subtotal.
        valor.textContent = formatarReais(subtotal);
        // Nesta etapa, chama linha.append com rotulo, valor.
        linha.append(rotulo, valor);
        // Nesta etapa, chama el("orderLines").replaceChildren com linha.
        el("orderLines").replaceChildren(linha);
        // Atualiza el("orderTotal").textContent (=) com chama formatarReais com subtotal.
        el("orderTotal").textContent = formatarReais(subtotal);

        // Atualiza el("decreaseQty").disabled (=) com avalia quantidade <= 1.
        el("decreaseQty").disabled = quantidade <= 1;
        // Atualiza el("increaseQty").disabled (=) com avalia quantidade >= 10.
        el("increaseQty").disabled = quantidade >= 10;
    }

    // =========================================
    // NAVEGAÇÃO ENTRE AS ETAPAS
    // =========================================
    // Define irParaPagamento; recebe nenhum parâmetro e executa as etapas abaixo.
    function irParaPagamento() {
        // Define tipo: tipos[tipoSelecionado]
        const tipo = tipos[tipoSelecionado];
        // Define subtotal: chama calcularSubtotal
        const subtotal = calcularSubtotal();

        // Atualiza el("paymentSummaryItems").textContent (=) com `${tipo.nome} x ${quantidade}`.
        el("paymentSummaryItems").textContent = `${tipo.nome} x ${quantidade}`;
        // Atualiza el("paymentSummarySubtotal").textContent (=) com chama formatarReais com subtotal.
        el("paymentSummarySubtotal").textContent = formatarReais(subtotal);
        // Atualiza el("paymentSummaryTotal").textContent (=) com chama formatarReais com subtotal.
        el("paymentSummaryTotal").textContent = formatarReais(subtotal);

        // Nesta etapa, chama atualizarParcelas com subtotal.
        atualizarParcelas(subtotal);

        // Atualiza el("step1Content").style.display (=) com "none".
        el("step1Content").style.display = "none";
        // Atualiza el("step2Content").style.display (=) com "block".
        el("step2Content").style.display = "block";
        // Nesta etapa, atualiza as classes CSS do elemento com "show".
        el("ticketSuccess").classList.remove("show");

        // Nesta etapa, atualiza as classes CSS do elemento com "active".
        el("stepDot1").classList.remove("active");
        // Nesta etapa, atualiza as classes CSS do elemento com "done".
        el("stepDot1").classList.add("done");
        // Nesta etapa, atualiza as classes CSS do elemento com "done".
        el("stepLine1").classList.add("done");
        // Nesta etapa, atualiza as classes CSS do elemento com "active".
        el("stepDot2").classList.add("active");

        // Atualiza el("compraCorpo").scrollTop (=) com 0.
        el("compraCorpo").scrollTop = 0;
    }

    // Define voltarParaIngressos; recebe nenhum parâmetro e executa as etapas abaixo.
    function voltarParaIngressos() {
        // Atualiza el("step1Content").style.display (=) com "block".
        el("step1Content").style.display = "block";
        // Atualiza el("step2Content").style.display (=) com "none".
        el("step2Content").style.display = "none";
        // Nesta etapa, atualiza as classes CSS do elemento com "show".
        el("ticketSuccess").classList.remove("show");

        // Nesta etapa, atualiza as classes CSS do elemento com "active".
        el("stepDot1").classList.add("active");
        // Nesta etapa, atualiza as classes CSS do elemento com "done".
        el("stepDot1").classList.remove("done");
        // Nesta etapa, atualiza as classes CSS do elemento com "done".
        el("stepLine1").classList.remove("done");
        // Nesta etapa, atualiza as classes CSS do elemento com "active", "done".
        el("stepDot2").classList.remove("active", "done");
        // Nesta etapa, atualiza as classes CSS do elemento com "done".
        el("stepLine2").classList.remove("done");
        // Nesta etapa, atualiza as classes CSS do elemento com "active", "done".
        el("stepDot3").classList.remove("active", "done");

        // Atualiza formaPagamento (=) com "".
        formaPagamento = "";
        // Nesta etapa, localiza elemento(s) no HTML com (m) => m.classList.remove("selected").
        modal.querySelectorAll(".payment-method").forEach((m) => m.classList.remove("selected"));
        // Nesta etapa, localiza elemento(s) no HTML com (d) => d.classList.remove("show").
        modal.querySelectorAll(".payment-details").forEach((d) => d.classList.remove("show"));

        // Atualiza el("compraCorpo").scrollTop (=) com 0.
        el("compraCorpo").scrollTop = 0;
    }

    // Define atualizarParcelas; recebe total e executa as etapas abaixo.
    function atualizarParcelas(total) {
        // Define select: chama el com "installments"
        const select = el("installments");
        // Atualiza select.innerHTML (=) com "".
        select.innerHTML = "";
        // Repete o bloco: inicialização let i = 1, condição i <= 12 e atualização i++.
        for (let i = 1; i <= 12; i++) {
            // Define juros: i > 6 ? " (com juros)" : " (sem juros)"
            const juros = i > 6 ? " (com juros)" : " (sem juros)";
            // Define option: chama document.createElement com "option"
            const option = document.createElement("option");
            // Atualiza option.value (=) com i.
            option.value = i;
            // Atualiza option.textContent (=) com `${i}x de ${formatarReais(total / i)}${juros}`.
            option.textContent = `${i}x de ${formatarReais(total / i)}${juros}`;
            // Nesta etapa, chama select.appendChild com option.
            select.appendChild(option);
        }
    }

    // =========================================
    // ETAPA 2: PAGAMENTO
    // =========================================
    // Define selecionarPagamento; recebe metodo e executa as etapas abaixo.
    function selecionarPagamento(metodo) {
        // Atualiza formaPagamento (=) com metodo.
        formaPagamento = metodo;
        // Atualiza el("btnConfirmarPagamento").textContent (=) com metodo === "pix" ? "Confirmar pagamento simulado" : "Confirmar Pagamento".
        el("btnConfirmarPagamento").textContent = metodo === "pix" ? "Confirmar pagamento simulado" : "Confirmar Pagamento";

        // Nesta etapa, localiza elemento(s) no HTML com (m) => m.classList.remove("selected").
        modal.querySelectorAll(".payment-method").forEach((m) => m.classList.remove("selected"));
        // Nesta etapa, localiza elemento(s) no HTML com (d) => d.classList.remove("show").
        modal.querySelectorAll(".payment-details").forEach((d) => d.classList.remove("show"));

        // Define grupoParcelas: chama el com "installmentsGroup"
        const grupoParcelas = el("installmentsGroup");
        // Define infoParcelas: chama el com "installmentsInfo"
        const infoParcelas = el("installmentsInfo");

        // Verifica metodo === "pix"; executa este ramo somente se a condição for verdadeira.
        if (metodo === "pix") {
            // Nesta etapa, chama gerarPixDemonstrativo.
            gerarPixDemonstrativo();
            // Nesta etapa, atualiza as classes CSS do elemento com "selected".
            el("methodPix").classList.add("selected");
            // Nesta etapa, atualiza as classes CSS do elemento com "show".
            el("detailsPix").classList.add("show");
            // Atualiza grupoParcelas.style.display (=) com "none".
            grupoParcelas.style.display = "none";
            // Atualiza infoParcelas.style.display (=) com "none".
            infoParcelas.style.display = "none";
        } else if (metodo === "debito") {
            // Nesta etapa, atualiza as classes CSS do elemento com "selected".
            el("methodDebito").classList.add("selected");
            // Nesta etapa, atualiza as classes CSS do elemento com "show".
            el("detailsCartao").classList.add("show");
            // Atualiza grupoParcelas.style.display (=) com "none".
            grupoParcelas.style.display = "none";
            // Atualiza infoParcelas.style.display (=) com "none".
            infoParcelas.style.display = "none";
        } else if (metodo === "credito") {
            // Nesta etapa, atualiza as classes CSS do elemento com "selected".
            el("methodCredito").classList.add("selected");
            // Nesta etapa, atualiza as classes CSS do elemento com "show".
            el("detailsCartao").classList.add("show");
            // Atualiza grupoParcelas.style.display (=) com "flex".
            grupoParcelas.style.display = "flex";
            // Atualiza infoParcelas.style.display (=) com "flex".
            infoParcelas.style.display = "flex";
        }
    }

    // Gera um QR Code local com referência e valor da compra, sem chave bancária real.
    // Define gerarPixDemonstrativo; recebe nenhum parâmetro e executa as etapas abaixo.
    function gerarPixDemonstrativo() {
        // Define total: chama calcularSubtotal
        const total = calcularSubtotal();
        // Define referencia: chama Date.now().toString(36).toUpperCase
        const referencia = Date.now().toString(36).toUpperCase();
        // Define codigo: `EVENTHUB-PIX-DEMO|${referencia}|BRL:${total.toFixed(2)}`
        const codigo = `EVENTHUB-PIX-DEMO|${referencia}|BRL:${total.toFixed(2)}`;
        // Atualiza el("pixCode").textContent (=) com codigo.
        el("pixCode").textContent = codigo;
        // Atualiza el("pixValor").textContent (=) com chama formatarReais com total.
        el("pixValor").textContent = formatarReais(total);
        // Define qr: new QRCodeEventHub(5, 1)
        const qr = new QRCodeEventHub(5, 1);
        // Nesta etapa, chama qr.addData com codigo.
        qr.addData(codigo);
        // Nesta etapa, chama qr.make.
        qr.make();
        // Define canvas: chama el com "pixQr"
        const canvas = el("pixQr");
        // Define ctx: chama canvas.getContext com "2d"
        const ctx = canvas.getContext("2d");
        // Define n: chama qr.getModuleCount
        const n = qr.getModuleCount();
        // Define tamanho: chama Math.floor com canvas.width / (n + 8)
        const tamanho = Math.floor(canvas.width / (n + 8));
        // Define margem: chama Math.floor com (canvas.width - n * tamanho) / 2
        const margem = Math.floor((canvas.width - n * tamanho) / 2);
        // Atualiza ctx.fillStyle (=) com "white".
        ctx.fillStyle = "white";
        // Nesta etapa, chama ctx.fillRect com 0, 0, canvas.width, canvas.height.
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Atualiza ctx.fillStyle (=) com "black".
        ctx.fillStyle = "black";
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
    }

    // Define formatarCartao; recebe input e executa as etapas abaixo.
    function formatarCartao(input) {
        // Define valor: substitui trechos do texto com /\D/g, ""
        let valor = input.value.replace(/\D/g, "");
        // Atualiza valor (=) com substitui trechos do texto com /(\d{4})(?=\d)/g, "$1 ".
        valor = valor.replace(/(\d{4})(?=\d)/g, "$1 ");
        // Atualiza input.value (=) com valor.
        input.value = valor;

        // Define icone: chama el com "cardBrandIcon"
        const icone = el("cardBrandIcon");
        // Verifica valor.startsWith("4"); executa este ramo somente se a condição for verdadeira.
        if (valor.startsWith("4")) {
            // Atualiza icone.className (=) com "fab fa-cc-visa card-brand".
            icone.className = "fab fa-cc-visa card-brand";
            // Atualiza icone.style.color (=) com "#1a1f71".
            icone.style.color = "#1a1f71";
        } else if (valor.startsWith("5")) {
            // Atualiza icone.className (=) com "fab fa-cc-mastercard card-brand".
            icone.className = "fab fa-cc-mastercard card-brand";
            // Atualiza icone.style.color (=) com "#eb001b".
            icone.style.color = "#eb001b";
        } else if (valor.startsWith("3")) {
            // Atualiza icone.className (=) com "fab fa-cc-amex card-brand".
            icone.className = "fab fa-cc-amex card-brand";
            // Atualiza icone.style.color (=) com "#006fcf".
            icone.style.color = "#006fcf";
        } else {
            // Atualiza icone.className (=) com "fas fa-credit-card card-brand".
            icone.className = "fas fa-credit-card card-brand";
            // Atualiza icone.style.color (=) com "#1a56db".
            icone.style.color = "#1a56db";
        }
    }

    // Define formatarValidade; recebe input e executa as etapas abaixo.
    function formatarValidade(input) {
        // Define valor: substitui trechos do texto com /\D/g, ""
        let valor = input.value.replace(/\D/g, "");
        // Verifica valor.length >= 2; executa este ramo somente se a condição for verdadeira.
        if (valor.length >= 2) {
            // Atualiza valor (=) com avalia valor.substring(0, 2) + "/" + valor.substring(2, 4).
            valor = valor.substring(0, 2) + "/" + valor.substring(2, 4);
        }
        // Atualiza input.value (=) com valor.
        input.value = valor;
    }

    // Define apenasNumeros; recebe input e executa as etapas abaixo.
    function apenasNumeros(input) {
        // Atualiza input.value (=) com substitui trechos do texto com /\D/g, "".
        input.value = input.value.replace(/\D/g, "");
    }

    // Define copiarPix; recebe botao e executa as etapas abaixo.
    function copiarPix(botao) {
        // Define codigo: remove espaços nas extremidades
        const codigo = el("pixCode").textContent.trim();
        // Nesta etapa, chama navigator.clipboard.writeText(codigo).then com () => { const htmlOriginal = botao.innerHTML; botao.innerHTML = '<i class="fas fa-check"></i> Copiado!'; setTi.
        navigator.clipboard.writeText(codigo).then(() => {
            // Define htmlOriginal: botao.innerHTML
            const htmlOriginal = botao.innerHTML;
            // Atualiza botao.innerHTML (=) com '<i class="fas fa-check"></i> Copiado!'.
            botao.innerHTML = '<i class="fas fa-check"></i> Copiado!';
            // Nesta etapa, chama setTimeout com () => { botao.innerHTML = htmlOriginal; }, 2000.
            setTimeout(() => { botao.innerHTML = htmlOriginal; }, 2000);
        });
    }

    // =========================================
    // ETAPA 3: CONFIRMAÇÃO
    // =========================================
    // Define finalizarCompra; recebe nenhum parâmetro e executa as etapas abaixo.
    async function finalizarCompra() {
        // Verifica !formaPagamento; executa este ramo somente se a condição for verdadeira.
        if (!formaPagamento) {
            // Nesta etapa, chama alert com "Por favor, selecione uma forma de pagamento.".
            alert("Por favor, selecione uma forma de pagamento.");
            // Encerra a função sem devolver um valor.
            return;
        }

        // Verifica formaPagamento !== "pix"; executa este ramo somente se a condição for verdadeira.
        if (formaPagamento !== "pix") {
            // Define numero: substitui trechos do texto com /\s/g, ""
            const numero = el("cardNumber").value.replace(/\s/g, "");
            // Define nome: remove espaços nas extremidades
            const nome = el("cardName").value.trim();
            // Define validade: el("cardExpiry").value
            const validade = el("cardExpiry").value;
            // Define cvv: el("cardCvv").value
            const cvv = el("cardCvv").value;

            // Verifica numero.length < 13; executa este ramo somente se a condição for verdadeira.
            if (numero.length < 13) {
                // Nesta etapa, chama alert com "Por favor, insira um número de cartão válido.".
                alert("Por favor, insira um número de cartão válido.");
                // Encerra a função sem devolver um valor.
                return;
            }
            // Verifica !nome; executa este ramo somente se a condição for verdadeira.
            if (!nome) {
                // Nesta etapa, chama alert com "Por favor, insira o nome do titular.".
                alert("Por favor, insira o nome do titular.");
                // Encerra a função sem devolver um valor.
                return;
            }
            // Verifica validade.length < 5; executa este ramo somente se a condição for verdadeira.
            if (validade.length < 5) {
                // Nesta etapa, chama alert com "Por favor, insira a validade do cartão.".
                alert("Por favor, insira a validade do cartão.");
                // Encerra a função sem devolver um valor.
                return;
            }
            // Verifica cvv.length < 3; executa este ramo somente se a condição for verdadeira.
            if (cvv.length < 3) {
                // Nesta etapa, chama alert com "Por favor, insira o CVV.".
                alert("Por favor, insira o CVV.");
                // Encerra a função sem devolver um valor.
                return;
            }
        }

        // Define tipo: tipos[tipoSelecionado]
        const tipo = tipos[tipoSelecionado];
        // Define nomePagamento: formaPagamento === "pix" ? "PIX" : formaPagamento === "debito" ? "Cartão de Débito" : "Cartão de Crédito"
        const nomePagamento =
            formaPagamento === "pix" ? "PIX" :
            formaPagamento === "debito" ? "Cartão de Débito" : "Cartão de Crédito";
        // Define total: chama calcularSubtotal
        const total = calcularSubtotal();

        // Salva a compra (só guardamos o método de pagamento: dados do cartão NUNCA são salvos)
        // Define cliente: typeof obterClienteAtivo === "function" ? obterClienteAtivo() : null
        const cliente = typeof obterClienteAtivo === "function" ? obterClienteAtivo() : null;
        // Define codigo: typeof gerarCodigoIngresso === "function" ? gerarCodigoIngresso() : "EVT-" + Math.random().toString(36).substring(2, 8).toUpp
        const codigo = typeof gerarCodigoIngresso === "function"
            ? gerarCodigoIngresso()
            : "EVT-" + Math.random().toString(36).substring(2, 8).toUpperCase();

        // Verifica typeof salvarCompra === "function"; executa este ramo somente se a condição for verdadeira.
        if (typeof salvarCompra === "function") {
            // Define salvou: aguarda o resultado de chama salvarCompra com { codigo: codigo, clienteId: cliente ? cliente.id : null, eventoId: evento.id, eventoNome: evento.titulo, even
            const salvou = await salvarCompra({
                codigo: codigo,
                clienteId: cliente ? cliente.id : null,
                eventoId: evento.id,
                eventoNome: evento.titulo,
                eventoData: evento.data,
                eventoLocal: evento.local,
                tipo: tipo.nome,
                precoUnitario: tipo.preco,
                quantidade: quantidade,
                total: total,
                pagamento: nomePagamento,
                parcelas: formaPagamento === "credito" ? Number(el("installments").value) : 1,
                dataCompra: new Date().toISOString()
            });

            // Verifica !salvou; executa este ramo somente se a condição for verdadeira.
            if (!salvou) {
                // Nesta etapa, chama alert com "Não foi possível registrar a compra neste navegador. Tente novamente.".
                alert("Não foi possível registrar a compra neste navegador. Tente novamente.");
                // Encerra a função sem devolver um valor.
                return;
            }
        }

        // Atualiza el("successEventTitle").textContent (=) com evento.titulo.
        el("successEventTitle").textContent = evento.titulo;
        // Atualiza el("successItems").textContent (=) com `${tipo.nome} x ${quantidade}`.
        el("successItems").textContent = `${tipo.nome} x ${quantidade}`;
        // Atualiza el("successPayment").textContent (=) com nomePagamento.
        el("successPayment").textContent = nomePagamento;
        // Atualiza el("successTotal").textContent (=) com chama formatarReais com total.
        el("successTotal").textContent = formatarReais(total);
        // Atualiza el("ticketCode").textContent (=) com typeof codigosDosIngressos === "function" ? codigosDosIngressos({ codigo: codigo, quantidade: quantidade }).map((i) => i.codi.
        el("ticketCode").textContent = typeof codigosDosIngressos === "function"
            ? codigosDosIngressos({ codigo: codigo, quantidade: quantidade }).map((i) => i.codigo).join(" · ")
            : codigo;

        // Limpa os campos do cartão para não ficarem na tela da próxima compra
        // Nesta etapa, percorre os itens da lista com (id) => { el(id).value = ""; }.
        ["cardNumber", "cardName", "cardExpiry", "cardCvv"].forEach((id) => { el(id).value = ""; });

        // Nesta etapa, atualiza as classes CSS do elemento com "active".
        el("stepDot2").classList.remove("active");
        // Nesta etapa, atualiza as classes CSS do elemento com "done".
        el("stepDot2").classList.add("done");
        // Nesta etapa, atualiza as classes CSS do elemento com "done".
        el("stepLine2").classList.add("done");
        // Nesta etapa, atualiza as classes CSS do elemento com "active".
        el("stepDot3").classList.add("active");

        // Atualiza el("step1Content").style.display (=) com "none".
        el("step1Content").style.display = "none";
        // Atualiza el("step2Content").style.display (=) com "none".
        el("step2Content").style.display = "none";
        // Nesta etapa, atualiza as classes CSS do elemento com "show".
        el("ticketSuccess").classList.add("show");

        // Atualiza el("compraCorpo").scrollTop (=) com 0.
        el("compraCorpo").scrollTop = 0;
    }

    // =========================================
    // Funções que as páginas podem chamar
    // =========================================
    // Atualiza window.abrirCompraModal (=) com abrir.
    window.abrirCompraModal = abrir;
    // Atualiza window.fecharCompraModal (=) com fechar.
    window.fecharCompraModal = fechar;

    // Cria a janela assim que a página carrega
    // Verifica document.readyState === "loading"; executa este ramo somente se a condição for verdadeira.
    if (document.readyState === "loading") {
        // Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", criar.
        document.addEventListener("DOMContentLoaded", criar);
    } else {
        // Nesta etapa, chama criar.
        criar();
    }
})();