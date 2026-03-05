let valorP=window.prompt("qual o valor total do Produto?")
let valorE=window.prompt("qual o valor de entrada?")
let percentual=window.prompt("qual o percentual de juros?")
let nParcelas=window.prompt("qual o numero das parcelas?")

let conta=Number(valorP)-Number(valorE);
let contaT=Number(conta)*Number(percentual)/Number(100);
let total=Number(conta)+Number(contaT);
let totall=total/Number(nParcelas);

window.document.writeln(`o produto com o valor de: ${valorP} <br\>
    com a entrada de: ${valorE}<br\>
    e percentual de juros de: ${percentual} <br\>
    e com ${nParcelas} de parcelas<br\>
    Apos o valor da entrada o produto fica: ${conta}<br\>
    O Total de juros aplicados fica de: ${total}<br\>
    E o Valor de cada parcela é de: ${totall} `)