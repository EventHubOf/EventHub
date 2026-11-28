
// Define verificar_evento; recebe elementoOuId e executa as etapas abaixo.
function verificar_evento(elementoOuId) {
    // Define id: ''
    let id = '';

    // Verifica typeof elementoOuId === 'string' || typeof elementoOuId === 'number'; executa este ramo somente se a condição for verdadeira.
    if (typeof elementoOuId === 'string' || typeof elementoOuId === 'number') {
        // Atualiza id (=) com elementoOuId.
        id = elementoOuId;
    } else if (elementoOuId && elementoOuId.id) {
        // Atualiza id (=) com elementoOuId.id.
        id = elementoOuId.id;
    }

    // Verifica id; executa este ramo somente se a condição for verdadeira.
    if (id) {
        // Atualiza window.location.href (=) com `../ingressos/compra_ingressos.html?id=${encodeURIComponent(id)}`.
        window.location.href = `../ingressos/compra_ingressos.html?id=${encodeURIComponent(id)}`;
    } else {
        // Nesta etapa, chama console.error com 'Não foi possível identificar o ID do evento.'.
        console.error('Não foi possível identificar o ID do evento.');
    }
}

// Define carregarEventos; recebe nenhum parâmetro e executa as etapas abaixo.
function carregarEventos() {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Define eventos: chama obterEventos
        const eventos = obterEventos();

        // Define container: localiza elemento(s) no HTML com 'container-eventos'
        const container = document.getElementById('container-eventos');
        // Verifica !container; executa este ramo somente se a condição for verdadeira.
        if (!container) return;

        // Atualiza container.innerHTML (=) com ''.
        container.innerHTML = '';

        // Nesta etapa, percorre os itens da lista com evento => { const categoria = evento.categoria_principal || ''; const dadosLocal = evento.informacoes?.informa.
        eventos.forEach(evento => {
            // Define categoria: avalia evento.categoria_principal || ''
            const categoria = evento.categoria_principal || '';

            // Define dadosLocal: avalia evento.informacoes?.informacoes_local || {}
            const dadosLocal = evento.informacoes?.informacoes_local || {};
            // Define dadosData: avalia evento.informacoes?.informacoes_data || {}
            const dadosData = evento.informacoes?.informacoes_data || {};
            // Define estado: avalia dadosLocal.estado || ''
            const estado = dadosLocal.estado || '';
            // Define cidade: avalia dadosLocal.cidade || ''
            const cidade = dadosLocal.cidade || '';
            // Define uf: avalia estado.match(/\b[A-Z]{2}\b$/)?.[0] || estado
            const uf = estado.match(/\b[A-Z]{2}\b$/)?.[0] || estado;
            // Define dataReduzida: avalia dadosData.data_reduzida || ''
            const dataReduzida = dadosData.data_reduzida || '';

            // Define tags: seleciona itens que satisfazem o filtro com tag => typeof tag === 'string' && tag.trim()
            const tags = Object.values(evento.tags || {})
                .filter(tag => typeof tag === 'string' && tag.trim());

            // Verifica categoria; executa este ramo somente se a condição for verdadeira.
            if (categoria) tags.push(categoria);

            // Define card: chama document.createElement com 'div'
            const card = document.createElement('div');
            // Atualiza card.className (=) com 'event-card'.
            card.className = 'event-card';
            // Atualiza card.dataset.tags (=) com serializa dados em texto JSON com tags.
            card.dataset.tags = JSON.stringify(tags);
            // Atualiza card.dataset.location (=) com cidade && uf ? `${cidade} - ${uf}` : cidade || estado.
            card.dataset.location = cidade && uf ? `${cidade} - ${uf}` : cidade || estado;
            // Atualiza card.dataset.date (=) com avalia dadosData.data_iso || dadosData.data_completo || dataReduzida.
            card.dataset.date = dadosData.data_iso || dadosData.data_completo || dataReduzida;
            // Atualiza card.dataset.dateLabel (=) com avalia dadosData.data_completo || dataReduzida || dadosData.data_iso || ''.
            card.dataset.dateLabel = dadosData.data_completo || dataReduzida || dadosData.data_iso || '';

            // Atualiza card.dataset.searchText (=) com chama [ evento.nome, categoria, ...tags, cidade, estado, dadosLocal.local, dataReduzida, dadosData.data_completo, dadosData.horario com ' '.
            card.dataset.searchText = [
                evento.nome,
                categoria,
                ...tags,
                cidade,
                estado,
                dadosLocal.local,
                dataReduzida,
                dadosData.data_completo,
                dadosData.horario,
                evento.informacoes?.informacoes_gerais?.descricao
            ].filter(Boolean).join(' ');

            // Define content: chama document.createElement com 'div'
            const content = document.createElement('div');
            // Atualiza content.className (=) com 'event-content'.
            content.className = 'event-content';

            // Define image: chama document.createElement com 'div'
            const image = document.createElement('div');
            // Atualiza image.className (=) com chama classeFotoEvento com categoria.
            image.className = classeFotoEvento(categoria);
            // Nesta etapa, chama image.setAttribute com 'role', 'img'.
            image.setAttribute('role', 'img');
            // Nesta etapa, chama image.setAttribute com 'aria-label', evento.nome || 'Evento'.
            image.setAttribute('aria-label', evento.nome || 'Evento');

            // Define info: chama document.createElement com 'div'
            const info = document.createElement('div');
            // Atualiza info.className (=) com 'event-info'.
            info.className = 'event-info';

            // Define title: chama document.createElement com 'h1'
            const title = document.createElement('h1');
            // Atualiza title.textContent (=) com avalia evento.nome || ''.
            title.textContent = evento.nome || '';

            // Define location: chama document.createElement com 'p'
            const location = document.createElement('p');
            // Atualiza location.textContent (=) com `${categoria} - ${cidade}${estado ? " / " + estado : ""}`.
            location.textContent = `${categoria} - ${cidade}${estado ? " / " + estado : ""}`;

            // Define date: chama document.createElement com 'p'
            const date = document.createElement('p');
            // Atualiza date.textContent (=) com dataReduzida.
            date.textContent = dataReduzida;

            // Define button: chama document.createElement com 'button'
            const button = document.createElement('button');
            // Atualiza button.type (=) com 'button'.
            button.type = 'button';
            // Atualiza button.className (=) com 'mais-detalhes'.
            button.className = 'mais-detalhes';
            // Atualiza button.dataset.eventId (=) com evento.id.
            button.dataset.eventId = evento.id;
            // Atualiza button.textContent (=) com 'Ver Detalhes'.
            button.textContent = 'Ver Detalhes';

            // Nesta etapa, chama info.append com title, location, date, button.
            info.append(title, location, date, button);
            // Nesta etapa, chama content.append com image, info.
            content.append(image, info);
            // Nesta etapa, chama card.append com content.
            card.append(content);
            // Nesta etapa, chama container.append com card.
            container.append(card);
        });

        // Nesta etapa, registra uma reação ao evento com 'click', function(eventoClique) { const botaoClicado = eventoClique.target.closest('.mais-detalhes'); if (bota.
        container.addEventListener('click', function(eventoClique) {
            // Define botaoClicado: chama eventoClique.target.closest com '.mais-detalhes'
            const botaoClicado = eventoClique.target.closest('.mais-detalhes');

            // Verifica botaoClicado; executa este ramo somente se a condição for verdadeira.
            if (botaoClicado) {
                // Nesta etapa, chama verificar_evento com botaoClicado.dataset.eventId.
                verificar_evento(botaoClicado.dataset.eventId);
            }
        });

    } catch (erro) {
        // Nesta etapa, chama console.error com 'Erro ao carregar o arquivo JSON:', erro.
        console.error('Erro ao carregar o arquivo JSON:', erro);

        // Define container: localiza elemento(s) no HTML com 'container-eventos'
        const container = document.getElementById('container-eventos');

        // Verifica container; executa este ramo somente se a condição for verdadeira.
        if (container) {
            // Atualiza container.textContent (=) com 'Não foi possível carregar os eventos.'.
            container.textContent = 'Não foi possível carregar os eventos.';
        }
    }
}

// Nesta etapa, registra uma reação ao evento com 'DOMContentLoaded', carregarEventos.
document.addEventListener('DOMContentLoaded', carregarEventos);
