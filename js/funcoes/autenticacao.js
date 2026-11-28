// Funções de sessão: quem está logado (usuário ou empresa).
// O login grava "usuarioLogado" no localStorage; "clienteAtivo" (usuário) e "empresaAtiva" (empresa)
// são gravados junto, porque a compra de ingressos e o cadastro de eventos usam essas chaves.

// Define obterSessao; recebe nenhum parâmetro e executa as etapas abaixo.
function obterSessao() {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Encerra a função e devolve o resultado de avalia JSON.parse(localStorage.getItem('usuarioLogado')) || null.
        return JSON.parse(localStorage.getItem('usuarioLogado')) || null;
    } catch (erro) {
        // Encerra a função e devolve o resultado de null.
        return null;
    }
}

// Se não houver sessão do tipo pedido ("usuario" ou "empresa"), manda para o login.
// Retorna a sessão quando está tudo certo.
// Define exigirSessao; recebe tipo, paginaLogin e executa as etapas abaixo.
function exigirSessao(tipo, paginaLogin) {
    // Define sessao: chama obterSessao
    const sessao = obterSessao();
    // Verifica !sessao || (tipo && sessao.tipo !== tipo); executa este ramo somente se a condição for verdadeira.
    if (!sessao || (tipo && sessao.tipo !== tipo)) {
        // Nesta etapa, substitui trechos do texto com paginaLogin || '../login/login.html'.
        window.location.replace(paginaLogin || '../login/login.html');
        // Encerra a função e devolve o resultado de null.
        return null;
    }
    // Encerra a função e devolve o resultado de sessao.
    return sessao;
}

// Define encerrarSessao; recebe nenhum parâmetro e executa as etapas abaixo.
function encerrarSessao() {
    // Nesta etapa, percorre os itens da lista com (chave) => localStorage.removeItem(chave).
    ['usuarioLogado', 'clienteAtivo', 'empresaAtiva'].forEach((chave) => localStorage.removeItem(chave));
}

// Nome para mostrar na tela (empresa usa nome fantasia, ou razão social)
// Define obterNomeDaSessao; recebe sessao e executa as etapas abaixo.
function obterNomeDaSessao(sessao) {
    // Verifica !sessao; executa este ramo somente se a condição for verdadeira.
    if (!sessao) return '';
    // Verifica sessao.tipo === 'empresa'; executa este ramo somente se a condição for verdadeira.
    if (sessao.tipo === 'empresa') {
        // Encerra a função e devolve o resultado de avalia sessao.dadosGerais?.nomeFantasia || sessao.dadosGerais?.razaoSocial || 'Empresa'.
        return sessao.dadosGerais?.nomeFantasia || sessao.dadosGerais?.razaoSocial || 'Empresa';
    }
    // Encerra a função e devolve o resultado de avalia sessao.dadosPessoais?.nome || sessao.nome || 'Usuário'.
    return sessao.dadosPessoais?.nome || sessao.nome || 'Usuário';
}

// Define obterEmailDaSessao; recebe sessao e executa as etapas abaixo.
function obterEmailDaSessao(sessao) {
    // Verifica !sessao; executa este ramo somente se a condição for verdadeira.
    if (!sessao) return '';
    // Encerra a função e devolve o resultado de sessao.tipo === 'empresa' ? (sessao.dadosGerais?.email || '') : (sessao.contato?.email || sessao.email || '').
    return sessao.tipo === 'empresa'
        ? (sessao.dadosGerais?.email || '')
        : (sessao.contato?.email || sessao.email || '');
}

// Exclui o cadastro ativo. Preserva o histórico de compras.
// Define excluirConta; recebe tipo e executa as etapas abaixo.
async function excluirConta(tipo) {
    // Define sessao: chama exigirSessao com tipo
    const sessao = exigirSessao(tipo);
    // Verifica !sessao || !confirm("Excluir sua conta definitivamente?"); executa este ramo somente se a condição for verdadeira.
    if (!sessao || !confirm("Excluir sua conta definitivamente?")) return;
    // Define chave: avalia "cadastro-" + tipo
    const chave = "cadastro-" + tipo;
    // Define lista: recupera dados do armazenamento local com Infinity
    const lista = JSON.parse(localStorage.getItem(chave) || "[]").flat(Infinity);
    // Nesta etapa, persiste dados no armazenamento local com chave, JSON.stringify(lista.filter(item => String(item.id) !== String(sessao.id))).
    localStorage.setItem(chave, JSON.stringify(lista.filter(item => String(item.id) !== String(sessao.id))));
    // Verifica !(await salvar_json(chave)); executa este ramo somente se a condição for verdadeira.
    if (!(await salvar_json(chave))) return;
    // Verifica tipo === "empresa"; executa este ramo somente se a condição for verdadeira.
    if (tipo === "empresa") {
        // Define eventos: converte texto JSON em dados JavaScript com localStorage.getItem("eventos") || "[]"
        const eventos = JSON.parse(localStorage.getItem("eventos") || "[]");
        // Nesta etapa, persiste dados no armazenamento local com "eventos", JSON.stringify(eventos.filter(e => String(e.organizador?.empresaId) !== String(sessao.id))).
        localStorage.setItem("eventos", JSON.stringify(eventos.filter(e => String(e.organizador?.empresaId) !== String(sessao.id))));
        // Verifica !(await salvar_json("eventos")); executa este ramo somente se a condição for verdadeira.
        if (!(await salvar_json("eventos"))) return;
    }
    // Nesta etapa, chama encerrarSessao.
    encerrarSessao();
    // Nesta etapa, substitui trechos do texto com "../login/login.html".
    location.replace("../login/login.html");
}
