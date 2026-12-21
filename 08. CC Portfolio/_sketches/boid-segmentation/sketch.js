const W = 640, H = 480;

const DIM = 0.25;            // webcam brightness outside the subject (0–1)
const INVERT_MASK = true;    // flip if the subject is dark / boids chase you

const NUM_BOIDS = 180;
const PERCEPTION = 50;       // px: how far a boid sees its neighbours
const SEPARATION_DIST = 22;  // px
const MAX_SPEED = 3.2;
const PANIC_SPEED = 6.5;     // speed limit when fleeing the subject
const MAX_FORCE = 0.07;      // steering limit for flocking rules

const FLEE_RADIUS = 7;       // in mask cells (each cell is W/FIELD_W px)
const FLEE_GAIN = 0.12;      // how quickly flee force ramps up with proximity
const FLEE_FORCE = 0.9;      // max flee force (should beat MAX_FORCE)

const FIELD_W = 64, FIELD_H = 48;   // low-res mask used for boid collision
const CELL_W = W / FIELD_W, CELL_H = H / FIELD_H;

// ───────────── State ─────────────
let bodySegmentation, video, segmentation;
let cutout;                  // full-res layer: only the subject, full brightness
let small;                   // low-res layer used to build the field
const field = new Uint8Array(FIELD_W * FIELD_H);   // 1 = subject, 0 = background
let boids = [];

function preload() {
  // "person" mask: subject pixels are opaque, background is transparent
  bodySegmentation = ml5.bodySegmentation("SelfieSegmentation", { maskType: "person" });
}

function setup() {
  pixelDensity(1);
  createCanvas(W, H);

  video = createCapture(VIDEO);
  video.size(W, H);
  video.hide();

  cutout = createGraphics(W, H);
  cutout.pixelDensity(1);
  small = createGraphics(FIELD_W, FIELD_H);
  small.pixelDensity(1);

  bodySegmentation.detectStart(video, results => { segmentation = results; });

  for (let i = 0; i < NUM_BOIDS; i++) boids.push(new Boid());
}

function draw() {
  background(0);

  // 1. Dimmed, mirrored webcam
  push();
  translate(width, 0);
  scale(-1, 1);
  tint(255 * DIM);
  image(video, 0, 0, width, height);
  pop();
  noTint();

  // 2. Subject at full brightness + update flee field
  if (segmentation && segmentation.mask) {
    updateSubject();
    image(cutout, 0, 0);
  } else {
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    text("Loading segmentation model…", width / 2, height / 2);
  }

  // 3. Boids
  for (const b of boids) b.flock(boids);
  for (const b of boids) { b.update(); b.show(); }
}

// Draw an image mirrored (selfie view) into any p5 renderer
function mirrorInto(g, img) {
  g.push();
  g.translate(g.width, 0);
  g.scale(-1, 1);
  g.image(img, 0, 0, g.width, g.height);
  g.pop();
}

function updateSubject() {
  // Full-res cutout: video, then keep only where the mask is opaque
  cutout.clear();
  mirrorInto(cutout, video);
  const ctx = cutout.drawingContext;
  // destination-in keeps video where the mask is opaque; destination-out keeps it where transparent
  ctx.globalCompositeOperation = INVERT_MASK ? "destination-out" : "destination-in";
  mirrorInto(cutout, segmentation.mask);
  ctx.globalCompositeOperation = "source-over";

  // Low-res binary field for cheap boid lookups
  small.clear();
  mirrorInto(small, segmentation.mask);
  small.loadPixels();
  for (let i = 0; i < field.length; i++) {
    const opaque = small.pixels[i * 4 + 3] > 128;
    field[i] = (opaque !== INVERT_MASK) ? 1 : 0;
  }
}

// ───────────── Boid ─────────────
class Boid {
  constructor() {
    this.pos = createVector(random(width), random(height));
    this.vel = p5.Vector.random2D().mult(random(1, MAX_SPEED));
    this.acc = createVector(0, 0);
    this.panic = 0;   // 0 = calm, 1 = fleeing hard (used for colour + speed)
  }

  flock(others) {
    let sep = createVector(), ali = createVector(), coh = createVector();
    let n = 0;
    const P2 = PERCEPTION * PERCEPTION;

    for (const o of others) {
      if (o === this) continue;
      const dx = this.pos.x - o.pos.x, dy = this.pos.y - o.pos.y;
      const d2 = dx * dx + dy * dy;
      if (d2 > P2) continue;
      n++;
      ali.add(o.vel);
      coh.add(o.pos);
      if (d2 < SEPARATION_DIST * SEPARATION_DIST) {
        sep.x += dx / (d2 + 0.01);
        sep.y += dy / (d2 + 0.01);
      }
    }

    if (n > 0) {
      ali.div(n).setMag(MAX_SPEED).sub(this.vel).limit(MAX_FORCE);
      coh.div(n).sub(this.pos).setMag(MAX_SPEED).sub(this.vel).limit(MAX_FORCE);
      sep.setMag(MAX_SPEED).sub(this.vel).limit(MAX_FORCE * 1.5);
      this.acc.add(ali.mult(1.0));
      this.acc.add(coh.mult(0.8));
      this.acc.add(sep.mult(1.6));
    }

    this.flee();
  }

  // Push away from every subject cell near this boid; closer cells push harder
  flee() {
    const cx = floor(this.pos.x / CELL_W);
    const cy = floor(this.pos.y / CELL_H);
    const R = FLEE_RADIUS;
    let fx = 0, fy = 0;

    for (let j = -R; j <= R; j++) {
      const gy = cy + j;
      if (gy < 0 || gy >= FIELD_H) continue;
      for (let i = -R; i <= R; i++) {
        const gx = cx + i;
        if (gx < 0 || gx >= FIELD_W) continue;
        if (!field[gy * FIELD_W + gx]) continue;
        const d2 = i * i + j * j;
        if (d2 > R * R) continue;
        const w = 1 / (d2 + 1);
        fx -= i * w;
        fy -= j * w;
      }
    }

    const f = createVector(fx, fy).mult(FLEE_GAIN).limit(FLEE_FORCE);
    this.acc.add(f);
    // smooth the panic value so colour/speed don't flicker
    this.panic = lerp(this.panic, f.mag() / FLEE_FORCE, 0.2);
  }

  update() {
    this.vel.add(this.acc);
    this.vel.limit(lerp(MAX_SPEED, PANIC_SPEED, this.panic));
    this.pos.add(this.vel);
    this.acc.mult(0);

    // wrap around edges
    if (this.pos.x < 0) this.pos.x += width;
    if (this.pos.x > width) this.pos.x -= width;
    if (this.pos.y < 0) this.pos.y += height;
    if (this.pos.y > height) this.pos.y -= height;
  }

  show() {
    const calm = color(120, 220, 255);
    const scared = color(255, 120, 80);
    fill(lerpColor(calm, scared, this.panic));
    noStroke();
    push();
    translate(this.pos.x, this.pos.y);
    rotate(this.vel.heading());
    triangle(7, 0, -5, 3.5, -5, -3.5);
    pop();
  }
}