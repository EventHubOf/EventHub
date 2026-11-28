// Define validarCPF; recebe cpf e executa as etapas abaixo.
function validarCPF(cpf) {
    // Atualiza cpf (=) com substitui trechos do texto com /[^0-9]/g, ''.
    cpf = String(cpf).replace(/[^0-9]/g, '');

    // tamanho errado ou todos os dígitos iguais (111.111.111-11 etc.) => inválido
    // Verifica cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf); executa este ramo somente se a condição for verdadeira.
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        // Encerra a função e devolve o resultado de false.
        return false;
    }

    // Define n: transforma os itens da lista com Number
    const n = cpf.split('').map(Number);

    // Define soma1: 0
    let soma1 = 0;
    // Repete o bloco: inicialização let i = 0, condição i < 9 e atualização i++.
    for (let i = 0; i < 9; i++) {
        // Atualiza soma1 (+=) com avalia n[i] * (10 - i).
        soma1 += n[i] * (10 - i);
    }
    // Define dgt1: avalia 11 - (soma1 % 11)
    let dgt1 = 11 - (soma1 % 11);
    // Verifica dgt1 >= 10; executa este ramo somente se a condição for verdadeira.
    if (dgt1 >= 10) dgt1 = 0;

    // Define soma2: 0
    let soma2 = 0;
    // Repete o bloco: inicialização let i = 0, condição i < 9 e atualização i++.
    for (let i = 0; i < 9; i++) {
        // Atualiza soma2 (+=) com avalia n[i] * (11 - i).
        soma2 += n[i] * (11 - i);
    }
    // Atualiza soma2 (+=) com avalia dgt1 * 2.
    soma2 += dgt1 * 2;
    // Define dgt2: avalia 11 - (soma2 % 11)
    let dgt2 = 11 - (soma2 % 11);
    // Verifica dgt2 >= 10; executa este ramo somente se a condição for verdadeira.
    if (dgt2 >= 10) dgt2 = 0;

    // Encerra a função e devolve o resultado de avalia dgt1 === n[9] && dgt2 === n[10].
    return dgt1 === n[9] && dgt2 === n[10];
}

// Define validarCNPJ; recebe cnpj e executa as etapas abaixo.
function validarCNPJ(cnpj) {
    // Atualiza cnpj (=) com substitui trechos do texto com /[^0-9]/g, ''.
    cnpj = String(cnpj).replace(/[^0-9]/g, '');

    // Verifica cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj); executa este ramo somente se a condição for verdadeira.
    if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) {
        // Encerra a função e devolve o resultado de false.
        return false;
    }

    // Define tamanho: avalia cnpj.length - 2
    let tamanho = cnpj.length - 2;
    // Define numeros: chama cnpj.substring com 0, tamanho
    let numeros = cnpj.substring(0, tamanho);
    // Define digitos: chama cnpj.substring com tamanho
    const digitos = cnpj.substring(tamanho);
    // Define soma: 0
    let soma = 0;
    // Define pos: avalia tamanho - 7
    let pos = tamanho - 7;

    // Repete o bloco: inicialização let i = tamanho, condição i >= 1 e atualização i--.
    for (let i = tamanho; i >= 1; i--) {
        // Atualiza soma (+=) com avalia Number(numeros.charAt(tamanho - i)) * pos--.
        soma += Number(numeros.charAt(tamanho - i)) * pos--;
        // Verifica pos < 2; executa este ramo somente se a condição for verdadeira.
        if (pos < 2) pos = 9;
    }

    // Define resultado: (soma % 11) < 2 ? 0 : 11 - (soma % 11)
    let resultado = (soma % 11) < 2 ? 0 : 11 - (soma % 11);
    // Verifica resultado !== Number(digitos.charAt(0)); executa este ramo somente se a condição for verdadeira.
    if (resultado !== Number(digitos.charAt(0))) return false;

    // Atualiza tamanho (+=) com 1.
    tamanho += 1;
    // Atualiza numeros (=) com chama cnpj.substring com 0, tamanho.
    numeros = cnpj.substring(0, tamanho);
    // Atualiza soma (=) com 0.
    soma = 0;
    // Atualiza pos (=) com avalia tamanho - 7.
    pos = tamanho - 7;

    // Repete o bloco: inicialização let i = tamanho, condição i >= 1 e atualização i--.
    for (let i = tamanho; i >= 1; i--) {
        // Atualiza soma (+=) com avalia Number(numeros.charAt(tamanho - i)) * pos--.
        soma += Number(numeros.charAt(tamanho - i)) * pos--;
        // Verifica pos < 2; executa este ramo somente se a condição for verdadeira.
        if (pos < 2) pos = 9;
    }

    // Atualiza resultado (=) com (soma % 11) < 2 ? 0 : 11 - (soma % 11).
    resultado = (soma % 11) < 2 ? 0 : 11 - (soma % 11);
    // Verifica resultado !== Number(digitos.charAt(1)); executa este ramo somente se a condição for verdadeira.
    if (resultado !== Number(digitos.charAt(1))) return false;

    // Encerra a função e devolve o resultado de true.
    return true;
}