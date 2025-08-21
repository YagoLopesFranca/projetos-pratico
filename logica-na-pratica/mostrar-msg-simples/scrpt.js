const botaoAdicionar = document.getElementById("botaoAdicionar");
const inputMensagem = document.getElementById("inputMensagem");
const listaTarefas = document.getElementById("listaTarefas");

const mensagem = [];

function removerNome(nomeParaRemover) {
  const index = mensagem.indexOf(nomeParaRemover);
  if (index > -1) {
    mensagem.splice(index, 1);
  }

  renderizarLista();
}

function renderizarLista() {
  listaTarefas.innerHTML = "";

  mensagem.forEach((itemDaLista) => {
    const li = document.createElement("li");
    li.textContent = itemDaLista;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "❌";
    botaoRemover.style.marginLeft = "100px";
    botaoRemover.style.border = "none";
    botaoRemover.style.backgroundColor = "transparent";
    botaoRemover.style.cursor = "pointer";

    botaoRemover.addEventListener("click", () => {
      removerNome(itemDaLista);
    });

    li.appendChild(botaoRemover);
    listaTarefas.appendChild(li);
  });
}

botaoAdicionar.addEventListener("click", () => {
  const mensagemDigitada = inputMensagem.value.trim();
  if (mensagemDigitada !== "") {
    mensagem.push(mensagemDigitada);
    inputMensagem.value = "";
    renderizarLista();
  }
});
renderizarLista();
