
function setup() {
  createCanvas(600, 400);
  angleMode(DEGREES);
  rectMode(CENTER);
}

function draw() {
  background(240);

  // Etapa 1: bebé
  push();
  translate(60, 210);
  scale(0.42);
  rotate(-5);
  dibujarGato(1);
  pop();

  // Etapa 2: niño
  push();
  translate(180, 210);
  scale(0.52);
  rotate(3);
  dibujarGato(2);
  pop();

  // Etapa 3: adolescente
  push();
  translate(300, 210);
  scale(0.62);
  rotate(-3);
  dibujarGato(3);
  pop();

  // Etapa 4: adulto
  push();
  translate(420, 210);
  scale(0.72);
  rotate(2);
  dibujarGato(4);
  pop();

  // Etapa 5: abuelo
  push();
  translate(540, 210);
  scale(0.82);
  rotate(-2);
  dibujarGato(5);
  pop();

  // Etiquetas de las etapas
  fill(40);
  noStroke();
  textAlign(CENTER);
  textSize(12);

  text("Bebé", 60, 350);
  text("Niño", 180, 350);
  text("Adolescente", 300, 350);
  text("Adulto", 420, 350);
  text("Abuelo", 540, 350);
}


// FUNCIÓN PRINCIPAL DEL GATO
function dibujarGato(etapa) {

  let colorGato;

  // Color según la edad
  if (etapa === 1) {
    colorGato = color(225, 190, 150);
  } 
  else if (etapa === 2) {
    colorGato = color(195, 145, 100);
  } 
  else if (etapa === 3) {
    colorGato = color(155, 105, 65);
  } 
  else if (etapa === 4) {
    colorGato = color(95, 55, 30);
  } 
  else {
    colorGato = color(155, 155, 155);
  }

  // Cola
  stroke(50);
  strokeWeight(5);
  noFill();
  bezier(30, 75, 75, 70, 75, 10, 55, 5);

  // Cuerpo
  fill(colorGato);
  stroke(50);
  strokeWeight(2);
  ellipse(0, 55, 85, 105);

  // Cabeza
  ellipse(0, -25, 110, 90);

  // Orejas
  triangle(-48, -48, -43, -100, -12, -65);
  triangle(48, -48, 43, -100, 12, -65);

  // Interior de las orejas
  fill(230, 140, 150);
  triangle(-43, -60, -41, -90, -23, -65);
  triangle(43, -60, 41, -90, 23, -65);

  // Regresar al color de ojos
  fill(45, 90, 55);

  // Ojos del bebé cerrados, los demás abiertos
  if (etapa === 1) {
    noFill();
    stroke(50);
    strokeWeight(3);
    arc(-24, -25, 18, 12, 180, 360);
    arc(24, -25, 18, 12, 180, 360);
  } 
  else {
    fill(45, 90, 55);
    noStroke();
    ellipse(-24, -25, 13, 19);
    ellipse(24, -25, 13, 19);
  }

  // Nariz
  fill(230, 100, 130);
  stroke(50);
  triangle(-7, -5, 7, -5, 0, 4);

  // Boca
  line(0, 4, 0, 12);
  line(0, 12, -8, 17);
  line(0, 12, 8, 17);

  // Bigotes normales del gato
  strokeWeight(2);
  line(-35, 0, -70, -8);
  line(-35, 8, -70, 12);
  line(35, 0, 70, -8);
  line(35, 8, 70, 12);

  // Patas
  fill(colorGato);
  ellipse(-25, 110, 25, 18);
  ellipse(25, 110, 25, 18);

  // Etapa 3: gorra
  if (etapa === 3) {
    fill(35, 85, 160);
    stroke(20, 40, 90);

    arc(0, -75, 75, 45, 180, 360);
    ellipse(0, -75, 75, 12);
    rect(18, -69, 45, 7);
  }

  // Etapa 4: bigote oscuro
  if (etapa === 4) {
    fill(35, 20, 15);
    noStroke();

    ellipse(-10, 2, 20, 10);
    ellipse(10, 2, 20, 10);
    triangle(-20, 0, 0, 7, 0, 0);
    triangle(20, 0, 0, 7, 0, 0);
  }

  // Etapa 5: bigote gris y bastón
  if (etapa === 5) {
    fill(105);
    noStroke();

    ellipse(-10, 2, 20, 10);
    ellipse(10, 2, 20, 10);
    triangle(-20, 0, 0, 7, 0, 0);
    triangle(20, 0, 0, 7, 0, 0);

  }
}
