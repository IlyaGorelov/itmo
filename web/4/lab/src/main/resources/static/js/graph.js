let canvas;
let rInput;
let yInput;
let form;

export function initCanvas(canvasProp, rInputProp, yInputProp, formProp) {
  canvas = canvasProp;
  rInput = rInputProp;
  yInput = yInputProp;
  form = formProp;

  canvas.addEventListener("click", (event) => {
    const r = Number(rInput.value);

    if (rInput.value === "") {
      alert("Сначала выберите R");
      return;
    }

    const rect = canvas.getBoundingClientRect();

    const pixelX = ((event.clientX - rect.left) * canvas.width) / rect.width;
    const pixelY = ((event.clientY - rect.top) * canvas.height) / rect.height;

    const scale = ((canvas.width / 10) * 4) / r;

    const rawX = (pixelX - canvas.width / 2) / scale;
    const y = (canvas.height / 2 - pixelY) / scale;

    const x = Math.round(rawX);

    if (x < -5 || x > 3 || y < -3 || y > 5) {
      alert("Точка находится за пределами допустимых координат.");
      return;
    }

    const xRadio = form.querySelector(`input[name="x"][value="${x}"]`);

    if (!xRadio) {
      alert("Не удалось определить координату X.");
      return;
    }

    form.querySelectorAll('input[name="x"]').forEach((input) => {
      input.checked = input === xRadio;
    });

    yInput.value = String(Math.round(y * 100) / 100);

    form.requestSubmit();
  });

  redrawGraphWithResults();
}

function drawGraph(r) {
  const width = parseInt(canvas.getAttribute("width"));

  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, width, width);

  const scale = width / 10;

  const basePixels = 4 * scale;

  drawAreas(ctx, width, basePixels)

  drawArrows(ctx, width)

  drawTexts(ctx, width, basePixels, r)

  ctx.stroke();
}

function drawAreas(ctx, width, basePixels) {
  ctx.fillStyle = "#a1bc98";

  //upper-left corner
  ctx.fillRect(width * 0.5, width * 0.5, -basePixels, -basePixels);

  //upper-right corner
  ctx.beginPath()
  ctx.moveTo(width / 2, width / 2)
  ctx.lineTo(width / 2, width / 2 - basePixels)
  ctx.lineTo(width / 2 + basePixels, width / 2)
  ctx.closePath();
  ctx.fill();

  //bottom-right corner
  ctx.beginPath();
  ctx.moveTo(width / 2, width / 2);
  ctx.arc(width / 2, width / 2, basePixels, Math.PI * 0, Math.PI * 0.5);
  ctx.closePath();
  ctx.fill();

}

function drawArrows(ctx, width) {
  ctx.fillStyle = "black";
  const arrowLength = width * 0.02;

  ctx.beginPath();

  //horizontal arrow
  let fromX = 0;
  let fromY = width / 2;
  let toX = width;
  let toY = width / 2;
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.lineTo(toX - arrowLength, toY + arrowLength);
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX - arrowLength, toY - arrowLength);

  //vertical arrow
  fromX = width / 2;
  fromY = width;
  toX = width / 2;
  toY = 0;
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.lineTo(toX - arrowLength, toY + arrowLength);
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX + arrowLength, toY + arrowLength);
  ctx.stroke();
}

