// Jour 23 - Transparence
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let shapes = [];

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);

        for (let i = 0; i < 15; i++) {
            shapes.push({
                x: p.random(100, NP - 100),
                y: p.random(100, NP - 100),
                r: p.random(50, 120),
                hue: p.random(360),
                speed: p.random(0.005, 0.02),
                offset: p.random(p.TWO_PI),
            });
        }
    };

    p.draw = function () {
        p.background(10, 0, 10);

        shapes.forEach((s, i) => {
            const x = s.x + Math.sin(t * s.speed * 10 + s.offset) * 80;
            const y = s.y + Math.cos(t * s.speed * 8 + s.offset) * 60;

            for (let layer = 3; layer >= 1; layer--) {
                p.fill(s.hue, 70, 80, 0.15 * layer);
                p.noStroke();
                p.circle(x, y, s.r * 2 * layer * 0.6);
            }

            p.noFill();
            p.stroke(s.hue, 80, 90, 0.8);
            p.strokeWeight(1);
            p.circle(x, y, s.r * 2);
        });

        p.strokeWeight(0.5);
        shapes.forEach((s, i) => {
            const x1 = s.x + Math.sin(t * s.speed * 10 + s.offset) * 80;
            const y1 = s.y + Math.cos(t * s.speed * 8 + s.offset) * 60;
            shapes.forEach((s2, j) => {
                if (j <= i) return;
                const x2 = s2.x + Math.sin(t * s2.speed * 10 + s2.offset) * 80;
                const y2 = s2.y + Math.cos(t * s2.speed * 8 + s2.offset) * 60;
                const dist = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
                if (dist < 150) {
                    p.stroke((s.hue + s2.hue) / 2, 60, 80, p.map(dist, 0, 150, 0.6, 0));
                    p.line(x1, y1, x2, y2);
                }
            });
        });

        t += 0.01;
    };
};