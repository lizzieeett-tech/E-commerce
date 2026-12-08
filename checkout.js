//===========================================================
// SEÇÃO 2 - FINALIZACAO DA COMPRA 
//=========================================================== 

function finalizarCompra(itens, codigoCupom) {
    const subtotal = calcularSubTotal(itens);
    const total = aplicarCupons(subtotal, codigoCupom);

    const quantidade = contarItens(itens);
    const desconto = subtotal - total;

    return {
        quantidadeItens: 0,
        subtotal: subtotal,
        desconto: 0,
        total: total
    }
}