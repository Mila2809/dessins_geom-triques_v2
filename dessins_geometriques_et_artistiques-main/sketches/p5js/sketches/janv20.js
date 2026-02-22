// Jour 20 - Un seul trait
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let points = [];
    const TOTAL = 1000;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
    };

    p.draw = function () {
        p.background(15, 10, 10);

        points = [];

        for (let i = 0; i < TOTAL; i++) {
            const progress = i / TOTAL;
            const a = progress * p.TWO_PI * 12 + t;

            const r1 = 200 + Math.sin(a * 3 + t) * 60;
            const r2 = 200 + Math.cos(a * 2 + t * 0.7) * 60;

            const x = NP / 2 + Math.cos(a * 3.1) * r1 * 0.5
                     + Math.sin(a * 1.9 + t * 0.3) * 80;
            const y = NP / 2 + Math.sin(a * 2.8) * r2 * 0.5
                     + Math.cos(a * 2.3 + t * 0.5) * 80;

            points.push({ x, y, progress });
        }

        p.noFill();
        p.beginShape();
        points.forEach((pt, i) => {
            const hue = (pt.progress * 360 + t * 50) % 360;
            p.stroke(hue, 80, 90);
            p.strokeWeight(1.5);
            p.vertex(pt.x, pt.y);
        });
        p.endShape();

        p.noStroke();
        p.fill(60, 80, 100);
        p.circle(points[0].x, points[0].y, 8);

        t += 0.015;
    };
};