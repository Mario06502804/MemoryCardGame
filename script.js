
// Container für Karten
const board = document.getElementById("game-board");
// element für gewinn 
const overlay = document.getElementById("win-overlay");
// liste aus 10 Bilder 
const images = [
  "img/EK9.jpg",
  "img/EP3.jpg",
  "img/FD2.jpg",
  "img/FK2R.jpg",
  "img/FK8.jpg",
  "img/S2000.jpg",
  "img/MyEG6.jpg",
  "img/MyDC5.jpg",
  "img/FN2.jpg",
  "img/FL5.jpg"
];
// let card hat jetzt 20 karten also 10 paare 
let cards = [...images, ...images];

// mischt die reihenfolge zufällig 
cards.sort(() => Math.random() - 0.5);

//speichert die aktuelle aufgedeckte karten max.2
let flippedCards = [];

// Anzahl gefundene Paare
let matchedPairs = 0;

// bei jedem eintrag - 
cards.forEach(src => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <div class="card-inner"> 
      <div class="card-front">
        <img src="${src}" alt="Honda">
      </div>
      <div class="card-back">
        <img src="img/Honda.jpg" alt="Honda Logo">
      </div>
    </div>
  `;
  board.appendChild(card);
  card.addEventListener("click", () => flipCard(card, src));
});

// logic fürs prüfen von erste, zweite und paar.
function flipCard(card, src) {
  if (card.classList.contains("flip") || flippedCards.length === 2) return;
  card.classList.add("flip");
  flippedCards.push({ card, src });

  if (flippedCards.length === 2) checkMatch();
}

// vergleich ob beide die gleioche src wenn ja um 1 erhöhen bis 10 paare
function checkMatch() {
  const [first, second] = flippedCards;

  if (first.src === second.src) {
    matchedPairs++;
    flippedCards = [];
    if (matchedPairs === cards.length / 2) {
      // wenn alle 10 erfüllt sind
      // Nach 3 Sekunden Overlay anzeigen (WIN)
      setTimeout(() => {
        overlay.style.display = "flex";
      }, 3000);
    }
    // wenn kein match nach 900ms werden beide nicht paar gedreht 
  } else {
    setTimeout(() => {
      first.card.classList.remove("flip");
      second.card.classList.remove("flip");
      flippedCards = [];
    }, 900);
  }
}
