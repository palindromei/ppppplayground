/*
Parallax
made with <3 by Christian Morrow
at Parsons School of Design
in New York City, 2026

PLEASE ENABLE YOUR WEBCAM!
*/

let faceMesh;
let video;
let faces = [];
let options = { maxFaces: 1, refineLandmarks: false, flipped: false };

const BACK = '#617d8b';
const TOP = '#cfd9db';
const LEFT = '#90a4af';
const RIGHT = '#465a65';
const BOTTOM = '#27313a';

async function setup() {
    createCanvas(600, 600);

    frameRate(30);

    //load the model into the faceMesh object
    faceMesh = await ml5.faceMesh(options);

    //create webcam capture object
    video = createCapture(VIDEO);
    video.size(600, 600);
    video.hide();

    //start detecting faces
    faceMesh.detectStart(video, gotFaces);
}

function draw() {
    //image(video, 0, 0, width, height);
    background(255);
    noStroke();

    //if there is a face in frame
    if (faces.length > 0) {
        let face = faces[0];
        let eyes = face.keypoints[6];
        let faceWidth = face.box.width;

        //invert the width so a closer face makes box look deeper
        let invertedWidth = map(faceWidth, 100, 500, 500, 0);

        let boxX = eyes.x - (invertedWidth / 2);
        let boxY = map(eyes.y, 0, 600, 600, 0) - (invertedWidth / 2);

        //draw a square where its centerpoint is between the person's eyes
        fill(BACK);
        square(boxX, boxY, invertedWidth);

        //draw quads to act as "walls". coordinates go in clockwise order
        //top
        fill(TOP);
        quad(0, 0, 600, 0, boxX + invertedWidth, boxY, boxX, boxY);
        //bottom
        fill(BOTTOM);
        quad(boxX, boxY + invertedWidth, boxX + invertedWidth, boxY + invertedWidth, 600, 600, 0, 600);
        //left
        fill(LEFT);
        quad(0, 0, boxX, boxY, boxX, boxY + invertedWidth, 0, 600);
        //right
        fill(RIGHT);
        quad(boxX + invertedWidth, boxY, 600, 0, 600, 600, boxX + invertedWidth, boxY + invertedWidth);
    }
        
}


function gotFaces(results) {
    faces = results;
}
