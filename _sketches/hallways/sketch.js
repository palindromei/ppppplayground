// sets perspective
const L = 220, R = 380, T = 190, B = 410;

function setup() {
  createCanvas(600, 600);
  noLoop();
}

function draw() {
  background(196, 206, 202);
  noStroke();

  // ceiling, floor and side walls
  fill(214, 220, 218);
  quad(0, 0, 600, 0, R, T, L, T);
  fill(142, 154, 152);
  quad(L, B, R, B, 600, 600, 0, 600);
  fill(184, 196, 191);
  quad(0, 0, L, T, L, B, 0, 600);
  fill(172, 185, 181);
  quad(600, 0, R, T, R, B, 600, 600);

  fill(128, 150, 147);
  quad(0, 390, L, 333, L, 345, 0, 420);
  quad(600, 390, R, 333, R, 345, 600, 420);

  // floor tiles
  stroke(120, 132, 131);
  for (let x = -600; x <= 1200; x += 150) {
    line(map(x, 0, 600, L, R), B, x, 600);
  }
  for (let y of [420, 436, 460, 496, 550]) {
    let inset = map(y, B, 600, L, 0);
    line(inset, y, 600 - inset, y);
  }
  noStroke();

  // side doors
  fill(150, 164, 162);
  quad(60, 164, 135, 201, 135, 463, 60, 532);
  quad(540, 164, 465, 201, 465, 463, 540, 532);

  // ceiling light panels
  fill(245, 250, 248);
  quad(235, 30, 365, 30, 346, 76, 254, 76);
  quad(262, 116, 338, 116, 330, 142, 270, 142);

  drawGlassDoors();
  drawLight();
}

function drawGlassDoors() {
  fill(92, 104, 108);
  rect(240, 230, 120, 180);

  fill(240, 250, 255);
  rect(245, 235, 52, 172);
  rect(303, 235, 52, 172);

  fill(130, 142, 146);
  rect(249, 330, 44, 4);
  rect(307, 330, 44, 4);
}

function drawLight() {
  push();
  blendMode(SCREEN);

  // soft glow around the doors
  for (let i = 12; i > 0; i--) {
    fill(220, 240, 255, 8);
    rect(245 - i * 5, 235 - i * 5, 110 + i * 10, 172 + i * 10, i * 6);
  }

  // light spilling across the floor
  for (let i = 0; i < 6; i++) {
    fill(210, 232, 245, 18);
    quad(245, B, 355, B, 420 + i * 25, 600, 180 - i * 25, 600);
  }
  pop();
}