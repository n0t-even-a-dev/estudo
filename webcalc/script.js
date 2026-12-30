const botoes = document.querySelectorAll("button[data-valor]");

function digitar(evento) {
  visor.value += evento.target.dataset.valor;
}

function calcular() {
  try {
    const conta = visor.value.replaceAll("×", "*").replaceAll("÷", "/");
    resultado.textContent = eval(conta);
  } catch (erro) {
    resultado.textContent = "Erro";
  }
}

function limpar() {
  resultado.textContent = "";
  visor.value = "";
}

for (const botao of botoes) {
  botao.addEventListener("click", digitar);
}
igual.addEventListener("click", calcular);
document.getElementById("limpar").addEventListener("click", limpar);