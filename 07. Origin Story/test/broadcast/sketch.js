let popup;
let message;

const channel = new BroadcastChannel("myChannel");

function setup() {
    createCanvas(800, 600);

    popup = createButton("popup");
    popup.mouseClicked(makePopup);
    popup.size(100, 50);
    popup.position(10, 10);

    message = createButton("message");
    message.mouseClicked(sendMsg);
    message.size(100, 50);
    message.position(10, 60);
}

function draw() {
    background(220);
    text(frameCount, 100, 180);
}

function makePopup() {
    window.open("./popup.html", "_blank", "popup=true", "innerWidth=600", "innerHeight=400");
}

function sendMsg() {
    channel.postMessage(frameCount);
}