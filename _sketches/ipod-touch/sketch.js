// Exquisite corpse: music player cat + ripped jeans
// Click the wheel or screen, hover the ears, click the shoes!

const faces = ["( >w< )", "( ^w^ )", "( owo )", "( -w- )", "( ♥w♥ )"];
let face = 0;
let playing = true;
let hop = 0;
let beat = 0;
let plugX = 1140, plugY = 725;

// used to fit the drawing on the canvas
const S = 0.32;

function setup() {
  createCanvas(600, 600);
  textFont("monospace");
  textAlign(CENTER, CENTER);
}

// mouse position in drawing coordinates
function mx() { return (mouseX - width / 2) / S + 810; }
function my() { return (mouseY - 14) / S + 270; }

function draw() {
  background(247, 245, 240);
  if (playing) beat += 0.08;
  hop = max(hop - 0.05, 0);

  translate(width / 2, 14);
  scale(S);
  translate(-810, -270);
  translate(0, -sin(hop * PI) * 40);

  stroke(25);
  strokeWeight(5);

  drawLegs();
  drawTail();
  drawEars();
  drawPlayer();
  drawHeadphones();
  if (playing) drawNotes();
}

function drawEars() {
  let overEars = my() < 390 && abs(mx() - 810) < 200;
  let w = overEars ? sin(frameCount * 0.4) * 12 : 0;
  fill(255);
  triangle(640, 400, 637 - w, 282, 745, 385);
  triangle(875, 385, 962 + w, 272, 965, 400);
  noFill();
  triangle(655, 380, 653 - w, 320, 712, 378);
  triangle(898, 378, 945 + w, 312, 948, 380);
}

function drawPlayer() {
  fill(255);
  rect(653, 430, 310, 745, 8);

  // screen
  strokeWeight(12);
  rect(677, 470, 250, 355);

  // face
  let bob = playing ? sin(beat * 2) * 8 : 0;
  noStroke();
  fill(25);
  textSize(58);
  text(faces[face], 808, 668 + bob);
  textSize(40);
  text("*", 765, 615 - bob);
  text("*", 875, 725 + bob);
  circle(880, 608 - bob, 12);
  circle(725, 732 + bob, 12);
  stroke(25);
  strokeWeight(4);
  noFill();
  circle(897, 600 - bob, 14);
  circle(740, 747 + bob, 14);

  // click wheel
  strokeWeight(5);
  ellipse(820, 1002, 222, 240);
  circle(822, 1005, 84);
  for (let y = 985; y < 1045; y += 12) line(785, y, 825, y);

  // buttons
  fill(25);
  noStroke();
  rect(802, 891, 30, 5);
  rect(802, 902, 30, 5);
  triangle(718, 997, 732, 988, 732, 1006);
  triangle(928, 1000, 914, 991, 914, 1009);
  triangle(814, 1094, 814, 1116, 832, 1105);
  rect(834, 1095, 5, 20);

  // shading
  stroke(25);
  strokeWeight(3);
  for (let i = 0; i < 7; i++) line(658, 1085 + i * 13, 680 + i * 12, 1085 + i * 13);
}

function drawHeadphones() {
  strokeWeight(34);
  noFill();
  bezier(650, 440, 590, 540, 590, 620, 610, 690);
  bezier(965, 440, 1025, 540, 1025, 620, 1010, 690);

  strokeWeight(5);
  fill(255);
  rect(620, 615, 35, 138, 25, 0, 0, 25);
  rect(960, 615, 35, 138, 0, 25, 25, 0);

  // headband with hatching
  rect(620, 380, 385, 55, 30);
  rect(650, 412, 312, 38, 18);
  strokeWeight(2);
  for (let x = 660; x < 960; x += 18) line(x, 446, x + 22, 388);
}

