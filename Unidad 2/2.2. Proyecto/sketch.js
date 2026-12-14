
let maquinaActiva = true;
let lucesActivas = true;

const W = 800;
const H = 450;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noSmooth();
  rectMode(CORNER);
}

function draw() {
  background(20, 27, 55);

  // Escala adaptable para conservar las proporciones
  let escala = min(width / W, height / H);

  push();
  translate(
    (width - W * escala) / 2,
    (height - H * escala) / 2
  );
  scale(escala);

  dibujarFondo();
  dibujarVentana();
  dibujarPiso();
  dibujarDecoracion();
  dibujarMaquina();
  dibujarEngranajes();
  dibujarBanda();
  dibujarRegalos();
  dibujarSanta();
  dibujarNieveInterior();
  dibujarInstrucciones();

  pop();
}

// FONDO DEL TALLER

function dibujarFondo() {
  noStroke();

  // Pared
  fill(110, 54, 48);
  rect(0, 0, W, H);

  // Paneles de madera
  fill(135, 70, 55);

  for (let x = 0; x < W; x += 80) {
    rect(x, 0, 4, 350);
  }

  // Franja superior
  fill(65, 35, 45);
  rect(0, 0, W, 35);

  fill(235, 190, 100);
  rect(0, 35, W, 5);

  // Ladrillos decorativos
  fill(155, 83, 65);

  for (let y = 55; y < 300; y += 45) {
    for (let x = 15; x < W; x += 100) {
      rect(x + (y % 90), y, 38, 5);
    }
  }
}

// VENTANA Y NIEVE EXTERIOR

function dibujarVentana() {
  push();
  translate(35, 65);

  // Marco
  fill(55, 35, 45);
  rect(0, 0, 180, 125);

  fill(80, 130, 170);
  rect(8, 8, 164, 109);

  // Noche
  fill(20, 45, 85);
  rect(13, 13, 154, 99);

  // Luna
  fill(255, 235, 160);
  rect(115, 28, 22, 22);
  rect(120, 23, 12, 32);

  // Nieve exterior
  fill(255);

  for (let i = 0; i < 20; i++) {
    let x = (i * 37 + frameCount * 0.4) % 150;
    let y = (i * 23 + frameCount * (0.5 + (i % 3) * 0.2)) % 95;

    rect(15 + x, 15 + y, 3, 3);
  }

  // Divisiones de ventana
  fill(70, 45, 45);
  rect(84, 8, 7, 109);
  rect(8, 58, 164, 7);

  pop();
}

// PISO

function dibujarPiso() {
  noStroke();

  fill(75, 42, 42);
  rect(0, 345, W, 105);

  fill(125, 72, 52);
  rect(0, 350, W, 12);

  fill(55, 35, 40);

  for (let x = 0; x < W; x += 80) {
    rect(x, 365, 4, 85);
  }

  fill(160, 100, 65);

  for (let x = 0; x < W; x += 80) {
    rect(x + 8, 390, 30, 5);
  }
}

// DECORACIÓN NAVIDEÑA

function dibujarDecoracion() {
  // Guirnalda
  stroke(35, 100, 55);
  strokeWeight(5);
  noFill();
  bezier(250, 65, 350, 110, 450, 20, 560, 65);

  noStroke();

  // Luces
  for (let i = 0; i < 7; i++) {
    let x = 260 + i * 48;
    let y = 65 + sin(i * 30) * 20;

    push();
    translate(x, y);

    if (lucesActivas) {
      let brillo = sin(frameCount * 5 + i * 60);

      if (brillo > 0) {
        fill(255, 230, 90);
      } else {
        fill(180, 65, 65);
      }
    } else {
      fill(90);
    }

    rect(0, 0, 9, 9);
    pop();
  }

  // Cuadro decorativo
  fill(65, 35, 40);
  rect(650, 65, 110, 90);

  fill(255, 220, 150);
  textAlign(CENTER);
  textSize(15);
  text("NORTH POLE", 705, 90);

  textSize(24);
  text("★", 705, 130);

  // Estantes
  fill(70, 38, 35);
  rect(580, 190, 185, 10);

  fill(145, 85, 55);
  rect(580, 200, 185, 7);

  // Juguetes en estantes
  dibujarJuguete(610, 155);
  dibujarJuguete(680, 155);
  dibujarJuguete(730, 155);
}

function dibujarJuguete(x, y) {
  push();
  translate(x, y);

  fill(210, 55, 55);
  rect(-10, -10, 20, 20);

  fill(255, 220, 80);
  rect(-3, -15, 6, 30);
  rect(-15, -3, 30, 6);

  pop();
}

// MÁQUINA PRINCIPAL

function dibujarMaquina() {
  push();
  translate(390, 185);

  // Estructura
  fill(55, 65, 80);
  rect(-115, 0, 230, 155);

  fill(90, 115, 130);
  rect(-105, 10, 210, 135);

  // Panel frontal
  fill(35, 45, 60);
  rect(-90, 25, 180, 65);

  // Pantalla
  fill(40, 180, 145);
  rect(-78, 35, 70, 40);

  fill(180, 255, 200);
  textSize(11);
  textAlign(CENTER);
  text("TOY OS", -43, 58);

  // Botones
  fill(240, 65, 65);
  rect(15, 38, 15, 15);

  fill(255, 210, 65);
  rect(40, 38, 15, 15);

  fill(65, 220, 120);
  rect(65, 38, 15, 15);

  // Parte inferior
  fill(45, 55, 65);
  rect(-100, 105, 200, 35);

  // Luz de funcionamiento
  if (maquinaActiva) {
    fill(70, 255, 120);
  } else {
    fill(255, 65, 65);
  }

  rect(-12, 115, 24, 12);

  pop();
}

