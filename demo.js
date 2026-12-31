"use strict";

// Use the exact same transformed curves for drawing and movement.
function traceGeometry(data, english, lower) {
  const paths = data.split("|").map((d) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    return path;
  });
  const points = paths.map((path) => {
    const len = path.getTotalLength();
    const count = Math.max(1, Math.ceil(len * 2));
    return Array.from({ length: count + 1 }, (_, i) =>
      path.getPointAtLength((len * i) / count),
    );
  });
  const flat = points.flat(),
    xs = flat.map((p) => p.x),
    ys = flat.map((p) => p.y);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  // Fit the actual ink bounds, reserving room for round caps and the pen.
  const zoom = Math.min(
    english && lower ? 11 : 10,
    602 / (Math.max(...xs) - Math.min(...xs)),
    836 / (Math.max(...ys) - Math.min(...ys)),
  );
  const matrix = new DOMMatrix()
    .translate(360, 480)
    .scale(zoom)
    .translate(-cx, -cy);
  const outline = new Path2D();
  paths.forEach((path) =>
    outline.addPath(new Path2D(path.getAttribute("d")), matrix),
  );
  const lines = points.map((line) =>
    line.map((p) => {
      const q = matrix.transformPoint(p);
      return [q.x, q.y];
    }),
  );
  return { outline, lines };
}

const demoLayer = document.getElementById("demo");
const brush = demoLayer.getContext("2d");
let routes = [],
  frame = 0;
function stopDemo() {
  cancelAnimationFrame(frame);
  brush.clearRect(0, 0, 720, 960);
}
function prepareDemo(lines, ctx) {
  routes = lines;
  ctx.save();
  ctx.lineCap = ctx.lineJoin = "round";
  const distance = ([x, y], [u, v]) => Math.hypot(x - u, y - v);
  const markers = [lines[0][0]];
  ctx.strokeStyle = "#629ec9";
  ctx.lineWidth = 9;
  for (const line of lines) {
    if (line.length < 44) continue;
    const count = line.length > 175 ? 2 : 1;
    for (let n = 1; n <= count; n++) {
      const mid = Math.round(((line.length - 1) * n) / (count + 1));
      // Keep arrows off corners and intersections.
      const i = [0, 8, -8, 16, -16, 24, -24]
        .map((d) => mid + d)
        .find(
          (j) =>
            j >= 12 &&
            j < line.length - 12 &&
            distance(line[j - 10], line[j + 10]) >
              distance(line[j - 10], line[j]) * 1.88 &&
            !markers.some((p) => distance(p, line[j]) < 72) &&
            !lines.some(
              (other) =>
                other !== line && other.some((p) => distance(p, line[j]) < 36),
            ),
        );
      if (i === undefined) continue;
      const [x, y] = line[i],
        [a, b] = line[i - 6],
        [c, d] = line[i + 6];
      markers.push(line[i]);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(d - b, c - a));
      ctx.beginPath();
      ctx.moveTo(-12, -16);
      ctx.lineTo(9, 0);
      ctx.lineTo(-12, 16);
      ctx.stroke();
      ctx.restore();
    }
  }
  const dots = [];
  ctx.fillStyle = "#5d9dce";
  for (const line of lines) {
    const length = distance(line[0], line[1]) * (line.length - 1);
    const steps = Math.max(1, Math.round(length / 44));
    for (let j = 0; j <= steps; j++) {
      const point = line[Math.round((j * (line.length - 1)) / steps)];
      const isolated = line.length < 5;
      if (!isolated && markers.some((p) => distance(p, point) < 33)) continue;
      if (dots.some((p) => distance(p, point) < 24)) continue;
      dots.push(point);
      ctx.beginPath();
      ctx.arc(...point, isolated ? 19 : 9, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  if (lines.length) {
    ctx.beginPath();
    ctx.arc(...lines[0][0], 26, 0, Math.PI * 2);
    ctx.fillStyle = "#14ad75";
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  ctx.restore();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) playDemo();
}
function playDemo() {
  stopDemo();
  if (!routes.length) return;
  const start = performance.now();
  const durations = routes.map((line) =>
    Math.max(420, line.length * (lang === "en" ? 5 : 6)),
  );
  function render(now) {
    let t = now - start;
    brush.clearRect(0, 0, 720, 960);
    brush.lineJoin = brush.lineCap = "round";
    for (const [i, line] of routes.entries()) {
      const duration = durations[i];
      const end = Math.floor(
        Math.min(1, Math.max(0, t / duration)) * (line.length - 1),
      );
      brush.strokeStyle = "#14b88590";
      brush.lineWidth = 42;
      brush.beginPath();
      brush.moveTo(...line[0]);
      for (let j = 1; j <= end; j++) brush.lineTo(...line[j]);
      brush.stroke();
      if (t < duration + 230) {
        brush.fillStyle = "#12ac73";
        brush.strokeStyle = "white";
        brush.lineWidth = 7;
        brush.beginPath();
        brush.arc(...line[end], 32, 0, Math.PI * 2);
        brush.fill();
        brush.stroke();
        frame = requestAnimationFrame(render);
        return;
      }
      t -= duration + 230;
    }
    stopDemo();
  }
  frame = requestAnimationFrame(render);
}

function celebrate(stage) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const burst = document.createElement("div");
  burst.className = "confetti";
  burst.setAttribute("aria-hidden", "true");
  stage.append(burst);
  const colors = ["#ff5487", "#ffc12f", "#31c990", "#6184ff", "#a658ef"];
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("i");
    piece.style.background = colors[i % colors.length];
    piece.style.left = Math.random() * 100 + "%";
    burst.append(piece);
    piece.animate(
      [
        { transform: "translateY(-25px) rotate(0deg)" },
        {
          transform:
            "translate(" +
            (Math.random() * 200 - 100) +
            "px," +
            (stage.clientHeight + 40) +
            "px) rotate(650deg)",
        },
      ],
      {
        duration: 1100 + Math.random() * 850,
        delay: Math.random() * 350,
        fill: "both",
      },
    );
  }
  setTimeout(() => burst.remove(), 2400);
}
