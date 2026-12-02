const S = [...document.querySelectorAll('.slide')];
const notesEl = document.getElementById('notes');
const dpr = window.devicePixelRatio || 1;
let cur = 0, step = 0, stopHook = null;

const fragsOf = s => { let auto = 0; return [...s.querySelectorAll('.frag, .q')].map(e => ({ e, f: e.dataset.f ? +e.dataset.f : ++auto })); };
const maxStep = s => Math.max(+s.dataset.steps || 0, ...fragsOf(s).map(x => x.f));

function applyStep() {
  const s = S[cur];
  fragsOf(s).forEach(({ e, f }) => e.classList.toggle('on', f <= step));
  s.dataset.step = step;
}

function go(i, st = 0) {
  i = Math.max(0, Math.min(S.length - 1, i));
  if (stopHook) { stopHook(); stopHook = null; }
  S[cur].classList.remove('active');
  cur = i; step = st;
  const s = S[cur];
  s.classList.add('active');
  applyStep();
  notesEl.innerHTML = s.querySelector('aside.notes')?.innerHTML || '';
  document.getElementById('progress').style.width = (100 * cur / (S.length - 1)) + '%';
  document.getElementById('counter').textContent = `${cur + 1} / ${S.length}`;
  history.replaceState(null, '', '#' + (cur + 1));
  const hook = hooks[s.dataset.on];
  if (hook) stopHook = hook(s) || null;
}

const next = () => step < maxStep(S[cur]) ? (step++, applyStep()) : go(cur + 1);
const prev = () => step > 0 ? (step--, applyStep()) : cur > 0 && go(cur - 1, maxStep(S[cur - 1]));

