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

//===========================================================
// SEÇÃO 2 - CUPONS DE DESCONTO
// ==========================================================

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
    { nome : " Camiseta " , preco : 50 , quantidade : 2 } ,
    { nome : " Tenis " , preco : 150 , quantidade : 1 }
      ];
    console.log(finalizarCompra(itens , "DESC10"));

// Teste da funcionalidade - 01 - Carrinho
    console.log("Quantidade de itens:", contarItens(itens));

// 01. Desconto de 10% (Subtotal 250 -> 225)
    console.log("Desconto de 10%:" , finalizarCompra(itens, "DESC10"));

// 02. Desconto de 20% (Subtotal 250 -> 225)
    console.log("Desconto de 20%:" , finalizarCompra(itens, "DESC20"));

// 03. Compra abaixo do valor mínimo (Subtotal 100 -> Total 100)
    const itensValorBaixo = [{ nome: "Calça", preco: 100, quantidade: 1}];
      console.log("Abaixo do mínimo:", finalizarCompra(itensValorBaixo, "DESC20"));

// 04. Desconto fixo (Subtotal 250 -> Total 235)
    console.log("Desconto fixo:" , finalizarCompra(itens, "FRETEGRATIS"));

// 05. Cupom inválido (Subtotal 250 -> Total 250)
    console.log("Cupom inválido:" , finalizarCompra(itens, "INVALIDO"));

// 06. Desconto superior ao subtotal (Subtotal 10 -> Total 0)
    const itensBaratos = [{ nome: "Meia", preco: 10, quantidade: 1 }];
      console.log("Desconto maior que subtotal:", finalizarCompra(itensBaratos, "FRETEGRATIS"));
