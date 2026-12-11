const visor = document.querySelector("#visor");
let expressao = "";

function mostrar() {
  visor.textContent = expressao === "" ? "0" : expressao;
}

document.querySelectorAll("button").forEach((botao) => {
  botao.addEventListener("click", () => {
    const { valor, acao } = botao.dataset;

    if (valor) {
      expressao += valor;
    } else if (acao === "limpar") {
      expressao = "";
    } else if (acao === "apagar") {
      expressao = expressao.slice(0, -1);
    } else if (acao === "igual") {
      try {
        // Apenas dígitos e operadores entram na expressão (botões da tela).
        if (!/^[0-9+\-*/(). ]+$/.test(expressao)) throw new Error("Expressão inválida");
        expressao = String(Function(`return (${expressao})`)());
      } catch {
        expressao = "Erro";
      }
    }

    mostrar();
  });
});

mostrar();
