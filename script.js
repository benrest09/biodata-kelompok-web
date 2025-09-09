const cards = document.querySelectorAll('.card');
let current = 0;

function showCard(newIndex, direction) {
  if (newIndex === current) return;

  const currentCard = cards[current];
  const nextCard = cards[newIndex];

  currentCard.classList.remove('active');
  currentCard.classList.add(direction === 'next' ? 'exit-left' : 'exit-right');

  setTimeout(() => {
    currentCard.classList.remove('exit-left', 'exit-right');
    currentCard.style.opacity = 0;
  }, 600);

  nextCard.style.opacity = 1;
  nextCard.classList.add('active');

  current = newIndex;
}

function nextCard() {
  const newIndex = (current + 1) % cards.length;
  showCard(newIndex, 'next');
}

function prevCard() {
  const newIndex = (current - 1 + cards.length) % cards.length;
  showCard(newIndex, 'prev');
}
