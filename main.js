const formContato = document.getElementById('form-contato');
const corpoTabela = document.querySelector('tbody');
const inputTelefone = document.getElementById('telefone-contato');

const contatos = [];
const MIN_DIGITOS_TELEFONE = 10;
const MAX_DIGITOS_TELEFONE = 11;

formContato.addEventListener('submit', function (event) {
    event.preventDefault();
    adicionaContato();
    atualizaTabela();
    formContato.reset();
});

function adicionaContato() {
    const inputNome = document.getElementById('nome-contato');

    const nome = inputNome.value.trim();
    const telefone = inputTelefone.value.trim();

    const quantidadeDigitos = telefone.length;
    const telefoneValido = quantidadeDigitos >= MIN_DIGITOS_TELEFONE && quantidadeDigitos <= MAX_DIGITOS_TELEFONE;

    if (!telefoneValido) {
        alert(`O telefone deve ter entre ${MIN_DIGITOS_TELEFONE} e ${MAX_DIGITOS_TELEFONE} dígitos.`);
        inputTelefone.focus();
        return;
    }

    const contatoJaExiste = contatos.some(contato =>
        contato.nome.toLowerCase() === nome.toLowerCase() &&
        contato.telefone === telefone
    );

    if (contatoJaExiste) {
        alert('Este contato já foi cadastrado.');
        return;
    }

    contatos.push({ nome, telefone });
}

function atualizaTabela() {
    corpoTabela.innerHTML = contatos
        .map(contato => `
            <tr>
                <td>${contato.nome}</td>
                <td>${contato.telefone}</td>
            </tr>
        `)
        .join('');
}
