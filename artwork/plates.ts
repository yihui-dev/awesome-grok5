// Original vector diagrams. The same deterministic geometry is used by the
// storefront and the repository banner. All coordinates use a 480 x 280 grid.
export type Layer = { d: string; fill: string; stroke?: string };
const paper = '#f4f1e9';
const ink = '#121313';

function plate(background: string) {
  const layers: Layer[] = [];
  function draw(fill: string, d: string, stroke?: string) {
    layers.push({ fill, d, stroke });
  }
  function rect(fill: string, x: number, y: number, w: number, h: number) {
    draw(fill, `M${x} ${y}h${w}v${h}h-${w}Z`);
  }
  function disc(fill: string, x: number, y: number, r: number) {
    draw(
      fill,
      `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 -${r * 2} 0`,
    );
  }
  rect(background, 0, 0, 480, 280);
  return { layers, draw, rect, disc };
}

function city() {
  const { layers, draw, rect, disc } = plate('#aed9d4');
  const deep = '#123d40';
  const green = '#287371';
  const roof = '#f6ebc9';
  const sun = '#ffe496';
  disc(sun, 317, 103, 78);
  for (let i = 0; i < 32; i++) {
    rect('#72afaa', i * 16, 94 + ((i * 31) % 41), 16, 82);
  }
  draw(green, 'M0 166L480 129V280H0Z');
  draw('#81c7bc', 'M0 183L480 148V166L0 262Z');
  function tower(x: number, y: number, w: number, h: number, lit: boolean) {
    const a = w / 2;
    const top = y - h;
    draw(lit ? '#e89b5b' : green, `M${x} ${top}l-${w} -${a}v${h}l${w} ${a}Z`);
    draw(deep, `M${x} ${top}l${w} -${a}v${h}l-${w} ${a}Z`);
    let slats = '';
    for (let k = 6; k < h - 2; k += 7) {
      slats += `M${x + 3} ${top + k}l${w - 6} -${a - 3}v2l-${w - 6} ${a - 3}Z`;
    }
    draw(lit ? sun : '#68a69d', slats);
    draw(roof, `M${x} ${top}l-${w} -${a}l${w} -${a}l${w} ${a}Z`);
    for (let k = 4; k < w; k += 6) rect(deep, x - k, top - k / 2 + 3, 2, h - 6);
  }
  for (let i = 0; i < 12; i++)
    tower(i * 44, 178 - (i % 3) * 3, 22, 35 + ((i * 37) % 64), i % 4 === 0);
  tower(204, 201, 36, 118, false);
  tower(204, 66, 24, 23, false);
  tower(204, 31, 12, 10, true);
  rect(deep, 203, 0, 2, 17);
  draw(deep, 'M0 198L480 256V280H0Z');
  draw(sun, 'M0 208L480 266V270L0 211Z');
  draw(roof, 'M0 214L480 272V273L0 215Z');
  for (let i = 0; i < 5; i++) {
    tower(22 + i * 68, 252 + i * 9, 32, 55 + ((i * 71) % 86), i === 1);
  }
  tower(432, 226, 42, 122, true);
  tower(381, 295, 50, 91, false);
  tower(104, 332, 54, 96, false);
  tower(475, 318, 46, 53, true);
  return layers;
}

function sand() {
  const { layers, draw, disc } = plate(ink);
  // A seeded point field makes each rendition identical, including SSR.
  let state = 27;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  for (let row = 0; row < 14; row++) {
    const y = 48 + row * 9;
    draw(
      'none',
      `M-5 ${y}C138 ${y - 76} 177 ${y + 101} 261 ${y + 37}S418 ${y - 61} 496 ${y - 9}`,
      '#34474a',
    );
  }
  disc('#e9a25f', 240, 68, 23);
  disc(ink, 246, 62, 21);
  for (let i = 0; i < 4; i++) {
    let grains = '';
    const size = [1, 2, 3, 4][i];
    for (let n = 0; n < 215; n++) {
      const t = random();
      const falling = n < 65;
      const x = falling
        ? 240 + (random() - 0.5) * (12 + 150 * t * t)
        : random() * 480;
      const y = falling
        ? 94 + t * 115
        : 140 +
          Math.abs(x - 238) * 0.26 +
          15 * Math.cos(x * 0.038) +
          90 * random() ** 2;
      grains += `M${Math.floor(x)} ${Math.floor(y)}h${size}v${size}h-${size}Z`;
    }
    draw(['#82cfc0', '#ffac67', paper, '#f4ff71'][i], grains);
  }
  for (let i = 0; i < 30; i++) {
    const x = i * 16;
    const h = Math.round(
      18 + 63 * Math.exp(-(((x - 225) / 94) ** 2)) + 7 * Math.sin(i),
    );
    draw(i % 5 === 0 ? '#ffac67' : '#82cfc0', `M${x} 280v-${h}h12v${h}Z`);
    draw(ink, `M${x} ${282 - h}h12v2h-12Z`);
  }
  return layers;
}

function camera() {
  const { layers, draw, rect, disc } = plate('#ed845b');
  const silver = '#bbccc7';
  for (let i = 0; i < 20; i++) {
    draw('none', `M${i * 26} 0v280M0 ${i * 26}h480`, '#df764e');
  }
  disc('#f39b70', 240, 140, 126);
  draw(
    ink,
    'M44 204V82Q44 70 57 70H228Q240 70 240 82V204Q240 216 228 216H56Q44 216 44 204Z',
  );
  rect(ink, 61, 56, 33, 17);
  rect(ink, 164, 61, 34, 12);
  rect(paper, 43, 76, 198, 37);
  rect(silver, 44, 202, 196, 8);
  rect(ink, 57, 82, 38, 22);
  rect('#4e7772', 61, 86, 30, 14);
  disc(ink, 117, 94, 8);
  rect(ink, 155, 84, 46, 17);
  rect(silver, 158, 87, 40, 11);
  for (let x = 54; x <= 108; x += 6) rect('#48615f', x, 122, 2, 70);
  for (const [x, r] of [
    [190, 70],
    [269, 62],
    [334, 52],
    [394, 42],
  ]) {
    draw(
      ink,
      `M${x - 14} ${152 - r}h14a${r / 2} ${r} 0 0 1 0 ${2 * r}h-14a${r / 2} ${r} 0 0 1 0 -${2 * r}Z`,
    );
    for (let i = 0; i < 5; i++) {
      const radius = r - i * 6;
      draw(
        [paper, ink, silver, ink, '#236060'][i],
        `M${x} ${152 - radius}a${radius / 2} ${radius} 0 1 1 0 ${2 * radius}a${radius / 2} ${radius} 0 1 1 0 -${2 * radius}Z`,
      );
    }
    disc(paper, x + 1, 152 - r / 3, 4);
    draw('none', `M${x} ${145 - r}V38h12M${x} ${159 + r}V246h-12`, ink);
    disc(ink, x + 12, 38, 3);
    disc(ink, x - 12, 246, 3);
  }
  draw(
    'none',
    'M455 114L337 152L193 182M455 190L337 152L193 122M455 152H149',
    '#ffe496',
  );
  return layers;
}

export const plates = [city(), sand(), camera()];
