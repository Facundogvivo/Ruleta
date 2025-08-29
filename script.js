let names = [];
let currentNames = [];
const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const winnerDisplay = document.getElementById('winnerDisplay');

// Ajusta el tamaño del canvas en función del ancho visible
function resizeCanvas() {
  const size = canvas.offsetWidth;
  canvas.width = size;
  canvas.height = size;
}

function startGame() {
  const input = document.getElementById('nameInput').value;
  names = input.split(',').map(name => name.trim()).filter(Boolean);
  currentNames = [...names];
  resizeCanvas();
  drawWheel();
}

function drawWheel() {
  const segments = currentNames.length;
  const angleStep = (2 * Math.PI) / segments;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < segments; i++) {
    const angle = i * angleStep;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height / 2);
    ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 2, angle, angle + angleStep);
    ctx.fillStyle = i % 2 === 0 ? '#f9c74f' : '#90be6d';
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(angle + angleStep / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "black";
    ctx.font = `${Math.floor(canvas.width * 0.04)}px Arial`;
    ctx.fillText(currentNames[i], canvas.width / 2 - 10, 5);
    ctx.restore();
  }
}

function spinWheel() {
  if (currentNames.length === 0) {
    alert("No hay nombres disponibles.");
    return;
  }

  const allowRepeats = document.getElementById('allowRepeats').checked;
  resizeCanvas();

  let angle = 0;
  const totalRotations = Math.random() * 5 + 5;
  const duration = 3000;
  const start = performance.now();

  function animate(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    angle = ease * totalRotations * 2 * Math.PI;

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(angle);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);
    drawWheel();
    ctx.restore();

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      const sliceAngle = 2 * Math.PI / currentNames.length;
      const normalizedAngle = (2 * Math.PI - (angle % (2 * Math.PI))) % (2 * Math.PI);
      const selectedIndex = Math.floor(normalizedAngle / sliceAngle) % currentNames.length;
      const winner = currentNames[selectedIndex];
      winnerDisplay.innerText = `🎉 Ganador: ${winner}`;
      if (!allowRepeats) {
        currentNames.splice(selectedIndex, 1);
        drawWheel();
      }
    }
  }

  requestAnimationFrame(animate);
}

// Autoajuste en carga y redimensionamiento de ventana
window.addEventListener("load", resizeCanvas);
window.addEventListener("resize", () => {
  resizeCanvas();
  drawWheel();
});