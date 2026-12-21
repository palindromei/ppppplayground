let bodySegmentation;
let segmentation;
let video;

let options = {
    runtime: "tfjs",
    // modelType: "general",
    maskType: "background",
    // flipped: true,
};

async function setup() {
    createCanvas(640, 480);

    bodySegmentation = await ml5.bodySegmentation("SelfieSegmentation", options);

    video = createCapture(VIDEO);
    video.size(640, 480);
    video.hide();

    bodySegmentation.detectStart(video, gotResults);
}

function draw() {
    background(0, 0, 255);
    if (segmentation) {
        video.mask(segmentation.mask);
        image(video, 0, 0);
    }
}

function gotResults(result) {
    segmentation = result;
}
