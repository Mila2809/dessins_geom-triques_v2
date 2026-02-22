// Jour 12 - Boîtes seulement
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let boxes = [];

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        p.rectMode(p.CENTER);

        for (let i = 0; i < 40; i++) {
            boxes.push({
                x: p.random(NP),
                y: p.random(NP),
                w: p.random(20, 100),
                h: p.random(20, 100),
                angle: p.random(p.TWO_PI),
                speed: p.random(-0.02, 0.02),
                hue: p.random(360),
            });
        }
    };

    p.draw = function () {
        p.background(20, 10, 10);

        boxes.forEach((b, i) => {
            b.angle += b.speed;

            p.push();
            p.translate(b.x, b.y);
            p.rotate(b.angle);

            for (let s = 1; s >= 0.2; s -= 0.2) {
                const hue = (b.hue + s * 60 + t * 30) % 360;
                p.stroke(hue, 80, 90);
                p.strokeWeight(1.5);
                p.noFill();
                p.rect(0, 0, b.w * s, b.h * s);
            }

            p.pop();
        });

        p.strokeWeight(0.5);
        for (let x = 0; x < NP; x += 40) {
            for (let y = 0; y < NP; y += 40) {
                const hue = (x + y + t * 20) % 360;
                p.stroke(hue, 60, 40);
                p.noFill();
                p.rect(x + 20, y + 20, 35, 35);
            }
        }

        t += 0.03;
    };
};