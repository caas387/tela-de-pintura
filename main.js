const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const toolIcon = document.getElementById('toolIcon');

canvas.width = window.innerWidth - 40;
canvas.height = 500;

let drawing = false;
let erasing = false;

function getBrushColor() {
  return document.getElementById('colorPicker').value;
}

function getBrushSize() {
  return document.getElementById('brushSize').value;
}

function getPosition(event) {
  const rect = canvas.getBoundingClientRect();
  let x, y;

  if (event.touches) {
    x = event.touches[0].clientX - rect.left;
    y = event.touches[0].clientY - rect.top;
  } else {
    x = event.clientX - rect.left;
    y = event.clientY - rect.top;
  }

  return { x, y };
}

function updateToolIcon(event) {
  const { x, y } = getPosition(event);
  toolIcon.style.left = `${x + canvas.offsetLeft}px`;
  toolIcon.style.top = `${y + canvas.offsetTop}px`;
}

function draw(event) {
  if (!drawing) return;

  const { x, y } = getPosition(event);

  ctx.fillStyle = erasing ? "#ffffff" : getBrushColor();
  ctx.beginPath();
  ctx.arc(x, y, getBrushSize(), 0, Math.PI * 2);
  ctx.fill();

  updateToolIcon(event);
}

// --- Ferramentas ---
function activateBrush() {
  erasing = false;
  toolIcon.className = "tool-icon bi bi-brush-fill";
  updateActiveButton('brush');
}

function toggleEraser() {
  erasing = true;
  toolIcon.className = "tool-icon bi bi-eraser-fill";
  updateActiveButton('eraser');
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  toolIcon.className = "tool-icon bi bi-broom-fill";
  setTimeout(() => {
    toolIcon.className = erasing ? "tool-icon bi bi-eraser-fill" : "tool-icon bi bi-brush-fill";
  }, 1000);
}

function changeBackground() {
  canvas.style.backgroundColor = getBrushColor();
}

function saveCanvas() {
  const link = document.createElement('a');
  link.download = 'pintura.png';
  link.href = canvas.toDataURL();
  link.click();
}

function updateActiveButton(mode) {
  const buttons = document.querySelectorAll('.toolbar button');
  buttons.forEach(btn => btn.classList.remove('active'));

  if (mode === 'brush') {
    buttons.forEach(btn => {
      if (btn.textContent.includes('Pincel')) btn.classList.add('active');
    });
  } else if (mode === 'eraser') {
    buttons.forEach(btn => {
      if (btn.textContent.includes('Borracha')) btn.classList.add('active');
    });
  }
}

// --- Eventos de mouse ---
canvas.addEventListener('mousedown', (e) => {
  drawing = true;
  draw(e);
});
canvas.addEventListener('mouseup', () => drawing = false);
canvas.addEventListener('mouseleave', () => drawing = false);
canvas.addEventListener('mousemove', draw);

// --- Eventos de toque ---
canvas.addEventListener('touchstart', (e) => {
  drawing = true;
  draw(e);
});
canvas.addEventListener('touchend', () => drawing = false);
canvas.addEventListener('touchcancel', () => drawing = false);
canvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  draw(e);
}, { passive: false });

// Inicializa como pincel ativo
activateBrush();
