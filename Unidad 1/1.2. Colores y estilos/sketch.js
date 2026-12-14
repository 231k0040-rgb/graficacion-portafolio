
function setup() {
  createCanvas(400, 400);
  background(25, 30, 55);
  
  // Antena
  stroke(0, 220, 255);
  strokeWeight(5);
  line(200, 45, 200, 75);
  line(180, 45, 220, 45);
  
  // Punta de la antena
  fill(255, 80, 150);
  ellipse(200, 35, 20, 20);
  
  // Orejas
  fill(80, 130, 255);
  stroke(180, 220, 255);
  strokeWeight(3);
  rect(85, 115, 45, 55);
  rect(270, 115, 45, 55);

  // Cabeza
  fill(55, 100, 190);
  rect(125, 75, 150, 125);

  // Ojos: contorno negro y grueso
  stroke(0);
  strokeWeight(4);
  fill(0, 240, 255);
  ellipse(165, 125, 30, 35);
  ellipse(235, 125, 30, 35);

  // Boca triangular
  fill(255, 100, 150);
  triangle(180, 165, 220, 165, 200, 185);

  // Cuello
  fill(150, 170, 200);
  rect(180, 200, 40, 20);

  // Cuerpo
  fill(100, 80, 220);
  rect(110, 220, 180, 115);

  // Panel del pecho
  fill(0, 220, 200);
  rect(155, 245, 90, 45);

  // Transparencia (canal alfa)
  noStroke();
  fill(0, 0, 255, 120);
  ellipse(200, 267, 65, 32);

  // Botones sin contorno
  fill(255, 220, 50);
  noStroke();
  ellipse(175, 267, 15, 15);
  ellipse(225, 267, 15, 15);

  // Figura sin relleno (solo contorno)
  stroke(255);
  strokeWeight(3);
  noFill();
  ellipse(200, 312, 45, 18);

  // Brazos
  stroke(180, 220, 255);
  strokeWeight(8);
  line(110, 240, 65, 285);
  line(290, 240, 335, 285);

  // Piernas
  stroke(180, 220, 255);
  strokeWeight(3);
  fill(80, 130, 255);
  rect(135, 335, 45, 35);
  rect(220, 335, 45, 35);

  // Pies
  fill(0, 220, 255);
  rect(125, 365, 60, 15);
  rect(215, 365, 60, 15);
}

function draw() {
}
