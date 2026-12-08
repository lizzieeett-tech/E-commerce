//===========================================================
// SEÇÃO 1 - CARRINHO 
//=========================================================== 

function finalizarCompra(itens, codigoCupom) {
    const subtotal = calcularSubTotal(itens);
    const total = aplicarCupons(subtotal, codigoCupom);

    const quantidade = contarItens(itens);
    const desconto = subtotal - total;

}