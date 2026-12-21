let faceMesh
let video;
let faces = [];

let options = {
    maxFaces: 1,
    refineLandmarks: false,
    flipped: true
};

let popX;
let popY;
let popW;
let popH;

let button;

const channel = new BroadcastChannel("myChannel");

async function setup() {
    createCanvas(windowWidth, windowHeight);

    faceMesh = await ml5.faceMesh(options);

    video = createCapture(VIDEO, { flipped:true });
    video.size(windowWidth, windowHeight);
    video.hide();

    button = createButton("start");
    button.mouseClicked(startPopup);
    button.size(100, 50);
    button.position(10, 10);

    faceMesh.detectStart(video, gotFaces);
}

function draw() {
    image(video, 0, 0, width, height);

    background(0, 0, 0, 200);

    if (faces.length > 0 && faces[0].box) {
    // fill(0, 255, 0);
    // rect(
    //   faces[0].box.xMin,
    //   faces[0].box.yMin,
    //   faces[0].box.width,
    //   faces[0].box.height
    // );

    popX = faces[0].box.xMin;
    popY = faces[0].box.yMin;
    popW = faces[0].box.width;
    popH = faces[0].box.height;

    text(popW, 100, 100);
    text(popH, 100, 120);


    channel.postMessage({faceX: popX, faceY: popY, faceW: popW, faceH: popH});
  }
}

function gotFaces(results) {
  // Save the output to the faces variable
  faces = results;
}

function startPopup() {
    window.open("./popup.html", "_blank", "popup=true");
}