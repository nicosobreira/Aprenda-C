// Velocidades em palavras por minuto.
const TEXTO_POR_MINUTO = 200;
const CODIGO_POR_MINUTO = 150; // código é lido (e entendido) bem mais devagar

// Módulos menores que isso (rascunhos, listas de TODO) não mostram o tempo.
const MINIMO_PALAVRAS = 150;

// Respostas e dicas são prática, não leitura. Mude para true se quiser contá-las.
const CONTAR_BLOCOS_FECHADOS = false;

// Elementos que não fazem parte do que o leitor lê.
const IGNORAR = ".headerlink, .katex-mathml, .mermaid, video, .md-source-file";

const contar = (texto) => (texto.match(/\S+/g) ?? []).length;

document$.subscribe(() => {
  document.querySelector(".tempo-leitura")?.remove();

  // Só nos módulos, não em exercícios, índice etc.
  if (!location.pathname.includes("/modulos/")) return;

  const artigo = document.querySelector("article.md-content__inner");
  const titulo = artigo?.querySelector("h1");
  if (!artigo || !titulo) return;

  const clone = artigo.cloneNode(true);

  clone.querySelectorAll(IGNORAR).forEach((el) => el.remove());

  // Em abas (ex.: Windows/Linux/macOS), o leitor só lê uma.
  clone.querySelectorAll(".tabbed-set").forEach((conjunto) => {
    conjunto.querySelector(".tabbed-labels")?.remove();
    conjunto
      .querySelectorAll(".tabbed-block:not(:first-child)")
      .forEach((aba) => aba.remove());
  });

  if (!CONTAR_BLOCOS_FECHADOS) {
    clone.querySelectorAll("details").forEach((el) => el.remove());
  }

  // Só `pre`: o código inline (`<code>`) continua no texto normal.
  let palavrasCodigo = 0;
  clone.querySelectorAll("pre").forEach((bloco) => {
    palavrasCodigo += contar(bloco.textContent);
    bloco.remove();
  });

  const palavrasTexto = contar(clone.textContent);
  if (palavrasTexto + palavrasCodigo < MINIMO_PALAVRAS) return;

  const minutos = Math.max(
    1,
    Math.round(
      palavrasTexto / TEXTO_POR_MINUTO + palavrasCodigo / CODIGO_POR_MINUTO,
    ),
  );

  const aviso = document.createElement("p");
  aviso.className = "tempo-leitura";
  aviso.textContent = `Leitura: ${minutos} min`;
  titulo.insertAdjacentElement("afterend", aviso);
});
