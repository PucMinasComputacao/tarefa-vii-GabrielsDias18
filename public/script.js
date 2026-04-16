
let nome = prompt("Qual é o seu nome?");
let renda = Number(prompt("Qual é a sua renda mensal?"));
while (isNaN(renda) || renda <= 0) {
    renda = Number(prompt("Valor inválido! Digite um número positivo para a renda mensal:"));
}

let qtdDespesas = Number(prompt("Quantas despesas você quer informar? (Mínimo 1 e Máximo 5)"));
while (isNaN(qtdDespesas)) {
    qtdDespesas = Number(prompt("Por favor, digite um número válido para a quantidade:"));
}
if (qtdDespesas < 1) {
    qtdDespesas = 1;
} else if (qtdDespesas > 5) {
    qtdDespesas = 5;
}

let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    let valorDespesa = Number(prompt("Digite o valor da despesa " + i + ":"));

    while (isNaN(valorDespesa) || valorDespesa < 0) {
        valorDespesa = Number(prompt("Valor inválido! Digite um número para a despesa " + i + ":"));
    }

    totalDespesas += valorDespesa;
}

let sobra = renda - totalDespesas;
let mensagemClassificacao = "";

if (totalDespesas > renda) {
    mensagemClassificacao = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {

    if (sobra >= (renda * 0.30)) {
        mensagemClassificacao = " Ótimo: boa margem de sobra.";
    } else {
        mensagemClassificacao = " Ok: dá para melhorar a sobra.";
    }
}

let resultadoFinal = 
    "--- RESUMO DO ORÇAMENTO ---\n" +
    "Nome: " + nome + "\n" +
    "Renda: R$ " + renda.toFixed(2) + "\n" +
    "Total de Despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
    "Sobra: R$ " + sobra.toFixed(2) + "\n" +
    "Classificação: " + mensagemClassificacao;

alert(resultadoFinal);
console.log(resultadoFinal);
