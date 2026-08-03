const board = document.getElementById("board");
const restartBtn = document.getElementById("restart");
const mineCount = document.getElementById("mineCount");
const timer = document.getElementById("timer");

const rows = 10;
const cols = 10;
const mines = 10;

let cells = [];
let gameOver = false;
let time = 0;
let timerInterval;

function startTimer() {
    clearInterval(timerInterval);
    time = 0;
    timer.textContent = time;

    timerInterval = setInterval(() => {
        time++;
        timer.textContent = time;
    }, 1000);
}

function createBoard() {
    board.innerHTML = "";
    cells = [];
    gameOver = false;
    restartBtn.textContent = "😊";
    mineCount.textContent = mines;

    let minePositions = [];

    while (minePositions.length < mines) {
        let pos = Math.floor(Math.random() * rows * cols);
        if (!minePositions.includes(pos))
            minePositions.push(pos);
    }

    for (let i = 0; i < rows * cols; i++) {

        const cell = document.createElement("div");
        cell.classList.add("cell");

        cell.dataset.mine = minePositions.includes(i);
        cell.dataset.revealed = "false";
        cell.dataset.flag = "false";

        board.appendChild(cell);
        cells.push(cell);

        cell.addEventListener("click", () => reveal(cell));

        cell.addEventListener("contextmenu", (e) => {
            e.preventDefault();

            if (gameOver) return;

            if (cell.dataset.revealed === "true") return;

            if (cell.dataset.flag === "false") {
                cell.dataset.flag = "true";
                cell.textContent = "🚩";
            } else {
                cell.dataset.flag = "false";
                cell.textContent = "";
            }
        });

    }

    startTimer();
}

function reveal(cell) {

    if (gameOver) return;

    if (cell.dataset.flag === "true") return;

    if (cell.dataset.revealed === "true") return;

    cell.dataset.revealed = "true";
    cell.classList.add("revealed");

    if (cell.dataset.mine === "true") {

        cell.classList.add("mine");
        cell.textContent = "💣";

        restartBtn.textContent = "💥";

        revealAllMines();

        gameOver = true;

        clearInterval(timerInterval);

        alert("Game Over!");

        return;
    }

    const index = cells.indexOf(cell);

    const count = countMines(index);

    if (count > 0) {

        cell.textContent = count;

    } else {

        revealNeighbours(index);

    }

    checkWin();
}

function countMines(index) {

    let count = 0;

    const r = Math.floor(index / cols);
    const c = index % cols;

    for (let i = -1; i <= 1; i++) {

        for (let j = -1; j <= 1; j++) {

            const nr = r + i;
            const nc = c + j;

            if (
                nr >= 0 &&
                nr < rows &&
                nc >= 0 &&
                nc < cols
            ) {

                const neighbour = nr * cols + nc;

                if (cells[neighbour].dataset.mine === "true")
                    count++;

            }

        }

    }

    return count;

}

function revealNeighbours(index) {

    const r = Math.floor(index / cols);
    const c = index % cols;

    for (let i = -1; i <= 1; i++) {

        for (let j = -1; j <= 1; j++) {

            const nr = r + i;
            const nc = c + j;

            if (
                nr >= 0 &&
                nr < rows &&
                nc >= 0 &&
                nc < cols
            ) {

                const neighbour = nr * cols + nc;

                if (cells[neighbour].dataset.revealed === "false")
                    reveal(cells[neighbour]);

            }

        }

    }

}

function revealAllMines() {

    cells.forEach(cell => {

        if (cell.dataset.mine === "true") {

            cell.classList.add("mine");
            cell.textContent = "💣";

        }

    });

}

function checkWin() {

    let safe = cells.filter(c =>
        c.dataset.mine === "false" &&
        c.dataset.revealed === "true"
    ).length;

    if (safe === rows * cols - mines) {

        gameOver = true;

        clearInterval(timerInterval);

        restartBtn.textContent = "😎";

        alert("Congratulations! You Won!");

    }

}

restartBtn.addEventListener("click", createBoard);

createBoard();
