// Jour 5 - Écrire "Genuary" sans police de caractères
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    const letters = {
        G: [[1,0,0,0],[0,0,0,1],[0,1,1,1],[1,1,1,0.5],[0.5,0.5,1,0.5]],
        E: [[0,0,0,1],[0,0,1,0],[0,0.5,0.8,0.5],[0,1,1,1]],
        N: [[0,1,0,0],[0,0,1,1],[1,1,1,0]],
        U: [[0,0,0,0.8],[0,0.8,0.5,1],[0.5,1,1,0.8],[1,0.8,1,0]],
        A: [[0,1,0.5,0],[0.5,0,1,1],[0.2,0.5,0.8,0.5]],
        R: [[0,1,0,0],[0,0,1,0],[1,0,1,0.5],[1,0.5,0,0.5],[0,0.5,1,1]],
        Y: [[0,0,0.5,0.5],[1,0,0.5,0.5],[0.5,0.5,0.5,1]],
    };

    const word = "GENUARY";
    const lw = 60;
    const lh = 80;
    const startX = (NP - word.length * (lw + 10)) / 2;
    const startY = NP / 2 - lh / 2;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.strokeCap(p.ROUND);
    };

    p.draw = function () {
        p.background(15, 15, 25);

        word.split("").forEach((ch, i) => {
            const ox = startX + i * (lw + 10);
            const segs = letters[ch] || [];
            segs.forEach((s, j) => {
                const hue = (i * 40 + j * 15 + t * 2) % 360;
                p.colorMode(p.HSB);
                p.stroke(hue, 80, 100);
                p.strokeWeight(4);
                p.line(
                    ox + s[0] * lw, startY + s[1] * lh,
                    ox + s[2] * lw, startY + s[3] * lh
                );
            });
        });

        t += 1;
    };
};