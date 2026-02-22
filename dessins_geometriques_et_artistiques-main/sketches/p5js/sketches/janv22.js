// Jour 22 - Traceur à stylo (plotter-ready : lignes seulement, pas de fill)
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.noFill();
    };

    p.draw = function () {
        p.background(250, 248, 240);

        p.stroke(20, 20, 50);
        p.strokeWeight(0.8);

        const freqs = [[3, 2], [5, 4], [7, 6]];
        freqs.forEach(([fx, fy], idx) => {
            p.beginShape();
            for (let a = 0; a <= p.TWO_PI + 0.1; a += 0.02) {
                const r = 80 + idx * 40;
                const x = NP / 2 + Math.sin(fx * a + t * (idx + 1) * 0.2) * r;
                const y = NP / 2 + Math.cos(fy * a) * r;
                p.vertex(x, y);
            }
            p.endShape(p.CLOSE);
        });

        for (let y = 80; y < NP - 80; y += 6) {
            const wave = Math.sin(y * 0.05 + t) * 30;
            const xStart = 80 + wave;
            const xEnd = NP - 80 + wave;
            p.stroke(20, 20, 50, 60);
            p.line(xStart, y, xEnd, y);
        }

        p.stroke(20, 20, 50);
        for (let x = 120; x < NP - 120; x += 60) {
            for (let y2 = 120; y2 < NP - 120; y2 += 60) {
                const r = 10 + Math.sin(x * 0.02 + y2 * 0.02 + t) * 8;
                p.circle(x, y2, r);
            }
        }

        p.stroke(20, 20, 50);
        p.strokeWeight(1.5);
        p.rect(40, 40, NP - 80, NP - 80);
        p.rect(45, 45, NP - 90, NP - 90);

        t += 0.02;
    };
};