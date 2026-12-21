//"Pareidolia"
//made with <3 by Christian Morrow
//at Parsons School of Design
//in New York City, 2026

/*
Move mouse left and right to increase horizontal entropy.
Move mouse up and down to increase vertical entropy.
Upper left corner is least intense. Bottom right corner is most intense.
Press and hold anywhere to pause the animation.
*/

const facePoints = [
    [151, 288],
    [137, 370],
    [119, 365],
    [193, 340],
    [254, 349],
    [236, 367],
    [223, 319],
    [176, 273],
    [138, 262],
    [117, 192],
    [107, 174],
    [95, 197],
    [113, 213],
    [128, 197],
    [160, 171],
    [175, 179],
    [156, 186],
    [95, 123],
    [128, 110],
    [132, 135],
    [111, 102],
    [149, 54],
    [169, 72],
    [141, 69],
    [182, 23],
    [217, 77],
    [215, 172],
    [199, 195],
    [198, 150],
    [245, 42],
    [289, 62],
    [265, 103],
    [248, 88],
    [274, 82],
    [292, 124],
    [240, 172],
    [227, 160],
    [240, 151],
    [268, 177],
    [288, 197],
    [315, 170],
    [293, 164],
    [274, 199],
    [269, 243],
    [251, 265],
    [203, 269],
    [178, 253],
    [190, 243],
    [199, 224]
];

function drawFace() {
    let entropyX;
    let entropyY;
    let intensity = 10;
    
    noFill();
    stroke('#00C0E8');
    strokeWeight(5);

    beginShape();
        for (let i = 0; i < facePoints.length; i ++) {
            let intensityX = map(mouseX, 0, 400, 0, 1);
            let intensityY = map(mouseY, 0, 400, 0, 1);
            entropyX = random(-intensity, intensity) * intensityX;
            entropyY = random(-intensity, intensity) * intensityY;
            let x = facePoints[i][0] + entropyX;
            let y = facePoints[i][1] + entropyY;
            splineVertex(x, y);
        }
    endShape();
}

function setup() {
    createCanvas(400, 400);
    frameRate(24);
}

function draw() {  
    if (!mouseIsPressed) {
        background(255, 255, 255, 100);
        drawFace();
    }

}


