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

