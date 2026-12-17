// Botão de contato: mostra o e-mail
const botaoContato = document.querySelector("#botao-contato");
const emailContato = document.querySelector("#email-contato");

botaoContato.addEventListener("click", function () {
  emailContato.textContent = "Gabrielhl.silva07@gmail.com";
  botaoContato.textContent = "Email exibido";
});
