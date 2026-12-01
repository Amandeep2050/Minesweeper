const r = require("raylib");
const {
    createBoard,
    getClickedCell,
    flagCell,
    uncoverCells,
    drawBoard,
} = require("./board");

const running = function () {
    return !r.WindowShouldClose();
};

const getCellPos = function (x, y, pixelSize, boardSize) {
    const positions = [];

    for (let i = 0; i < boardSize; i++) {
        const row = [];
        const currX = x + i * pixelSize;

        for (let j = 0; j < boardSize; j++) {
            const currY = y + j * pixelSize;
            row.push({ x: currX, y: currY });
        }
        positions.push(row);
    }
    return positions;
};

const setup = function () {
    const screen = {
        WIDTH: 900,
        HEIGHT: 900,
        TITLE: "MineSweeper",
        FPS: 60,
    };

    const boardConfig = {
        boardSize: 10,
        noOfMines: 10,
    };

    const gameState = {
        board: createBoard(boardConfig.boardSize, boardConfig.noOfMines),
        isGameOver: false,
    };

    const pixelSize = (screen.WIDTH - 100) / boardConfig.boardSize;
    const cellPos = getCellPos(50, 50, pixelSize, boardConfig.boardSize);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(60);

    return {
        screen,
        gameState,
        pixelSize,
        cellPos,
    };
};

const update = function (world) {
    if (world.gameState.isGameOver) {
        return;
    }

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_RIGHT)) {
        const clickedCell = getClickedCell(world.cellPos, world.pixelSize);

        flagCell(world.gameState.board, clickedCell);
    }

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const clickedCell = getClickedCell(world.cellPos, world.pixelSize);

        uncoverCells(world.gameState, clickedCell);
    }
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    drawBoard(world.cellPos, world.gameState.board, world.pixelSize);

    if (world.gameState.isGameOver) {
        r.DrawText("Game Over", 5, 5, 20, r.RED);
    }

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
