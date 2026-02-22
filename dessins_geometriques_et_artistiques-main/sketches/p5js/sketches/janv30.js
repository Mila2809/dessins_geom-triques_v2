// Jour 30 - Ce n'est pas un bug, c'est une fonctionnalité
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let glitchLevel = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
    };

    p.draw = function () {
        if (p.frameCount % 3 !== 0) {
            p.background(20, 10, 10, 0.3);
        }

        for (let x = 0; x < NP; x += 30) {
            for (let y = 0; y < NP; y += 30) {
                const hue = (x + y + t * 20) % 360;
                p.fill(hue, 70, 70);
                p.noStroke();
                p.rect(x, y, 25, 25, 3);
            }
        }

        if (p.frameCount % 20 < 5) {
            const sliceY = p.random(NP);
            const sliceH = p.random(5, 40);
            const shift = p.random(-50, 50);
            p.copy(
                Math.max(0, shift), sliceY, NP - Math.abs(shift), sliceH,
                0, sliceY, NP - Math.abs(shift), sliceH
            );
        }

        if (p.frameCount % 45 < 10) {
            p.blendMode(p.ADD);
            p.fill((t * 30) % 360, 90, 80, 0.5);
            p.noStroke();
            const bx = p.random(NP);
            p.rect(bx, 0, p.random(5, 30), NP);
            p.blendMode(p.BLEND);
        }

        p.push();
        p.translate(Math.sin(t * 0.7) * 5, Math.cos(t * 1.1) * 3);
        for (let i = 0; i < 5; i++) {
            const a = i * p.TWO_PI / 5 + t;
            const r = 80 + Math.sin(t * 3) * 20;
            p.fill((t * 50 + i * 40) % 360, 80, 90);
            p.noStroke();
            p.circle(NP / 2 + Math.cos(a) * r, NP / 2 + Math.sin(a) * r, 20);
        }
        p.pop();

        if (p.frameCount % 120 < 30) {
            p.fill(0, 0, 0, 0.8);
            p.noStroke();
            p.rect(50, NP / 2 - 30, NP - 100, 60, 5);
            p.fill(120, 80, 100);
            p.textSize(14);
            p.textAlign(p.CENTER);
            p.text("✓ FONCTIONNEMENT NOMINAL — Ce n'est PAS un bug", NP / 2, NP / 2 + 5);
        }

        t += 0.03;
    };
};