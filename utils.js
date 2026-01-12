export function calcularTotal(produtos) {
return produtos.reduce((total, p) => total + p.preco, 0);
}


export function validarProduto(nome, preco) {
return nome.trim() !== "" && preco > 0;
}