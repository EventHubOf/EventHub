// Guarda os eventos cadastrados pelas empresas.
// Fica no localStorage (chave "eventos") e é gravado no arquivo json/eventos.json via salvar_json().
// Carregue sincronizar_json.js ANTES deste arquivo.

// Define CHAVE_EVENTOS: 'eventos'
const CHAVE_EVENTOS = 'eventos';

// Lista de todos os eventos (de todas as empresas)
// Define obterEventos; recebe nenhum parâmetro e executa as etapas abaixo.
function obterEventos() {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Define lista: converte texto JSON em dados JavaScript com localStorage.getItem(CHAVE_EVENTOS)
        const lista = JSON.parse(localStorage.getItem(CHAVE_EVENTOS));
        // Encerra a função e devolve o resultado de Array.isArray(lista) ? lista : [].
        return Array.isArray(lista) ? lista : [];
    } catch (erro) {
        // Nesta etapa, chama console.error com 'Erro ao ler eventos do localStorage:', erro.
        console.error('Erro ao ler eventos do localStorage:', erro);
        // Encerra a função e devolve o resultado de monta uma lista com 0 item(ns).
        return [];
    }
}

// Salva a lista inteira. Retorna true se deu certo.
// Define salvarEventos; recebe lista e executa as etapas abaixo.
function salvarEventos(lista) {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Nesta etapa, persiste dados no armazenamento local com CHAVE_EVENTOS, JSON.stringify(lista).
        localStorage.setItem(CHAVE_EVENTOS, JSON.stringify(lista));
        // Encerra a função e devolve o resultado de chama salvar_json com CHAVE_EVENTOS.
        return salvar_json(CHAVE_EVENTOS);
    } catch (erro) {
        // Nesta etapa, chama console.error com 'Erro ao salvar eventos no localStorage:', erro.
        console.error('Erro ao salvar eventos no localStorage:', erro);
        // Encerra a função e devolve o resultado de false.
        return false;
    }
}

// Devolve a classe CSS da foto do evento (as fotos ficam em css/eventos/imagens_eventos.css).
// Ex.: "Música" -> "foto-musica". Categoria desconhecida -> "foto-outro".
// Define classeFotoEvento; recebe categoria e executa as etapas abaixo.
function classeFotoEvento(categoria) {
    // Define nome: substitui trechos do texto com /[\u0300-\u036f]/g, ''
    const nome = String(categoria || '').trim().toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    // Define conhecidas: monta uma lista com 5 item(ns)
    const conhecidas = ['musica', 'festival', 'teatro', 'esportes', 'comedia'];
    // Encerra a função e devolve o resultado de avalia 'foto-evento foto-' + (conhecidas.includes(nome) ? nome : 'outro').
    return 'foto-evento foto-' + (conhecidas.includes(nome) ? nome : 'outro');
}
