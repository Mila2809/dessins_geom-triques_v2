// Jour 9 - Automate cellulaire fou
window.createSketch = function (p) {
    const NP = 600;
    const CELL = 10;
    const COLS = NP / CELL;
    const ROWS = NP / CELL;
    let grid, nextGrid;
    let t = 0;

    function makeGrid() {
        return Array.from({ length: COLS }, () =>
            Array.from({ length: ROWS }, () => Math.random() > 0.7 ? 1 : 0)
        );
    }

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        grid = makeGrid();
        nextGrid = makeGrid();
        p.frameRate(10);
    };

    p.draw = function () {
        p.background(20, 20, 10);

        for (let x = 0; x < COLS; x++) {
            for (let y = 0; y < ROWS; y++) {
                let neighbors = 0;
                for (let dx = -1; dx <= 1; dx++) {
                    for (let dy = -1; dy <= 1; dy++) {
                        if (dx === 0 && dy === 0) continue;
                        const nx = (x + dx + COLS) % COLS;
                        const ny = (y + dy + ROWS) % ROWS;
                        neighbors += grid[nx][ny];
                    }
                }

                const cell = grid[x][y];
                if (cell === 1) {
                    nextGrid[x][y] = (neighbors === 2 || neighbors === 5) ? 1 : 0;
                } else {
                    nextGrid[x][y] = (neighbors === 1 || neighbors === 4) ? 1 : 0;
                }

                if (grid[x][y] === 1) {
                    const hue = (x * 5 + y * 3 + t * 2) % 360;
                    p.fill(hue, 80, 90);
                    p.noStroke();
                    p.rect(x * CELL, y * CELL, CELL - 1, CELL - 1, 2);
                }
            }
        }

        [grid, nextGrid] = [nextGrid, grid];
        t++;

        let alive = grid.flat().reduce((a, b) => a + b, 0);
        if (alive < 10) grid = makeGrid();
    };
};