/**
 * Схема понятий — второй вид карты урока, рядом с кольцами.
 *
 * Кольца карты курса показывают, что за чем изучается. Схема показывает
 * другое: из чего состоит понятие и как понятия связаны. Поэтому у неё
 * своё устройство:
 *
 *   zones  — зоны: круг, сектор, кольцо-полоса или прямоугольник. Зона —
 *            это «когда понятие существует» (создание объекта, вызов) или
 *            «что это такое» (эффекты). Название зоны — водяной знак.
 *   nodes  — понятия. Стоят либо углом и радиусом (a, r), как на кольцах,
 *            либо прямо x и y. Цвет блока (tone) — откуда пришло значение.
 *            Кружок в углу (marks) — какой эффект на понятие действует.
 *   edges  — part: часть целого (серая стрелка дерева);
 *            link: связь между понятиями (жёлтая, с подписью).
 *
 * Читает данные то же самое, что кольца: файл карты, mapData. Рисует теми
 * же createEl, polar, speak, showPanel из course.js — скрипты страницы
 * делят одну глобальную область видимости. Правка (course-edit.js) двигает
 * nodes так же, как ветки колец, и просит render().
 */

const SCHEME = {
  text: "#F1F5F9",
  part: "#94A3B8",
  link: "#FBBF24",
  linkText: "#FDE68A",
  bg: "#0B1220",
  noteSize: 12,
  labelSize: 13,
  dot: 10,                 // радиус кружка эффекта
  padding: 32              // поля блока по ширине, вокруг подписи
};

/** Где стоит понятие: угол и радиус — или прямо x и y. */
function schemeAt(node) {
  return node.a !== undefined ? polar(node.a, node.r) : { x: node.x, y: node.y };
}

/** Сектор кольца: от угла from до угла to, между радиусами r1 и r2. */
function schemeSector(from, to, r1, r2) {
  const a = polar(from, r2), b = polar(to, r2), c = polar(to, r1), d = polar(from, r1);
  const big = ((to - from) % 360 + 360) % 360 > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${r2} ${r2} 0 ${big} 1 ${b.x} ${b.y} L ${c.x} ${c.y} A ${r1} ${r1} 0 ${big} 0 ${d.x} ${d.y} Z`;
}

/**
 * Название зоны по дуге — как название кольца. В нижней половине круга
 * дуга идёт против часовой, чтобы буквы не стояли вверх ногами.
 */
function schemeWatermark(zone, zi, color) {
  const { from, to, r, size } = zone.label;
  const mid = (((from + to) / 2) % 360 + 360) % 360;
  const flip = mid > 90 && mid < 270;
  const big = ((to - from) % 360 + 360) % 360 > 180 ? 1 : 0;
  const a = polar(flip ? to : from, r), b = polar(flip ? from : to, r);
  const g = createEl("g", { "pointer-events": "none" });
  g.appendChild(createEl("path", {
    id: `scheme-arc-${zi}`, fill: "none",
    d: `M ${a.x} ${a.y} A ${r} ${r} 0 ${big} ${flip ? 0 : 1} ${b.x} ${b.y}`
  }));
  const text = createEl("text", {
    fill: color, "fill-opacity": 0.5, "font-size": size || 30, "font-weight": 800, "letter-spacing": 2
  });
  const along = createEl("textPath", { href: `#scheme-arc-${zi}`, startOffset: "50%", "text-anchor": "middle" });
  along.textContent = speak(zone.title);
  text.appendChild(along);
  g.appendChild(text);
  return g;
}

function schemeZone(zone, zi) {
  const g = createEl("g");
  const look = { fill: zone.fill || "none", stroke: zone.color, "stroke-width": zone.width || 3 };
  if (zone.dash) look["stroke-dasharray"] = zone.dash;

  if (zone.shape === "circle") {
    g.appendChild(createEl("circle", { cx: CX, cy: CY, r: zone.r, ...look }));
  } else if (zone.shape === "sector") {
    g.appendChild(createEl("path", { d: schemeSector(zone.from, zone.to, zone.r1, zone.r2), ...look }));
  } else if (zone.shape === "band") {
    // Полное кольцо: две окружности, между ними заливка.
    const outer = polar(0, zone.r2), inner = polar(0, zone.r1);
    g.appendChild(createEl("path", {
      d: `M ${outer.x} ${outer.y} A ${zone.r2} ${zone.r2} 0 1 1 ${outer.x - 0.01} ${outer.y} Z ` +
         `M ${inner.x} ${inner.y} A ${zone.r1} ${zone.r1} 0 1 1 ${inner.x - 0.01} ${inner.y} Z`,
      "fill-rule": "evenodd", ...look
    }));
  } else if (zone.shape === "rect") {
    g.appendChild(createEl("rect", { x: zone.x, y: zone.y, width: zone.w, height: zone.h, rx: 8, ...look }));
    // Заголовок и подпись — строками: «\n» в тексте переносит строку.
    const title = speak(zone.title).split("\n");
    title.forEach((line, i) => {
      const t = createEl("text", {
        x: zone.x + 20, y: zone.y + 38 + i * 28, fill: zone.color, "fill-opacity": 0.75, "font-size": 26, "font-weight": 800
      });
      t.textContent = line;
      g.appendChild(t);
    });
    const y = zone.y + 38 + (title.length - 1) * 28 + 26;
    speak(zone.sub).split("\n").filter(Boolean).forEach((line, i) => {
      const t = createEl("text", { x: zone.x + 20, y: y + i * 20, fill: "#94A3B8", "font-size": 15 });
      t.textContent = line;
      g.appendChild(t);
    });
  }
  if (zone.label) g.appendChild(schemeWatermark(zone, zi, zone.color));
  return g;
}

