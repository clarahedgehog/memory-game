const cardArray = [
  { name: 'pig one', img: 'images/one.jpg' },
  { name: 'pig two', img: 'images/two.jpg' },
  { name: 'pig three', img: 'images/three.jpg' },
  { name: 'pig four', img: 'images/four.jpg' },
  { name: 'pig five', img: 'images/five.jpg' },
  { name: 'pig six', img: 'images/six.jpg' },
  { name: 'pig one', img: 'images/one.jpg' },
  { name: 'pig two', img: 'images/two.jpg' },
  { name: 'pig three', img: 'images/three.jpg' },
  { name: 'pig four', img: 'images/four.jpg' },
  { name: 'pig five', img: 'images/five.jpg' },
  { name: 'pig six', img: 'images/six.jpg' },
]

cardArray.sort(() => 0.5 - Math.random())

const gridDisplay = document.querySelector('.main-content')
const resultDisplay = document.querySelector('#result')
resultDisplay.textContent = ""
let cardsChosen = []
let cardsChosenIds = []
let cardsWon = []

function createBoard() {
  for (let i = 0; i < cardArray.length; i++) {
    const card = document.createElement('img')
    card.setAttribute('src', 'images/card.png')
    card.setAttribute('data-id', i)
    card.addEventListener('click', flipCard)
    gridDisplay.appendChild(card)

  }
}

async function checkMatch() {
  const cards = document.querySelectorAll('.main-content img')
  const optionOneId = cardsChosenIds[0]
  const optionTwoId = cardsChosenIds[1]

  if (optionOneId === optionTwoId) {
    flipCardTransition(cards[optionOneId], 'images/card.png')
    flipCardTransition(cards[optionTwoId], 'images/card.png')
    cardsChosen = []
    cardsChosenIds = []
    return;
  }

  if (cardsChosen[0] === cardsChosen[1]) {
    cards[optionOneId].removeEventListener('click', flipCard)
    cards[optionTwoId].removeEventListener('click', flipCard)
    cardsWon.push(cardsChosen)
  } else {
    flipCardTransition(cards[optionOneId], 'images/card.png')
    flipCardTransition(cards[optionTwoId], 'images/card.png')
  }

  resultDisplay.textContent = 'Score: ' + cardsWon.length
  cardsChosen = []
  cardsChosenIds = []

  if (cardsWon.length === cardArray.length / 2) {
    while (gridDisplay.hasChildNodes()) {
      gridDisplay.removeChild(gridDisplay.firstChild);
    }
    cardsWon = []
    resultDisplay.textContent = "YOU WIN!"
  }

}

async function flipCard() {
  let cardId = this.getAttribute('data-id')
  cardArray[cardId]
  cardsChosen.push(cardArray[cardId].name)
  cardsChosenIds.push(cardId)
  flipCardTransition(this, cardArray[cardId].img)

  if (cardsChosen.length === 2) {
    setTimeout(checkMatch, 1000)
  }

}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function flipCardTransition(cardElement, imagePath) {
  cardElement.setAttribute('class', 'img-flip')
  await sleep(500);
  cardElement.setAttribute('src', imagePath)
  cardElement.removeAttribute('class', 'img-flip')
}

function startGame() {
  while (gridDisplay.hasChildNodes()) {
    gridDisplay.removeChild(gridDisplay.firstChild);
  }
  cardsWon = []
  resultDisplay.textContent = 'Score: ' + cardsWon.length
  cardArray.sort(() => 0.5 - Math.random())

  createBoard()

  playButton.textContent = "Restart Game"

}

let playButton = document.querySelector(".start-game")
playButton.onclick = () => startGame()



