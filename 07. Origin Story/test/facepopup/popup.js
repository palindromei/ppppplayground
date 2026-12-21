const channel = new BroadcastChannel("myChannel");

let video;
let xOff;
let yOff;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0, 255, 0);

  video = createCapture(VIDEO, { flipped:true });
  video.size(window.opener.width, window.opener.height);
  video.hide();
};

function draw() {
  resizeCanvas(windowWidth, windowHeight);
  background(0, 0, 255);
  image(video, 0 - xOff, 0 - yOff, window.opener.width, window.opener.height);
};

channel.onmessage = (e) => {
  window.moveTo(e.data.faceX + 70, e.data.faceY + 40);
  window.resizeTo(e.data.faceW, e.data.faceH);
  xOff = e.data.faceX;
  yOff = e.data.faceY;
}