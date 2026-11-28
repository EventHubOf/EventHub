// Atualiza os mesmos links do cabeçalho em qualquer página.
// Define raizCabecalho: new URL('../../', document.currentScript.src)
const raizCabecalho = new URL('../../', document.currentScript.src);
// Nesta etapa, registra uma reação ao evento com 'DOMContentLoaded', () => { const sessao = obterSessao(); const entrar = document.getElementById('header-login.
document.addEventListener('DOMContentLoaded', () => {
    // Define sessao: chama obterSessao
    const sessao = obterSessao();
    // Define entrar: localiza elemento(s) no HTML com 'header-login'
    const entrar = document.getElementById('header-login');
    // Define cadastro: localiza elemento(s) no HTML com 'header-register'
    const cadastro = document.getElementById('header-register');
    // Define sair: localiza elemento(s) no HTML com 'header-logout'
    const sair = document.getElementById('header-logout');
    // Verifica !sessao || !entrar; executa este ramo somente se a condição for verdadeira.
    if (!sessao || !entrar) return;
    // Atualiza entrar.textContent (=) com 'Minha conta'.
    entrar.textContent = 'Minha conta';
    // Atualiza entrar.href (=) com new URL('paginas/' + (sessao.tipo === 'empresa' ? 'empresa' : 'usuario') + '/dashboard.html', raizCabecalho).
    entrar.href = new URL('paginas/' + (sessao.tipo === 'empresa' ? 'empresa' : 'usuario') + '/dashboard.html', raizCabecalho);
    // Os atalhos do perfil ficam na mesma barra do index.
    // Define botoes: entrar.parentElement
    const botoes = entrar.parentElement;
    // Define atalhos: sessao.tipo === 'empresa' ? [['Dados da empresa', 'empresa/dados_empresa.html'], ['Meus eventos', 'eventos/cadastro_evento.ht
    const atalhos = sessao.tipo === 'empresa'
        ? [['Dados da empresa', 'empresa/dados_empresa.html'], ['Meus eventos', 'eventos/cadastro_evento.html'], ['Validar entrada', 'ingressos/validar_ingresso.html']]
        : [['Meus dados', 'usuario/dados_usuario.html'], ['Meus ingressos', 'ingressos/meus_ingressos.html']];
    // Nesta etapa, percorre os itens da lista com ([nome, caminho]) => { const link = document.createElement('a'); link.className = 'botao-eventos'; link.textCo.
    atalhos.forEach(([nome, caminho]) => {
        // Define link: chama document.createElement com 'a'
        const link = document.createElement('a');
        // Atualiza link.className (=) com 'botao-eventos'.
        link.className = 'botao-eventos';
        // Atualiza link.textContent (=) com nome.
        link.textContent = nome;
        // Atualiza link.href (=) com new URL('paginas/' + caminho, raizCabecalho).
        link.href = new URL('paginas/' + caminho, raizCabecalho);
        // Nesta etapa, chama botoes.insertBefore com link, sair.
        botoes.insertBefore(link, sair);
    });
    // Atualiza cadastro.hidden (=) com true.
    cadastro.hidden = true;
    // Atualiza sair.hidden (=) com false.
    sair.hidden = false;
    // Nesta etapa, registra uma reação ao evento com 'click', () => encerrarSessao().
    sair.addEventListener('click', () => encerrarSessao());
});
