// Jour 10 - Coordonnées polaires
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        p.noFill();
    };

    p.draw = function () {
        p.background(20, 20, 10);
        p.translate(NP / 2, NP / 2);

        for (let k = 1; k <= 6; k++) {
            p.beginShape();
            for (let angle = 0; angle < p.TWO_PI * 2; angle += 0.02) {
                const r = Math.cos(k * angle + t * 0.5) * (80 + k * 20);
                const x = r * Math.cos(angle);
                const y = r * Math.sin(angle);
                const hue = (angle * 30 + k * 40 + t * 20) % 360;
                p.stroke(hue, 80, 90);
                p.strokeWeight(1.5);
                p.vertex(x, y);
            }
            p.endShape();
        }

        p.beginShape();
        for (let angle = 0; angle < p.TWO_PI * 4; angle += 0.05) {
            const r = angle * 8 + Math.sin(angle * 3 + t) * 10;
            const x = r * Math.cos(angle + t * 0.3);
            const y = r * Math.sin(angle + t * 0.3);
            p.stroke((angle * 20 + t * 30) % 360, 90, 100);
            p.strokeWeight(1);
            p.vertex(x, y);
        }
        p.endShape();

        t += 0.02;
    };
};