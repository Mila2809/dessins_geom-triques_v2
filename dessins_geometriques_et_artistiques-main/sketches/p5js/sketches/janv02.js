// Jour 2 - Les 12 principes de l'animation (squash & stretch + anticipation)
window.createSketch = function (p) {
    const NP = 600;
    let ballY = 100;
    let velY = 0;
    const gravity = 0.6;
    const floor = NP - 60;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.noStroke();
    };

    p.draw = function () {
        p.background(20, 20, 35);

        p.fill(60, 60, 80);
        p.rect(0, floor + 20, NP, 10);

        velY += gravity;
        ballY += velY;

        let scaleX = 1;
        let scaleY = 1;

        if (ballY >= floor) {
            ballY = floor;
            velY *= -0.8;
            scaleX = 1.5;
            scaleY = 0.6;
        }

        if (Math.abs(velY) > 5) {
            scaleY = 1.3;
            scaleX = 0.75;
        }

        p.fill(0, 0, 0, 80);
        p.ellipse(NP / 2, floor + 15, 80 * scaleX, 15);

        p.fill(100, 180, 255);
        p.ellipse(NP / 2, ballY, 60 * scaleX, 60 * scaleY);

        if (Math.abs(velY) < 1 && ballY >= floor) {
            ballY = 100;
            velY = 0;
        }
    };
};