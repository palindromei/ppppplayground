let move;
let resize;

function setup() {
    // createCanvas(600, 400);

    frameRate(24);

    move = createButton("move");
    move.mouseClicked(movePopup);
    move.size(100, 50);
    move.position(10, 10);

    resize = createButton("resize");
    resize.mouseClicked(resizePopup);
    resize.size(100, 50);
    resize.position(10, 60);
}

function draw() {
    background(0, 0, 255);
    text(frameCount, 100, 180);

    // if (frameCount > 50 && frameCount < 150) {
    //     window.moveBy(1, 1);
    // }
}

function nextFrame() {
  return new Promise(resolve => requestAnimationFrame(resolve));
}

async function movePopup() {
    let startFrame = frameCount;
    let duration = 100;
    
    while (frameCount < (startFrame + duration)) {
         window.moveBy(1, 1);
         await nextFrame();
    }
};

async function resizePopup() {
    let startFrame = frameCount;
    let duration = 100;
    
    while (frameCount < (startFrame + duration)) {
         window.resizeBy(1, 1);
         await nextFrame();
    }
};

// function resizePopup() {
//     window.resizeBy(100, 100);
// }

// function movePopup() {
//     let startFrame = millis();
//     let currentFrame = millis();
//     while (frameCount < startFrame+100) {
//         if (frameCount > currentFrame) {
//             window.moveBy(1, 1);
//             currentFrame++;
//         }
//     }
// }

// function resizePopup() {
//     let startFrame = millis();
//     let currentFrame = millis();
//     while (frameCount < startFrame+100) {
//         if (frameCount > currentFrame) {
//             window.resizeBy(1, 1);
//             currentFrame++;
//         }
//     }
// }