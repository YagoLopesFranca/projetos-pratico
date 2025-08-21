const inputLetra = document.getElementById("inputLetra");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaDeNomes = document.getElementById("listaDeNomes");

const nomes = ["Carlos", "Maria", "Marcos", "Ana", "Mariana", "João", "Miguel"];

function renderizarLista(letraInicial) {
  listaDeNomes.innerHTML = "";

  const letraParaFiltrar = letraInicial ? letraInicial.toLowerCase() : "";

  const filtrada = nomes
    .filter((nome) => nome.toLowerCase().startsWith(letraParaFiltrar))
    .sort();

  filtrada.forEach((nome, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${nome}`;

    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "❌";
    botaoRemover.style.backgroundColor = "transparent";
    botaoRemover.style.marginLeft = "8px";
    botaoRemover.style.cursor = "pointer";

    botaoRemover.addEventListener("click", () => {
      const indexOriginal = nomes.indexOf(nome);
      if (indexOriginal > -1) {
        nomes.splice(indexOriginal, 1);
      }
      renderizarLista(letraInicial);
    });

    li.appendChild(botaoRemover);
    listaDeNomes.appendChild(li);
  });
}

botaoAdicionar.addEventListener("click", () => {
  const nome = inputLetra.value.trim();

  if (nome !== "" && !nomes.includes(nome)) {
    nomes.push(nome);
    inputLetra.value = "";

    renderizarLista(inputLetra.value);
  }
});

inputLetra.addEventListener("input", () => {
  const letraInicial = inputLetra.value.trim();
  renderizarLista(letraInicial);
});

renderizarLista();
