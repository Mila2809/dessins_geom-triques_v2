// Jour 8 - Une ville générative
window.createSketch = function (p) {
    const NP = 600;
    let buildings = [];
    let stars = [];
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);

        let x = 0;
        while (x < NP) {
            const w = p.random(30, 70);
            const h = p.random(80, 280);
            const floors = Math.floor(h / 20);
            buildings.push({ x, w, h, floors, col: p.random(40, 80) });
            x += w + 2;
        }

        for (let i = 0; i < 100; i++) {
            stars.push({ x: p.random(NP), y: p.random(NP * 0.5) });
        }
    };

    p.draw = function () {
        for (let y = 0; y < NP * 0.65; y++) {
            const c = p.map(y, 0, NP * 0.65, 5, 25);
            p.stroke(c, c, c + 20);
            p.line(0, y, NP, y);
        }

        p.noStroke();
        stars.forEach(s => {
            const br = 150 + Math.sin(t + s.x) * 80;
            p.fill(br, br, br - 20);
            p.circle(s.x, s.y, 2);
        });

        p.fill(230, 220, 180);
        p.noStroke();
        p.circle(500, 80, 50);
        p.fill(10, 10, 25);
        p.circle(515, 73, 42);

        p.fill(15, 15, 20);
        p.noStroke();
        p.rect(0, NP - 40, NP, 40);

        buildings.forEach(b => {
            const bY = NP - 40 - b.h;

            p.fill(b.col, b.col, b.col + 15);
            p.noStroke();
            p.rect(b.x, bY, b.w, b.h);

            for (let f = 0; f < b.floors; f++) {
                for (let c = 0; c < Math.floor(b.w / 12); c++) {
                    const lit = Math.sin(t * 0.3 + b.x + f * c) > 0.3;
                    p.fill(lit ? p.color(255, 240, 150) : p.color(20, 20, 30));
                    p.rect(b.x + 4 + c * 12, bY + 5 + f * 20, 7, 10);
                }
            }
        });

        p.noStroke();
        buildings.forEach(b => {
            p.fill(255, 240, 150, 15);
            p.rect(b.x, NP - 40, b.w, 15);
        });

        t += 0.02;
    };
};