document.addEventListener('keydown', e => {
  if (['ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(S.length - 1);
  else if (e.key === 'n' || e.key === 'N') notesEl.classList.toggle('show');
  else if (e.key === 'b' || e.key === 'B') go(S.findIndex(s => s.hasAttribute('data-bonus')));
  else if (e.key === 'f' || e.key === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
});
document.addEventListener('click', e => { if (!e.target.closest('#notes')) next(); });

/* ---------- helpers ---------- */
function fit(c) {
  const r = c.getBoundingClientRect();
  c.width = r.width * dpr; c.height = r.height * dpr;
  const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w: r.width, h: r.height };
}
function loop(fn) {
  let id, t0 = performance.now();
  const f = now => { fn((now - t0) / 1000); id = requestAnimationFrame(f); };
  id = requestAnimationFrame(f);
  return () => cancelAnimationFrame(id);
}
function runner(script) {
  let alive = true;
  const wait = ms => new Promise((ok, no) => setTimeout(() => alive ? ok() : no(), ms));
  script(wait).catch(() => {});
  return () => { alive = false; };
}
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rnd = (a, b) => a + Math.random() * (b - a);

function netGeo(w, h, layers) {
  const pad = 24, nodes = layers.map((n, li) => Array.from({ length: n }, (_, j) => ({
    x: pad + li * (w - 2 * pad) / (layers.length - 1),
    y: h / 2 + (j - (n - 1) / 2) * Math.min(h / (n + 0.5), 60)
  })));
  const edges = [];
  for (let k = 0; k < layers.length - 1; k++)
    for (const a of nodes[k]) for (const b of nodes[k + 1]) edges.push({ k, a, b, wt: rnd(.1, 1), to: rnd(.1, 1) });
  return { nodes, edges, L: layers.length };
}
function drawNet(ctx, g, w, h, wave, color) {
  ctx.clearRect(0, 0, w, h);
  for (const e of g.edges) {
    ctx.strokeStyle = `rgba(155,123,255,${.15 + .5 * e.wt})`; ctx.lineWidth = .5 + 2.5 * e.wt;
    ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y); ctx.stroke();
  }
  if (wave != null) {
    const k = Math.floor(wave), fr = wave - k;
    ctx.fillStyle = color;
    for (const e of g.edges) if (e.k === k) {
      ctx.beginPath(); ctx.arc(e.a.x + (e.b.x - e.a.x) * fr, e.a.y + (e.b.y - e.a.y) * fr, 4, 0, 7); ctx.fill();
    }
  }
  g.nodes.forEach((layer, li) => layer.forEach(n => {
    const lit = wave != null && Math.abs(wave - li) < .35;
    ctx.fillStyle = lit ? color : '#121a3a'; ctx.strokeStyle = '#3ee6ff'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(n.x, n.y, 10, 0, 7); ctx.fill(); ctx.stroke();
  }));
}

/* ---------- slide hooks ---------- */
const hooks = {
  bgnet(s) {
    const { ctx, w, h } = fit(s.querySelector('canvas'));
    const P = Array.from({ length: 80 }, () => ({ x: rnd(0, w), y: rnd(0, h), vx: rnd(-.3, .3), vy: rnd(-.3, .3) }));
    return loop(() => {
      ctx.clearRect(0, 0, w, h);
      for (const p of P) { p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h; }
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const d = Math.hypot(P[i].x - P[j].x, P[i].y - P[j].y);
        if (d < 160) { ctx.strokeStyle = `rgba(62,230,255,${1 - d / 160})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(P[i].x, P[i].y); ctx.lineTo(P[j].x, P[j].y); ctx.stroke(); }
      }
      ctx.fillStyle = '#ff4fd8'; for (const p of P) { ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fill(); }
    });
  },

  mlp(s) {
    const { ctx, w, h } = fit(s.querySelector('canvas.net'));
    const g = netGeo(w, h, s.dataset.layers.split(',').map(Number));
    return loop(t => drawNet(ctx, g, w, h, (t * 1.2) % g.L, '#ffe873'));
  },

  backprop(s) {
    const { ctx, w, h } = fit(s.querySelector('canvas.net'));
    const g = netGeo(w, h, s.dataset.layers.split(',').map(Number));
    const out = s.querySelector('.bpout'), lab = s.querySelector('.bpstep'), cnt = s.querySelector('.bpcount');
    const guesses = ['Paris ❌', 'Brno ❌', 'Vltava ❌', 'Prague ✅'];
    const span = g.L - 1, speed = 1.6;
    let shown = 0, t0 = 0;
    return loop(t => {
      const want = +s.dataset.step || 0;
      if (want !== shown) { shown = want; t0 = t; g.edges.forEach(e => e.to = Math.min(1, Math.max(.05, e.wt + rnd(-.5, .5)))); }
      let wave = null, color = '#3ee6ff';
      if (!shown) { lab.textContent = ''; out.textContent = '?'; out.className = 'bpout'; cnt.textContent = 'step 0'; drawNet(ctx, g, w, h, null); return; }
      const back = shown > 1 ? span : 0, p = (t - t0) * speed;
      if (p < back) { wave = span - p; color = '#ffc23e'; lab.textContent = '③ adjust numbers'; g.edges.forEach(e => e.wt += (e.to - e.wt) * .04); out.textContent = guesses[shown - 2]; }
      else if (p < back + span) { wave = p - back; lab.textContent = '① guess'; out.textContent = '…'; out.className = 'bpout'; }
      else { const gs = guesses[shown - 1]; lab.textContent = '② compare'; out.textContent = gs; out.className = 'bpout ' + (gs.includes('✅') ? 'green' : 'red'); }
      cnt.textContent = 'step ' + shown;
      drawNet(ctx, g, w, h, wave, color);
    });
  },

  zoom(s) {
    const box = s.querySelector('.zoombox'), end = s.querySelector('.zoomend');
    const items = [['LeNet-5', 1998, 6e4, '60 thousand'], ['AlexNet', 2012, 6e7, '60 million'], ['GPT-2', 2019, 1.5e9, '1.5 billion'],
      ['GPT-3', 2020, 1.75e11, '175 billion'], ['DeepSeek V4 Pro', 2026, 1.6e12, '1.6 trillion'], ['Kimi K3', 2026, 2.8e12, '2.8 trillion']];
    const colors = ['#4dff9a', '#3ee6ff', '#9b7bff', '#ff4fd8', '#ffc23e', '#ff5a5a'];
    box.innerHTML = '';
    const W = innerWidth, H = innerHeight, base = H * .8, max = items.at(-1)[2];
    const els = items.map(([n, y, p, txt], i) => {
      const d = document.createElement('div');
      d.style.cssText = `position:absolute;left:${W * .05}px;bottom:${H * .06}px;border:3px solid ${colors[i]};background:${colors[i]}14;border-radius:4px;box-sizing:border-box`;
      d.innerHTML = `<div style="padding:.4em .6em;font-weight:800;line-height:1.2;white-space:nowrap;color:${colors[i]}">${n} · ${y}<br><span style="color:#eef2ff">${txt}</span></div>`;
      box.appendChild(d); return { d, r: Math.sqrt(p / max) };
    });
    const keys = els.map(e => Math.log(.55 / (.8 * e.r))), stops = [0, 3, 5];
    let lz = keys[0], last = 0;
    return loop(t => {
      const st = Math.min(+s.dataset.step || 0, 2), target = keys[stops[st]], dt = Math.min(.05, t - last); last = t;
      lz += (target - lz) * Math.min(1, dt * 1.6);
      const z = Math.exp(lz);
      end.style.opacity = st === 2 && Math.abs(lz - target) < .05 ? 1 : 0;
      for (const { d, r } of els) {
        const side = base * r * z;
        d.style.display = side < 6 || side > W * 6 ? 'none' : 'block';
        d.style.width = d.style.height = side + 'px';
        d.firstChild.style.fontSize = Math.min(side * .07, H * .045) + 'px';
      }
    });
  },

  towers(s) {
    s.querySelectorAll('.tower').forEach(t => {
      const n = +t.dataset.n; t.innerHTML = '';
      for (let i = 0; i < n; i++) { const e = document.createElement('i'); e.style.animationDelay = (i / n * 2.4) + 's'; t.appendChild(e); }
    });
  },

  train(s) {
    const { ctx, w, h } = fit(s.querySelector('canvas.trainc'));
    const g = netGeo(w * .45, h, [5, 7, 7, 4]);
    g.nodes.flat().forEach(n => n.x += w * .53);
    const words = ['the', 'king', 'def', 'Praha', 'lol', '1969', 'E=mc²', 'return', '🙂', 'because', 'Vltava', 'for i in', 'TIL', 'Ahoj', 'queen', 'import', '42', 'Hello'];
    let P = [], last = 0;
    return loop(t => {
      if (t - last > .12) { last = t; const tgt = g.nodes[0][Math.floor(rnd(0, 5))]; P.push({ x: 0, y: rnd(10, h - 10), tgt, w: words[Math.floor(rnd(0, words.length))], v: rnd(.006, .012), p: 0 }); }
      const wave = (t * 1.5) % g.L;
      ctx.save(); drawNet(ctx, g, w, h, wave, '#ffe873'); ctx.restore();
      ctx.font = '600 18px ui-monospace,Menlo,monospace';
      P = P.filter(q => q.p < 1);
      for (const q of P) {
        q.p += q.v; const x = q.x + (q.tgt.x - q.x) * q.p, y = q.y + (q.tgt.y - q.y) * q.p;
        ctx.globalAlpha = Math.min(1, q.p * 5) * (1 - q.p ** 4);
        ctx.fillStyle = '#eef2ff'; ctx.fillText(q.w, x, y);
      }
      ctx.globalAlpha = 1;
    });
  },


  copilot(s) {
    const pre = s.querySelector('pre.code'), st = s.querySelector('.stage');
    const steps = [
      ['① a name', 'from datetime import date\n\ndef days_un', 'til_christmas(today):'],
      ['② a line', '\n    ', 'christmas = date(today.year, 12, 24)'],
      ['③ a whole block', '\n    ', 'if today > christmas:\n        christmas = date(today.year + 1, 12, 24)\n    return (christmas - today).days'],
    ];
    const render = (typed, ghost) => pre.innerHTML = esc(typed) + '<span class="cursor"></span><span class="ghost">' + esc(ghost) + '</span>';
    return runner(async wait => {
      for (;;) {
        let typed = ''; render('', ''); st.textContent = '';
        for (const [label, type, ghost] of steps) {
          st.textContent = label;
          for (const ch of type) { typed += ch; render(typed, ''); await wait(55); }
          await wait(350); render(typed, ghost); await wait(1500);
          st.textContent = label + '   ⇥ Tab'; typed += ghost; render(typed, ''); await wait(1100);
        }
        await wait(3500);
      }
    });
  },

  ago(s) {
    const a = new Date(2022, 10, 30), n = new Date();
    let y = n.getFullYear() - a.getFullYear();
    let anniv = new Date(a); anniv.setFullYear(a.getFullYear() + y);
    if (anniv > n) { y--; anniv.setFullYear(a.getFullYear() + y); }
    const d = Math.floor((n - anniv) / 864e5);
    s.querySelector('.agotxt').textContent = `🎂 ${y} years${d ? ` + ${d} day${d > 1 ? 's' : ''}` : ''} ago`;
  },

  tokloop(s) {
    const ctxEl = s.querySelector('.ctx'), nx = s.querySelector('.nexttok'), ln = s.querySelector('.loopn'), model = s.querySelector('.model');
    const prompt = ['The', ' capital', ' of', ' Czechia', ' is'], out = [' Prague', ',', ' and', ' its', ' river', ' is', ' the', ' Vltava', '.'];
    const chip = (t, gen) => { const d = document.createElement('div'); d.className = 'chip'; d.innerHTML = `<b style="${gen ? '--c:#ff4fd833;--cb:#ff4fd8' : ''}">${esc(t)}</b>`; ctxEl.appendChild(d); };
    return runner(async wait => {
      for (;;) {
        ctxEl.innerHTML = ''; prompt.forEach(t => chip(t)); nx.textContent = ''; ln.textContent = 'loop 0';
        await wait(1200);
        for (let i = 0; i < out.length; i++) {
          model.style.animation = 'pulse .6s 2'; nx.textContent = '…'; await wait(900);
          model.style.animation = ''; nx.textContent = JSON.stringify(out[i]); ln.textContent = 'loop ' + (i + 1);
          await wait(700); chip(out[i], true); await wait(300);
        }
        nx.textContent = '⏹ end'; await wait(3500);
      }
    });
  },

  toolloop(s) {
    const pre = s.querySelector('pre.tcode'), side = s.querySelector('.tside');
    const lines = ['messages = [user("Add a jump to my game")]', 'while True:', '    reply = model(messages)        # 🎮 GPU',
      '    if reply.tool_call:            # <tool_call>', '        result = run(reply.tool_call)  # 💻 you',
      '        messages += [reply, result]', '    else:', '        print(reply.text)', '        break'];
    const seq = [[0, '🙋 your request'], [2, '🎮 model thinks…'], [3, '🤖 &lt;tool_call&gt;<br>read game.js'], [4, '💻 harness reads the file'], [5, '📎 result → model'],
      [2, '🎮 model thinks…'], [3, '🤖 &lt;tool_call&gt;<br>edit game.js'], [4, '💻 harness edits the file'], [5, '📎 result → model'],
      [2, '🎮 model thinks…'], [3, '🤖 &lt;tool_call&gt;<br>run tests'], [4, '💻 harness runs tests ✅'], [5, '📎 result → model'],
      [2, '🎮 model thinks…'], [6, '🤖 no tool call'], [7, '💬 "Done! Jump added, tests pass ✅"']];
    const ends = [0, 4, 8, 12, 15];
    let i = 0;
    const show = () => {
      const [l, txt] = seq[i];
      pre.innerHTML = lines.map((x, j) => `<span class="${j === l ? 'hl' : ''}">${esc(x)}</span>`).join('\n');
      side.innerHTML = txt;
    };
    show();
    const id = setInterval(() => {
      const target = ends[Math.min(+s.dataset.step || 0, 4)];
      if (i !== target) { i += i < target ? 1 : -1; if (i > target) i = target; show(); }
    }, 1100);
    return () => clearInterval(id);
  },

  vecs(s) {
    const NS = 'http://www.w3.org/2000/svg';
    function plot(svg, pts, arrows, res, answer) {
      svg.innerHTML = `<defs>${['#3ee6ff', '#ffc23e', '#ff4fd8', '#8b95c9'].map((c, i) => `<marker id="m${i}${svg.classList[0]}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join('')}</defs>`;
      const xs = Object.values(pts).map(p => p[0]).concat(res[0]), ys = Object.values(pts).map(p => p[1]).concat(res[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const X = x => 60 + (x - x0) / (x1 - x0) * 360, Y = y => 400 - (y - y0) / (y1 - y0) * 360;
      const add = (tag, attrs, txt) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (txt) e.textContent = txt; svg.appendChild(e); return e; };
      const arrow = ([a, b, ci, delay]) => {
        const A = pts[a] || a, B = pts[b] || b;
        const ln = add('line', { x1: X(A[0]), y1: Y(A[1]), x2: X(B[0]), y2: Y(B[1]), stroke: ['#3ee6ff', '#ffc23e', '#ff4fd8', '#8b95c9'][ci], 'stroke-width': ci === 3 ? 2 : 4, 'marker-end': `url(#m${ci}${svg.classList[0]})` });
        const L = Math.hypot(X(B[0]) - X(A[0]), Y(B[1]) - Y(A[1]));
        ln.style.strokeDasharray = L; ln.style.strokeDashoffset = L;
        ln.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 900, delay: delay * 1000, fill: 'forwards' });
      };
      arrows.slice(0, -1).forEach(arrow);
      const hidden = [];
      for (const [w, [x, y]] of Object.entries(pts)) {
        add('circle', { cx: X(x), cy: Y(y), r: 7, fill: '#eef2ff' });
        const t = add('text', { x: X(x) + 10, y: Y(y) - 10, fill: '#eef2ff', 'font-size': 22, 'font-weight': 700 }, w);
        if (w === answer) { t.setAttribute('opacity', 0); hidden.push(t); }
      }
      const star = add('text', { x: X(res[0]) - 14, y: Y(res[1]) + 12, 'font-size': 34, opacity: 0 }, '⭐');
      const fadeIn = (e, delay) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay, fill: 'forwards' });
      return () => { arrow([...arrows.at(-1).slice(0, 3), 0]); fadeIn(star, 900); hidden.forEach(t => fadeIn(t, 900)); };
    }
    const P1 = { king: [-1.77, 2.15], queen: [1.44, 2.08], man: [-.36, -2.61], woman: [1.88, -2.54], prince: [-.54, 1.73], princess: [2.19, 1.73], boy: [.63, -2.09], girl: [2.11, -2.13] };
    const r1 = [-1.77 + .36 + 1.88, 2.15 + 2.61 - 2.54];
    const show1 = plot(s.querySelector('.vp1'), P1, [['man', 'woman', 0, .3], ['man', 'king', 1, 1.3], ['king', r1, 2, 2.3]], r1, 'queen');
    const P2 = { paris: [-1.02, 3.01], france: [2.16, 3.28], rome: [-.93, .77], italy: [2.41, 1.17], berlin: [-.96, .1], germany: [1.96, .58], prague: [-.9, -1.47], czech: [2.83, -2.13] };
    const r2 = [-1.02 - 2.16 + 2.83, 3.01 - 3.28 - 2.13];
    const show2 = plot(s.querySelector('.vp2'), P2, [['france', 'paris', 0, .3], ['italy', 'rome', 3, 1], ['germany', 'berlin', 3, 1.4], ['czech', r2, 2, 2.2]], r2, 'prague');
    show1();
    let shown = false;
    return loop(() => { if (!shown && +s.dataset.step) { shown = true; show2(); } });
  },

  snow(s) {
    const box = s.querySelector('.snow'); box.innerHTML = '';
    const chars = [...new Intl.Segmenter().segment(s.dataset.chars)].map(x => x.segment);
    for (let i = 0; i < 45; i++) {
      const e = document.createElement('i'); e.textContent = chars[i % chars.length];
      e.style.cssText = `left:${rnd(0, 100)}vw;font-size:${rnd(1.5, 3.5)}vw;animation-duration:${rnd(6, 14)}s;animation-delay:${-rnd(0, 14)}s`;
      box.appendChild(e);
    }
  },
};

document.querySelectorAll('.vec').forEach(v => { for (let i = 0; i < 12; i++) { const b = document.createElement('b'); const x = Math.sin(i * 2.3) ; b.style.background = x > 0 ? `rgba(62,230,255,${.25 + .75 * x})` : `rgba(255,79,216,${.25 - .75 * x})`; v.appendChild(b); } });
go(Math.max(0, (parseInt(location.hash.slice(1)) || 1) - 1));
addEventListener('resize', () => go(cur, step));
