const channel = new BroadcastChannel("myChannel");

let msg = 0;

function setup() {
    createCanvas(600, 400);
}

function draw() {
    background(0, 0, 255);
    text(msg, 100, 180);
}

channel.onmessage = (e) => { msg = e.data }