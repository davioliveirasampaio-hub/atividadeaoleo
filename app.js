import { Produto } from './classes.js';
import { calcularTotal, validarProduto } from './utils.js';


const produtos = [];


const form = document.querySelector('#form-produto');
const lista = document.querySelector('#lista');
const totalSpan = document.querySelector('#total');


form.addEventListener('submit', (e) => {
e.preventDefault();


const nome = document.querySelector('#nome').value;
const preco = Number(document.querySelector('#preco').value);


if (!validarProduto(nome, preco)) {
alert('Dados inválidos');
return;
}


const produto = new Produto(nome, preco);
produtos.push(produto);


atualizarTela();
form.reset();
});


function atualizarTela() {
lista.innerHTML = '';


produtos.forEach(p => {
const li = document.createElement('li');
li.textContent = `${p.nome} - R$ ${p.preco.toFixed(2)}`;
lista.appendChild(li);
});


totalSpan.textContent = calcularTotal(produtos).toFixed(2);
}