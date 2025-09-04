// ---- Data for chocolate types (4 cards; 2 per row) ----
const TYPE_CARDS = [
  {
    name: "Dark Chocolate",
    desc: "Bold cocoa intensity (70–90%) with notes of espresso and dried fruits. Perfect for purists.",
    img: "./dark.jpeg",
  },
  {
    name: "Milk Chocolate",
    desc: "Creamy, smooth and comforting (35–55% cocoa). Pairs beautifully with nuts and caramel.",
    img: "./milk.jpeg",
  },
  {
    name: "White Chocolate",
    desc: "Silky cocoa butter base with vanilla notes. Sweet, velvety and melt-in-mouth.",
    img: "./white.jpeg",
  },
  {
    name: "Truffles",
    desc: "Luxe bite-sized ganache centres — classic dark, hazelnut praline, raspberry and more.",
    img: "./truffles.jpeg",
  },
];

const $ = (q, ctx = document) => ctx.querySelector(q);

function renderTypeCards() {
  const wrap = $("#typeCards");
  wrap.innerHTML = "";
  TYPE_CARDS.forEach((t) => {
    const card = document.createElement("article");
    card.className = "type-card";

    const img = document.createElement("img");
    img.className = "type-img";
    img.src = t.img;
    img.alt = `${t.name}`;

    const body = document.createElement("div");
    body.className = "type-body";
    body.innerHTML = `<h3>${t.name}</h3><p>${t.desc}</p>`;

    card.append(img, body);
    wrap.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  renderTypeCards();
});