function drawTail() {
  // the plug follows your mouse on the right side, otherwise it wags
  let follow = mouseX > 390 && mouseY < 400;
  let tx = follow ? constrain(mx(), 1040, 1300) : 1135 + sin(beat) * 30;
  let ty = follow ? constrain(my(), 550, 950) : 725;
  plugX = lerp(plugX, tx, 0.1);
  plugY = lerp(plugY, ty, 0.1);

  noFill();
  for (let [weight, shade] of [[30, 25], [20, 255]]) {
    stroke(shade);
    strokeWeight(weight);
    bezier(963, 1035, 1280, 990, 960, 850, plugX, plugY);
  }

  // headphone jack
  stroke(25);
  strokeWeight(5);
  fill(255);
  push();
  translate(plugX, plugY);
  rotate(0.6);
  rect(-15, -55, 30, 60);
  rect(-7, -100, 14, 45, 6);
  line(-7, -85, 7, -85);
  line(-7, -73, 7, -73);
  pop();
}

function drawLegs() {
  randomSeed(7); // keeps the scribbles from jittering
  leg(640, 800, 655, 770);
  leg(818, 975, 865, 970);

  // studded thigh strap
  fill(255);
  strokeWeight(5);
  rect(630, 1285, 160, 40);
  for (let x = 650; x < 780; x += 28) circle(x, 1305, 16);

  rip(700, 1550);
  rip(920, 1540);
  shoe(700);
  shoe(940);
}

// topL/topR = waist edges, botL/botR = ankle edges
function leg(topL, topR, botL, botR) {
  fill(225);
  strokeWeight(5);
  quad(topL, 1175, topR, 1175, botR, 1890, botL, 1890);
  strokeWeight(3);
  for (let y = 1180; y < 1850; y += 16) {
    let t = (y - 1175) / 715;
    let l = lerp(topL, botL, t);
    let r = lerp(topR, botR, t);
    line(l, y + random(-8, 8), r, y + 35 + random(-8, 8));
    let x = random(l, r);
    line(x, y, x + random(-10, 10), min(y + 90, 1885));
  }
}

function rip(x, y) {
  noStroke();
  fill(255);
  ellipse(x, y, 110, 75);
  stroke(25);
  strokeWeight(3);
  for (let i = -30; i <= 30; i += 12) {
    line(x - random(40, 75), y + i, x + random(40, 75), y + i + random(-15, 15));
  }
}

// high-top sneaker, seen from the front
function shoe(x) {
  fill(255);
  strokeWeight(6);
  quad(x - 55, 1880, x + 55, 1880, x + 75, 2010, x - 75, 2010);
  ellipse(x, 2010, 165, 75);   // toe cap
  arc(x, 2025, 170, 75, 0, PI); // sole
  for (let y = 1895; y < 1970; y += 25) {
    line(x - 35, y, x + 35, y + 22);
    line(x + 35, y, x - 35, y + 22);
  }
  // loose laces
  noFill();
  bezier(x, 1890, x - 130, 1860, x - 90, 2000, x - 50, 1960);
  bezier(x, 1890, x + 130, 1860, x + 90, 2000, x + 50, 1960);
}

function drawNotes() {
  noStroke();
  fill(25);
  textSize(90);
  for (let i = 0; i < 3; i++) {
    let t = (beat * 0.15 + i / 3) % 1; // 0 to 1, then repeats
    fill(25, 255 * (1 - t));
    text(i % 2 ? "♫" : "♪", 1060 + i * 60 + sin(beat + i) * 20, 620 - t * 250);
  }
  stroke(25);
}

function mousePressed() {
  let x = mx(), y = my();
  let onWheel = dist(x, y, 820, 1002) < 120;

  if (y > 1850) hop = 1;                            // shoes: hop
  else if (onWheel && y > 1060) playing = !playing; // play/pause
  else if (onWheel && x < 760) face = (face + faces.length - 1) % faces.length;
  else if (onWheel || (x > 677 && x < 927 && y > 470 && y < 825)) {
    face = (face + 1) % faces.length;               // next face
  }
}