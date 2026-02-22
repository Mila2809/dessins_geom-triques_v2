// Jour 7 - Algèbre de Boole
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
    };

    p.draw = function () {
        p.background(20, 20, 10);

        const cols = 30;
        const rows = 30;
        const cellW = NP / cols;
        const cellH = NP / rows;

        for (let x = 0; x < cols; x++) {
            for (let y = 0; y < rows; y++) {
                const A = Math.sin(x * 0.4 + t) > 0 ? 1 : 0;
                const B = Math.cos(y * 0.4 + t) > 0 ? 1 : 0;

                const AND = A & B;
                const OR  = A | B;
                const XOR = A ^ B;

                const hue = (XOR * 120 + OR * 60 + AND * 240) % 360;
                const bright = XOR ? 90 : (AND ? 60 : 30);

                p.noStroke();
                p.fill(hue, 80, bright);
                p.rect(x * cellW, y * cellH, cellW - 1, cellH - 1);
            }
        }

        t += 0.04;
    };
};