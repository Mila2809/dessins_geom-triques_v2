// Jour 19 - 16x16
window.createSketch = function (p) {
    const NP = 600;
    const GRID = 16;
    const CELL = NP / GRID;
    let t = 0;
    let grid = [];

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        p.noStroke();

        for (let i = 0; i < GRID * GRID; i++) {
            grid.push(p.random(360));
        }
    };

    p.draw = function () {
        p.background(20);

        for (let col = 0; col < GRID; col++) {
            for (let row = 0; row < GRID; row++) {
                const idx = row * GRID + col;
                const hue = (grid[idx] + t * 40) % 360;

                const cx = col - GRID / 2;
                const cy = row - GRID / 2;
                const dist = Math.sqrt(cx * cx + cy * cy);
                const bright = 50 + Math.sin(dist - t * 3) * 40;

                p.fill(hue, 75, bright);
                p.rect(col * CELL, row * CELL, CELL - 2, CELL - 2, 4);

                p.fill(hue, 40, 100);
                p.rect(col * CELL + CELL * 0.3, row * CELL + CELL * 0.3, CELL * 0.4, CELL * 0.4);
            }
        }

        if (p.mouseIsPressed) {
            for (let i = 0; i < GRID * GRID; i++) {
                grid[i] = p.random(360);
            }
        }

        t += 0.03;
    };
};