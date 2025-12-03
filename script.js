function login() {
    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("senha").value;

    if (user === "admin" && pass === "1234") {
        window.location.href = "home.html";
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

const produtos = [
    { nome: "Arroz", img: "arroz.png", DantasCenter: 8, MercadoFernandes: 10, MercadoMaciel: 9 },
    { nome: "Feijão", img: "feijao.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Açúcar", img: "acucar.png", DantasCenter: 3, MercadoFernandes: 4, MercadoMaciel: 3.5 },
    { nome: "Café", img: "cafe.png", DantasCenter: 10, MercadoFernandes: 12, MercadoMaciel: 11 },
    { nome: "Leite", img: "leite.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Pão", img: "pao.png", DantasCenter: 2, MercadoFernandes: 3, MercadoMaciel: 2.5 },
    { nome: "Ovos", img: "ovos.png", DantasCenter: 8, MercadoFernandes: 10, MercadoMaciel: 9 },
    { nome: "Carne", img: "carne.png", DantasCenter: 20, MercadoFernandes: 25, MercadoMaciel: 22 },
    { nome: "Frango", img: "frango.png", DantasCenter: 12, MercadoFernandes: 15, MercadoMaciel: 13 },
    { nome: "Peixe", img: "peixe.png", DantasCenter: 18, MercadoFernandes: 20, MercadoMaciel: 19 },
    { nome: "Queijo", img: "queijo.png", DantasCenter: 15, MercadoFernandes: 18, MercadoMaciel: 16 },
    { nome: "Presunto", img: "presunto.png", DantasCenter: 10, MercadoFernandes: 12, MercadoMaciel: 11 },
    { nome: "Mortadela", img: "mortadela.png", DantasCenter: 8, MercadoFernandes: 10, MercadoMaciel: 9 },
    { nome: "Salsicha", img: "salsicha.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Hambúrguer", img: "hamburguer.png", DantasCenter: 12, MercadoFernandes: 15, MercadoMaciel: 13 },
    { nome: "Batata", img: "batata.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Cebola", img: "cebola.png", DantasCenter: 3, MercadoFernandes: 4, MercadoMaciel: 3.5 },
    { nome: "Tomate", img: "tomate.png", DantasCenter: 5, MercadoFernandes: 6, MercadoMaciel: 5.5 },
    { nome: "Alho", img: "alho.png", DantasCenter: 8, MercadoFernandes: 10, MercadoMaciel: 9 },
    { nome: "Óleo", img: "oleo.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Sal", img: "sal.png", DantasCenter: 2, MercadoFernandes: 3, MercadoMaciel: 2.5 },
    { nome: "Pimenta", img: "pimenta.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Cominho", img: "cominho.png", DantasCenter: 3, MercadoFernandes: 4, MercadoMaciel: 3.5 },
    { nome: "Orégano", img: "oregano.png", DantasCenter: 5, MercadoFernandes: 6, MercadoMaciel: 5.5 },
    { nome: "Macarrão", img: "macarrao.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Molho de Tomate", img: "molho.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Azeite", img: "azeite.png", DantasCenter: 10, MercadoFernandes: 12, MercadoMaciel: 11 },
    { nome: "Vinagre", img: "vinagre.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Mostarda", img: "mostarda.png", DantasCenter: 5, MercadoFernandes: 6, MercadoMaciel: 5.5 },
    { nome: "Ketchup", img: "ketchup.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Maionese", img: "maionese.png", DantasCenter: 8, MercadoFernandes: 10, MercadoMaciel: 9 },
    { nome: "Iogurte", img: "iogurte.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Sorvete", img: "sorvete.png", DantasCenter: 10, MercadoFernandes: 12, MercadoMaciel: 11 },
    { nome: "Bolo", img: "bolo.png", DantasCenter: 15, MercadoFernandes: 18, MercadoMaciel: 16 },
    { nome: "Biscoito", img: "biscoito.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Chocolate", img: "chocolate.png", DantasCenter: 8, MercadoFernandes: 10, MercadoMaciel: 9 },
    { nome: "Refrigerante", img: "refrigerante.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Suco", img: "suco.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Água", img: "agua.png", DantasCenter: 2, MercadoFernandes: 3, MercadoMaciel: 2.5 },
    { nome: "Cigarros", img: "cigarro.png", DantasCenter: 10, MercadoFernandes: 12, MercadoMaciel: 11 },
    { nome: "Filtro de Cigarros", img: "filtro.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Isqueiro", img: "isqueiro.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Sabonete", img: "sabonete.png", DantasCenter: 2, MercadoFernandes: 3, MercadoMaciel: 2.5 },
    { nome: "Shampoo", img: "shampoo.png", DantasCenter: 8, MercadoFernandes: 10, MercadoMaciel: 9 },
    { nome: "Condicionador", img: "condicionador.png", DantasCenter: 10, MercadoFernandes: 12, MercadoMaciel: 11 },
    { nome: "Creme Dental", img: "creme.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Escova de Dentes", img: "escova.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 },
    { nome: "Desodorante", img: "desodorante.png", DantasCenter: 8, MercadoFernandes: 10, MercadoMaciel: 9 },
    { nome: "Papel Higiênico", img: "papel.png", DantasCenter: 4, MercadoFernandes: 5, MercadoMaciel: 4.5 },
    { nome: "Lamba Lamba", img: "lamba.png", DantasCenter: 6, MercadoFernandes: 8, MercadoMaciel: 7 }
];

// CARREGAR PRODUTOS
function carregarProdutos(lista = produtos) {
    let container = document.getElementById("produtos-container");
    container.innerHTML = "";

    lista.forEach(p => {
        let menor = Math.min(p.DantasCenter, p.MercadoFernandes, p.MercadoMaciel);

        container.innerHTML += `
            <div class="produto">
                <img src="img/produtos/${p.img}">
                <h3>${p.nome}</h3>

                <p>DantasCenter: R$ ${p.DantasCenter}</p>
                <p>MercantilFernandes: R$ ${p.MercadoFernandes}</p>
                <p>MercadoMaciel: R$ ${p.MercadoMaciel}</p>

                <div class="melhor-preco">
                    Melhor preço: R$ ${menor}
                </div>
            </div>
        `;
    });
}

carregarProdutos();

// BUSCA
function buscarProduto() {
    const texto = document.getElementById("search").value.toLowerCase();
    const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(texto));
    carregarProdutos(filtrados);
}
