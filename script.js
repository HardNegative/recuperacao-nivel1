// Botão de contato: mostra e esconde o e-mail
const botaoContato = document.querySelector("#botao-contato");
const emailContato = document.querySelector("#email-contato");

botaoContato.addEventListener("click", function () {
  if (emailContato.textContent === "") {
    emailContato.textContent = "Gabrielhl.silva07@gmail.com";
    botaoContato.textContent = "Email exibido";
  } else {
    emailContato.textContent = "";
    botaoContato.textContent = "Fale comigo";
  }
});

// Calculadora de média
const botaoCalcular = document.querySelector("#botao-calcular");
const resultadoMedia = document.querySelector("#resultado-media");

botaoCalcular.addEventListener("click", function () {
  const nota1 = Number(document.querySelector("#nota1").value);
  const nota2 = Number(document.querySelector("#nota2").value);
  const media = (nota1 + nota2) / 2;

  if (media >= 6) {
    resultadoMedia.textContent = "Sua média é " + media + " - Aprovado";
  } else {
    resultadoMedia.textContent = "Sua média é " + media + " - Reprovado";
  }
});
