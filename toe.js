
const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");

const playerXCard = document.getElementById("playerX");
const playerOCard = document.getElementById("playerO");

const restartBtn = document.getElementById("restartBtn");
const newGameBtn = document.getElementById("newGameBtn");

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";

let gameActive = true;

let scoreX = 0;
let scoreO = 0;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = Number(cell.dataset.index);

        if (board[index] !== "" || !gameActive) {
            return;
        }

        board[index] = currentPlayer;

        cell.textContent = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());

        checkWinner();
    });
});

function checkWinner() {

    let winnerPattern = null;

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            winnerPattern = pattern;
            break;
        }
    }

    if (winnerPattern) {

        gameActive = false;

        winnerPattern.forEach(index => {
            cells[index].classList.add("winner");
        });

        statusText.textContent =
            "🎉 Player " + currentPlayer + " Wins!";

        if (currentPlayer === "X") {
            scoreX++;
            scoreXText.textContent = scoreX;
        } else {
            scoreO++;
            scoreOText.textContent = scoreO;
        }

        return;
    }

    if (!board.includes("")) {

        gameActive = false;

        statusText.textContent = "🤝 It's a Draw!";

        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateTurn();
}

function updateTurn() {

    statusText.textContent =
        "Player " + currentPlayer + "'s Turn";

    playerXCard.classList.toggle(
        "active",
        currentPlayer === "X"
    );

    playerOCard.classList.toggle(
        "active",
        currentPlayer === "O"
    );
}

function restartRound() {

    board = ["", "", "", "", "", "", "", "", ""];

    gameActive = true;

    currentPlayer = "X";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x", "o", "winner");
    });

    updateTurn();
}

function newGame() {

    scoreX = 0;
    scoreO = 0;

    scoreXText.textContent = "0";
    scoreOText.textContent = "0";

    restartRound();
}

restartBtn.addEventListener("click", restartRound);

newGameBtn.addEventListener("click", newGame);
