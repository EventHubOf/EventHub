// Define carregarDetalhesDoEvento; recebe nenhum parâmetro e executa as etapas abaixo.
async function carregarDetalhesDoEvento() {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Define urlParams: new URLSearchParams(window.location.search)
        const urlParams = new URLSearchParams(window.location.search);
        // Define idEvento: chama urlParams.get com 'id'
        const idEvento = urlParams.get('id');

        // Verifica !idEvento; executa este ramo somente se a condição for verdadeira.
        if (!idEvento) {
            // Atualiza document.body.innerHTML (=) com "<h1 style='text-align: center; padding: 50px;'>Evento não encontrado na URL.</h1>".
            document.body.innerHTML = "<h1 style='text-align: center; padding: 50px;'>Evento não encontrado na URL.</h1>";
            // Encerra a função sem devolver um valor.
            return;
        }

        // Define eventos: chama obterEventos
        const eventos = obterEventos();
        // Define evento: busca o primeiro item correspondente com e => String(e.id) === idEvento
        const evento = eventos.find(e => String(e.id) === idEvento);

        // Verifica !evento; executa este ramo somente se a condição for verdadeira.
        if (!evento) {
            // Atualiza document.body.innerHTML (=) com "<h1 style='text-align: center; padding: 50px;'>Evento não cadastrado no sistema.</h1>".
            document.body.innerHTML = "<h1 style='text-align: center; padding: 50px;'>Evento não cadastrado no sistema.</h1>";
            // Encerra a função sem devolver um valor.
            return;
        }

        // Função utilitária para preencher texto em elementos com segurança
        // Define setTexto: define uma função executada quando chamada
        const setTexto = (id, texto) => {
            // Define el: localiza elemento(s) no HTML com id
            const el = document.getElementById(id);
            // Verifica el; executa este ramo somente se a condição for verdadeira.
            if (el) el.innerText = texto;
        };

        // 1. Nome e Imagem
        // Nesta etapa, chama setTexto com 'detalhe-nome', evento.nome || ''.
        setTexto('detalhe-nome', evento.nome || '');

        // Define imgFundo: localiza elemento(s) no HTML com 'detalhe-imagem-fundo'
        const imgFundo = document.getElementById('detalhe-imagem-fundo');
        // Verifica imgFundo; executa este ramo somente se a condição for verdadeira.
        if (imgFundo) {
            // Atualiza imgFundo.className (=) com chama classeFotoEvento com evento.categoria_principal.
            imgFundo.className = classeFotoEvento(evento.categoria_principal);
            // Nesta etapa, chama imgFundo.setAttribute com 'aria-label', evento.nome || 'Evento'.
            imgFundo.setAttribute('aria-label', evento.nome || 'Evento');
        }

        // 2. Data e Hora
        // Define infoData: evento.informacoes?.informacoes_data
        const infoData = evento.informacoes?.informacoes_data;
        // Verifica infoData; executa este ramo somente se a condição for verdadeira.
        if (infoData) {
            // Nesta etapa, chama setTexto com 'detalhe-data-hora', `${infoData.data_completo} - ${infoData.horario}`.
            setTexto('detalhe-data-hora', `${infoData.data_completo} - ${infoData.horario}`);
        }

        // 3. Informações Gerais (Duração, Classificação, Descrição, Local)
        // Define infoGerais: evento.informacoes?.informacoes_gerais
        const infoGerais = evento.informacoes?.informacoes_gerais;
        // Verifica infoGerais; executa este ramo somente se a condição for verdadeira.
        if (infoGerais) {
            // Nesta etapa, chama setTexto com 'detalhe-duracao', `Duração: ${infoGerais.duracao}`.
            setTexto('detalhe-duracao', `Duração: ${infoGerais.duracao}`);
            // Nesta etapa, chama setTexto com 'detalhe-classificacao', `Classificação: ${infoGerais.classificacao}`.
            setTexto('detalhe-classificacao', `Classificação: ${infoGerais.classificacao}`);
            // Nesta etapa, chama setTexto com 'detalhe-descricao', infoGerais.descricao.
            setTexto('detalhe-descricao', infoGerais.descricao);
        }

        // Define infoLocal: evento.informacoes?.informacoes_local
        const infoLocal = evento.informacoes?.informacoes_local;
        // Verifica infoLocal; executa este ramo somente se a condição for verdadeira.
        if (infoLocal) {
            // Nesta etapa, chama setTexto com 'detalhe-local', `Local: ${infoLocal.local} - ${infoLocal.cidade} (${infoLocal.estado})`.
            setTexto('detalhe-local', `Local: ${infoLocal.local} - ${infoLocal.cidade} (${infoLocal.estado})`);
        }

        // 4. Tags (renderiza dinamicamente adicionando o espaço)
        // Define containerTags: localiza elemento(s) no HTML com 'detalhe-tags'
        const containerTags = document.getElementById('detalhe-tags');
        // Verifica containerTags && evento.tags; executa este ramo somente se a condição for verdadeira.
        if (containerTags && evento.tags) {
            // Atualiza containerTags.innerHTML (=) com ''.
            containerTags.innerHTML = ''; // Limpa tags antigas
            // Nesta etapa, percorre os itens da lista com tag => { if (tag && tag.trim() !== '') { const btn = document.createElement('button'); btn.className = 'tags';.
            Object.values(evento.tags).forEach(tag => {
                // Verifica tag && tag.trim() !== ''; executa este ramo somente se a condição for verdadeira.
                if (tag && tag.trim() !== '') {
                    // Define btn: chama document.createElement com 'button'
                    const btn = document.createElement('button');
                    // Atualiza btn.className (=) com 'tags'.
                    btn.className = 'tags';
                    // Atualiza btn.innerText (=) com tag.
                    btn.innerText = tag;
                    // Nesta etapa, chama containerTags.appendChild com btn.
                    containerTags.appendChild(btn);
                    
                    // Adiciona o espaço em branco após cada botão (igual ao HTML estático)
                    // Nesta etapa, chama containerTags.appendChild com document.createTextNode(' ').
                    containerTags.appendChild(document.createTextNode(' '));
                }
            });
        }

        // 5. Ingressos (calcula o menor preço)
        // Verifica evento.ingressos && evento.ingressos.length > 0; executa este ramo somente se a condição for verdadeira.
        if (evento.ingressos && evento.ingressos.length > 0) {
            // Define precos: transforma os itens da lista com i => i.preco
            const precos = evento.ingressos.map(i => i.preco);
            // Define menorPreco: chama Math.min com ...precos
            const menorPreco = Math.min(...precos);
            // Nesta etapa, chama setTexto com 'detalhe-preco', `R$ ${menorPreco.toFixed(2).replace('.', ',')}`.
            setTexto('detalhe-preco', `R$ ${menorPreco.toFixed(2).replace('.', ',')}`);
        }

        // 6. Organizador
        // Define org: evento.organizador
        const org = evento.organizador;
        // Verifica org; executa este ramo somente se a condição for verdadeira.
        if (org) {
            // Nesta etapa, chama setTexto com 'detalhe-organizador-nome', org.nome.
            setTexto('detalhe-organizador-nome', org.nome);
            
            // Define elAvaliacao: localiza elemento(s) no HTML com 'detalhe-organizador-avaliacao'
            const elAvaliacao = document.getElementById('detalhe-organizador-avaliacao');
            // Verifica elAvaliacao; executa este ramo somente se a condição for verdadeira.
            if (elAvaliacao) {
                // Atualiza elAvaliacao.innerHTML (=) com org.estrelas ? `${org.estrelas} ★ (${org.avaliacoes || 0})` : "Sem avaliações".
                elAvaliacao.innerHTML = org.estrelas ? `${org.estrelas} ★ (${org.avaliacoes || 0})` : "Sem avaliações";
            }

            // Define linkOrg: localiza elemento(s) no HTML com 'detalhe-organizador-link'
            const linkOrg = document.getElementById('detalhe-organizador-link');
            // Verifica linkOrg && org.link; executa este ramo somente se a condição for verdadeira.
            if (linkOrg && org.link) {
                // Atualiza linkOrg.href (=) com org.link.
                linkOrg.href = org.link;
            }
        }

        // 7. Controle do botão de compra
        // Define sessao: chama obterSessao
        const sessao = obterSessao();
        // Define botaoComprar: localiza elemento(s) no HTML com 'botao-comprar'
        const botaoComprar = document.getElementById('botao-comprar');

        // Verifica botaoComprar && sessao?.tipo === 'empresa'; executa este ramo somente se a condição for verdadeira.
        if (botaoComprar && sessao?.tipo === 'empresa') {
            // Atualiza botaoComprar.style.display (=) com 'none'.
            botaoComprar.style.display = 'none';
        }

    } catch (erro) {
        // Nesta etapa, chama console.error com 'Erro ao carregar os detalhes do evento:', erro.
        console.error('Erro ao carregar os detalhes do evento:', erro);
    }
}

// Atualiza window.onload (=) com carregarDetalhesDoEvento.
window.onload = carregarDetalhesDoEvento;