const r = require("raylib");
const { isPointInBounds } = require("./geometry");

const randomBetween = function (lower, upper) {
    return Math.floor(lower + Math.random() * (upper - lower));
};

const getNeigbours = function (board, row, col) {
    const rowStart = Math.max(0, row - 1);
    const rowEnd = Math.min(board.length - 1, row + 1);
    const colStart = Math.max(0, col - 1);
    const colEnd = Math.min(board[row].length - 1, col + 1);

    const negibours = [];

    for (let i = rowStart; i <= rowEnd; i++) {
        for (let j = colStart; j <= colEnd; j++) {
            negibours.push({ row: i, col: j });
        }
    }
    return negibours;
};

const updateNegibours = function (board, row, col) {
    const negibours = getNeigbours(board, row, col);

    for (const { row, col } of negibours) {
        board[row][col].noOfMinesNear += board[row][col].isMine ? 0 : 1;
    }
};

const addMines = function (board, mines) {
    for (const { row, col } of mines) {
        board[row][col].isMine = true;
        board[row][col].noOfMinesNear = -1;

        updateNegibours(board, row, col);
    }
};

const getMines = function (gridSize, noOfMines) {
    const mines = [];

    for (let i = 0; i < noOfMines; i++) {
        const row = randomBetween(0, gridSize);
        const col = randomBetween(0, gridSize);

        mines.push({ row, col });
    }
    return mines;
};

const getEmptyBoard = function (size) {
    const board = [];
    for (let row = 0; row < size; row++) {
        const rowArr = [];

        for (let col = 0; col < size; col++) {
            rowArr.push({
                isUncover: false,
                isMine: false,
                isFlaged: false,
                noOfMinesNear: 0,
            });
        }
        board.push(rowArr);
    }
    return board;
};

const createBoard = function (size, noOfMines) {
    let board = getEmptyBoard(size);

    const mines = getMines(size, noOfMines);
    addMines(board, mines);

    return board;
};

const getText = function (cell) {
    if (cell.isMine) {
        return "O`*";
    }

    return cell.noOfMinesNear === 0 ? "" : cell.noOfMinesNear;
};

const drawCell = function ({ x, y }, cell, pixelSize) {
    r.DrawRectangle(x, y, pixelSize, pixelSize, r.GREEN);

    if (cell.isUncover) {
        const text = getText(cell);

        r.DrawRectangle(x, y, pixelSize, pixelSize, r.WHITE);
        r.DrawText(
            `${text}`,
            x + pixelSize / 3,
            y + pixelSize / 3,
            pixelSize / 2,
            r.BLACK,
        );
    }

    if (cell.isFlaged) {
        r.DrawRectangle(x, y, pixelSize, pixelSize, r.RED);
        r.DrawText(
            "|>",
            x + pixelSize / 3,
            y + pixelSize / 3,
            pixelSize / 2,
            r.BLACK,
        );
    }

    r.DrawRectangleLines(x, y, pixelSize, pixelSize, r.BLACK);
};

const drawBoard = function (cellPositions, board, pixelSize) {
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            drawCell(cellPositions[i][j], board[i][j], pixelSize);
        }
    }
};

const uncoverNeigbours = function (board, row, col) {
    if (board[row][col].noOfMinesNear === 0 && board[row][col].isUncover) {
        const negibours = getNeigbours(board, row, col);

        for (const { row, col } of negibours) {
            if (board[row][col].isUncover === false) {
                uncoverCells(board, { row, col });
            }
        }
    }
};

const gameOver = function () {
    console.log("Game Over: Coming soon");
};

const uncoverCells = function (board, { row, col }) {
    board[row][col].isUncover = !board[row][col].isFlaged;

    if (board[row][col].isMine && !board[row][col].isFlaged) gameOver();

    uncoverNeigbours(board, row, col);

    return board;
};

const getClickedCell = function (cellsPos, pixelSize) {
    const mousePos = r.GetMousePosition();

    for (let i = 0; i < cellsPos.length; i++) {
        for (let j = 0; j < cellsPos[i].length; j++) {
            if (isPointInBounds(cellsPos[i][j], pixelSize, mousePos)) {
                return { row: i, col: j };
            }
        }
    }
    return { row: 0, col: 0 };
};

const flagCell = function (board, cell) {
    const { row, col } = cell;
    board[row][col].isFlaged =
        !board[row][col].isFlaged && !board[row][col].isUncover;
};

module.exports = {
    createBoard,
    drawBoard,
    getClickedCell,
    flagCell,
    uncoverCells,
};
