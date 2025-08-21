const inputTarefa = document.getElementById("novasTarefa");
const botaoAdicionar = document.getElementById("adicionarBtn");
const lista = document.getElementById("listaTarefas");

let tarefas = [];

function renderizarLista() {
  lista.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");
    li.textContent = tarefa.texto;

    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    li.addEventListener("click", () => {
      tarefas[index].concluida = !tarefas[index].concluida;
      renderizarLista();
    });

    lista.appendChild(li);
  });
}

botaoAdicionar.addEventListener("click", () => {
  const texto = inputTarefa.value.trim();

  if (texto !== "") {
    tarefas.push({
      texto: texto,
      concluida: false,
    });

    inputTarefa.value = "";
    renderizarLista();
  }
});
