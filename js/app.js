let totalFinal;
limpar();

function adicionar()
{
    let produto = document.getElementById(`produto`).value;
    let nomeProduto = produto.split(`-`)[0];
    let valorProduto = produto.split(`R$`)[1];
    let quantidade = document.getElementById(`quantidade`).value;

    let somaValorQuantidade = quantidade * valorProduto;

    let listaCarrinho = document.getElementById(`lista-produtos`);

    listaCarrinho.innerHTML = listaCarrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${valorProduto}</span>
        </section>`;

    totalFinal = totalFinal + somaValorQuantidade;

    let campoTotal = document.getElementById(`valor-total`);

    campoTotal.textContent = `R$${totalFinal},00`;

    document.getElementById(`quantidade`).value = ``;
}

function limpar()
{
    totalFinal = 0;
    document.getElementById(`lista-produtos`).innerHTML = ``;
    document.getElementById(`valor-total`).textContent = `R$0,00`;
}