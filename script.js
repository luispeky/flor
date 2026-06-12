// Gera partículas de pólen flutuando a partir da flor, com variação
// aleatória de posição, tamanho, deslocamento e tempo.
function gerarParticulas(palco) {
  const container = palco.querySelector(".particulas");
  if (!container) return;
  container.innerHTML = "";

  const QTD = 14;
  for (let i = 0; i < QTD; i++) {
    const p = document.createElement("span");
    p.className = "particula";

    const tamanho = 4 + Math.random() * 6;          // 4–10px
    const desvioX = (Math.random() - 0.5) * 140;     // sopro lateral
    const offsetX = (Math.random() - 0.5) * 60;      // posição inicial
    const dur = 5 + Math.random() * 4;               // 5–9s
    const delay = 5 + Math.random() * 5;             // começa após florescer

    p.style.width = tamanho + "px";
    p.style.height = tamanho + "px";
    p.style.marginLeft = offsetX + "px";
    p.style.setProperty("--dx", desvioX + "px");
    p.style.setProperty("--dur", dur + "s");
    p.style.setProperty("--delay", delay + "s");

    container.appendChild(p);
  }
}

// Reinicia toda a animação: clonar a cena faz o navegador reexecutar
// as animações CSS do zero.
function ligarReplay(cena) {
  gerarParticulas(cena.querySelector(".palco"));

  const botao = cena.querySelector(".replay");
  botao.addEventListener("click", () => {
    const clone = cena.cloneNode(true);
    cena.replaceWith(clone);
    ligarReplay(clone);
  });
}

ligarReplay(document.querySelector(".cena"));
