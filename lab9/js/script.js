const cards = [
    { name: "6", value: 6, img: "PNG-cards-1.3/6_of_spades.png" },
    { name: "7", value: 7, img: "PNG-cards-1.3/7_of_spades.png" },
    { name: "8", value: 8, img: "PNG-cards-1.3/8_of_hearts.png" },
    { name: "9", value: 9, img: "PNG-cards-1.3/9_of_spades.png" },
    { name: "10", value: 10, img: "PNG-cards-1.3/10_of_spades.png" },
    { name: "Валет", value: 2, img: "PNG-cards-1.3/jack_of_hearts.png" },
    { name: "Дама", value: 3, img: "PNG-cards-1.3/queen_of_hearts.png" },
    { name: "Король", value: 4, img: "PNG-cards-1.3/king_of_hearts.png" },
    { name: "Туз", value: 11, img: "PNG-cards-1.3/ace_of_spades.png" }
];


let userScore = 0;
let computerScore = 0;
let attempt = 0;
const maxAttempts = 3;


let playerName = prompt("Введіть ваше ім'я:", "User");
if (!playerName || playerName.trim() === "") {
    playerName = "User";
}
playerName = playerName.trim().slice(0, 60);
document.getElementById("userName").textContent = playerName;


const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");
const userScoreEl = document.getElementById("userScore");
const computerScoreEl = document.getElementById("computerScore");
const attemptTextEl = document.getElementById("attemptText");
const messageEl = document.getElementById("message");


const userCardImg = document.getElementById("userCardImg");
const userCardPlaceholder = document.getElementById("userCardPlaceholder");
const computerCardImg = document.getElementById("computerCardImg");
const computerCardPlaceholder = document.getElementById("computerCardPlaceholder");


function renderCard(card, imgEl, placeholderEl) {
    if (card.img.startsWith("PLACEHOLDER_")) {
        imgEl.style.display = "none";
        placeholderEl.style.display = "block";
        placeholderEl.textContent = `${card.name} (${card.value} очок)`;
    } else {
        placeholderEl.style.display = "none";
        imgEl.alt = `${card.name} (${card.value} очок)`;
        imgEl.onerror = function() {
            imgEl.style.display = "none";
            placeholderEl.style.display = "block";
            placeholderEl.textContent = `${card.name} (${card.value} очок)`;
        };
        imgEl.src = card.img;
        imgEl.style.display = "block";
    }
}


generateBtn.addEventListener("click", function() {
    if (attempt >= maxAttempts) return;


    attempt++;
    attemptTextEl.textContent = `Спроба ${attempt} з ${maxAttempts}`;


    let userCard = cards[Math.floor(Math.random() * cards.length)];
    let computerCard = cards[Math.floor(Math.random() * cards.length)];


    renderCard(userCard, userCardImg, userCardPlaceholder);
    renderCard(computerCard, computerCardImg, computerCardPlaceholder);


    userScore += userCard.value;
    computerScore += computerCard.value;


    userScoreEl.textContent = userScore;
    computerScoreEl.textContent = computerScore;


    if (attempt === maxAttempts) {
        if (userScore > computerScore) {
            messageEl.textContent = `Переміг ${playerName}! Рахунок ${userScore} : ${computerScore}`;
        } else if (userScore < computerScore) {
            messageEl.textContent = `Переміг Computer! Рахунок ${computerScore} : ${userScore}`;
        } else {
            messageEl.textContent = `Нічия! Рахунок ${userScore} : ${computerScore}`;
        }


        generateBtn.style.display = "none";
        resetBtn.style.display = "inline-block";
    }
});


resetBtn.addEventListener("click", function() {
    userScore = 0;
    computerScore = 0;
    attempt = 0;


    userScoreEl.textContent = "0";
    computerScoreEl.textContent = "0";
    attemptTextEl.textContent = "Спроба 0 з 3";
    messageEl.textContent = "Натисніть Generate для початку гри.";


    userCardImg.style.display = "none";
    userCardPlaceholder.style.display = "block";
    userCardPlaceholder.textContent = "Карта";


    computerCardImg.style.display = "none";
    computerCardPlaceholder.style.display = "block";
    computerCardPlaceholder.textContent = "Карта";


    generateBtn.style.display = "inline-block";
    resetBtn.style.display = "none";
});
