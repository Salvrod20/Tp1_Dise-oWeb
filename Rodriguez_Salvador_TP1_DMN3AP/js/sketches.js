/* Salvador MRM | 3 sketches generativos - TABS ESTABLES */
let sketches = [
  ondas,      // sketch 0
  particulas, // sketch 1
  textoFluido // sketch 2
];
let currentSketch = 0;
let myCanvas; // referencia para borrarlo

function setup() {
  createNewSketch(0);
  // marcamos la primera pestaña
  document.querySelectorAll('.tab-button')[0].classList.add('active');
}

/* ---------- TABS ---------- */
function setSketch(n) {
  if (n === currentSketch) return; // mismo sketch, no hacemos nada
  currentSketch = n;

  // limpiamos canvas y draw anterior
  if (myCanvas) myCanvas.remove();
  window.draw = () => {}; // evita que el anterior siga corriendo

  // creamos el nuevo
  createNewSketch(n);

  // resaltamos pestaña
  document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-button')[n].classList.add('active');
}

/* ---------- CREAR NUEVO SKETCH ---------- */
function createNewSketch(n) {
  let canvasContainer = document.getElementById('canvas-container');
  myCanvas = createCanvas(min(800, windowWidth - 40), 400);
  myCanvas.parent(canvasContainer);
  sketches[n](); // ejecuta el setup interno de cada sketch
}

/* ---------- SKETCH 0 – ONDAS ---------- */
function ondas() {
  let t = 0;
  window.draw = () => {
    background(13, 13, 13, 40);
    translate(width / 2, height / 2);
    for (let i = 0; i < 8; i++) {
      push();
      rotate(frameCount * 0.01 + i * PI / 4);
      noFill();
      stroke(255, 106, 0, 150);
      strokeWeight(2);
      let r = 40 + i * 25 + sin(t + i) * 20;
      circle(0, 0, r * 2);
      pop();
    }
    t += 0.03;
  };
}

/* ---------- SKETCH 1 – PARTÍCULAS ---------- */
function particulas() {
  let parts = [];
  for (let i = 0; i < 120; i++) parts.push(new Particle());
  window.draw = () => {
    background(13, 13, 13, 50);
    let f = createVector((mouseX - pmouseX) * 0.001, (mouseY - pmouseY) * 0.001);
    for (let p of parts) {
      p.applyForce(f);
      p.update();
      p.display();
    }
  };
  window.mousePressed = () => {
    for (let p of parts) p.vel.add(random(-2, 2), random(-2, 2));
  };
}

/* ---------- SKETCH 2 – TEXTO FLUIDO ---------- */
function textoFluido() {
  let msg = 'SALVADOR';
  let pts = []; // guardamos coords de cada letra

  // generamos puntos sobre un canvas off-screen
  let pg = createGraphics(width, height);
  pg.textAlign(CENTER, CENTER);
  pg.textSize(120);
  pg.fill(255);
  pg.text(msg, width / 2, height / 2);

  // leemos los puntos blancos
  pg.loadPixels();
  for (let x = 0; x < pg.width; x += 6) {
    for (let y = 0; y < pg.height; y += 6) {
      let i = (x + y * pg.width) * 4;
      if (pg.pixels[i] > 128) pts.push({ x, y });
    }
  }

  window.draw = () => {
    background(13, 13, 13, 60);
    for (let p of pts) {
      let n = noise(p.x * 0.01, p.y * 0.01, frameCount * 0.01);
      let x = p.x + n * 20 - width / 2;
      let y = p.y + n * 20 - height / 2;
      push();
      translate(width / 2, height / 2);
      fill(255, 106, 0, 200);
      noStroke();
      circle(x, y, 4);
      pop();
    }
  };
}

/* ---------- CLASE PARTÍCULA ---------- */
class Particle {
  constructor() {
    this.pos = createVector(random(width), random(height));
    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);
    this.c = color(255, 106, 0, random(80, 200));
    this.r = random(2, 6);
  }
  applyForce(f) { this.acc.add(f); }
  update() {
    this.vel.add(this.acc);
    this.vel.limit(3);
    this.pos.add(this.vel);
    this.acc.mult(0);
    if (this.pos.x < 0 || this.pos.x > width) this.vel.x *= -1;
    if (this.pos.y < 0 || this.pos.y > height) this.vel.y *= -1;
  }
  display() {
    fill(this.c);
    noStroke();
    circle(this.pos.x, this.pos.y, this.r);
  }
}

/* ---------- RESPONSIVE ---------- */
function windowResized() {
  resizeCanvas(min(800, windowWidth - 40), 400);
}