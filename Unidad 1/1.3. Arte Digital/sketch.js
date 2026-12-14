function setup() {
  createCanvas(600, 400);
  background(15, 25, 75);

    // Cielo: franjas y remolinos
  noFill();

  strokeWeight(5);
  stroke(40, 80, 160);
  ellipse(300, 110, 330, 150);

  stroke(55, 110, 190);
  ellipse(300, 110, 280, 110);

  stroke(80, 140, 210);
  ellipse(300, 110, 220, 75);

  // Remolino superior
  stroke(90, 150, 220);
  strokeWeight(7);
  ellipse(390, 65, 100, 65);

  // Remolino izquierdo
  stroke(35, 95, 175);
  strokeWeight(6);
  ellipse(110, 100, 120, 90);

  // Trazos del cielo
  stroke(100, 165, 220);
  strokeWeight(4);
  line(40, 55, 100, 45);
  line(65, 75, 125, 65);
  line(430, 145, 500, 130);
  line(450, 165, 530, 150);

    // Luna
  noStroke();
  fill(255, 220, 100, 80);
  ellipse(490, 75, 85, 85);

  fill(255, 225, 120);
  ellipse(490, 75, 55, 55);

  // Estrella grande superior
  fill(255, 230, 120, 90);
  ellipse(190, 65, 65, 65);

  fill(255, 240, 160);
  ellipse(190, 65, 28, 28);

  // Estrellas pequeñas
  fill(255, 225, 130);
  ellipse(80, 180, 18, 18);
  ellipse(270, 45, 15, 15);
  ellipse(350, 175, 20, 20);
  ellipse(550, 210, 16, 16);
  ellipse(430, 235, 13, 13);

  // Brillos de las estrellas
  fill(255, 245, 190);
  ellipse(80, 180, 7, 7);
  ellipse(350, 175, 8, 8);
  ellipse(550, 210, 7, 7);

    // Montañas del fondo
  noStroke();
  fill(30, 65, 130);
  triangle(0, 300, 160, 165, 320, 300);

  fill(35, 75, 145);
  triangle(180, 300, 390, 175, 600, 300);

  // Colinas del paisaje
  fill(25, 55, 115);
  ellipse(100, 320, 300, 100);

  fill(20, 45, 100);
  ellipse(400, 325, 400, 110);

    // Pueblo en el horizonte
  noStroke();

  // Casas
  fill(45, 55, 100);
  rect(35, 270, 45, 35);
  rect(85, 255, 38, 50);
  rect(130, 275, 48, 30);
  rect(400, 265, 45, 40);
  rect(455, 250, 50, 55);
  rect(515, 270, 45, 35);

  // Techos
  fill(30, 40, 85);
  triangle(25, 270, 57, 245, 90, 270);
  triangle(78, 255, 104, 232, 130, 255);
  triangle(122, 275, 154, 250, 185, 275);
  triangle(390, 265, 422, 240, 455, 265);
  triangle(445, 250, 480, 225, 515, 250);
  triangle(505, 270, 538, 245, 570, 270);

  // Ventanas iluminadas
  fill(255, 210, 100);
  rect(48, 282, 8, 10);
  rect(98, 268, 8, 10);
  rect(145, 285, 8, 9);
  rect(412, 278, 8, 10);
  rect(468, 265, 9, 11);
  rect(530, 282, 8, 9);

  // Iglesia
  fill(35, 45, 90);
  rect(245, 255, 55, 50);
  triangle(235, 255, 272, 220, 310, 255);
  rect(265, 225, 14, 30);
  triangle(261, 225, 272, 205, 283, 225);

  fill(255, 215, 100);
  rect(267, 270, 12, 25);

    // Ciprés oscuro en primer plano
  noStroke();

  // Tronco
  fill(20, 30, 55);
  rect(55, 210, 38, 190);

  // Silueta del ciprés
  fill(15, 25, 45);
  triangle(74, 75, 25, 235, 125, 235);
  triangle(74, 115, 15, 285, 130, 285);
  triangle(74, 160, 10, 340, 140, 340);
  triangle(74, 200, 20, 390, 125, 390);

  // Textura del ciprés
  stroke(45, 75, 85);
  strokeWeight(3);
  line(70, 120, 55, 210);
  line(75, 170, 100, 260);
  line(65, 230, 45, 320);
  line(80, 280, 105, 350);

    // Pinceladas del cielo
  noFill();

  stroke(120, 175, 230);
  strokeWeight(4);
  line(180, 95, 220, 85);
  line(220, 85, 260, 90);
  line(260, 90, 300, 82);

  stroke(65, 125, 200);
  strokeWeight(5);
  line(220, 125, 260, 115);
  line(260, 115, 300, 120);
  line(300, 120, 340, 110);

  stroke(145, 190, 235);
  strokeWeight(3);
  line(330, 65, 365, 55);
  line(365, 55, 400, 65);
  line(400, 65, 430, 80);

  stroke(55, 115, 190);
  strokeWeight(4);
  line(420, 115, 455, 105);
  line(455, 105, 480, 115);
  line(480, 115, 510, 105);

  stroke(110, 165, 220);
  strokeWeight(3);
  line(150, 155, 180, 145);
  line(180, 145, 205, 155);
  line(205, 155, 230, 150);

    // Pinceladas de las montañas
  stroke(65, 110, 180);
  strokeWeight(4);
  line(145, 215, 180, 205);
  line(180, 205, 210, 220);
  line(210, 220, 245, 215);

  stroke(85, 135, 195);
  strokeWeight(3);
  line(330, 220, 365, 205);
  line(365, 205, 395, 220);
  line(395, 220, 425, 210);

  // Textura del terreno
  stroke(55, 100, 165);
  strokeWeight(4);
  line(170, 345, 205, 335);
  line(205, 335, 240, 345);
  line(350, 355, 390, 340);
  line(390, 340, 430, 350);
  line(460, 330, 500, 340);
}

function draw() {
}