function drawTexts(ctx, width, basePixels, r) {
  const fontSize = width * 0.05;
  ctx.font = fontSize + "px Arial";
  ctx.textAlign = "right";

  const hasR = typeof r === "number" && !isNaN(r);

  const roundedR = Math.round(r * 10) / 10;
  const roundedHalfR = Math.round((r / 2) * 10) / 10;

  const labelR = hasR ? String(roundedR) : "R";
  const labelR2 = hasR ? String(roundedHalfR) : "R/2";
  const labelNegR = hasR ? String(-roundedR) : "-R";
  const labelNegR2 = hasR ? String(-roundedHalfR) : "-R/2";

  ctx.fillText("y", width * 0.47, width * 0.03);
  ctx.fillText("x", width * 0.97, width * 0.48);

  //OY: first label "R"
  ctx.moveTo(width * 0.49, width / 2 - basePixels);
  ctx.lineTo(width * 0.51, width / 2 - basePixels);
  ctx.fillText(labelR, width * 0.47, width / 2 - basePixels + fontSize * 0.3);

  //OY: second label "R/2"
  ctx.moveTo(width * 0.49, width / 2 - basePixels / 2);
  ctx.lineTo(width * 0.51, width / 2 - basePixels / 2);
  ctx.fillText(
    labelR2,
    width * 0.47,
    width / 2 - basePixels / 2 + fontSize * 0.3,
  );

  //OY: third label "-R/2"
  ctx.moveTo(width * 0.49, width / 2 + basePixels / 2);
  ctx.lineTo(width * 0.51, width / 2 + basePixels / 2);
  ctx.fillText(
    labelNegR2,
    width * 0.47,
    width / 2 + basePixels / 2 + fontSize * 0.3,
  );

  //OY: forth label "-R"
  ctx.moveTo(width * 0.49, width / 2 + basePixels);
  ctx.lineTo(width * 0.51, width / 2 + basePixels);
  ctx.fillText(
    labelNegR,
    width * 0.47,
    width / 2 + basePixels + fontSize * 0.3,
  );

  //OX: first label "-R"
  ctx.moveTo(width / 2 - basePixels, width * 0.49);
  ctx.lineTo(width / 2 - basePixels, width * 0.51);
  ctx.fillText(
    labelNegR,
    width / 2 - basePixels + fontSize * 0.3,
    width * 0.57,
  );

  //OX: second label "-R/2"
  ctx.moveTo(width / 2 - basePixels / 2, width * 0.49);
  ctx.lineTo(width / 2 - basePixels / 2, width * 0.51);
  ctx.fillText(
    labelNegR2,
    width / 2 - basePixels / 2 + fontSize * 0.5,
    width * 0.57,
  );

  //OX: third label "R/2"
  ctx.moveTo(width / 2 + basePixels / 2, width * 0.49);
  ctx.lineTo(width / 2 + basePixels / 2, width * 0.51);
  ctx.fillText(
    labelR2,
    width / 2 + basePixels / 2 + fontSize * 0.3,
    width * 0.57,
  );

  //OX: fourth label "R"
  ctx.moveTo(width / 2 + basePixels, width * 0.49);
  ctx.lineTo(width / 2 + basePixels, width * 0.51);
  ctx.fillText(labelR, width / 2 + basePixels + fontSize * 0.3, width * 0.57);
}

function drawPoint(x, y, r, type = 0) {
  const width = canvas.width;
  const ctx = canvas.getContext("2d");

  const basePixels = (width / 10) * 4;
  const scale = basePixels / r;

  const centerX = width / 2;
  const centerY = width / 2;

  const canvasX = centerX + x * scale;
  const canvasY = centerY - y * scale;

  ctx.beginPath();
  ctx.arc(canvasX, canvasY, width * 0.015, 0, Math.PI * 2);
  switch (type) {
    case 0:
      ctx.fillStyle = "#0093e2";
      break;
    case 1:
      ctx.fillStyle = "#66755f";
      break;
    case 2:
      ctx.fillStyle = "#d9534f";
      break;
  }
  ctx.fill();
}

export function redrawGraphWithResults() {
  const r = rInput.value === "" ? undefined : Number(rInput.value);

  drawGraph(r);

  if (r === undefined) {
    return;
  }

  document.querySelectorAll("#resultBody tr[data-x]").forEach((row) => {
    const x = Number(row.dataset.x);
    const y = Number(row.dataset.y);
    const r = Number(row.dataset.r);
    const hit = row.dataset.hit === "true";

    if (r == Number.parseFloat(rInput.value)) {
      drawPoint(x, y, r, hit ? 1 : 2);
    }
  });

  const xInput = document.querySelector('input[name="x"]:checked');
  const yText = yInput.value.trim();

  if (xInput && yText !== "") {
    const x = Number(xInput.value);
    const y = Number(yText);

    drawPoint(x, y, r, 0);

  }
}