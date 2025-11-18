const carrossel = document.querySelector('.carrossel');
const imagens = document.querySelectorAll('.carrossel img');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let indice = 0;

function atualizar() {
    carrossel.style.transform = `translateX(${-indice * 100}%)`;
}

next.addEventListener('click', () => {
    indice = (indice + 1) % imagens.length;
    atualizar();
});

prev.addEventListener('click', () => {
    indice = (indice - 1 + imagens.length) % imagens.length;
    atualizar();
});

// play automático
setInterval(() => {
    indice = (indice + 1) % imagens.length;
    atualizar();
}, 5000);


// --- remoção de produtos ---
const inputBusca = document.getElementById("busca");

if (inputBusca) {
    if (inputBusca) {

    inputBusca.addEventListener("keyup", function () {

        // valor digitado pelo usuário
        let valor = this.value.toLowerCase();

        // seleciona todos os produtos
        let produtos = document.querySelectorAll(".item");

        // percorre cada produto
        produtos.forEach(produto => {

            // pega o texto dele
            let textoProduto = produto.innerText.toLowerCase();

            // verifica se o nome contém o texto digitado
            if (textoProduto.includes(valor)) {
                produto.style.display = "block";  // mostra
            } else {
                produto.style.display = "none";   // esconde
            }
        });
    });
}}
