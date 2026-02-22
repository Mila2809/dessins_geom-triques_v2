// Jour 6 - Lumières allumées / éteintes
window.createSketch = function (p) {
    const NP = 600;
    let lightsOn = true;
    let lastClick = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.noStroke();
        p.mousePressed = function () {
            lightsOn = !lightsOn;
        };
    };

    p.draw = function () {
        if (lightsOn) {
            p.background(240, 230, 200);

            p.fill(255, 240, 150, 180);
            p.rect(200, 150, 200, 200, 10);

            for (let r = 150; r > 0; r -= 10) {
                p.fill(255, 220, 80, 15);
                p.circle(NP / 2, 250, r * 2);
            }
            p.fill(255, 200, 0);
            p.circle(NP / 2, 250, 60);

            p.fill(50);
            p.textSize(24);
            p.textAlign(p.CENTER);
            p.text("💡 Lumières allumées", NP / 2, NP - 80);
            p.textSize(16);
            p.text("Cliquez pour éteindre", NP / 2, NP - 50);

        } else {
            p.background(10, 10, 20);

            p.fill(255, 255, 200);
            for (let i = 0; i < 80; i++) {
                p.noStroke();
                const x = (i * 137 * 7) % NP;
                const y = (i * 97 * 5) % NP;
                const size = 1 + (i % 3);
                p.circle(x, y, size);
            }

            p.fill(20, 20, 40);
            p.rect(200, 150, 200, 200, 10);
            p.stroke(40, 40, 60);
            p.strokeWeight(2);
            p.noFill();
            p.rect(200, 150, 200, 200, 10);
            p.noStroke();

            p.fill(220, 220, 180);
            p.circle(NP / 2, 250, 50);
            p.fill(10, 10, 20);
            p.circle(NP / 2 + 15, 240, 42);

            p.fill(150, 150, 200);
            p.textSize(24);
            p.textAlign(p.CENTER);
            p.text("🌙 Lumières éteintes", NP / 2, NP - 80);
            p.textSize(16);
            p.text("Cliquez pour allumer", NP / 2, NP - 50);
        }
    };
};