// ENGRANAJES ANIMADOS

function dibujarEngranajes() {
  dibujarEngranaje(300, 290, 28, 1);
  dibujarEngranaje(475, 290, 28, -1);
}

function dibujarEngranaje(x, y, radio, direccion) {
  push();
  translate(x, y);

  if (maquinaActiva) {
    rotate(frameCount * direccion * 2);
  }

  // Dientes
  fill(190, 145, 65);
  noStroke();

  for (let i = 0; i < 8; i++) {
    push();
    rotate(i * 45);
    rect(-5, -radio - 6, 10, 13);
    pop();
  }

  // Cuerpo
  fill(220, 175, 80);
  ellipse(0, 0, radio * 2, radio * 2);

  // Centro
  fill(75, 55, 55);
  ellipse(0, 0, 17, 17);

  fill(255, 220, 110);
  ellipse(0, 0, 7, 7);

  pop();
}

// BANDA TRANSPORTADORA

function dibujarBanda() {
  push();
  translate(0, 325);

  // Estructura
  fill(40, 45, 55);
  rect(100, 0, 600, 28);

  fill(125, 135, 145);
  rect(100, 0, 600, 8);

  // Rodillos
  for (let x = 110; x < 700; x += 35) {
    fill(70, 75, 85);
    rect(x, 9, 18, 15);
  }

  // Marcas móviles
  if (maquinaActiva) {
    fill(235, 190, 75);

    for (let i = 0; i < 20; i++) {
      let x = (i * 35 + frameCount * 2) % 600;
      rect(100 + x, 10, 12, 5);
    }
  }

  pop();
}

// REGALOS EN MOVIMIENTO

function dibujarRegalos() {
  for (let i = 0; i < 4; i++) {
    let movimiento = maquinaActiva ? frameCount * 2 : 0;
    let x = 115 + ((i * 155 + movimiento) % 570);

    push();
    translate(x, 310);
    scale(0.75);

    fill(i % 2 === 0 ? color(190, 45, 55) : color(45, 125, 75));
    rect(-15, -30, 30, 25);

    fill(255, 220, 100);
    rect(-3, -30, 6, 25);
    rect(-15, -21, 30, 5);

    // Moño anidado
    push();
    translate(0, -33);
    fill(255, 220, 100);
    ellipse(-6, 0, 12, 7);
    ellipse(6, 0, 12, 7);
    rect(-2, -3, 4, 6);
    pop();

    pop();
  }
}

// SANTA CLAUS

function dibujarSanta() {
  push();
  translate(175, 285);
  scale(1.1);

  // Piernas
  fill(55, 45, 60);
  rect(-23, 25, 17, 35);
  rect(8, 25, 17, 35);

  // Botas
  fill(35, 30, 35);
  rect(-28, 53, 25, 10);
  rect(5, 53, 25, 10);

  // Cuerpo
  fill(190, 40, 50);
  rect(-30, -25, 60, 55);

  // Cinturón
  fill(35, 30, 35);
  rect(-30, 15, 60, 9);

  fill(245, 190, 65);
  rect(-7, 13, 15, 13);

  // Cabeza
  fill(245, 190, 145);
  rect(-22, -65, 44, 40);

  // Barba
  fill(245);
  rect(-25, -40, 50, 24);
  rect(-18, -20, 36, 12);

  // Ojos
  fill(35);
  rect(-13, -52, 6, 6);
  rect(8, -52, 6, 6);

  // Nariz
  fill(220, 115, 100);
  rect(-3, -44, 7, 7);

  // Gorro
  fill(195, 35, 45);
  rect(-25, -78, 50, 15);
  rect(-14, -92, 28, 15);
  rect(-5, -105, 12, 15);

  fill(255);
  rect(-25, -65, 50, 9);
  rect(0, -108, 12, 10);

  // Brazo animado
  push();
  translate(28, -12);

  if (maquinaActiva) {
    rotate(sin(frameCount * 4) * 12);
  }

  fill(190, 40, 50);
  rect(0, 0, 32, 12);

  fill(245, 190, 145);
  rect(27, 0, 13, 12);

  pop();

  pop();
}

// NIEVE DECORATIVA

function dibujarNieveInterior() {
  noStroke();
  fill(255);

  for (let i = 0; i < 25; i++) {
    let x = (i * 83 + frameCount * 0.3) % W;
    let y = (i * 47 + frameCount * (0.4 + (i % 3) * 0.2)) % 320;

    rect(x, y, 3, 3);
  }
}

// TEXTO E INDICACIONES

function dibujarInstrucciones() {
  fill(255, 225, 160);
  noStroke();
  textAlign(CENTER);

  textSize(20);
  text("SANTA'S TOY WORKSHOP", 400, 25);

  textSize(12);
  fill(255);

  text("HAZ CLIC PARA ACTIVAR / DETENER", 400, 440);
}

// INTERACTIVIDAD

function mousePressed() {
  maquinaActiva = !maquinaActiva;
  lucesActivas = !lucesActivas;
}

