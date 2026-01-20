const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

/* ✅ เพิ่มตรงนี้ */
const clearBtn = document.getElementById("clearBtn");
clearBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
/* ✅ จบ */

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
ctx.lineCap = "round";


let clickCount = 0;

canvas.addEventListener("click", (e) => {
  const x = e.clientX;
  const y = e.clientY;

  clickCount++;
  if (clickCount % 2 === 1) {
    drawCosmosFlower(x, y);
  } else {
    drawCosmosSunflower(x, y);
  }
});


canvas.addEventListener("touchstart", (e) => {
  e.preventDefault();
  const touch = e.touches[0];
  const x = touch.clientX;
  const y = touch.clientY;

  clickCount++;
  if (clickCount % 2 === 1) {
    drawCosmosFlower(x, y);
  } else {
    drawCosmosSunflower(x, y);
  }
});

/* 🌱 ก้านบาง โค้ง แบบในรูป */
function drawStem(baseX, baseY, topX, topY) {
  const bend = (Math.random() - 0.5) * 160;

  const grad = ctx.createLinearGradient(baseX, baseY, topX, topY);
  grad.addColorStop(0, "#1eff5a");
  grad.addColorStop(1, "#9cffc4");

  ctx.strokeStyle = grad;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(baseX, baseY);
  ctx.bezierCurveTo(
    baseX + bend,
    baseY - (baseY - topY) * 0.5,
    topX - bend,
    topY + (baseY - topY) * 0.2,
    topX,
    topY
  );
  ctx.stroke();
}

/* 🌸 ดอกไม้สีชมพู-ม่วง (Cosmos) */
function drawCosmosFlower(x, y) {
  const baseY = canvas.height;
  drawStem(x, baseY, x, y);

  const petalCount = 6 + Math.floor(Math.random() * 3);
  const hue = 300 + Math.random() * 40; // ชมพู-ม่วง

  ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;
  ctx.shadowBlur = 10;

  for (let i = 0; i < petalCount; i++) {
    const angle = (Math.PI * 2 / petalCount) * i;

    const grad = ctx.createRadialGradient(
      x,
      y,
      4,
      x + Math.cos(angle) * 24,
      y + Math.sin(angle) * 24,
      36
    );

    grad.addColorStop(0, `hsl(${hue + 20}, 100%, 85%)`);
    grad.addColorStop(1, `hsl(${hue}, 90%, 55%)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(
      x + Math.cos(angle) * 24,
      y + Math.sin(angle) * 24,
      26,
      14,
      angle,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // เกสรเล็ก
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffd6ff";
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
}

/* 🌻 ดอกโทนส้ม-ชมพู (Cosmos Sunflower Style) */
function drawCosmosSunflower(x, y) {
  const baseY = canvas.height;
  drawStem(x, baseY, x, y);

  const petalCount = 10;
  const hue = 20 + Math.random() * 20; // ส้ม-ชมพู

  ctx.shadowColor = `hsl(${hue}, 100%, 65%)`;
  ctx.shadowBlur = 12;

  for (let i = 0; i < petalCount; i++) {
    const angle = (Math.PI * 2 / petalCount) * i;

    ctx.fillStyle = `hsl(${hue + i * 2}, 100%, 60%)`;
    ctx.beginPath();
    ctx.ellipse(
      x + Math.cos(angle) * 30,
      y + Math.sin(angle) * 30,
      30,
      12,
      angle,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // เกสรกลางเรืองแสง
  const centerGrad = ctx.createRadialGradient(x, y, 2, x, y, 14);
  centerGrad.addColorStop(0, "#fff3b0");
  centerGrad.addColorStop(1, "#ff8c42");

  ctx.shadowBlur = 0;
  ctx.fillStyle = centerGrad;
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, Math.PI * 2);
  ctx.fill();
}
