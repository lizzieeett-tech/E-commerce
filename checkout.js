//===========================================================
// SEÇÃO 1 - CARRINHO 
//=========================================================== 

function finalizarCompra(itens, codigoCupom) {
    const subtotal = calcularSubTotal(itens);
    const total = aplicarCupons(subtotal, codigoCupom);

    const quantidade = contarItens(itens);
    const total = subtotal * 0.90;

    return {
        quantidadeItens: 0,
        subtotal: subtotal,
        desconto: 0,
        total: total
    }
}