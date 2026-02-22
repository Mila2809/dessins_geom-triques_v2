// Jour 13 - Autoportrait de Mila (cheveux châtains bouclés, yeux marron, lunettes)
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let eyeOffX = 0,
        eyeOffY = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.noStroke();
    };

    p.draw = function () {
        p.background(245, 225, 210);

        const cx = NP / 2;
        const cy = NP / 2 + 20;

        p.fill(255, 230, 220);
        p.ellipse(cx, cy + 220, 300, 160);

        p.fill(100, 130, 180);
        p.ellipse(cx, cy + 270, 280, 140);

        p.fill(250, 220, 195);
        p.rect(cx - 22, cy + 95, 44, 85, 5);

        p.fill(250, 220, 195);
        p.ellipse(cx, cy, 175, 200);

        p.fill(100, 65, 30);
        p.arc(cx, cy - 35, 195, 175, p.PI, p.TWO_PI);

        for (let i = 0; i < 6; i++) {
            const bx = cx - 85 - i * 4;
            const by = cy - 15 + i * 28;
            const bSize = 46 + Math.sin(t * 0.4 + i) * 3;
            const r = p.lerp(100, 130, i / 6);
            const g = p.lerp(65, 85, i / 6);
            p.fill(r, g, 30);
            p.ellipse(bx, by, bSize, bSize);
        }

        for (let i = 0; i < 6; i++) {
            const bx = cx + 85 + i * 4;
            const by = cy - 15 + i * 28;
            const bSize = 46 + Math.sin(t * 0.4 + i + 1.5) * 3;
            const r = p.lerp(100, 130, i / 6);
            const g = p.lerp(65, 85, i / 6);
            p.fill(r, g, 30);
            p.ellipse(bx, by, bSize, bSize);
        }

        p.fill(88, 55, 22);
        for (let i = -3; i <= 3; i++) {
            p.ellipse(cx + i * 18, cy - 100, 22, 32);
        }

        p.fill(250, 220, 195);
        p.ellipse(cx - 88, cy + 10, 22, 30);
        p.ellipse(cx + 88, cy + 10, 22, 30);

        eyeOffX = p.map(p.mouseX, 0, NP, -4, 4);
        eyeOffY = p.map(p.mouseY, 0, NP, -2, 2);

        [-1, 1].forEach(function (side) {
            const ex = cx + side * 42;
            const ey = cy - 18;

            p.fill(255);
            p.ellipse(ex, ey, 38, 26);

            p.fill(140, 90, 50);
            p.circle(ex + eyeOffX * side * 0.7, ey + eyeOffY, 17);

            p.fill(20, 10, 5);
            p.circle(ex + eyeOffX * side * 0.7, ey + eyeOffY, 9);

            p.fill(255, 255, 255, 210);
            p.circle(ex + eyeOffX * side * 0.7 + 3, ey + eyeOffY - 2, 4);

            p.stroke(30, 15, 5);
            p.strokeWeight(1.5);
            for (let c = -3; c <= 3; c++) {
                const cx2 = ex + c * 5;
                const cy2 = ey - 13;
                const angle = p.map(c, -3, 3, -0.4, 0.4) - p.HALF_PI;
                p.line(
                    cx2,
                    cy2,
                    cx2 + Math.cos(angle) * 6,
                    cy2 + Math.sin(angle) * 6,
                );
            }
            p.noStroke();
        });

        p.stroke(80, 50, 20);
        p.strokeWeight(3);
        p.noFill();
        [-1, 1].forEach(function (side) {
            p.beginShape();
            for (let i = -3; i <= 3; i++) {
                const bx = cx + side * (42 + i * 5.5);
                const by = cy - 43 - Math.abs(i) * 1.5;
                p.vertex(bx, by);
            }
            p.endShape();
        });
        p.noStroke();

        p.fill(240, 205, 180);
        p.ellipse(cx, cy + 12, 18, 22);
        p.fill(220, 180, 155);
        p.ellipse(cx - 7, cy + 22, 7, 5);
        p.ellipse(cx + 7, cy + 22, 7, 5);

        p.fill(210, 120, 110);
        p.arc(cx, cy + 50, 46, 22, 0, p.PI);
        p.fill(220, 130, 120);
        p.arc(cx, cy + 42, 46, 14, p.PI, p.TWO_PI);

        p.stroke(50, 35, 20);
        p.strokeWeight(3);
        p.noFill();
        p.rect(cx - 76, cy - 32, 52, 34, 10);
        p.rect(cx + 24, cy - 32, 52, 34, 10);
        p.line(cx - 24, cy - 16, cx + 24, cy - 16);
        p.line(cx - 76, cy - 16, cx - 102, cy - 10);
        p.line(cx + 76, cy - 16, cx + 102, cy - 10);

        p.stroke(200, 230, 255, 70);
        p.strokeWeight(1.5);
        p.arc(cx - 62, cy - 24, 28, 14, p.PI + 0.3, p.TWO_PI - 0.3);
        p.arc(cx + 38, cy - 24, 28, 14, p.PI + 0.3, p.TWO_PI - 0.3);
        p.noStroke();

        p.fill(255, 170, 160, 55);
        p.ellipse(cx - 70, cy + 28, 36, 20);
        p.ellipse(cx + 70, cy + 28, 36, 20);

        t += 0.02;
    };
};
