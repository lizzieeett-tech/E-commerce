const itens = [
    { nome : " Camiseta " , preco : 50 , quantidade : 2 } ,
    { nome : " Tenis " , preco : 150 , quantidade : 1 }
];

function calcularSubtotal ( itens ) {
    let subtotal = 0;
    for (let item of itens ) {
    subtotal += item . preco * item . quantidade ;
    }
    return subtotal ;
}

function contarItens ( itens ) {


    return 0;
}