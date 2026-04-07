let produtos = [];

function mostrarTela(id) {
    document.querySelector('#tela-cadastro').style.display = 'none';
    document.querySelector('#tela-estoque').style.display = 'none';
    document.querySelector(`#tela-${id}`).style.display = 'block';

    if(id === 'estoque') renderizarEstoque();
}

function cadastrar() {
    const novoProduto = {
        id: Date.now(),
        nome: document.querySelector('#nome').value,
        qtd: parseInt(document.querySelector('#qtd').value),
        validade: document.querySelector('#validade').value
    };
    produtos.push(novoProduto);
    alert("Produto salvo!");
}

function renderizarEstoque() {
    const lista = document.querySelector('#lista-produtos');
    lista.innerHTML = "";

    produtos.forEach(p => {
        item.className = 'card-produto';
        item.innerHTML = `
        <span>${p.nome} - Qtd: <strong>${p.qtd}</strong><span>
        <button onclick="alterarQtd(${p.id}, 1)"> + </button>
        <button onclick="alterarQtd(${p.id}, -1)"> - </button>
        `;

        if(p.qtd < 5) item.style.color = 'red';

        lista.appendChild(item);
    });
}