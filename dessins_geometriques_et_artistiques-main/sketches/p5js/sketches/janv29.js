// Jour 29 - Évolution génétique et mutation
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let population = [];

    class Creature {
        constructor(dna) {
            this.dna = dna || {
                r: p.random(255),
                g: p.random(255),
                b: p.random(255),
                size: p.random(10, 40),
                speed: p.random(0.5, 3),
                sides: Math.floor(p.random(3, 8)),
                spinSpeed: p.random(-0.05, 0.05),
            };
            this.x = p.random(NP);
            this.y = p.random(NP);
            this.angle = p.random(p.TWO_PI);
            this.dir = p.random(p.TWO_PI);
            this.fitness = 0;
            this.age = 0;
        }

        mutate() {
            const child = new Creature({ ...this.dna });
            const key = Object.keys(this.dna)[Math.floor(p.random(Object.keys(this.dna).length))];
            if (key === "sides") child.dna.sides = Math.max(3, Math.min(8, this.dna.sides + (Math.random() > 0.5 ? 1 : -1)));
            else child.dna[key] = this.dna[key] + p.random(-20, 20);
            return child;
        }

        update() {
            this.x += Math.cos(this.dir) * this.dna.speed;
            this.y += Math.sin(this.dir) * this.dna.speed;
            this.dir += p.random(-0.1, 0.1);
            this.angle += this.dna.spinSpeed;
            this.age++;

            if (this.x < 0 || this.x > NP) this.dir = Math.PI - this.dir;
            if (this.y < 0 || this.y > NP) this.dir = -this.dir;
            this.x = p.constrain(this.x, 0, NP);
            this.y = p.constrain(this.y, 0, NP);

            this.fitness = this.dna.g / 255;
        }

        draw() {
            p.push();
            p.translate(this.x, this.y);
            p.rotate(this.angle);
            p.fill(this.dna.r, this.dna.g, this.dna.b, 180);
            p.noStroke();
            const s = this.dna.size;
            p.beginShape();
            for (let i = 0; i < this.dna.sides; i++) {
                const a = (i / this.dna.sides) * p.TWO_PI;
                p.vertex(Math.cos(a) * s, Math.sin(a) * s);
            }
            p.endShape(p.CLOSE);
            p.pop();
        }
    }

    p.setup = function () {
        p.createCanvas(NP, NP);
        for (let i = 0; i < 30; i++) population.push(new Creature());
        p.frameRate(30);
    };

    p.draw = function () {
        p.background(10, 10, 20, 40);

        population.forEach(c => { c.update(); c.draw(); });

        if (p.frameCount % 60 === 0 && population.length < 80) {
            population.sort((a, b) => b.fitness - a.fitness);
            const parents = population.slice(0, 5);
            parents.forEach(parent => {
                population.push(parent.mutate());
            });
        }

        population = population.filter(c => c.age < 300);
        if (population.length < 5) population.push(new Creature());

        p.fill(200);
        p.noStroke();
        p.textSize(13);
        p.text(`Population: ${population.length} | Génération en cours`, 15, NP - 15);

        t += 0.02;
    };
};