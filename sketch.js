const r = require("raylib");
const b = require("./board");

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

    const boardSize = 10;
    const noOfMines = 10;
    const board = b.createBoard(boardSize, noOfMines);

    const pixelSize = (screen.WIDTH - 100) / boardSize;
    const cellPos = getCellPos(50, 50, pixelSize, boardSize);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(60);

    return {
        screen,
        board,
        pixelSize,
        cellPos,
    };
};

const update = function (world) {
    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_RIGHT)) {
        const clickedCell = b.getClickedCell(world.cellPos, world.pixelSize);

        b.flagCell(world.board, clickedCell);
    }

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        const clickedCell = b.getClickedCell(world.cellPos, world.pixelSize);

        b.uncoverCells(world.board, clickedCell);
    }
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    b.drawBoard(world.cellPos, world.board, world.pixelSize);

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
