const paragrafo = document.querySelector("#contador");
const botaoContar = document.querySelector("#botaoContar");
const botaoLimpar = document.querySelector("#botaoLimpar");

let contador = localStorage.getItem("contador");

if (contador === null) {
  contador = 0;
} else {
  contador = parseInt(contador);
}

paragrafo.textContent = "contador: " + contador;

botaoContar.addEventListener("click", () => {
  contador++;
  paragrafo.textContent = "contador: " + contador;
  localStorage.setItem("contador", contador);
});

botaoLimpar.addEventListener("click", () => {
  contador = 0;
  paragrafo.textContent = "Contador: " + contador;
  localStorage.setItem("contador", contador);
});
