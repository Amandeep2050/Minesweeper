const addMines = function (board, mines) {
    for (const { row, col } of mines) {
        board[row][col].isMine = true;
        board[row][col].noOfMinesNear = -1;

        updateNegibours(board, row, col);
    }
};

const getMines = function (size, noOfMines) {
    const mines = [];

    for (let i = 0; i < noOfMines; i++) {
        const row = randomBetween(0, size);
        const col = randomBetween(0, size);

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

module.exports = {
    createBoard,
};
