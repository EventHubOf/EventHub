// Funções utilitárias de máscara com Regex

// Define apenasDigitos; recebe valor e executa as etapas abaixo.
function apenasDigitos(valor) {
    // Encerra a função e devolve o resultado de substitui trechos do texto com /\D/g, ''.
    return valor.replace(/\D/g, '');
}

// Define aplicarMascaraCPF; recebe valor e executa as etapas abaixo.
function aplicarMascaraCPF(valor) {
    // Define digitos: chama apenasDigitos(valor).slice com 0, 11
    const digitos = apenasDigitos(valor).slice(0, 11);
    // Encerra a função e devolve o resultado de substitui trechos do texto com /(\d{3})(\d{1,2})$/, '$1-$2'.
    return digitos
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

// Define aplicarMascaraCNPJ; recebe valor e executa as etapas abaixo.
function aplicarMascaraCNPJ(valor) {
    // Define digitos: chama apenasDigitos(valor).slice com 0, 14
    const digitos = apenasDigitos(valor).slice(0, 14);
    // Encerra a função e devolve o resultado de substitui trechos do texto com /(\d{4})(\d{1,2})$/, '$1-$2'.
    return digitos
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1/$2')
        .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
}

// Formato 00.000.000-0 (9 dígitos numéricos, 12 caracteres com pontos e traço)
// Define aplicarMascaraRG; recebe valor e executa as etapas abaixo.
function aplicarMascaraRG(valor) {
    // Define digitos: chama apenasDigitos(valor).slice com 0, 9
    const digitos = apenasDigitos(valor).slice(0, 9);
    // Encerra a função e devolve o resultado de substitui trechos do texto com /\.(\d{3})(\d{1})$/, '.$1-$2'.
    return digitos
        .replace(/^(\d{2})(\d)/, '$1.$2')
        .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d{1})$/, '.$1-$2');
}

// Suporta fixo (10 dígitos: (00) 0000-0000) e celular (11 dígitos: (00) 00000-0000)
// Define aplicarMascaraTelefone; recebe valor e executa as etapas abaixo.
function aplicarMascaraTelefone(valor) {
    // Define digitos: chama apenasDigitos(valor).slice com 0, 11
    const digitos = apenasDigitos(valor).slice(0, 11);
    // Verifica digitos.length <= 10; executa este ramo somente se a condição for verdadeira.
    if (digitos.length <= 10) {
        // Encerra a função e devolve o resultado de substitui trechos do texto com /(\d{4})(\d{1,4})$/, '$1-$2'.
        return digitos
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{4})(\d{1,4})$/, '$1-$2');
    }
    // Encerra a função e devolve o resultado de substitui trechos do texto com /(\d{5})(\d{1,4})$/, '$1-$2'.
    return digitos
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
}

// Define aplicarMascaraCEP; recebe valor e executa as etapas abaixo.
function aplicarMascaraCEP(valor) {
    // Define digitos: chama apenasDigitos(valor).slice com 0, 8
    const digitos = apenasDigitos(valor).slice(0, 8);
    // Encerra a função e devolve o resultado de substitui trechos do texto com /(\d{5})(\d{1,3})$/, '$1-$2'.
    return digitos.replace(/(\d{5})(\d{1,3})$/, '$1-$2');
}

// Helper para remover a máscara antes de enviar ou salvar no banco (ex.: tb_usuario / tb_empresa)
// Define removerMascara; recebe valor e executa as etapas abaixo.
function removerMascara(valor) {
    // Encerra a função e devolve o resultado de chama apenasDigitos com valor.
    return apenasDigitos(valor);
}

// Vincula uma função de máscara ao evento 'input' de um elemento encontrado pelo seletor
// Define vincularMascara; recebe seletor, funcaoMascara e executa as etapas abaixo.
function vincularMascara(seletor, funcaoMascara) {
    // Define campo: localiza elemento(s) no HTML com seletor
    const campo = document.querySelector(seletor);
    // Verifica !campo; executa este ramo somente se a condição for verdadeira.
    if (!campo) return;

    // Nesta etapa, registra uma reação ao evento com 'input', (evento) => { evento.target.value = funcaoMascara(evento.target.value); }.
    campo.addEventListener('input', (evento) => {
        // Atualiza evento.target.value (=) com chama funcaoMascara com evento.target.value.
        evento.target.value = funcaoMascara(evento.target.value);
    });
}

// Inicialização nos formulários do Event Hub
// Nesta etapa, registra uma reação ao evento com 'DOMContentLoaded', () => { // Campos compartilhados (Usuário e Empresa) vincularMascara('#cpf', aplicarMascar.
document.addEventListener('DOMContentLoaded', () => {
    // Campos compartilhados (Usuário e Empresa)
    // Nesta etapa, chama vincularMascara com '#cpf', aplicarMascaraCPF.
    vincularMascara('#cpf', aplicarMascaraCPF);
    // Nesta etapa, chama vincularMascara com '#cep', aplicarMascaraCEP.
    vincularMascara('#cep', aplicarMascaraCEP);

    // Formulário de Cadastro de Empresa (#form-cadastro-empresa)
    // Nesta etapa, chama vincularMascara com '#form-cadastro-empresa #cnpj', aplicarMascaraCNPJ.
    vincularMascara('#form-cadastro-empresa #cnpj', aplicarMascaraCNPJ);
    // Nesta etapa, chama vincularMascara com '#form-cadastro-empresa input[name="telefone_empresa"]', aplicarMascaraTelefone.
    vincularMascara('#form-cadastro-empresa input[name="telefone_empresa"]', aplicarMascaraTelefone);
    // Nesta etapa, chama vincularMascara com '#form-cadastro-empresa input[name="resp_rg"]', aplicarMascaraRG.
    vincularMascara('#form-cadastro-empresa input[name="resp_rg"]', aplicarMascaraRG);
    // Nesta etapa, chama vincularMascara com '#form-cadastro-empresa input[name="resp_telefone"]', aplicarMascaraTelefone.
    vincularMascara('#form-cadastro-empresa input[name="resp_telefone"]', aplicarMascaraTelefone);

    // Formulário de Cadastro de Usuário (#form-cadastro)
    // Nesta etapa, chama vincularMascara com '#form-cadastro input[name="rg"]', aplicarMascaraRG.
    vincularMascara('#form-cadastro input[name="rg"]', aplicarMascaraRG);
    // Nesta etapa, chama vincularMascara com '#form-cadastro input[name="telefone"]', aplicarMascaraTelefone.
    vincularMascara('#form-cadastro input[name="telefone"]', aplicarMascaraTelefone);
});