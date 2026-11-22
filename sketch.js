const r = require("raylib");

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    const screen = {
        WIDTH: 900,
        HEIGHT: 900,
        TITLE: "MineSweeper",
        FPS: 60,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.WIDTH, screen.HEIGHT, screen.TITLE);
    r.SetTargetFPS(60);

    return {
        screen,
    };
}

function update(world) {
    // change the state
}

function draw(world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangle(10, 10, 100, 100, r.RED);

    r.EndDrawing();
}

function teardown() {
    r.CloseWindow();
}

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
