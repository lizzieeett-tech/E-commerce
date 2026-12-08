
//===========================================================
// SEÇÃO 1 - CARRINHO 
//=========================================================== 

function calcularSubtotal ( itens ) {
    let subtotal = 0;
        for (let item of itens ) {
        subtotal += item . preco * item . quantidade ;
    }
    return subtotal ;
}

function contarItens ( itens ) {
    let total = 0;

    for(let item of itens) {
        total += item.quantidade;
    }
}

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
>>>>>>> b1ac617bf9af9454d22f81995db799b65db43a8f

    return 0;
}

//===========================================================
// SEÇÃO 2 - CUPONS DE DESCONTO
// ==========================================================

function aplicarCupom(subtotal, codigo) {
    let total = subtotal;

    if (codigo === "DESC10") {
        total = subtotal * 0.90;
    }

    // TODO: implementar o cupom DESC20.

    // TODO: implementar o cupom FRETEGRATIS.

    // TODO: garantir que o valor nao seja negativo.

    return total;
}


// ==========================================================
// SEÇÃO 3 - FINALIZACAO DA COMPRA
// ==========================================================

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
>>>>>>> b1ac617bf9af9454d22f81995db799b65db43a8f
