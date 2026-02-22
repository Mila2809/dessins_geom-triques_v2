// Jour 27 - Forme de vie
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let cells = [];

    class Cell {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = p.random(5, 15);
            this.hue = p.random(80, 160); 
            this.age = 0;
            this.maxAge = p.random(80, 200);
            this.vx = p.random(-0.5, 0.5);
            this.vy = p.random(-0.5, 0.5);
            this.growing = true;
        }

        update() {
            this.age++;
            this.x += this.vx + Math.sin(t + this.y * 0.01) * 0.3;
            this.y += this.vy + Math.cos(t + this.x * 0.01) * 0.2;

            if (this.growing && this.size < 20) this.size += 0.1;

            if (this.age === 60 && cells.length < 200) {
                cells.push(new Cell(
                    this.x + p.random(-20, 20),
                    this.y + p.random(-20, 20)
                ));
            }
        }

        draw() {
            const alpha = p.map(this.age, 0, this.maxAge, 1, 0);
            p.colorMode(p.HSB);
            p.noStroke();

            p.fill(this.hue, 70, 70, alpha);
            p.circle(this.x, this.y, this.size);

            p.fill(this.hue + 40, 60, 100, alpha);
            p.circle(this.x, this.y, this.size * 0.4);

            p.stroke(this.hue, 50, 80, alpha * 0.5);
            p.strokeWeight(1);
            for (let a = 0; a < 6; a++) {
                const angle = (a / 6) * p.TWO_PI + t + this.x * 0.01;
                const len = this.size * 0.8 + Math.sin(t * 2 + a) * 3;
                p.line(
                    this.x, this.y,
                    this.x + Math.cos(angle) * len,
                    this.y + Math.sin(angle) * len
                );
            }
            p.noStroke();
        }

        isDead() {
            return this.age > this.maxAge;
        }
    }

    p.setup = function () {
        p.createCanvas(NP, NP);
        cells.push(new Cell(NP / 2, NP / 2));
    };

    p.draw = function () {
        p.background(10, 30, 8, 0.15);

        cells = cells.filter(c => !c.isDead());
        cells.forEach(c => {
            c.update();
            c.draw();
        });

        if (p.mouseIsPressed) {
            cells.push(new Cell(p.mouseX, p.mouseY));
        }

        t += 0.02;
    };
};