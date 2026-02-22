// Jour 4 - Basse résolution
window.createSketch = function (p) {
    const NP = 600;
    const PIXEL = 20;
    const COLS = NP / PIXEL;
    const ROWS = NP / PIXEL;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.noStroke();
        p.colorMode(p.HSB);
    };

    p.draw = function () {
        for (let x = 0; x < COLS; x++) {
            for (let y = 0; y < ROWS; y++) {
                const n = Math.sin(x * 0.3 + t) * Math.cos(y * 0.3 + t);
                const hue = (n * 180 + 200) % 360;
                const bright = 50 + n * 50;
                p.fill(hue, 70, bright);
                p.rect(x * PIXEL, y * PIXEL, PIXEL, PIXEL);
            }
        }
        t += 0.05;
    };
};