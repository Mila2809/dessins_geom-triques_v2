// Jour 26 - Grilles récursives
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    function drawGrid(x, y, w, h, depth) {
        if (depth === 0 || w < 8 || h < 8) {
            const hue = (x + y + t * 20) % 360;
            p.colorMode(p.HSB);
            p.fill(hue, 60, 70, 0.8);
            p.noStroke();
            p.rect(x + 1, y + 1, w - 2, h - 2, 2);
            return;
        }

        const divX = depth % 2 === 0 ? 2 : 3;
        const divY = depth % 2 === 0 ? 2 : 3;

        const cellW = w / divX;
        const cellH = h / divY;

        for (let col = 0; col < divX; col++) {
            for (let row = 0; row < divY; row++) {
                const nx = x + col * cellW;
                const ny = y + row * cellH;

                const n = p.noise(nx * 0.01, ny * 0.01, t * 0.3);
                if (n > 0.45) {
                    drawGrid(nx, ny, cellW, cellH, depth - 1);
                } else {
                    const hue = (nx * 0.5 + ny * 0.3 + t * 30) % 360;
                    p.colorMode(p.HSB);
                    p.fill(hue, 70, 80);
                    p.noStroke();
                    p.rect(nx + 1, ny + 1, cellW - 2, cellH - 2, 2);
                }
            }
        }

        // Bordure
        p.noFill();
        p.stroke(0, 0, 100, 0.3);
        p.strokeWeight(1);
        p.rect(x, y, w, h);
    }

    p.setup = function () {
        p.createCanvas(NP, NP);
    };

    p.draw = function () {
        p.background(15);
        drawGrid(10, 10, NP - 20, NP - 20, 5);
        t += 0.015;
    };
};