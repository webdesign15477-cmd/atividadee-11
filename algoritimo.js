let nota1 = Number(prompt("Digite a primeira nota:"));
let nota2 = Number(prompt("Digite a segunda nota:"));
let media = (nota1 + nota2) / 2;
let mensagem = "";
if (media >= 0 && media <= 4.5) {
mensagem = "Reprovado: " + media.toFixed(1);
document.writeln('Reprovado')
} else if (media >= 4.6 && media <= 5.9) {
mensagem = "Aprovado por média: " + media.toFixed(1);
document.writeln('Aprovado por média')
} else if (media >= 6 && media <= 9.9) {
mensagem = "Aprovado, acima da média: " + media.toFixed(1);
document.writeln('Aprovado, acima da média')
} else if (media === 10) {
mensagem = "Aprovado com média máxima, Parabéns: " + media.toFixed(1);
document.writeln('Aprovado com média máxima, Parabéns')
} else {
 mensagem = "Nota inválida";
 document.writeln('Nota inválida')
}