const inputMensagem = document.getElementById("inputMensagem");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaTarefas = document.getElementById("listaTarefas");

const lista = [];

function renderizarLista() {
  listaTarefas.innerHTML = "";

  lista.forEach((index) => {
    const li = document.createElement("li");
    li.textContent = index;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "Remover";
    botaoRemover.style.marginLeft = "10px";
    botaoRemover.style.backgroundColor = "red";
    botaoRemover.style.color = "white";
    botaoRemover.style.border = "none";
    botaoRemover.style.cursor = "pointer";

    botaoRemover.addEventListener("click", () => {
      const indexOriginalIndex = lista.indexOf(index);
      if (indexOriginalIndex > -1) {
        lista.splice(indexOriginalIndex, 1);
        renderizarLista();
      }
    });

    li.appendChild(botaoRemover);
    listaTarefas.appendChild(li);
  });
}

botaoAdicionar.addEventListener("click", () => {
  const tarefa = inputMensagem.value.trim();

  if (tarefa !== "") {
    lista.push(tarefa);

    inputMensagem.value = "";
    renderizarLista();
  }
});
