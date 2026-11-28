// Busca o endereço automaticamente a partir do CEP digitado (API ViaCEP)
// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { const campoCep = document.getElementById("cep"); if (!campoCep) return; // essa pá.
document.addEventListener("DOMContentLoaded", () => {

    // Define campoCep: localiza elemento(s) no HTML com "cep"
    const campoCep = document.getElementById("cep");
    // Verifica !campoCep; executa este ramo somente se a condição for verdadeira.
    if (!campoCep) return; // essa página não tem campo de CEP, não faz nada

    // Define limparEndereco: define uma função executada quando chamada
    const limparEndereco = () => {
        // Atualiza document.getElementById("rua").value (=) com "".
        document.getElementById("rua").value = "";
        // Atualiza document.getElementById("bairro").value (=) com "".
        document.getElementById("bairro").value = "";
        // Atualiza document.getElementById("cidade").value (=) com "".
        document.getElementById("cidade").value = "";
        // Atualiza document.getElementById("estado").value (=) com "".
        document.getElementById("estado").value = "";
    };

    // Nesta etapa, registra uma reação ao evento com "input", function () { const cep = this.value.replace(/\D/g, ""); if (cep.length === 8) { fetch(`https://viace.
    campoCep.addEventListener("input", function () {
        // Define cep: substitui trechos do texto com /\D/g, ""
        const cep = this.value.replace(/\D/g, "");

        // Verifica cep.length === 8; executa este ramo somente se a condição for verdadeira.
        if (cep.length === 8) {
            // Nesta etapa, realiza uma requisição com error => { console.error("Erro ao buscar CEP:", error); limparEndereco(); alert("Erro ao buscar CEP. Verifique.
            fetch(`https://viacep.com.br/ws/${cep}/json/`)
                .then(response => response.json())
                .then(data => {
                    // Verifica !data.erro; executa este ramo somente se a condição for verdadeira.
                    if (!data.erro) {
                        // Atualiza document.getElementById("rua").value (=) com data.logradouro.
                        document.getElementById("rua").value = data.logradouro;
                        // Atualiza document.getElementById("bairro").value (=) com data.bairro.
                        document.getElementById("bairro").value = data.bairro;
                        // Atualiza document.getElementById("cidade").value (=) com data.localidade.
                        document.getElementById("cidade").value = data.localidade;
                        // Atualiza document.getElementById("estado").value (=) com data.uf.
                        document.getElementById("estado").value = data.uf;
                    } else {
                        // Nesta etapa, chama limparEndereco.
                        limparEndereco();
                        // Nesta etapa, chama alert com "CEP não encontrado!".
                        alert("CEP não encontrado!");
                    }
                })
                .catch(error => {
                    // Nesta etapa, chama console.error com "Erro ao buscar CEP:", error.
                    console.error("Erro ao buscar CEP:", error);
                    // Nesta etapa, chama limparEndereco.
                    limparEndereco();
                    // Nesta etapa, chama alert com "Erro ao buscar CEP. Verifique sua conexão!".
                    alert("Erro ao buscar CEP. Verifique sua conexão!");
                });
        } else {
            // Nesta etapa, chama limparEndereco.
            limparEndereco();
        }
    });

});