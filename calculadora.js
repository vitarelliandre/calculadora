
function calcularIMC(){
    //Entrada de dados
    let peso = Number(document.getElementById("peso").value)
    let altura = Number(document.getElementById("altura").value)

    //Processamento
    let resultado = peso/altura ** 2

    //Saída IMC
    let imcFormatado = resultado.toFixed(1).replace("." , ",")
    document.getElementById("resultadoFormatado").textContent = `IMC: ${imcFormatado}`

    //Saída Classificação IMC
    let classificacao = "";

    if (resultado < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (resultado < 25) {
        classificacao = "Peso normal";
    } else if (resultado < 30) {
        classificacao = "Sobrepeso";
    } else if (resultado < 35) {
        classificacao = "Obesidade grau I";
    } else if (resultado < 40) {
        classificacao = "Obesidade grau II";
    } else {
        classificacao = "Obesidade grau III";
    }
    document.getElementById("classificacaoIMC").textContent = `Classificação: ${classificacao}`;
}
