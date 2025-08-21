const formulario = document.querySelector("#formulario");
const container = document.querySelector(".container");
const inputTarefa = document.querySelector("#inputTarefa");
const listaTarefa = document.querySelector(".listaTarefa");
const contador = document.querySelector("#contador");

// Função para Atualizar tarefas
function atualizarContador() {
  const pendentes = document.querySelectorAll(
    ".listaTarefa li:not(.concluido)"
  ).length;
  contador.textContent = pendentes;
}

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!inputTarefa.value.trim()) return;

  // cria um elemento li
  const novaTarefa = document.createElement("li");

  // Pega o texto digitado e coloca no li
  novaTarefa.textContent = inputTarefa.value;

  // Adiciona a nova tarefa ao DOM, por exemplo, dentro de uma lista de tarefas
  listaTarefa.appendChild(novaTarefa);

  // Criar um botao
  const botaoRemover = document.createElement("button");
  botaoRemover.textContent = "❌";

  // Função para remover tarefa
  botaoRemover.addEventListener("click", () => {
    novaTarefa.remove();
    atualizarContador();
  });

  novaTarefa.addEventListener("click", () => {
    novaTarefa.classList.toggle("concluido"); //Alterna entre concluido e não conluido
    atualizarContador(); // Atualiza a contagem ao marcar/desmarcar
  });

  //  Adicionar botão ao <li>
  novaTarefa.appendChild(botaoRemover);

  // Adicionar a tarefa à lista
  listaTarefa.appendChild(novaTarefa);

  // Limpar input
  inputTarefa.value = "";

  atualizarContador(); // Atualiza o contador ao adicionar uma tarefa
});
