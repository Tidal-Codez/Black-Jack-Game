const startBtn = document.querySelector("#play-game");
const newBtn = document.querySelector("#new-card")
let msgEl = document.querySelector("#msg");
let sumEl = document.querySelector("#sum");
let cardsEl = document.querySelector("#cards");
let playerEl = document.querySelector("#player-El");

let getRandomCard = () => {
    num = Math.floor(Math.random() * 13) + 1;
    if (num===1) {
        num = 11;
    }
    if (num > 10) {
        num = 10;
    }
    return num;
}

let sentence = "Cards : ";
let firstCard = null;
let secondCard = null;
let cards = [];
let sum = null;
let hasBlackJack = false;
let isAlive = false;
let msg = "";

let player = {
    name : "Tidal Code",
    chips : 145,
    sayHello : let = () => {
        console.log("hello");
    }
}

playerEl.innerHTML = player["name"] + ": " + "$ " + player["chips"]

player.sayHello();

let checkCards = (ms) => {
    if (sum<21) {
        ms = "Do you want to draw a new card?";
    }else if (sum === 21) {
        ms = "You got blackjack!";
        hasBlackJack = true;
    }else {
        ms = "You are out of the Game!";
        isAlive = false;
    }
    return ms;
}

let renderElements = (cardsEl, sumEl, msgEl, cards, sentence) => {
    for (i = 0; i < cards.length; i++) {
        sentence += cards[i] + " ";
    }
    cardsEl.innerHTML = sentence;
    sumEl.innerHTML = "Sum : " + sum;
    msgEl.innerHTML = msg;
}
let newCard = () => {
    if(isAlive && !hasBlackJack) {
        thirdCard = getRandomCard();
        cards.push(thirdCard);
        length = cards.length;
        sum += cards[length-1];
        Game();
    }
    
}
let Game = () => {
    msg = checkCards(msg);
    renderElements(cardsEl, sumEl, msgEl, cards, sentence);
}

let startGame = () => { 
    if (cards.length === 0) {
        isAlive = true;
        firstCard = getRandomCard();
        secondCard = getRandomCard();
        cards.push(firstCard, secondCard);
        sum = firstCard + secondCard;
        Game();
    }
    
}

startBtn.addEventListener("click", startGame);
newBtn.addEventListener("click", newCard);

