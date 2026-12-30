const campo1 = document.getElementById("input");
const campo2 = document.getElementById("input2");
const operacao = document.getElementById("operacao");
const botao = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

function calcular(a, b, operacao) {
  if (operacao === "+") return a + b;
  if (operacao === "-") return a - b;
  if (operacao === "*") return a * b;
  if (operacao === "/") return a / b;
}

function mostrarResultado() {
  const numero1 = Number(campo1.value);
  const numero2 = Number(campo2.value);
  const sinal = operacao.value;

  resultado.textContent = calcular(numero1, numero2, sinal);
}

botao.addEventListener("click", mostrarResultado);