/** Точка на рамке блока по направлению к toward — туда упирается линия. */
function schemeCut(spot, toward, pad) {
  const dx = toward.x - spot.x, dy = toward.y - spot.y;
  const t = Math.min(
    dx ? (spot.w / 2 + pad) / Math.abs(dx) : Infinity,
    dy ? (spot.h / 2 + pad) / Math.abs(dy) : Infinity,
    1
  );
  return { x: spot.x + dx * t, y: spot.y + dy * t };
}

/**
 * Линия между понятиями.
 *
 * Части целого (part) рисуются тремя способами: прямо (route нет), уступом
 * сверху вниз (elbow: вниз, вбок, вниз — как дерево в схеме блоками) и
 * сбоку (side: от родителя вниз по линии sx и вправо к ребёнку — как
 * список). Связь (link) — прямая с подписью сбоку (side: 1 справа,
 * −1 слева).
 */
function schemeEdge(edge, a, b, lines, tags) {
  const part = edge.kind !== "link";
  const stroke = part ? SCHEME.part : SCHEME.link;
  const marker = part ? "url(#part-arrow)" : "url(#link-arrow)";
  let d;

  if (part && edge.route === "elbow" && Math.abs(a.x - b.x) > 4) {
    const sy = a.y + a.h / 2, ey = b.y - b.h / 2 - 8, my = (sy + ey) / 2;
    d = `M ${a.x} ${sy} V ${my} H ${b.x} V ${ey}`;
  } else if (part && edge.route === "elbow") {
    d = `M ${a.x} ${a.y + a.h / 2} V ${b.y - b.h / 2 - 8}`;
  } else if (part && edge.route === "side") {
    d = `M ${edge.sx} ${a.y + a.h / 2} V ${b.y} H ${b.x - b.w / 2 - 10}`;
  } else {
    const from = schemeCut(a, b, part ? 9 : 10), to = schemeCut(b, a, part ? 9 : 12);
    d = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
    if (!part && edge.label) {
      const side = edge.side || 1;
      const tag = createEl("text", {
        x: (from.x + to.x) / 2 + side * 12, y: (from.y + to.y) / 2,
        fill: SCHEME.linkText, "font-size": SCHEME.labelSize, "font-style": "italic",
        "text-anchor": side > 0 ? "start" : "end", "dominant-baseline": "central"
      });
      tag.textContent = speak(edge.label);
      const g = createEl("g", { class: "link-label" });
      g.appendChild(tag);
      if (edge.desc) {
        g.style.cursor = "pointer";
        g.onclick = (e) => {
          e.stopPropagation();
          showPanel(words.link, `${speak(a.title)} → ${speak(b.title)}`, speak(edge.desc), SCHEME.link, edge.refs);
        };
      }
      tags.appendChild(g);
    }
  }
  lines.appendChild(createEl("path", {
    d, fill: "none", stroke, "stroke-width": part ? 1.6 : 2, "marker-end": marker
  }));
}

/**
 * Жирная стрелка от эффекта к тому, на что он действует: от капсулы
 * к радиусу arrow (на кольцах) или к высоте arrow (в схеме блоками).
 */
function schemeEffectArrow(node, spot, color, layer) {
  const tip = node.a !== undefined ? polar(node.a, node.arrow) : { x: spot.x, y: node.arrow };
  const start = schemeCut(spot, tip, 4);
  const len = Math.hypot(tip.x - start.x, tip.y - start.y) || 1;
  const ux = (tip.x - start.x) / len, uy = (tip.y - start.y) / len;
  const bx = tip.x - ux * 28, by = tip.y - uy * 28;
  layer.appendChild(createEl("line", {
    x1: start.x, y1: start.y, x2: tip.x - ux * 24, y2: tip.y - uy * 24,
    stroke: color, "stroke-width": 8, "stroke-linecap": "round"
  }));
  layer.appendChild(createEl("path", {
    d: `M ${bx - uy * 16} ${by + ux * 16} L ${tip.x} ${tip.y} L ${bx + uy * 16} ${by - ux * 16} Z`,
    fill: color
  }));
}

