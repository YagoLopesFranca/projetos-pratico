// const inputTarefas = document.getElementById("inputTarefas");
// const selectCategoria = document.getElementById("selectCategoria");
// const botaoAdicionar = document.getElementById("botaoAdicionar");
// const listaDeTarefas = document.getElementById("listaDeTarefas");
// const selectFiltroCategoria = document.getElementById("selectFiltroCategoria");

// const lista = JSON.parse(localStorage.getItem("tarefas")) || [];

// function getPrioridadePeso(prioridade) {
//   switch (prioridade) {
//     case "trabalho":
//       return 1;
//     case "estudos":
//       return 2;
//     case "pessoal":
//       return 3;
//     default:
//       return 99;
//   }
// }

// function renderizarLista() {
//   listaDeTarefas.innerHTML = "";

//   lista.sort((a, b) => {
//     const pesoA = getPrioridadePeso(a.categoria);
//     const pesoB = getPrioridadePeso(b.categoria);
//     return pesoA - pesoB;
//   });

//   const filtroAtualCategoria = selectFiltroCategoria.value;

//   const categoriaFiltrada = lista.filter((item) => {
//     if (filtroAtualCategoria === "todos") {
//       return true;
//     }
//     return item.categoria === filtroAtualCategoria;
//   });

//   categoriaFiltrada.forEach((item) => {
//     const li = document.createElement("li");

//     const itemText = document.createElement("span");
//     itemText.textContent = `${item.nome} - Categoria: ${item.categoria}`;

//     if (item.concluido) {
//       itemText.classList.add("concluido");
//     }

//     if (item.categoria === "trabalho") {
//       li.classList.add("trabalho");
//     } else if (item.categoria === "estudos") {
//       li.classList.add("estudos");
//     } else if (item.categoria === "pessoal") {
//       li.classList.add("pessoal");
//     }

//     li.appendChild(itemText);

//     const botaoConcluir = document.createElement("button");
//     botaoConcluir.textContent = item.concluido
//       ? "✅ Concluído"
//       : "▶️ Não Conluído";
//     botaoConcluir.style.backgroundColor = "transparent";
//     botaoConcluir.style.marginLeft = "8px";
//     botaoConcluir.style.border = "none";
//     botaoConcluir.style.cursor = "pointer";
//     botaoConcluir.style.color = item.concluido ? "green" : "lightgrey";

//     botaoConcluir.addEventListener("click", () => {
//       const tarefasOriginalIndex = lista.findIndex((c) => c.id === item.id);
//       if (tarefasOriginalIndex > -1) {
//         lista[tarefasOriginalIndex].concluido =
//           !lista[tarefasOriginalIndex].concluido;
//       }
//       localStorage.setItem("tarefas", JSON.stringify(lista));
//       renderizarLista();
//     });

//     const botaoRomover = document.createElement("button");
//     botaoRomover.textContent = "❌";
//     botaoRomover.style.backgroundColor = "transparent";
//     botaoRomover.style.marginLeft = "8px";
//     botaoRomover.style.border = "none";
//     botaoRomover.style.cursor = "pointer";

//     botaoRomover.addEventListener("click", () => {
//       const tarefasOriginalIndex = lista.findIndex((c) => c.id === item.id);
//       if (tarefasOriginalIndex > -1) {
//         lista.splice(tarefasOriginalIndex, 1);
//       }
//       renderizarLista();
//     });

//     const botaoEditar = document.createElement("button");
//     botaoEditar.textContent = "✏️ Editar";
//     botaoEditar.style.backgroundColor = "transparent";
//     botaoEditar.style.border = "none";
//     botaoEditar.style.marginLeft = "8px";
//     botaoEditar.style.cursor = "pointer";

//     botaoEditar.addEventListener("click", () => {
//       const tarefasOriginalIndex = lista.findIndex((c) => c.id === item.id);
//       if (tarefasOriginalIndex > -1) {
//         const novoNome = prompt(
//           "Digite uma nova tarefa: ",
//           lista[tarefasOriginalIndex].nome
//         );
//         const novaCategoria = prompt(
//           "Digite uma nova categoria: [traba, estudo, pessoal] ",
//           lista[tarefasOriginalIndex].categoria
//         );

//         if (novoNome && novaCategoria) {
//           lista[tarefasOriginalIndex].nome = novoNome.trim();
//           lista[tarefasOriginalIndex].categoria = novaCategoria.toLowerCase();
//         }
//       }

//       renderizarLista();
//     });

//     li.appendChild(botaoConcluir);
//     li.appendChild(botaoEditar);
//     li.appendChild(botaoRomover);
//     listaDeTarefas.appendChild(li);
//   });
// }

// botaoAdicionar.addEventListener("click", () => {
//   const nome = inputTarefas.value.trim();
//   const categoria = selectCategoria.value;

//   if (nome !== "" && categoria !== "") {
//     lista.push({
//       id: Date.now(),
//       nome: nome,
//       categoria: categoria,
//       concluido: false,
//     });

//     inputTarefas.value = "";
//     selectCategoria.value = "";
//   }

//   localStorage.setItem("tarefas", JSON.stringify(lista));

//   renderizarLista();
// });

// selectFiltroCategoria.addEventListener("change", renderizarLista);
// renderizarLista();

const nomes = [
  "Carlos",
  "Camila",
  "Maria",
  "Marcos",
  "Ana",
  "Mariana",
  "João",
  "Miguel",
];

nomes.sort();

const filtrada = nomes.filter((nome) => nome.toLowerCase().startsWith("c"));

filtrada.forEach((nomes, index) => {
  console.log(`${index + 1}. ${nomes}`);
});
