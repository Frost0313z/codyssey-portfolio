/*
 * 점 무대: 화면 전체에 깔린 캔버스에 점 수만 개로 그림을 그린다.
 *
 * 점마다 "가야 할 자리"가 있고, 매 순간 용수철처럼 그 자리로 끌려간다.
 *   show(image)  장면의 <img> 를 읽어 점들의 자리를 그 그림 모양으로 바꾼다
 *   dust()       점 몇백 개만 남겨 화면에 먼지처럼 띄운다
 *   blaze(box)   점들을 box 바닥에 깔린 불길로 만든다
 *   breathe()    지금 그림의 입에서 불을 뿜는다
 * 그림이 무엇인지는 HTML 의 <img> 가 정하고, 언제 바꿀지는 main.js 가 정한다.
 */

const createStage = (canvas) => {
  const gl = canvas.getContext('webgl', { antialias: false });
  if (!gl) return null; // WebGL 이 없으면 원래 <img> 를 그대로 보여 준다

  const small = window.innerWidth < 768;
  const weak = navigator.hardwareConcurrency <= 4; // 느린 기기에서는 점을 절반만 쓴다. 크기는 알아서 커져 빈틈은 없다
  const DOTS = (small ? 30000 : 70000) / (weak ? 2 : 1);   // 그림을 이루는 점
  const SPARKS = small ? 4000 : 9000;   // 불을 뿜을 때만 쓰는 점
  const DUST = small ? 240 : 650;       // dust · blaze 에서 화면에 떠 있는 점
  const SWEEP_RADIUS = small ? 60 : 85; // 커서가 쓸고 가는 범위
  const BURST_RADIUS = small ? 150 : 230;
  const MOUTH = { x: 29 / 34, y: 14 / 35 }; // dragon.png 에서 입의 자리
  const FLAME = [[255, 240, 176], [252, 184, 60], [236, 110, 34], [188, 46, 26]];
  const DRAG = 0.74; // 한 걸음마다 남는 속도. 크면 오래 출렁이고, 작으면 금방 자리를 잡는다
  const LOOK = 5; // 점 하나의 모습: 크기, 빨강, 초록, 파랑, 먹

  // 고르게 흩뿌리기: 무작위로 뿌리면 뭉친 곳과 빈 곳이 생긴다. 이 두 수를 더해 가면 빈틈 없이 퍼진다 (R2 수열)
  const spreadX = (n) => (n * 0.7548776662466927) % 1;
  const spreadY = (n) => (n * 0.5698402909980532) % 1;

  const rand = (min = 0, max = 1) => min + Math.random() * (max - min);
  const array = (length, fill = () => 0) => Float32Array.from({ length }, fill);

  let width = 0;
  let height = 0;
  let scale = 1;
  let sharpest = 2; // 그리는 해상도의 윗단. 느리면 낮춘다

  // ---------- 점의 상태 ----------
  // 그래픽 카드로 보내는 값. 자리는 매번 바뀌지만 모습은 가끔만 바뀌어, 따로 두고 바뀔 때만 보낸다
  const place = new Float32Array((DOTS + SPARKS) * 2); // x, y
  const look = new Float32Array((DOTS + SPARKS) * LOOK);
  let lookChanged = true;
  const vx = array(DOTS + SPARKS);
  const vy = array(DOTS + SPARKS);
  const girths = () => {    // 알갱이 굵기: 가는 것이 많고, 보통이 조금, 굵은 것이 드문드문
    const dice = Math.random();
    if (dice < 0.6) return rand(0.5, 0.85);
    return dice < 0.9 ? rand(0.95, 1.4) : rand(1.7, 2.5);
  };
  const girth = array(DOTS + SPARKS, girths);
  const pull = array(DOTS, () => rand(0.03, 0.085));  // 끌려가는 힘이 저마다 달라 물결처럼 모인다
  const seedX = array(DOTS, (_, i) => Math.min(1, spreadX(i) + rand(0, 0.003)));
  const seedY = array(DOTS, (_, i) => spreadY(i));
  const life = array(SPARKS);

  // 불길: 점마다 높이와 색은 처음에 한 번 정해 두고, 물결은 매 걸음 가로 128칸만 계산해 나눠 쓴다
  const WAVES = 128;
  const wave = array(WAVES + 1);
  const rise = array(DOTS, (_, i) => seedY[i] ** 1.9);
  const flameColor = new Float32Array(DOTS * 3);
  for (let i = 0; i < DOTS; i += 1) {
    const heat = Math.min(2.999, rise[i] * 3.2);
    const step = Math.floor(heat);
    for (let c = 0; c < 3; c += 1) {
      flameColor[i * 3 + c] = FLAME[step][c] + (FLAME[step + 1][c] - FLAME[step][c]) * (heat - step);
    }
  }
  const moveWaves = () => {
    for (let n = 0; n <= WAVES; n += 1) {
      const x = (n / WAVES) * width;
      wave[n] = 0.62 + 0.24 * Math.sin(x * 0.007 + time * 1.1) + 0.16 * Math.sin(x * 0.021 - time * 2.3)
        + 0.1 * Math.sin(x * 0.06 + time * 4.1);
    }
  };
  const lifeMax = array(SPARKS, () => 1);

  let mode = 'dust';
  let wanted = null;      // 마지막으로 부탁받은 그림
  let target = null;      // show: <img>, blaze: 불길이 깔릴 상자
  let shape = null;       // show 에서 점들의 자리와 색
  let breathLeft = 0;     // 불을 더 뿜을 프레임 수
  let nextSpark = 0;
  let time = 0;
  let lastScroll = window.scrollY;
  let frame = 0;
  let settling = 0;       // 그림이 바뀐 뒤 색과 크기를 맞춰 가는 남은 걸음 수
  let quiet = 0;          // 움직임이 없던 프레임 수. 오래 조용하면 그리기를 멈춘다
  const pointer = { x: -999, y: -999, force: 0 };

  // ---------- 그림 → 점 ----------
  const shapes = new Map();

  const readShape = (image) => {
    if (shapes.has(image)) return shapes.get(image);
    const photo = 'photo' in image.dataset;
    const w = photo ? 115 : image.naturalWidth;
    const h = photo ? 115 : image.naturalHeight;
    const paper = Object.assign(document.createElement('canvas'), { width: w, height: h });
    const pen = paper.getContext('2d');
    pen.drawImage(image, 0, 0, w, h);
    const { data } = pen.getImageData(0, 0, w, h);
    const cells = [];
    for (let i = 0; i < w * h; i += 1) if (data[i * 4 + 3] > 127) cells.push(i);

    const result = {
      u: new Float32Array(DOTS), v: new Float32Array(DOTS), size: new Float32Array(DOTS),
      color: new Float32Array(DOTS * 3), ink: new Float32Array(DOTS), fill: cells.length / (w * h), photo,
    };
    const shadowDots = photo ? 0 : Math.floor(DOTS / 16);
    const bodyDots = DOTS - shadowDots;

    for (let i = 0; i < shadowDots; i += 1) { // 발밑 그림자
      const angle = spreadX(i) * Math.PI * 2;
      const reach = Math.sqrt(spreadY(i));
      result.u[i] = 0.5 + Math.cos(angle) * reach * 0.6;
      result.v[i] = 1.015 + Math.sin(angle) * reach * 0.03 + rand(-0.002, 0.002);
      result.size[i] = 0.7 + girth[i] * 0.7;
      result.ink[i] = 1;
    }

    for (let n = 0; n < bodyDots; n += 1) {
      const i = shadowDots + n;
      const cell = cells[Math.floor((n / bodyDots) * cells.length)];
      let u = ((cell % w) + spreadX(n)) / w;
      let v = (Math.floor(cell / w) + spreadY(n)) / h;
      let size = girth[i];
      const edge = Math.min(u, v, 1 - u, 1 - v);
      if (photo && edge < 0.06 && Math.random() > edge / 0.06) { // 사진은 가장자리만 부스러지게
        size *= 0.6;
        u += rand(-0.03, 0.03);
        v += rand(-0.03, 0.03);
      }
      // 오른쪽 위에서 빛이 온다. 빈틈을 내는 대신 알갱이마다 밝기를 달리한다
      const light = photo ? 0 : Math.max(0, (u - 0.45) * 0.9 + (0.45 - v) * 0.5);
      // 굵은 알갱이일수록 이웃과 밝기가 달라 한 알 한 알이 눈에 띈다
      const grain = 0.08 + girth[i] * 0.06;
      const shade = (Math.random() < light ? 1.16 : 0.98) + rand(-grain, grain);
      const red = data[cell * 4];
      const green = data[cell * 4 + 1];
      const blue = data[cell * 4 + 2];
      result.u[i] = u;
      result.v[i] = v;
      result.size[i] = size;
      result.color[i * 3] = Math.min(255, red * shade);
      result.color[i * 3 + 1] = Math.min(255, green * shade);
      result.color[i * 3 + 2] = Math.min(255, blue * shade);
      if (!photo && red + green + blue < 130) { // 검은 선은 다크 모드에서 밝게 바뀐다. 회색을 조금 섞어 알갱이를 살린다
        result.color.fill(96, i * 3, i * 3 + 3);
        result.ink[i] = rand(0.72, 1);
      }
    }
    shapes.set(image, result);
    return result;
  };

  // ---------- 한 걸음 (1초에 60번) ----------
  const moveDots = (rect) => {
    // rect 의 값은 읽을 때마다 브라우저에 묻는 것이라 느리다. 점을 돌기 전에 한 번만 읽어 둔다
    const { left: boxLeft, top: boxTop, width: boxWidth, height: boxHeight, bottom: boxBottom } = rect ?? {};
    const scrolledPages = window.scrollY / height;
    let dotSize = 2;
    if (mode === 'show') {
      const area = boxWidth * boxHeight * shape.fill;
      dotSize = Math.min(5, Math.max(1.3, Math.sqrt((area * (shape.photo ? 6.4 : 6.2)) / DOTS)));
    } else if (mode === 'blaze') {
      moveWaves();
      dotSize = small ? 2.7 : 3.1;
    }
    let energy = 0;
    const sweeping = pointer.force > 0.5;

    for (let i = 0; i < DOTS; i += 1) {
      const at = i * 2;
      let x;
      let y;
      let size = 0;
      let red = 0;
      let green = 0;
      let blue = 0;
      let ink = 0;
      let force = pull[i];

      if (mode === 'show') {
        x = boxLeft + shape.u[i] * boxWidth;
        y = boxTop + shape.v[i] * boxHeight;
        if (settling > 0) {
          size = shape.size[i] * dotSize;
          red = shape.color[i * 3];
          green = shape.color[i * 3 + 1];
          blue = shape.color[i * 3 + 2];
          ink = shape.ink[i];
        }
      } else if (i < DUST) { // 떠 있는 먼지. blaze 에서는 위로 오르는 불티
        const drift = mode === 'blaze' ? time * (0.02 + pull[i]) : scrolledPages * pull[i] * 3;
        x = seedX[i] * width;
        y = (((seedY[i] - drift) % 1) + 1) % 1 * height;
        size = 0.9 + girth[i] * 1.7;
        ink = 1;
        if (Math.abs(y - place[at + 1]) > height * 0.6) place[at + 1] = y; // 끝에서 반대쪽으로 넘어갈 때
      } else if (mode === 'blaze') {
        const column = seedX[i] * WAVES;
        const left = Math.floor(column);
        const tall = rise[i] * (wave[left] + (wave[left + 1] - wave[left]) * (column - left)) * boxHeight * 1.2;
        x = seedX[i] * width + (wave[(left + i) % WAVES] - 0.62) * 22 * rise[i]; // 옆으로도 조금 일렁인다
        y = boxBottom - tall;
        size = dotSize * (1.25 - rise[i] * 0.7) * girth[i];
        red = flameColor[i * 3];
        green = flameColor[i * 3 + 1];
        blue = flameColor[i * 3 + 2];
        force *= 1.6;
      } else { // dust 에서 쉬는 점은 크기 0
        x = seedX[i] * width;
        y = seedY[i] * height;
        size = 0;
      }

      vx[i] = (vx[i] + (x - place[at]) * force) * DRAG;
      vy[i] = (vy[i] + (y - place[at + 1]) * force) * DRAG;

      if (sweeping) {
        const dx = place[at] - pointer.x;
        const dy = place[at + 1] - pointer.y;
        const squared = dx * dx + dy * dy;
        if (squared < SWEEP_RADIUS * SWEEP_RADIUS) {
          const distance = Math.sqrt(squared);
          const push = ((1 - distance / SWEEP_RADIUS) * pointer.force) / (distance + 1);
          vx[i] += dx * push;
          vy[i] += dy * push;
        }
      }

      place[at] += vx[i];
      place[at + 1] += vy[i];
      if (settling > 0) {
        const to = i * LOOK;
        look[to] += (size - look[to]) * 0.16;
        look[to + 1] += (red - look[to + 1]) * 0.13;
        look[to + 2] += (green - look[to + 2]) * 0.13;
        look[to + 3] += (blue - look[to + 3]) * 0.13;
        look[to + 4] += (ink - look[to + 4]) * 0.13;
      }
      const moved = vx[i] * vx[i] + vy[i] * vy[i];
      if (moved > energy) energy = moved;
    }
    if (settling > 0) {
      settling -= 1;
      lookChanged = true;
    }
    return energy;
  };

  const moveSparks = (rect) => {
    let alive = 0;
    const unit = rect.width / 34; // 드래곤 도트 한 칸
    if (breathLeft > 0) {
      breathLeft -= 1;
      for (let n = 0; n < SPARKS / 70; n += 1) {
        const i = nextSpark;
        nextSpark = (nextSpark + 1) % SPARKS;
        const at = (DOTS + i) * 2;
        place[at] = rect.left + MOUTH.x * rect.width + rand(-1, 1) * unit * 0.6;
        place[at + 1] = rect.top + MOUTH.y * rect.height + rand(-1, 1) * unit * 0.6;
        vx[DOTS + i] = unit * rand(1.3, 2.5);
        vy[DOTS + i] = unit * rand(-0.2, 0.2);
        lifeMax[i] = rand(34, 66);
        life[i] = lifeMax[i];
      }
    }
    for (let i = 0; i < SPARKS; i += 1) {
      if (life[i] <= 0) continue;
      alive += 1;
      life[i] -= 1;
      const at = (DOTS + i) * 2;
      const to = (DOTS + i) * LOOK;
      const age = 1 - life[i] / lifeMax[i];
      vx[DOTS + i] *= 0.972;
      vy[DOTS + i] = vy[DOTS + i] * 0.985 - unit * 0.003 + rand(-0.04, 0.04) * unit;
      place[at] += vx[DOTS + i];
      place[at + 1] += vy[DOTS + i];
      look[to] = life[i] <= 0 ? 0 : unit * (0.26 + Math.sin(Math.min(1, age * 1.25) * Math.PI) * 0.4) * girth[DOTS + i];
      look.set(FLAME[Math.min(3, Math.floor(age * 4.2))], to + 1);
    }
    if (alive) lookChanged = true;
    return alive;
  };

  // ---------- 그래픽 카드 ----------
  const shader = (type, source) => {
    const part = gl.createShader(type);
    gl.shaderSource(part, source);
    gl.compileShader(part);
    return part;
  };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    attribute vec2 spot; attribute float size; attribute vec4 tint;
    uniform vec3 screen; uniform vec3 inkColor;
    varying vec3 color;
    void main() {
      gl_Position = vec4(spot.x / screen.x * 2.0 - 1.0, 1.0 - spot.y / screen.y * 2.0, 0.0, 1.0);
      gl_PointSize = max(1.0, size * screen.z);
      color = mix(tint.rgb, inkColor, tint.a) / 255.0;
      if (size < 0.15) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    }`));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    varying vec3 color;
    void main() {
      float edge = 1.0 - smoothstep(0.36, 0.5, distance(gl_PointCoord, vec2(0.5)));
      float alpha = edge * 0.88; // 살짝 비쳐서 겹친 자국이 남는다
      gl_FragColor = vec4(color * alpha, alpha);
    }`));
  ['spot', 'size', 'tint'].forEach((name, i) => gl.bindAttribLocation(program, i, name));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  [0, 1, 2].forEach((slot) => gl.enableVertexAttribArray(slot));
  const placeBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, placeBuffer);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const lookBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, lookBuffer);
  gl.vertexAttribPointer(1, 1, gl.FLOAT, false, LOOK * 4, 0);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, LOOK * 4, 4);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const screenSlot = gl.getUniformLocation(program, 'screen');
  const inkSlot = gl.getUniformLocation(program, 'inkColor');

  let inkColor = [27, 32, 38];
  let inkNow = [...inkColor];

  const draw = () => {
    inkNow = inkNow.map((value, i) => value + (inkColor[i] - value) * 0.1);
    gl.uniform3f(screenSlot, width, height, scale);
    gl.uniform3f(inkSlot, ...inkNow);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, placeBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, place, gl.STREAM_DRAW); // 매번 새 자리에 넘겨야 앞 화면을 기다리지 않는다
    if (lookChanged) {
      gl.bindBuffer(gl.ARRAY_BUFFER, lookBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, look, gl.STREAM_DRAW);
      lookChanged = false;
    }
    gl.drawArrays(gl.POINTS, 0, DOTS + SPARKS);
  };

  // ---------- 매 화면 ----------
  let lastTime = 0;
  let owed = 0;

  let slowness = 0;

  // 노트북이 전력을 아끼는 등으로 프레임이 오래 떨어지면, 점 수는 두고 그리는 해상도만 한 단계 낮춘다
  const watchSpeed = (gap) => {
    if (gap > 100) return; // 다른 탭에 다녀온 것
    slowness = Math.max(0, slowness + (gap > 24 ? 1 : -1));
    if (slowness < 40 || sharpest <= 1) return;
    slowness = 0;
    sharpest -= 0.5;
    resize();
  };

  const tick = (now) => {
    watchSpeed(now - lastTime);
    // 화면 주사율이 60이든 144든 같은 빠르기로 움직이게, 1/60초 단위로 걸음을 센다
    owed = Math.min(2, owed + (now - lastTime) / (1000 / 60));
    lastTime = now;
    const rect = target?.getBoundingClientRect();

    const scrolled = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    if (scrolled) {
      quiet = 0;
      const follow = mode === 'dust' ? 0 : 0.9; // 그림은 글과 함께 올라가되 살짝 뒤처진다
      for (let i = mode === 'blaze' ? DUST : 0; i < DOTS; i += 1) place[i * 2 + 1] -= scrolled * follow;
      for (let i = DOTS; i < DOTS + SPARKS; i += 1) place[i * 2 + 1] -= scrolled;
    }

    while (owed >= 1) {
      owed -= 1;
      time += 1 / 60;
      const energy = moveDots(rect); // 가장 빠른 점의 속도 제곱
      const burning = rect && moveSparks(rect) > 0;
      pointer.force *= 0.8;
      quiet = energy < 0.0005 && settling === 0 && !burning && mode !== 'blaze' ? quiet + 1 : 0;
    }
    draw();

    frame = quiet < 40 ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    quiet = 0;
    if (frame) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    scale = Math.min(sharpest, window.devicePixelRatio || 1);
    canvas.width = width * scale;
    canvas.height = height * scale;
    gl.viewport(0, 0, canvas.width, canvas.height);
    settling = 60;
    wake();
  };

  // 장면이 바뀔 때 한 번 흐트러뜨려, 점들이 곧장 가지 않고 피어오르며 옮겨 가게 한다
  const stir = () => {
    for (let i = 0; i < DOTS; i += 1) {
      vx[i] += rand(-5, 5);
      vy[i] += rand(-9, 3);
    }
  };

  const change = (nextMode, nextTarget, nextShape = null) => {
    if (mode === nextMode && target === nextTarget) return;
    mode = nextMode;
    target = nextTarget;
    shape = nextShape;
    settling = 60;
    stir();
    wake();
  };

  // ---------- 커서 ----------
  window.addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
    const speed = Math.hypot(clientX - pointer.x, clientY - pointer.y);
    pointer.x = clientX;
    pointer.y = clientY;
    pointer.force = Math.min(pointerType === 'touch' ? 5 : 8, pointer.force + speed * 0.2);
    wake();
  }, { passive: true });

  window.addEventListener('pointerdown', ({ clientX, clientY }) => {
    for (let i = 0; i < DOTS; i += 1) {
      const dx = place[i * 2] - clientX;
      const dy = place[i * 2 + 1] - clientY;
      const distance = Math.hypot(dx, dy);
      if (distance > BURST_RADIUS) continue;
      const push = ((1 - distance / BURST_RADIUS) * rand(22, 54)) / (distance + 1);
      vx[i] += dx * push;
      vy[i] += dy * push;
    }
    wake();
  }, { passive: true });

  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', resize);
  resize();

  // 처음에는 화면 전체에 흩어져 있다가 첫 그림으로 모인다
  for (let i = 0; i < DOTS; i += 1) {
    place[i * 2] = seedX[i] * width;
    place[i * 2 + 1] = seedY[i] * height;
    look[i * LOOK + 4] = 1;
  }

  return {
    // 다음 장면들의 그림을 한가할 때 미리 읽어 둔다. 처음 들어설 때 멈칫하지 않는다
    prepare: async (images) => {
      for (const image of images) {
        await image.decode().catch(() => {});
        await new Promise((resolve) => { setTimeout(resolve, 120); });
        if (image.naturalWidth) readShape(image);
      }
    },
    show: async (image) => {
      wanted = image;
      await image.decode().catch(() => {});
      if (wanted !== image || !image.naturalWidth) return; // 읽는 동안 장면이 바뀌었으면 버린다
      change('show', image, readShape(image));
    },
    dust: () => { wanted = null; change('dust', null); },
    blaze: (box) => { wanted = null; change('blaze', box); },
    breathe: () => { breathLeft = 78; wake(); },
    setInk: (cssColor) => {
      inkColor = cssColor.match(/\d+/g).slice(0, 3).map(Number);
      wake();
    },
  };
};