function renderScheme() {
  const data = mapData;
  const tones = data.tones || {};
  viewport.innerHTML = "";

  const zones = createEl("g");
  (data.zones || []).forEach((zone, zi) => zones.appendChild(schemeZone(zone, zi)));
  viewport.appendChild(zones);

  // Цвет эффекта — цвет его капсулы: кружок на понятии того же цвета.
  const effectColor = {};
  data.nodes.forEach((node) => {
    if (node.effect) effectColor[node.effect] = (tones[node.tone] || {}).stroke;
  });

  // Сначала блоки: длину подписи знает только браузер, а линии должны
  // упираться в рамку той ширины, какой блок вышел на этом языке.
  const lines = createEl("g");
  const arrows = createEl("g");
  const boxes = createEl("g");
  const tags = createEl("g");
  viewport.append(lines, arrows, boxes, tags);

  const spots = {};
  data.nodes.forEach((node, ni) => {
    const tone = tones[node.tone] || { stroke: "#94A3B8", fill: "#0F172A" };
    const p = schemeAt(node);
    const h = node.h || 36;
    const rx = node.rx ?? 8;
    const g = createEl("g", { class: "node-group", "data-at": `node:${ni}` });
    const rect = createEl("rect", { y: p.y - h / 2, height: h, rx, fill: tone.fill, stroke: tone.stroke, "stroke-width": 2 });
    const text = createEl("text", {
      x: p.x, y: p.y, fill: SCHEME.text, "font-size": node.size || 14, "font-weight": node.bold ? 700 : 600,
      "text-anchor": "middle", "dominant-baseline": "central"
    });
    text.textContent = speak(node.title);
    g.append(rect, text);
    boxes.appendChild(g);

    const w = Math.max(node.w || 0, Math.ceil(text.getComputedTextLength()) + SCHEME.padding);
    rect.setAttribute("x", p.x - w / 2);
    rect.setAttribute("width", w);

    if (node.note) {
      const note = createEl("text", {
        x: p.x, y: p.y + h / 2 + 16, fill: tone.note || tone.stroke, "font-size": SCHEME.noteSize, "text-anchor": "middle"
      });
      note.textContent = speak(node.note);
      g.appendChild(note);
    }
    (node.marks || []).forEach((mark, k) => {
      g.appendChild(createEl("circle", {
        cx: p.x + w / 2 - 4 - k * (SCHEME.dot * 2 + 4), cy: p.y - h / 2 + 2, r: SCHEME.dot,
        fill: effectColor[mark] || "#94A3B8", stroke: SCHEME.bg, "stroke-width": 3
      }));
    });

    g.onclick = (e) => {
      e.stopPropagation();
      showPanel(speak(node.tag), speak(node.title), speak(node.desc), tone.stroke, node.refs);
    };

    spots[node.id] = { x: p.x, y: p.y, w, h, title: node.title };
    if (node.effect && node.arrow !== undefined) schemeEffectArrow(node, spots[node.id], tone.stroke, arrows);
  });

  (data.edges || []).forEach((edge) => {
    const a = spots[edge.from], b = spots[edge.to];
    if (a && b) schemeEdge(edge, a, b, lines, tags);
  });

  // Подложка под подписью связи — по размеру текста.
  for (const g of tags.querySelectorAll(".link-label")) {
    const text = g.querySelector("text");
    const box = text.getBBox();
    g.insertBefore(createEl("rect", {
      x: box.x - 6, y: box.y - 2, width: box.width + 12, height: box.height + 4, rx: 4, fill: SCHEME.bg, opacity: 0.9
    }), text);
  }
}

/** Легенда схемы — из файла карты: что значат линии, цвета и кружки. */
function schemeLegend(data) {
  const tones = data.tones || {};
  const legend = document.getElementById("legend");
  legend.innerHTML = "";
  for (const row of data.legend || []) {
    const item = document.createElement("div");
    item.className = "legend-item";
    const swatch = createEl("svg", { width: 36, height: 20, viewBox: "0 0 36 20" });
    // Правило страницы «svg во всю ширину» — для самой карты, не для образца.
    swatch.style.cssText = "width:36px;height:20px;flex:none";
    if (row.kind === "part" || row.kind === "link") {
      const color = row.kind === "part" ? SCHEME.part : SCHEME.link;
      swatch.appendChild(createEl("line", { x1: 2, y1: 10, x2: 26, y2: 10, stroke: color, "stroke-width": 2 }));
      swatch.appendChild(createEl("path", { d: "M 24 5 L 34 10 L 24 15 Z", fill: color }));
    } else if (row.kind === "tone") {
      const tone = tones[row.tone] || {};
      swatch.appendChild(createEl("rect", { x: 2, y: 2, width: 32, height: 16, rx: 4, fill: tone.fill, stroke: tone.stroke, "stroke-width": 2 }));
    } else if (row.kind === "mark") {
      swatch.appendChild(createEl("rect", { x: 2, y: 6, width: 26, height: 12, rx: 4, fill: "none", stroke: SCHEME.part, "stroke-width": 2 }));
      swatch.appendChild(createEl("circle", { cx: 27, cy: 7, r: 6, fill: row.color || "#F87171", stroke: SCHEME.bg, "stroke-width": 2 }));
    }
    const label = document.createElement("span");
    label.textContent = speak(row.text);
    item.append(swatch, label);
    legend.appendChild(item);
  }
}
