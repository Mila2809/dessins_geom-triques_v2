// Jour 16 - Ordre et désordre
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
    };

    p.draw = function () {
        p.background(20, 10, 10);

        const cols = 20;
        const cell = NP / cols;
        const chaos = (Math.sin(t * 0.5) + 1) / 2;

        for (let col = 0; col < cols; col++) {
            for (let row = 0; row < cols; row++) {
                const cx = col * cell + cell / 2;
                const cy = row * cell + cell / 2;

                const rx = cx + p.map(p.noise(col * 0.5, row * 0.5, t * 0.3), 0, 1, -cell, cell) * chaos;
                const ry = cy + p.map(p.noise(col * 0.5 + 100, row * 0.5 + 100, t * 0.3), 0, 1, -cell, cell) * chaos;

                const hue = (col * 10 + row * 8 + t * 20) % 360;
                const size = cell * 0.4 * (1 - chaos * 0.5);

                p.noStroke();
                p.fill(hue, 70, 80);
                p.rect(rx - size / 2, ry - size / 2, size, size, size * 0.2 * chaos);
            }
        }

        const lineX = NP * chaos;
        p.stroke(0, 0, 100, 0.5);
        p.strokeWeight(2);
        p.line(lineX, 0, lineX, NP);

        p.noStroke();
        p.fill(0, 0, 80);
        p.textSize(18);
        p.textAlign(p.LEFT);
        p.text("ORDRE", 20, 30);
        p.textAlign(p.RIGHT);
        p.text("DÉSORDRE", NP - 20, 30);

        t += 0.02;
    };
};