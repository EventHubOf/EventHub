// Guarda no localStorage o cliente logado e as compras de ingressos.
// Carregue este arquivo ANTES de modal-compra.js e de area-usuario.js.

// Define CHAVE_COMPRAS: 'eventhub_compras'
const CHAVE_COMPRAS = 'eventhub_compras';
// Define CHAVE_CLIENTE_ATIVO: 'clienteAtivo'
const CHAVE_CLIENTE_ATIVO = 'clienteAtivo';

// Cliente logado agora (gravado pelo login / cadastro). Retorna null se ninguém logou.
// Define obterClienteAtivo; recebe nenhum parâmetro e executa as etapas abaixo.
function obterClienteAtivo() {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Encerra a função e devolve o resultado de avalia JSON.parse(localStorage.getItem(CHAVE_CLIENTE_ATIVO)) || null.
        return JSON.parse(localStorage.getItem(CHAVE_CLIENTE_ATIVO)) || null;
    } catch (erro) {
        // Encerra a função e devolve o resultado de null.
        return null;
    }
}

// Define sairDaConta; recebe nenhum parâmetro e executa as etapas abaixo.
function sairDaConta() {
    // Nesta etapa, chama localStorage.removeItem com CHAVE_CLIENTE_ATIVO.
    localStorage.removeItem(CHAVE_CLIENTE_ATIVO);
    // Nesta etapa, chama localStorage.removeItem com 'empresaAtiva'.
    localStorage.removeItem('empresaAtiva');
}

// Todas as compras de todos os clientes (lista)
// Define obterCompras; recebe nenhum parâmetro e executa as etapas abaixo.
function obterCompras() {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Encerra a função e devolve o resultado de avalia JSON.parse(localStorage.getItem(CHAVE_COMPRAS)) || [].
        return JSON.parse(localStorage.getItem(CHAVE_COMPRAS)) || [];
    } catch (erro) {
        // Nesta etapa, chama console.error com 'Erro ao ler compras do localStorage:', erro.
        console.error('Erro ao ler compras do localStorage:', erro);
        // Encerra a função e devolve o resultado de monta uma lista com 0 item(ns).
        return [];
    }
}

// Só as compras de um cliente, da mais nova para a mais antiga
// Define obterComprasDoCliente; recebe clienteId e executa as etapas abaixo.
function obterComprasDoCliente(clienteId) {
    // Encerra a função e devolve o resultado de chama obterCompras() .filter((c) => c.clienteId === clienteId) .sort com (a, b) => new Date(b.dataCompra) - new Date(a.dataCompra).
    return obterCompras()
        .filter((c) => c.clienteId === clienteId)
        .sort((a, b) => new Date(b.dataCompra) - new Date(a.dataCompra));
}

// Código do ingresso, garantindo que não repete um que já existe
// Define gerarCodigoIngresso; recebe nenhum parâmetro e executa as etapas abaixo.
function gerarCodigoIngresso() {
    // Define usados: new Set(obterCompras().map((c) => c.codigo))
    const usados = new Set(obterCompras().map((c) => c.codigo));
    // Define codigo: sem valor inicial
    let codigo;
    // Controla a repetição pela condição usados.has(codigo).
    do {
        // Define aleatorio: chama Math.random().toString(36).substring(2, 8).toUpperCase
        const aleatorio = Math.random().toString(36).substring(2, 8).toUpperCase();
        // Atualiza codigo (=) com avalia 'EVT-' + new Date().getFullYear() + '-' + aleatorio.
        codigo = 'EVT-' + new Date().getFullYear() + '-' + aleatorio;
    } while (usados.has(codigo));
    // Encerra a função e devolve o resultado de codigo.
    return codigo;
}

// Salva uma compra nova. Retorna true se deu certo.
// Define salvarCompra; recebe compra e executa as etapas abaixo.
function salvarCompra(compra) {
    // Executa a operação protegida para tratar possíveis exceções.
    try {
        // Define lista: chama obterCompras
        const lista = obterCompras();
        // Nesta etapa, acrescenta um item à lista com compra.
        lista.push(compra);
        // Nesta etapa, persiste dados no armazenamento local com CHAVE_COMPRAS, JSON.stringify(lista).
        localStorage.setItem(CHAVE_COMPRAS, JSON.stringify(lista));
        // Encerra a função e devolve o resultado de chama salvar_json com CHAVE_COMPRAS.
        return salvar_json(CHAVE_COMPRAS);
    } catch (erro) {
        // Nesta etapa, chama console.error com 'Erro ao salvar compra no localStorage:', erro.
        console.error('Erro ao salvar compra no localStorage:', erro);
        // Encerra a função e devolve o resultado de false.
        return false;
    }
}
