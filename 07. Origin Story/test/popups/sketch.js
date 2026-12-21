let button;

function setup() {
    // createCanvas(800, 600);

    button = createButton("popup");
    button.mouseClicked(openPopup);
    button.size(100, 50);
    button.position(10, 10);
}

function draw() {
    background(220);
}

function openPopup() {
    window.open("./popup.html", "_blank", "popup=true, innerWidth=600, innerHeight=400,");
}