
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

    return 0;
}

//===========================================================
// SEÇÃO 2 - CUPONS DE DESCONTO
// ==========================================================




// ==========================================================
// SEÇÃO 3 - FINALIZACAO DA COMPRA
// ==========================================================




// ==========================================================
// SECÃO 4 - TESTES
// ==========================================================