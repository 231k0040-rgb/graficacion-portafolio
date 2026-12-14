// Obtener el lienzo y su contexto
const canvas = document.getElementById("miCanvas");
const ctx = canvas.getContext("2d");

// Fondo
ctx.fillStyle = "rgb(25, 30, 55)";
ctx.fillRect(0, 0, 400, 400);

// Orejas
ctx.fillStyle = "rgb(80, 130, 255)";
ctx.strokeStyle = "rgb(180, 220, 255)";
ctx.lineWidth = 3;

ctx.fillRect(85, 115, 45, 55);
ctx.strokeRect(85, 115, 45, 55);

ctx.fillRect(270, 115, 45, 55);
ctx.strokeRect(270, 115, 45, 55);

// Cabeza - diseño original
ctx.fillStyle = "rgb(55, 100, 190)";
ctx.strokeStyle = "rgb(180, 220, 255)";
ctx.lineWidth = 3;

ctx.fillRect(125, 75, 150, 125);
ctx.strokeRect(125, 75, 150, 125);

// Ojos
ctx.fillStyle = "rgb(0, 240, 255)";
ctx.strokeStyle = "black";
ctx.lineWidth = 4;

ctx.beginPath();
ctx.ellipse(165, 125, 15, 17.5, 0, 0, Math.PI * 2);
ctx.fill();
ctx.stroke();

ctx.beginPath();
ctx.ellipse(235, 125, 15, 17.5, 0, 0, Math.PI * 2);
ctx.fill();
ctx.stroke();

// Boca triangular
ctx.fillStyle = "rgb(255, 100, 150)";
ctx.strokeStyle = "black";
ctx.lineWidth = 2;

ctx.beginPath();
ctx.moveTo(180, 165);
ctx.lineTo(220, 165);
ctx.lineTo(200, 185);
ctx.closePath();
ctx.fill();
ctx.stroke();

// Cuello
ctx.fillStyle = "rgb(150, 170, 200)";
ctx.fillRect(180, 200, 40, 20);

// Cuerpo
ctx.fillStyle = "rgb(100, 80, 220)";
ctx.strokeStyle = "black";
ctx.lineWidth = 3;
ctx.fillRect(110, 220, 180, 115);
ctx.strokeRect(110, 220, 180, 115);

// Panel del pecho
ctx.fillStyle = "rgb(0, 220, 200)";
ctx.fillRect(155, 245, 90, 45);

// Botones
ctx.fillStyle = "rgb(255, 220, 50)";

ctx.beginPath();
ctx.arc(175, 267, 7.5, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(225, 267, 7.5, 0, Math.PI * 2);
ctx.fill();

// Brazos
ctx.strokeStyle = "rgb(180, 220, 255)";
ctx.lineWidth = 8;

ctx.beginPath();
ctx.moveTo(110, 240);
ctx.lineTo(65, 285);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(290, 240);
ctx.lineTo(335, 285);
ctx.stroke();

// Piernas
ctx.fillStyle = "rgb(80, 130, 255)";
ctx.strokeStyle = "rgb(180, 220, 255)";
ctx.lineWidth = 3;

ctx.fillRect(135, 335, 45, 35);
ctx.strokeRect(135, 335, 45, 35);

ctx.fillRect(220, 335, 45, 35);
ctx.strokeRect(220, 335, 45, 35);

// Pies
ctx.fillStyle = "rgb(0, 220, 255)";
ctx.fillRect(125, 365, 60, 15);
ctx.fillRect(215, 365, 60, 15);

// Antena
ctx.strokeStyle = "rgb(0, 220, 255)";
ctx.lineWidth = 5;

ctx.beginPath();
ctx.moveTo(200, 45);
ctx.lineTo(200, 75);
ctx.moveTo(180, 45);
ctx.lineTo(220, 45);
ctx.stroke();

// Punta de antena
ctx.fillStyle = "rgb(255, 80, 150)";
ctx.beginPath();
ctx.arc(200, 35, 10, 0, Math.PI * 2);
ctx.fill();
