const r = require("raylib");
const b = require("./board");

const running = function () {
    return !r.WindowShouldClose();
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

    console.log(board);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(60);

    return {
        screen,
        board,
        pixelSize,
    };
};

const update = function (world) {
    // change the state
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    b.drawBoard(50, 50, world.board, world.pixelSize);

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
