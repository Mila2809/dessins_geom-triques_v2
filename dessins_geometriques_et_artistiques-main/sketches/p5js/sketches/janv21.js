// Jour 21 - Affiche Bauhaus
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.noLoop();
        p.draw();
    };

    p.draw = function () {
        p.background(240, 225, 190);

        p.fill(200, 40, 40);
        p.noStroke();
        p.circle(NP / 2, 200, 250);

        p.fill(30, 60, 150);
        p.rect(80, 320, 180, 220);

        p.fill(240, 190, 30);
        p.triangle(350, 550, 560, 550, 455, 310);

        p.stroke(20, 20, 20);
        p.strokeWeight(4);
        p.line(0, 280, NP, 280);
        p.line(0, 290, NP, 290);

        p.noFill();
        p.stroke(20, 20, 20);
        p.strokeWeight(3);
        p.circle(480, 120, 100);

        p.fill(20, 20, 20);
        p.noStroke();
        for (let i = 0; i < 5; i++) {
            p.rect(350 + i * 35, 180, 25, 25);
        }

        p.fill(20, 20, 20);
        p.rect(0, 0, NP, 15);
        p.rect(0, NP - 15, NP, 15);

        p.rect(0, 0, 15, NP);
        p.rect(NP - 15, 0, 15, NP);

        p.fill(20, 20, 20);
        p.textSize(48);
        p.textAlign(p.CENTER);
        p.textStyle(p.BOLD);
        p.text("BAUHAUS", NP / 2, NP - 40);
        p.textSize(18);
        p.textStyle(p.NORMAL);
        p.text("1919 — WEIMAR", NP / 2, NP - 18);
    };

    p.mousePressed = function () {
        p.redraw();
    };
};