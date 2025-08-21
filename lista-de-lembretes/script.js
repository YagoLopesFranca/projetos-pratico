const formulario = document.querySelector("#formulario");
const inputLembrete = document.querySelector("#inputLembrete");
const btnLimparTudo = document.querySelector("#btnLimparTudo");
const listaLembretes = document.querySelector("#listaLembretes");

function carregarLembretes() {
  const lembretesSalvos = localStorage.getItem("lembretes");

  if (lembretesSalvos) {
    const arrayLembretes = JSON.parse(lembretesSalvos);
    arrayLembretes.forEach((lembrete) => {
      adicionarNaTela(lembrete);
    });
  }
}

function adicionarNaTela(texto) {
  const li = document.createElement("li");
  li.textContent = texto;
  listaLembretes.appendChild(li);
  li.appendChild(botaoRemover);
}

const botaoRemover = document.createElement("button");
botaoRemover.textContent = "❌";

botaoRemover.addEventListener("click", () => {
  li.remove();
  l;
});

function salvarLembretes() {
  const lembretes = [];
  document.querySelectorAll("#listaLembretes li").forEach((li) => {
    lembretes.push(li.textContent);
  });
  localStorage.setItem("lembretes", JSON.stringify(lembretes));
}

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = inputLembrete.value.trim();
  if (!texto) return;

  adicionarNaTela(texto);
  salvarLembretes();
  inputLembrete.value = "";
});

btnLimparTudo.addEventListener("click", () => {
  listaLembretes.innerHTML = "";
  localStorage.removeItem("lembretes");
});

carregarLembretes();
