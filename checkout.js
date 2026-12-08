// ========================================
// SECAO 1 - CARRINHO
// ========================================

function calcularSubtotal(itens) {
    let subtotal = 0;

    for (let item of itens) {
        subtotal += item.preco * item.quantidade;
    }

    return subtotal;
}

function contarItens(itens) {
    // TODO: calcular a quantidade total
    // de unidades presentes no carrinho.

    return 0;
}


// ========================================
// SECAO 2 - CUPONS DE DESCONTO
// ========================================

function aplicarCupom(subtotal, codigo) {
    let total = subtotal;

    if (codigo === "DESC10") {
        total = subtotal * 0.90;
    } else if (codigo === "DESC20" && subtotal >= 200) {
        total = subtotal * 0.8;
    }   else if (codigo === "FRETEGRATIS") {
        total = subtotal - 15;
    }
    if (total < 0) {
        total = 0;
    }
    return total;
}


// ========================================
// SECAO 3 - FINALIZACAO DA COMPRA
// ========================================

function finalizarCompra(itens, codigoCupom) {
    const subtotal = calcularSubtotal(itens);
    const total = aplicarCupom(subtotal, codigoCupom);

    // TODO: calcular a quantidade total de itens.

    // TODO: calcular o valor do desconto.

    return {
        quantidadeItens: 0,
        subtotal: subtotal,
        desconto: 0,
        total: total
    };
}


// ========================================
// SECAO 4 - TESTES
// ========================================

const itens = [
    { nome: "Camiseta", preco: 50, quantidade: 2 },
    { nome: "Tenis", preco: 150, quantidade: 1 }
];

console.log(finalizarCompra(itens, "DESC10"));

// TODO: adicionar os demais cenarios de teste.