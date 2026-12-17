/* Haizad portfolio, concept 3. Plain JS, no libraries. */
(function () {
  'use strict';
  var D = document, W = window, root = D.documentElement;
  var $ = function (id) { return D.getElementById(id); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  var lang = store.get('hz3-lang') === 'ms' ? 'ms' : 'en';
  var L = function (o) { return typeof o === 'string' ? o : (o[lang] || o.en); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var wide = function () { return W.matchMedia('(min-width:900px)').matches; };
  var reduce = W.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var RAD = Math.PI / 180;
  root.classList.add('js');

  /* ---------- content ---------- */
  var ST = {
    live: { en: 'Live', ms: 'Live' },
    concept: { en: 'Concept', ms: 'Konsep' },
    demo: { en: 'Demo', ms: 'Demo' }
  };
  /* the work itself lives in work.js */
  var WORK = W.HZ_WORK, PRIV = W.HZ_PRIV, LANES = W.HZ_LANES, ALL = WORK.concat(PRIV);
  var nm = function (w) { return L(w.name); };
  var LANE_TINT = { web: '#3D6FD9', sys: '#2FA35B', link: '#F0A030', infra: '#6C7BFF' };

  var SKILLS = [
    { en: 'Websites', ms: 'Laman web' }, { en: 'Systems', ms: 'Sistem' },
    { en: 'Online payments', ms: 'Bayaran online' }, { en: 'Servers', ms: 'Server' },
    { en: 'Virtual machines', ms: 'Mesin maya' }, { en: 'Monitoring', ms: 'Pemantauan' },
    { en: 'Integration', ms: 'Integrasi' }, { en: 'Single sign-on', ms: 'Log masuk tunggal' }, { en: 'Backups', ms: 'Backup' }
  ];

  var TOOLS = ['Laravel', 'Next.js', 'React', 'TypeScript', 'Go', 'PostgreSQL', 'Docker', 'Bash', 'Hyper-V', 'Proxmox', 'Three.js'];

  var VM = {
    a: 'Server A', b: 'Server B',
    chips: [
      { en: 'Directory', ms: 'Direktori' }, { en: 'Sign-in + MFA', ms: 'Log masuk + MFA' }, { en: 'Monitoring', ms: 'Pemantauan' },
      { en: 'Logs', ms: 'Log' }, { en: 'Backup', ms: 'Backup' }, { en: 'Database', ms: 'Pangkalan data' }
    ],
    stop: { en: 'Stop server A', ms: 'Hentikan server A' },
    start: { en: 'Start server A again', ms: 'Hidupkan semula server A' },
    capUp: { en: 'Failover design: stop one server and watch its virtual machines move.', ms: 'Reka bentuk failover: hentikan satu server dan lihat mesin mayanya berpindah.' },
    capDown: { en: 'Server A is down. Its virtual machines restart automatically on server B.', ms: 'Server A terhenti. Mesin mayanya dihidupkan semula secara automatik di server B.' },
    note: { en: 'This illustrates the production cluster design. Storage failover was proven in the lab; moving virtual machines between hosts is tested on the production hardware.', ms: 'Ini menggambarkan reka bentuk kluster production. Failover storan telah dibuktikan di makmal; pemindahan mesin maya antara hos diuji pada perkakasan production.' }
  };

  var T = {
    endCut: { en: 'Preview ends here. The live page continues.', ms: 'Pratonton berakhir di sini. Halaman sebenar lebih panjang.' },
    endFull: { en: 'End of page.', ms: 'Akhir halaman.' },
    openLive: { en: 'Open the live site', ms: 'Buka laman sebenar' },
    capAlt: { en: 'Capture of the page: ', ms: 'Tangkapan halaman: ' },
    toLight: { en: 'Switch to light mode', ms: 'Tukar ke mod cerah' },
    toDark: { en: 'Switch to dark mode', ms: 'Tukar ke mod gelap' },
    goTo: { en: 'Show ', ms: 'Tunjuk ' },
    who: { en: 'Freelance software and infrastructure, Subang Jaya', ms: 'Freelance perisian dan infrastruktur, Subang Jaya' },
    sWork: { en: 'Work', ms: 'Kerja' },
    s_do: { en: 'What I do', ms: 'Apa saya buat' },
    s_more: { en: 'Internal systems', ms: 'Sistem dalaman' },
    lGoal: { en: 'Objective', ms: 'Objektif' },
    lRole: { en: 'My role', ms: 'Peranan saya' },
    lWhy: { en: 'Design decision', ms: 'Keputusan reka bentuk' },
    lNext: { en: 'Next project', ms: 'Projek seterusnya' },
    lStack: { en: 'Tech stack', ms: 'Teknologi' },
    lSkills: { en: 'Skills', ms: 'Kemahiran' },
    lProof: { en: 'Highlights', ms: 'Sorotan' },
    lFlow: { en: 'How it works', ms: 'Cara ia berfungsi' },
    lRun: { en: 'Test run', ms: 'Larian ujian' },
    lShots: { en: 'Screenshots', ms: 'Tangkapan skrin' },
    shotsNote: { en: 'Real system, demo data, client name removed.', ms: 'Sistem sebenar, data demo, nama klien dibuang.' },
    shotsOpen: { en: 'Open the full picture', ms: 'Buka gambar penuh' },
    lDemo: { en: 'Interactive demo', ms: 'Demo interaktif' },
    lAlert: { en: 'Sample alert', ms: 'Contoh amaran' },
    alertNote: { en: 'The real message format, with made-up values.', ms: 'Format mesej sebenar, dengan nilai rekaan.' },
    privUrl: { en: 'internal system · no screenshots', ms: 'sistem dalaman · tiada tangkapan skrin' },
    privUrlShots: { en: 'internal system · demo screens', ms: 'sistem dalaman · skrin demo' },
    projects: { en: 'projects', ms: 'projek' },
    project1: { en: 'project', ms: 'projek' },
    priv: { en: 'internal', ms: 'dalaman' },
    s_how: { en: 'How I work', ms: 'Proses kerja' },
    s_contact: { en: 'Contact', ms: 'Hubungi' },
    msgBase: { en: 'Hi Haizad, I came across your portfolio.', ms: 'Salam Haizad, saya telah melihat portfolio anda.' },
    msg: {
      site: { en: " I'd like to discuss a website project.", ms: ' Saya ingin berbincang tentang projek laman web.' },
      system: { en: " I'd like to discuss a system or integration project.", ms: ' Saya ingin berbincang tentang projek sistem atau integrasi.' },
      care: { en: " I'd like to discuss servers, VMs or monitoring.", ms: ' Saya ingin berbincang tentang server, VM atau pemantauan.' },
      none: { en: " I'd like to discuss a project.", ms: ' Saya ingin berbincang tentang satu projek.' }
    }
  };

  var N = WORK.length, STEP = 360 / N;
  var barEl = D.querySelector('.bar');
  var barH = function () { return barEl.offsetHeight; };

  /* ---------- theme ---------- */
  var themeBtn = $('themeBtn');
  function paintTheme() {
    var m = root.dataset.theme === 'light' ? 'light' : 'dark';
    themeBtn.dataset.mode = m;
    themeBtn.setAttribute('aria-label', L(m === 'dark' ? T.toLight : T.toDark));
  }
  themeBtn.addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    var r = themeBtn.getBoundingClientRect();
    root.style.setProperty('--vx', (r.left + r.width / 2) + 'px');
    root.style.setProperty('--vy', (r.top + r.height / 2) + 'px');
    var apply = function () { root.dataset.theme = next; store.set('hz3-theme', next); paintTheme(); };
    if (D.startViewTransition && !reduce) D.startViewTransition(apply); else apply();
  });

  /* ---------- 1. hero: real screens orbit the name ---------- */
  var hero = $('top'), scene = $('scene'), world = $('world'), ring = $('ring'), farEl = $('far'), nameEl = $('name'), nameWrap = $('nameWrap'), glow = $('glow'), hint = $('hint');
  var o = { rot: 0, prev: 0, speed: 0, target: null, idle: -1e6, drag: null, intro: reduce ? 1 : 0, introDone: false, front: 0, px: 0, py: 0, tx: 0, ty: 0, hs: 0, hsDone: -1, R: 220, k: 0.3, sw: 390, sh: 560, tilt: 20, gap: 40, rise: 7, ny: -100, nry: 0, stretch: 1, fs: 0.1, tw: null };
  var norm = function (a) { return ((a + 180) % 360 + 360) % 360 - 180; };

  /* the name has depth: outlined copies stand behind it, in the colour of the site in front */
  var ECHO_A = [0.6, 0.34, 0.16];
  var echo = ECHO_A.map(function () {
    var d = D.createElement('div');
    d.className = 'echo';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = 'Haizad'.split('').map(function (ch) { return '<span>' + ch + '</span>'; }).join('');
    nameWrap.insertBefore(d, nameEl);
    return d;
  });

  var oc = WORK.map(function (w, i) {
    var c = D.createElement('div');
    c.className = 'o-card';
    c.dataset.i = i;
    /* a phone on small screens, a laptop on wide ones: same card, the picture swaps with the screen width */
    c.innerHTML = '<div class="o-scr"><picture><source media="(min-width:900px)" srcset="img/' + w.id + '-wide.webp"><img src="img/' + w.id + '-card.webp" alt="" draggable="false" decoding="async"></picture><i class="o-shade"></i><i class="o-sheen"></i></div><i class="o-base"></i>';
    ring.appendChild(c);
    return { el: c, shade: c.querySelector('.o-shade'), sheen: c.querySelector('.o-sheen') };
  });

  /* two faded desktop screens on the floor, phones only (wide screens show laptops in the ring instead). x and y are fractions of the scene. */
  var FAR = [[-0.44, 0.33, -560, 18, 4], [0.40, 0.41, -340, -20, -4]];
  var fc = FAR.map(function (f, j) {
    var c = D.createElement('div');
    c.className = 'f-card';
    c.innerHTML = '<img src="img/' + WORK[j * 2 + 1].id + '-wide.webp" alt="" width="960" height="1200" draggable="false" decoding="async"><i class="o-shade"></i>';
    farEl.appendChild(c);
    return c;
  });

  function orbitLayout() {
    var sw = scene.clientWidth, sh = scene.clientHeight, big = wide();
    if (!sw || !sh) return;
    o.sw = sw; o.sh = sh;
    o.R = clamp(sw * (big ? 0.53 : 0.61), 170, 1100);
    o.k = 1.25 * 180 / (Math.PI * o.R);
    o.tilt = big ? 7 : 20;
    scene.style.perspective = Math.round(o.R * 3.9) + 'px';
    o.gap = o.R * (big ? 0.2 : 0.22);
    if (big) {
      /* laptops: the front one stands just above the hint, in front of the lower part of the name */
      var lw = clamp(Math.min(sh * 0.42, sw * 0.24), 190, 520);
      o.fs = clamp((sh - 500) / 1000, 0.05, 0.16);
      root.style.setProperty('--lw', lw.toFixed(1) + 'px');
      var pk = 3.9 / (3.9 - Math.cos(o.tilt * RAD)), y0 = sh * 0.46, half = lw * 0.688 * pk * (1 + o.fs) / 2;
      ring.style.top = ((sh - 52 - half - y0) / pk + y0 - o.R * Math.sin(o.tilt * RAD)).toFixed(1) + 'px';
    } else {
      /* phones */
      o.fs = 0.1;
      root.style.setProperty('--cw', clamp(sh * 0.19, 56, 170).toFixed(1) + 'px');
      ring.style.top = '42%';
    }
    nameWrap.style.fontSize = '200px';
    var w = nameWrap.offsetWidth;
    if (w) {
      var fs = Math.floor(Math.min(200 * (sw - (big ? 80 : 32)) / w, sh * (big ? 0.86 : 0.5)));
      var top = Math.round(sh * (big ? 0.44 : 0.305) - fs * 0.4);
      nameWrap.style.fontSize = fs + 'px';
      nameWrap.style.top = top + 'px';
      o.rise = clamp(fs * 0.065, 8, 17);
      o.ny = top - sh / 2;
    }
  }

  function setFront(i, quiet) {
    o.front = i;
    oc.forEach(function (c, k) { c.el.classList.toggle('is-front', k === i); });
    glow.style.color = WORK[i].tint;
    paintTint();
    renderCap(!quiet);
  }
  function renderCap(swap) {
    var w = WORK[o.front], cap = $('capName').parentElement.parentElement;
    $('capN').textContent = pad(o.front + 1) + '/' + pad(N);
    $('capName').textContent = w.name;
    $('capKind').textContent = L(w.kind);
    var st = $('capSt'); st.dataset.st = w.st; st.textContent = L(ST[w.st]);
    if (swap) rise(cap.querySelectorAll('.cap-name,.cap-kind'), 450);
  }

  function orbitTick(now, dt) {
    if (o.intro < 1) o.intro = Math.min(1, o.intro + dt / 1.9);
    var e = 1 - Math.pow(1 - o.intro, 3);
    if (o.drag || o.target !== null) o.tw = null;
    if (!(o.drag && o.drag.on)) {
      if (o.target !== null) {
        if (reduce) o.rot = o.target; else o.rot += (o.target - o.rot) * (1 - Math.exp(-dt * 7));
        if (Math.abs(o.target - o.rot) < 0.08) { o.rot = o.target; o.target = null; o.idle = now; }
      } else if (o.tw) {
        /* left alone: glide to the next device, then rest on it */
        var u = clamp((now - o.tw.t0) / 1500, 0, 1), k = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        o.rot = o.tw.from + (o.tw.to - o.tw.from) * k;
        if (u >= 1) { o.tw = null; o.idle = now; }
      } else if (!reduce && o.introDone && !o.drag && now - o.idle > 4000) {
        o.tw = { from: o.rot, to: Math.round(o.rot / STEP) * STEP - STEP, t0: now };
      }
    }
    o.speed += ((o.rot - o.prev) / dt - o.speed) * 0.25;
    o.prev = o.rot;

    var sway = reduce ? 0 : Math.sin(now / 2300) * 0.35;
    o.px += (o.tx + sway - o.px) * 0.06;
    o.py += (o.ty - o.py) * 0.06;
    var hs = o.hs;
    world.style.transform = 'translateY(' + (hs * 46).toFixed(1) + 'px) rotateX(' + (-o.py * 3.5).toFixed(2) + 'deg) rotateY(' + (o.px * 5).toFixed(2) + 'deg)';
    if (hs !== o.hsDone) {
      o.hsDone = hs;
      nameEl.style.opacity = clamp(1 - hs * 1.5, 0, 1).toFixed(3);
    }
    /* the name swings with the ring; its copies step back and up, and stretch out when it moves fast */
    var swing = reduce ? 0 : clamp(o.speed * (o.tw ? 0.025 : 0.07), -11, 11) + Math.sin(now / 2600) * 2.2 * e;
    o.nry += (swing - o.nry) * (1 - Math.exp(-dt * 6));
    o.stretch += (1 + clamp(Math.abs(o.speed) / (o.tw ? 700 : 260), 0, 1.2) + hs * 1.6 - o.stretch) * (1 - Math.exp(-dt * 5));
    nameWrap.style.transform = 'translateX(-50%) translateY(' + (hs * -36).toFixed(1) + 'px) scale(' + (1 + hs * 0.06).toFixed(3) + ') rotateY(' + o.nry.toFixed(2) + 'deg)';
    var P = o.R * 3.9, st = (reduce ? 1 : o.stretch) * e, fade = clamp(1 - hs * 1.5, 0, 1) * e;
    for (var q = 0; q < echo.length; q++) {
      var dz = o.gap * st * (q + 1), sc = P / (P + dz);
      var dy = o.ny * (1 / sc - 1) - o.rise * st * (q + 1) / sc;
      echo[q].style.transform = 'translate3d(0,' + dy.toFixed(1) + 'px,' + (-dz).toFixed(1) + 'px)';
      echo[q].style.opacity = (ECHO_A[q] * fade).toFixed(3);
    }

    var R = o.R * (1 + (1 - e) * 1.5 + hs * 0.55), spin = (1 - e) * -150;
    var sheenO = clamp(Math.abs(o.speed) / 140, 0, 1);
    ring.style.transform = 'translateY(' + ((1 - e) * 70).toFixed(1) + 'px) rotateX(' + (-o.tilt) + 'deg)';
    var best = 0, bestA = 999, i, a, abs;
    for (i = 0; i < N; i++) {
      a = norm(i * STEP + o.rot + spin);
      abs = Math.abs(a);
      if (abs < bestA) { bestA = abs; best = i; }
      var bob = reduce ? 0 : Math.sin(now / 1000 * 0.8 + i * 1.9) * 5;
      var c = oc[i];
      c.el.style.transform = 'rotateY(' + a.toFixed(2) + 'deg) translateZ(' + R.toFixed(1) + 'px) translateY(' + bob.toFixed(1) + 'px) rotateY(' + (-a * 0.6).toFixed(2) + 'deg) scale(' + (1 + o.fs * Math.pow(Math.max(0, Math.cos(a * RAD)), 6)).toFixed(3) + ')';
      c.shade.style.opacity = (0.66 * (1 - Math.cos(a * RAD)) / 2).toFixed(3);
      c.sheen.style.transform = 'translateX(' + (a * 2.4).toFixed(1) + '%)';
      c.sheen.style.opacity = abs < 70 ? sheenO.toFixed(2) : '0';
      /* devices that have gone round the back fade out, so nothing peeks through the letters */
      var shown = clamp((112 - abs) / 22, 0, 1);
      c.el.style.opacity = ((o.introDone ? 1 : clamp(o.intro * 2.6 - i * 0.14, 0, 1)) * shown).toFixed(2);
      c.el.style.pointerEvents = shown < 0.2 ? 'none' : '';
    }
    for (i = 0; i < fc.length; i++) {
      var f = FAR[i];
      var by = reduce ? 0 : Math.sin(now / 1000 * 0.5 + i * 2.1) * 9;
      fc[i].style.transform = 'translate3d(' + (f[0] * o.sw * (1 + hs * 0.3)).toFixed(1) + 'px,' + (f[1] * o.sh + by - hs * 50).toFixed(1) + 'px,' + (f[2] - (1 - e) * 900).toFixed(0) + 'px) rotateY(' + f[3] + 'deg) rotateZ(' + f[4] + 'deg)';
      if (!o.introDone) fc[i].style.opacity = e.toFixed(2);
    }
    if (o.intro >= 1) {
      if (!o.introDone) {
        o.introDone = true;
        fc.forEach(function (x) { x.style.opacity = ''; });
        if (o.idle < 0) o.idle = now;
      }
      if (best !== o.front) setFront(best);
    }
  }

  function hideHint() { hint.classList.add('is-off'); }

  function orbitGo(i) { o.target = o.rot - norm(i * STEP + o.rot); }
  function orbitStep(dir) {
    var base = o.target !== null ? o.target : Math.round(o.rot / STEP) * STEP;
    o.target = base + dir * STEP;
    hideHint();
  }
  function orbitSnap() { o.target = Math.round(o.rot / STEP) * STEP; }

  scene.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var r = scene.getBoundingClientRect();
    o.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    o.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  scene.addEventListener('pointerleave', function () { o.tx = 0; o.ty = 0; });
  scene.addEventListener('pointerdown', function (e) {
    if (e.button > 0 || e.target.closest('.arrow')) return;
    var c = e.target.closest('.o-card');
    o.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, rot0: o.rot, lx: e.clientX, lt: performance.now(), v: 0, on: false, card: c ? +c.dataset.i : -1 };
    o.target = null;
  });
  W.addEventListener('pointermove', function (e) {
    var d = o.drag;
    if (!d || e.pointerId !== d.id) return;
    var dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.on) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        d.on = true; scene.classList.add('is-drag'); hideHint();
        try { scene.setPointerCapture(d.id); } catch (err) { /* fine */ }
      } else if (Math.abs(dy) > 14) { o.drag = null; orbitSnap(); return; } else return;
    }
    o.rot = d.rot0 + dx * o.k;
    var t = performance.now();
    if (t > d.lt) { d.v += ((e.clientX - d.lx) * o.k / ((t - d.lt) / 1000) - d.v) * 0.5; d.lx = e.clientX; d.lt = t; }
  });
  function endDrag(e) {
    var d = o.drag;
    if (!d || e.pointerId !== d.id) return;
    o.drag = null;
    scene.classList.remove('is-drag');
    if (!d.on) {
      if (e.type === 'pointerup' && d.card > -1 && Math.abs(e.clientX - d.x) < 8 && Math.abs(e.clientY - d.y) < 8) { hideHint(); openViewer(d.card); }
      else orbitSnap();
      return;
    }
    var v = performance.now() - d.lt > 90 ? 0 : clamp(d.v, -900, 900);
    var from = Math.round(d.rot0 / STEP) * STEP;
    o.target = Math.round((o.rot + v * 0.28) / STEP) * STEP;
    if (o.target === from && Math.abs(o.rot - d.rot0) > 14) o.target += o.rot > d.rot0 ? STEP : -STEP;
  }
  W.addEventListener('pointerup', endDrag);
  W.addEventListener('pointercancel', endDrag);
  scene.addEventListener('keydown', function (e) {
    if (e.target !== scene) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); orbitStep(-1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); orbitStep(1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openViewer(o.front); }
  });
  $('orbitNext').addEventListener('click', function () { orbitStep(-1); });
  $('orbitPrev').addEventListener('click', function () { orbitStep(1); });
  $('openTop').addEventListener('click', function () { openViewer(o.front); });

  /* ---------- two crossing ribbons: skills one way, tools the other, faster with the scroll ---------- */
  var tkPush = 0;
  var tks = [
    { el: $('ticker'), x: 0, w: 0, dir: -1, words: function () { return SKILLS.map(L); } },
    { el: $('ticker2'), x: 0, w: 0, dir: 1, words: function () { return TOOLS; } }
  ];
  function measureTickers() { tks.forEach(function (t) { t.w = t.el.scrollWidth / 2; }); }
  function buildTicker() {
    tks.forEach(function (t) {
      var one = t.words().map(function (s) { return '<span>' + s + '</span><i></i>'; }).join('');
      t.el.innerHTML = one + one + one + one;
    });
    measureTickers();
  }
  function tickerTick(dt) {
    tkPush *= Math.exp(-dt * 3.5);
    if (reduce) return;
    tks.forEach(function (t) {
      if (!t.w) return;
      t.x += t.dir * (42 + Math.abs(tkPush)) * dt;
      t.x = ((t.x % t.w) - t.w) % t.w;
      t.el.style.transform = 'translate3d(' + t.x.toFixed(1) + 'px,0,0)';
    });
  }

  function rise(els, ms, from) {
    if (reduce) return;
    Array.prototype.forEach.call(els, function (el) {
      if (el.animate) el.animate([{ opacity: 0, transform: 'translateY(' + (from || '60%') + ')' }, { opacity: 1, transform: 'none' }], { duration: ms, easing: 'cubic-bezier(.2,.9,.25,1)' });
    });
  }

  /* ---------- 2. reel: scroll turns from one project to the next ---------- */
  var reel = $('work'), stage = $('reelStage'), view = $('reelView');
  var rl = { f: 0, fs: -1, act: -1, total: 1, pinned: false, sets: [], pans: [], still: -1 };
  root.style.setProperty('--n', N);
  WORK.forEach(function (w, i) {
    var s = D.createElement('div');
    s.className = 'set';
    s.innerHTML = '<div class="desk"><div class="scr"><img class="pan" src="img/' + w.id + '-wide.webp" alt="" draggable="false" loading="lazy" decoding="async"></div></div>' +
      '<div class="phone"><img class="pan" src="img/' + w.id + '-card.webp" alt="" draggable="false" loading="lazy" decoding="async"></div>';
    view.appendChild(s);
    rl.sets.push(s);
    rl.pans.push(Array.prototype.map.call(s.querySelectorAll('.pan'), function (img) { return { img: img, at: 0, a: null }; }));
    var b = D.createElement('button');
    b.type = 'button';
    b.dataset.i = i;
    b.textContent = pad(i + 1);
    $('reelTicks').appendChild(b);
  });
  function reelPans() {
    view.querySelectorAll('img.pan').forEach(function (img) {
      var box = img.parentElement;
      if (img.offsetHeight) img.style.setProperty('--pan', Math.min(0, box.clientHeight - img.offsetHeight) + 'px');
    });
  }
  view.addEventListener('load', reelPans, true);
  /* the picture slides slowly inside its frame, only while its project is at rest; it holds its place when the project turns away */
  function reelPan(i, run) {
    if (reduce || !rl.pans[i]) return;
    rl.pans[i].forEach(function (q) {
      if (run) {
        var far = parseFloat(q.img.style.getPropertyValue('--pan')) || 0;
        if (q.a || !far || !q.img.animate) return;
        q.a = q.img.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(' + far + 'px)' }], { duration: 15000, easing: 'ease-in-out', direction: 'alternate', iterations: Infinity, delay: q.at ? 0 : 900 });
        if (q.at) q.a.currentTime = q.at;
      } else if (q.a) {
        q.at = q.a.currentTime || 0;
        q.img.style.transform = getComputedStyle(q.img).transform;
        q.a.cancel();
        q.a = null;
      }
    });
  }
  /* fetch and unpack the pictures before they are needed, so none of it happens mid-scroll */
  function reelReady() {
    rl.pans.forEach(function (p) { p.forEach(function (q) { q.img.loading = 'eager'; if (q.img.decode) q.img.decode().catch(function () {}); }); });
  }
  if ('IntersectionObserver' in W) {
    var readyIO = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { readyIO.disconnect(); reelReady(); } }, { rootMargin: '1400px' });
    readyIO.observe(reel);
  }
  function reelTop() { return reel.getBoundingClientRect().top + W.scrollY - barH(); }
  function reelMeasure() { rl.total = Math.max(1, reel.offsetHeight - stage.offsetHeight); reelPans(); fitReelName(); }
  function reelScroll() {
    var top = reel.getBoundingClientRect().top - barH();
    rl.f = clamp(-top / rl.total, 0, 1) * (N - 1);
    rl.pinned = top < -1 && -top < rl.total - 1;
    var a = Math.round(rl.f);
    if (a !== rl.act) setReel(a, rl.act > -1);
  }
  function fitReelName() {
    var h = $('reelName'), s = h.firstChild;
    if (!s || !s.style) return;
    s.style.fontSize = '';
    var over = s.scrollWidth / h.clientWidth;
    if (over > 1) s.style.fontSize = Math.floor(parseFloat(getComputedStyle(h).fontSize) / over) + 'px';
  }
  function setReel(a, swap) {
    rl.act = a;
    var w = WORK[a];
    $('reelN').textContent = pad(a + 1);
    $('reelName').innerHTML = '<span>' + w.name + '</span>';
    $('reelKind').textContent = L(w.kind);
    var st = $('reelSt'); st.dataset.st = w.st; st.textContent = L(ST[w.st]);
    $('reelDesc').textContent = L(w.desc);
    $('reelFacts').innerHTML = w.facts.map(function (f) { return '<li>' + L(f) + '</li>'; }).join('');
    D.querySelectorAll('.reel-ghost').forEach(function (g) {
      if (g.textContent === pad(a + 1)) return;
      g.textContent = pad(a + 1);
      if (swap) rise([g], 600, '16%');
    });
    paintBar(false); paintTint();
    D.querySelectorAll('#reelTicks button').forEach(function (b, i) {
      if (i === a) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      b.setAttribute('aria-label', L(T.goTo) + WORK[i].name);
    });
    fitReelName();
    if (swap) rise([$('reelName'), $('reelKind').parentElement, $('reelDesc'), $('reelFacts')], 500);
  }
  var lastScroll = -1e4;
  /* each project holds still for a while, then turns; when the scroll stops, the nearest one squares up */
  function reelAim(now) {
    var i = Math.floor(rl.f), t = clamp((rl.f - i - 0.2) / 0.6, 0, 1);
    return reduce || now - lastScroll > 140 ? Math.round(rl.f) : i + t * t * (3 - 2 * t);
  }
  function reelTick(dt, now) {
    var aim = reelAim(now);
    var next = reduce ? aim : rl.fs + (aim - rl.fs) * (1 - Math.exp(-dt * 13));
    if (Math.abs(aim - next) < 0.002) next = aim;
    if (next === rl.fs) return;
    rl.fs = next;
    var still = next === Math.round(next) ? next : -1;
    if (still !== rl.still) { if (rl.still > -1) reelPan(rl.still, false); if (still > -1) reelPan(still, true); rl.still = still; }
    for (var i = 0; i < N; i++) {
      var s = rl.sets[i], d = i - rl.fs, ad = Math.abs(d);
      if (ad >= 0.94) { if (s.style.visibility !== 'hidden') { s.style.visibility = 'hidden'; s.classList.remove('is-on'); } continue; }
      s.style.visibility = 'visible';
      s.style.opacity = clamp(1.08 - ad * 1.15, 0, 1).toFixed(3);
      s.style.transform = 'translateX(' + (d * 64).toFixed(2) + '%) translateZ(' + (-ad * 280).toFixed(0) + 'px) rotateY(' + (-d * 52).toFixed(2) + 'deg)';
      s.classList.toggle('is-on', ad < 0.002);
    }
  }
  function reelGo(i) {
    W.scrollTo({ top: reelTop() + i / (N - 1) * rl.total, behavior: reduce ? 'auto' : 'smooth' });
  }
  $('reelTicks').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) reelGo(+b.dataset.i);
  });
  view.addEventListener('click', function () { openViewer(rl.act < 0 ? 0 : rl.act); });
  $('reelOpen').addEventListener('click', function () { openViewer(rl.act < 0 ? 0 : rl.act); });


  /* ---------- 3. more work ---------- */
  var seen = {}, vmDown = false, rowIO = null;
  function vmHtml() {
    var chip = function (k) { return '<i class="vm-chip" data-k="' + k + '">' + L(VM.chips[k]) + '</i>'; };
    var a = vmDown ? [] : [0, 1, 2], b = vmDown ? [3, 4, 5, 0, 1, 2] : [3, 4, 5];
    return '<div class="vm-wrap"><div class="vm">' +
      '<div class="vm-host' + (vmDown ? ' is-down' : '') + '" id="vmA"><div class="vm-h">' + VM.a + '</div><div class="vm-slots">' + a.map(chip).join('') + '</div></div>' +
      '<div class="vm-host" id="vmB"><div class="vm-h">' + VM.b + '</div><div class="vm-slots">' + b.map(chip).join('') + '</div></div></div>' +
      '<p class="vm-cap" id="vmCap" aria-live="polite">' + L(vmDown ? VM.capDown : VM.capUp) + '</p>' +
      '<button type="button" class="btn ghost vm-btn" id="vmBtn">' + L(vmDown ? VM.start : VM.stop) + '</button>' +
      '<p class="vm-note">' + L(VM.note) + '</p></div>';
  }
  function vmToggle() {
    var a = $('vmA'), b = $('vmB');
    if (!a || !b) return;
    var moving = [0, 1, 2].map(function (k) { return D.querySelector('.vm-chip[data-k="' + k + '"]'); });
    var from = moving.map(function (c) { return c.getBoundingClientRect(); });
    vmDown = !vmDown;
    var dest = (vmDown ? b : a).querySelector('.vm-slots');
    moving.forEach(function (c) { dest.appendChild(c); });
    a.classList.toggle('is-down', vmDown);
    $('vmCap').textContent = L(vmDown ? VM.capDown : VM.capUp);
    $('vmBtn').textContent = L(vmDown ? VM.start : VM.stop);
    if (reduce || !moving[0].animate) return;
    moving.forEach(function (c, n) {
      var to = c.getBoundingClientRect();
      c.classList.add('is-moving');
      var an = c.animate(
        [{ transform: 'translate(' + (from[n].left - to.left) + 'px,' + (from[n].top - to.top) + 'px)' }, { transform: 'none' }],
        { duration: 640, delay: n * 110, easing: 'cubic-bezier(.3,.8,.2,1)', fill: 'backwards' }
      );
      an.onfinish = function () { c.classList.remove('is-moving'); };
    });
  }
  var ARROW = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  function laneOf(id) { var hit = LANES[0]; LANES.forEach(function (l) { if (l.id === id) hit = l; }); return hit; }
  function renderRows() {
    var list = $('rowsPriv');
    list.innerHTML = PRIV.map(function (p, i) {
      var st = p.stack || [], extra = st.length - 5;
      return '<li class="row' + (seen[i] ? ' in' : '') + '" data-i="' + i + '" style="--k:' + (i % 4) + '"><button type="button" class="row-b" data-open="' + (N + i) + '">' +
        '<span class="row-n">' + pad(N + i + 1) + '</span>' +
        '<span class="row-main"><span class="row-name">' + L(p.name) + '</span><span class="row-kind">' + L(p.kind) + '</span></span>' +
        '<span class="row-tech">' + (st.length ? '<span class="row-stack">' + st.slice(0, 5).map(function (s) { return '<i>' + s + '</i>'; }).join('') + (extra > 0 ? '<i class="row-plus-n">+' + extra + '</i>' : '') + '</span>' : '') +
        '<span class="row-skills">' + p.skills.map(function (s) { return L(s); }).join(' \u00B7 ') + '</span></span>' +
        '<span class="row-go">' + ARROW + '</span></button></li>';
    }).join('');
    $('moreN').textContent = pad(PRIV.length);
    list.querySelectorAll('.row').forEach(function (r) {
      if (!rowIO) { r.classList.add('in'); seen[r.dataset.i] = 1; } else if (!seen[r.dataset.i]) rowIO.observe(r);
    });
  }
  /* what I do: four kinds of work. On a phone each one opens; on a wide screen its projects are listed beside it. */
  var laneOpen = {}, laneWide = null;
  function renderLanes() {
    laneWide = wide();
    $('lanes').innerHTML = LANES.map(function (ln, i) {
      var items = [];
      ALL.forEach(function (w, k) { if (w.lane === ln.id) items.push(k); });
      var on = laneWide || !!laneOpen[ln.id];
      var head = '<span class="lane-n">' + pad(i + 1) + '</span>' +
        '<span class="lane-main"><span class="lane-name">' + L(ln.name) + '</span><span class="lane-line">' + L(ln.line) + '</span></span>' +
        '<span class="lane-tools">' + ln.tools + '</span>';
      return '<li class="lane' + (on ? ' is-open' : '') + '">' + (laneWide
        ? '<div class="lane-b">' + head + '</div>'
        : '<button type="button" class="lane-b" data-lane="' + ln.id + '" aria-expanded="' + on + '" aria-controls="lane-' + ln.id + '">' + head +
          '<span class="lane-go"><b>' + items.length + '</b><span class="sr"> ' + L(items.length === 1 ? T.project1 : T.projects) + '</span><i class="row-plus" aria-hidden="true"></i></span></button>') +
        '<ul class="lane-list" id="lane-' + ln.id + '"' + (on ? '' : ' hidden') + '>' + items.map(function (k) {
          var w = ALL[k];
          return '<li><button type="button" data-open="' + k + '"><span class="lane-i">' + pad(k + 1) + '</span><span class="lane-w">' + nm(w) + '</span><span class="lane-k">' + L(w.kind) + '</span>' +
            (k >= N ? '<span class="lane-p">' + L(T.priv) + '</span>' : '') + '</button></li>';
        }).join('') + '</ul></li>';
    }).join('');
  }
  $('lanes').addEventListener('click', function (e) {
    var op = e.target.closest('[data-open]');
    if (op) { openViewer(+op.dataset.open); return; }
    var b = e.target.closest('button.lane-b');
    if (!b) return;
    var on = !laneOpen[b.dataset.lane], li = b.parentElement;
    laneOpen[b.dataset.lane] = on;
    li.classList.toggle('is-open', on);
    b.setAttribute('aria-expanded', String(on));
    li.querySelector('.lane-list').hidden = !on;
  });
  if ('IntersectionObserver' in W && !reduce) {
    rowIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in'); seen[en.target.dataset.i] = 1; rowIO.unobserve(en.target);
      });
    }, { threshold: 0.12 });
  }
  $('rowsPriv').addEventListener('click', function (e) { var b = e.target.closest('[data-open]'); if (b) openViewer(+b.dataset.open); });

  /* ---------- viewer ---------- */
  var viewer = $('viewer');
  var v = { open: false, i: 0, page: '', dev: 'm', last: null };

  function setHash(id) {
    try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch (e) { /* sandboxed */ }
  }
  /* opening a project adds one step to the browser history, so Back closes it */
  function pushHash(id) {
    try { history.pushState(null, '', '#' + id); v.pushed = true; } catch (e) { v.pushed = false; }
  }
  function openViewer(i, page, fromNav) {
    var w = ALL[i], priv = i >= N, fresh = !v.open;
    if (!v.open) { v.last = D.activeElement; v.dev = wide() ? 'd' : 'm'; }
    v.open = true; v.i = i;
    v.page = priv ? '' : (page && w.pages.some(function (p) { return p[0] === page; }) ? page : w.pages[0][0]);
    viewer.hidden = false;
    /* on a phone the facts open first; they fold away as soon as you scroll the page */
    var info = !priv && !wide();
    viewer.classList.toggle('is-info', info);
    $('vInfo').setAttribute('aria-expanded', String(info));
    D.body.classList.add('is-locked');
    renderViewer();
    if (fresh && fromNav !== true) pushHash(w.id); else setHash(w.id);
    $('vClose').focus();
  }
  function closeViewer(fromNav) {
    if (!v.open) return;
    v.open = false;
    viewer.hidden = true;
    D.body.classList.remove('is-locked');
    if (fromNav === true) v.pushed = false;
    else if (v.pushed) { v.pushed = false; try { history.back(); } catch (e) { setHash(''); } }
    else setHash('');
    if (v.i < N) orbitGo(v.i);
    if (v.last && v.last.focus) v.last.focus({ preventScroll: true });
  }
  function specHtml(w, noProof) {
    var row = function (k, html) { return html ? '<div class="spec-r"><dt>' + L(T[k]) + '</dt><dd>' + html + '</dd></div>' : ''; };
    return '<dl class="spec">' +
      row('lGoal', L(w.goal)) +
      row('lRole', L(w.role)) +
      row('lWhy', w.why ? L(w.why) : '') +
      row('lStack', w.stack ? '<span class="spec-stack">' + w.stack.map(function (s) { return '<i>' + s + '</i>'; }).join('') + '</span>' : '') +
      row('lSkills', w.skills ? w.skills.map(function (s) { return L(s); }).join(' · ') : '') +
      (noProof ? '' : row('lProof', '<ul class="spec-proof">' + w.facts.concat(w.extra || []).map(function (f) { return '<li>' + L(f) + '</li>'; }).join('') + '</ul>')) +
      '</dl>';
  }
  function alertHtml() {
    return '<div class="tg"><div class="tg-h">Server alerts</div>' +
      '<p class="tg-m"><b>\uD83D\uDD34 CRITICAL: Disk almost full: web-01</b>\nServer: web-01 \u00B7 14 Dec 2026, 09:35\n\n\u2022 Used: 91% of 160 GB\n\u2022 Threshold: 85%<small>09:35</small></p>' +
      '<p class="tg-m ok"><b>\u2705 RESOLVED: Disk almost full: web-01</b>\nServer: web-01 \u00B7 14 Dec 2026, 10:10\n\n\u2022 Duration: 35 min<small>10:10</small></p></div>' +
      '<p class="tg-note">' + L(T.alertNote) + '</p>';
  }
  function caseHtml(w) {
    var s = '<div class="c-in' + (w.vis || w.run ? ' has-vis' : '') + '"><header class="c-head"><h2>' + nm(w) + '</h2><p>' + L(w.kind) + '</p></header><div class="c-spec">' + specHtml(w) + '</div>';
    if (w.flow) s += '<section class="flow"><h3 class="c-h">' + L(T.lFlow) + '</h3><ol class="flow-l" style="--n:' + w.flow.length + '">' + w.flow.map(function (f, k) {
      return '<li class="flow-s" style="--i:' + k + '"><span class="flow-n">' + pad(k + 1) + '</span><div><h4>' + L(f.t) + '</h4><p>' + L(f.d) + '</p></div></li>';
    }).join('') + '</ol></section>';
    if (w.screens) s += '<section class="c-shots"><h3 class="c-h">' + L(T.lShots) + '</h3><p class="c-shots-note">' + L(T.shotsNote) + '</p><div class="shots-g">' + w.screens.map(function (x) {
      return '<figure class="is-' + x.dev + '"><a href="img/' + x.f + '" target="_blank" rel="noopener" aria-label="' + L(T.shotsOpen) + ': ' + L(x.cap) + '"><img src="img/' + x.f + '" width="' + x.w + '" height="' + x.h + '" alt="' + L(x.cap) + '" loading="lazy" decoding="async"></a><figcaption>' + L(x.cap) + '</figcaption></figure>';
    }).join('') + '</div></section>';
    s += '<div class="c-side">';
    if (w.vis === 'vm') s += '<section class="c-vis"><h3 class="c-h">' + L(T.lDemo) + '</h3>' + vmHtml() + '</section>';
    if (w.vis === 'alert') s += '<section class="c-vis"><h3 class="c-h">' + L(T.lAlert) + '</h3>' + alertHtml() + '</section>';
    if (w.run) s += '<section class="c-run"><h3 class="c-h">' + L(T.lRun) + '</h3><pre class="run-l">' + w.run.map(function (l) {
      var t = l.replace(/&/g, '&amp;').replace(/</g, '&lt;'), k = /^\$ /.test(l) ? 'r-cmd' : /^==/.test(l) ? 'r-sec' : /^(RESULT|\d+ tests)/.test(l) ? 'r-end' : 'r-ln';
      return '<span class="' + k + '">' + t.replace(/^(\s*)(ok|PASS)\b/, '$1<b>$2</b>') + '</span>';
    }).join('') + '</pre><p class="run-note">' + L(w.runNote) + '</p></section>';
    s += '<section class="c-proof"><h3 class="c-h">' + L(T.lProof) + '</h3><ul class="proof-g">' + w.facts.concat(w.extra || []).map(function (f) { return '<li>' + L(f) + '</li>'; }).join('') + '</ul></section></div>';
    s += '<button type="button" class="c-next"><span class="c-next-l">' + L(T.lNext) + '</span><span class="c-next-n">' + nm(ALL[(v.i + 1) % ALL.length]) + '</span>' + ARROW + '</button>';
    return s + '</div>';
  }
  function paintMore() {
    var m = $('vMore');
    m.classList.toggle('more-below', m.scrollHeight - m.scrollTop - m.clientHeight > 6);
  }
  $('vMore').addEventListener('scroll', paintMore, { passive: true });
  function renderViewer(keepScroll) {
    var w = ALL[v.i], priv = v.i >= N;
    viewer.classList.toggle('is-priv', priv);
    $('vName').textContent = nm(w);
    $('vKind').textContent = L(w.kind);
    var st = $('vSt');
    st.hidden = priv;
    if (!priv) { st.dataset.st = w.st; st.textContent = L(ST[w.st]); }
    $('vDot').dataset.st = priv ? 'priv' : w.st;
    $('vUrl').textContent = priv ? L(w.screens ? T.privUrlShots : T.privUrl) : L(w.url);
    $('vCount').textContent = pad(v.i + 1) + '/' + pad(ALL.length);
    $('vSpec').innerHTML = specHtml(w, priv);
    viewer.style.setProperty('--vt', priv ? LANE_TINT[w.lane] : w.tint);
    if (!keepScroll) $('vMore').scrollTop = 0;
    paintMore();
    $('vNote').hidden = priv;
    $('vOwn').hidden = priv || w.st !== 'concept';
    var live = $('vLive');
    live.hidden = priv || !w.link;
    if (!priv && w.link) live.href = w.link; else live.removeAttribute('href');
    $('vTabs').innerHTML = priv || w.pages.length < 2 ? '' : w.pages.map(function (p) {
      return '<button type="button" role="tab" data-page="' + p[0] + '" aria-selected="' + (p[0] === v.page) + '">' + L(p[1]) + '</button>';
    }).join('');
    $('vDev').hidden = priv;
    $('vScroll').hidden = priv;
    var cs = $('vCase');
    cs.hidden = !priv;
    if (priv) {
      var top = cs.scrollTop;
      vmDown = false;
      cs.innerHTML = caseHtml(w);
      cs.scrollTop = keepScroll ? top : 0;
      $('vPage').innerHTML = '';
      return;
    }
    cs.innerHTML = '';
    D.querySelectorAll('#vDev button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.dev === v.dev)); });
    renderPage(keepScroll);
  }
  function renderPage(keepScroll) {
    var w = WORK[v.i];
    var shot = (W.SHOTS[w.id] || {})[v.page];
    if (!shot) return;
    var list = shot[v.dev], cut = v.dev === 'm' ? shot.mCut : shot.dCut, pw = v.dev === 'm' ? 390 : 1440;
    var label = '';
    w.pages.forEach(function (p) { if (p[0] === v.page) label = L(p[1]); });
    viewer.dataset.dev = v.dev;
    var sc = $('vScroll'), top = sc.scrollTop;
    $('vPage').innerHTML = list.map(function (s, k) {
      return '<img src="img/' + s[0] + '" width="' + pw + '" height="' + s[1] + '" decoding="async" ' +
        (k ? 'loading="lazy" alt=""' : 'alt="' + L(T.capAlt) + w.name + ', ' + label + '"') + '>';
    }).join('');
    $('vEnd').innerHTML = L(cut ? T.endCut : T.endFull) +
      (w.link ? ' <a href="' + w.link + '" target="_blank" rel="noopener" style="color:#111;font-weight:600">' + L(T.openLive) + '</a>' : '');
    sc.scrollTop = keepScroll ? top : 0;
  }
  function step(n) { openViewer((v.i + n + ALL.length) % ALL.length); }
  $('vCase').addEventListener('click', function (e) {
    if (e.target.closest('#vmBtn')) vmToggle();
    else if (e.target.closest('.c-next')) step(1);
  });
  $('vScroll').addEventListener('scroll', function () {
    if (this.scrollTop > 30 && !wide() && viewer.classList.contains('is-info')) { viewer.classList.remove('is-info'); $('vInfo').setAttribute('aria-expanded', 'false'); }
  }, { passive: true });

  $('vClose').addEventListener('click', closeViewer);
  $('vPrev').addEventListener('click', function () { step(-1); });
  $('vNext').addEventListener('click', function () { step(1); });
  $('vInfo').addEventListener('click', function () {
    var on = viewer.classList.toggle('is-info');
    this.setAttribute('aria-expanded', String(on));
  });
  $('vTabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-page]');
    if (!b) return;
    v.page = b.dataset.page;
    D.querySelectorAll('#vTabs button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
    renderPage();
  });
  $('vDev').addEventListener('click', function (e) {
    var b = e.target.closest('[data-dev]');
    if (!b) return;
    v.dev = b.dataset.dev;
    D.querySelectorAll('#vDev button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    renderPage();
  });
  D.addEventListener('keydown', function (e) {
    if (!v.open || menuOpen) return;
    if (e.key === 'Escape') { closeViewer(); return; }
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); return; }
    if (e.key === 'Tab') {
      var f = Array.prototype.filter.call(viewer.querySelectorAll('button,a[href],[tabindex="0"]'), function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && D.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && D.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  function route() {
    var id = (location.hash || '').slice(1), hit = -1;
    ALL.forEach(function (w, i) { if (w.id === id) hit = i; });
    if (hit > -1) { if (!v.open || v.i !== hit) openViewer(hit, null, true); }
    else if (v.open) closeViewer(true);
  }
  W.addEventListener('hashchange', route);
  W.addEventListener('popstate', route);

  /* ---------- contact ---------- */
  var WA = 'https://wa.me/601156431284';
  var fab = $('fab');
  var shoutO = $('shoutO');
  function renderMsg() {
    var pick = D.querySelector('input[name="topic"]:checked');
    var msg = L(T.msgBase) + L(T.msg[pick ? pick.value : 'none']);
    $('askMsg').textContent = msg;
    $('waLink').href = WA + '?text=' + encodeURIComponent(msg);
    var hi = WA + '?text=' + encodeURIComponent(L(T.msgBase));
    $('barWa').href = hi; fab.href = hi;
  }
  /* the floating button shows once the first screen is behind you, and steps aside where the big WhatsApp button is */
  function paintFab() {
    var r = $('waLink').getBoundingClientRect();
    var on = W.scrollY > 80 && !(r.top < W.innerHeight && r.bottom > 0);
    fab.classList.toggle('is-on', on);
  }
  $('ask').addEventListener('change', renderMsg);
  function shoutFill() {
    var r = shoutO.getBoundingClientRect(), vh = W.innerHeight;
    var p = reduce ? 1 : clamp((vh * 0.92 - r.top) / (vh * 0.5), 0, 1);
    shoutO.style.setProperty('--fillp', (p * 100).toFixed(1) + '%');
  }

  /* ---------- language ---------- */
  function applyLang() {
    root.lang = lang === 'ms' ? 'ms' : 'en';
    D.querySelectorAll('[data-ms]').forEach(function (el) {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = lang === 'ms' ? el.dataset.ms : el.dataset.en;
    });
    D.querySelectorAll('[data-ms-label]').forEach(function (el) {
      if (el.dataset.enLabel === undefined) el.dataset.enLabel = el.getAttribute('aria-label');
      el.setAttribute('aria-label', lang === 'ms' ? el.dataset.msLabel : el.dataset.enLabel);
    });
    D.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    shoutO.dataset.fill = shoutO.textContent;
    paintTheme(); renderCap(false); buildTicker(); renderLanes(); renderRows(); renderMsg(); paintBar(false);
    if (rl.act > -1) setReel(rl.act, false);
    if (v.open) renderViewer(true);
  }
  D.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.dataset.lang; store.set('hz3-lang', lang); applyLang(); });
  });

  /* ---------- where am I: bar label, nav, progress line, menu, background colour ---------- */
  var SECS = [['top', hero], ['do', $('do')], ['work', reel], ['more', $('more')], ['how', $('how')], ['contact', $('contact')]];
  var SEC_TINT = { do: '#5FB3A1', more: '#6C7BFF', how: '#F0A030', contact: '#25D366' };
  var sec = 'top', menu = $('menu'), menuBtn = $('menuBtn'), menuOpen = false, bgEl = $('bg'), progEl = $('prog');
  var tintNow = '';
  function paintTint() {
    var t = sec === 'top' ? WORK[o.front].tint : sec === 'work' ? WORK[Math.max(0, rl.act)].tint : SEC_TINT[sec];
    if (t === tintNow) return;
    tintNow = t;
    /* write the new colour on the hidden layer, then cross-fade to it */
    [$('bg'), view].forEach(function (host) {
      var ls = host.querySelectorAll('.tl'), next = ls[0].classList.contains('on') ? '1' : '0';
      Array.prototype.forEach.call(ls, function (l) {
        if (l.dataset.l === next) l.style.setProperty('--tint', t);
        l.classList.toggle('on', l.dataset.l === next);
      });
    });
    if (sec === 'top') scene.style.setProperty('--tint', t);
  }
  function paintBar(swap) {
    var lab = $('barLabel');
    /* the full line needs a wide bar; a small laptop gets the short one */
    var txt = sec === 'top' ? (W.innerWidth >= 1200 ? L(T.who) : W.innerWidth >= 1024 ? 'Freelance, Subang Jaya' : 'Menu') : sec === 'work' ? L(T.sWork) + ' ' + pad(Math.max(0, rl.act) + 1) + '/' + pad(N) : L(T['s_' + sec]);
    if (lab.textContent !== txt) {
      lab.textContent = txt;
      if (swap) rise([lab], 400);
    }
    D.querySelectorAll('[data-sec]').forEach(function (a) {
      if (a.dataset.sec === sec) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function setSection() {
    var y = barH() + W.innerHeight * 0.4, cur = 'top';
    SECS.forEach(function (s) { if (s[1].getBoundingClientRect().top <= y) cur = s[0]; });
    if (cur !== sec) { sec = cur; paintBar(true); paintTint(); }
  }
  function setMenu(on) {
    menuOpen = on;
    menu.hidden = !on;
    menuBtn.setAttribute('aria-expanded', String(on));
    D.body.classList.toggle('is-locked', on || v.open);
    if (on) $('menuClose').focus(); else menuBtn.focus({ preventScroll: true });
  }
  menuBtn.addEventListener('click', function () { setMenu(true); });
  $('menuClose').addEventListener('click', function () { setMenu(false); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  D.addEventListener('keydown', function (e) {
    if (!menuOpen) return;
    if (e.key === 'Escape') { setMenu(false); return; }
    if (e.key === 'Tab') {
      var f = menu.querySelectorAll('button,a[href]'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && D.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && D.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* how it goes: the line draws as you scroll, each step lights up when the line reaches it */
  var stepsWrap = $('stepsWrap'), stepEls = Array.prototype.slice.call(stepsWrap.querySelectorAll('.step'));
  function howScroll() {
    var r = stepsWrap.getBoundingClientRect(), vh = W.innerHeight, big = wide();
    var p = reduce ? 1 : big ? clamp((vh * 0.85 - r.top) / (vh * 0.5), 0, 1) : clamp((vh * 0.72 - r.top) / r.height, 0, 1);
    stepsWrap.style.setProperty('--p', p.toFixed(3));
    stepEls.forEach(function (s, i) { s.classList.toggle('on', big ? p >= i / 4 + 0.03 : p * r.height >= s.offsetTop + 6); });
  }
  var heads = D.querySelectorAll('.sec-h');
  if ('IntersectionObserver' in W && !reduce) {
    var headIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); headIO.unobserve(en.target); } });
    }, { threshold: 0.3 });
    heads.forEach(function (h) { headIO.observe(h); });
  } else heads.forEach(function (h) { h.classList.add('in'); });

  /* ---------- scroll, resize, frame loop ---------- */
  var vis = { hero: true, ticker: true, reel: true }, lastY = W.scrollY;
  if ('IntersectionObserver' in W) {
    var visIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) { vis[en.target.dataset.vis] = en.isIntersecting; });
    }, { rootMargin: '120px' });
    [[hero, 'hero'], [$('ribbons'), 'ticker'], [reel, 'reel']].forEach(function (p) { p[0].dataset.vis = p[1]; visIO.observe(p[0]); });
  }
  function onScroll() {
    var y = W.scrollY;
    tkPush = clamp(tkPush + (y - lastY) * 7, -1500, 1500);
    lastY = y;
    o.hs = clamp(y / (hero.offsetHeight * 0.9), 0, 1);
    reelScroll();
    shoutFill();
    paintFab();
    setSection();
    howScroll();
    var max = root.scrollHeight - W.innerHeight;
    progEl.style.transform = 'scaleX(' + (max > 0 ? clamp(y / max, 0, 1) : 0).toFixed(4) + ')';
    bgEl.style.opacity = clamp((o.hs - 0.25) / 0.5, 0, 1).toFixed(3);
    lastScroll = W.performance.now();
  }
  W.addEventListener('scroll', onScroll, { passive: true });
  function onResize() {
    orbitLayout(); reelMeasure(); measureTickers(); paintBar(false); onScroll();
    if (laneWide !== wide()) renderLanes();
    if (v.open && !wide() && v.dev !== 'm') { v.dev = 'm'; renderViewer(); }
    if (v.open) paintMore();
  }
  W.addEventListener('resize', onResize);

  var lastT = 0;
  function frame(now) {
    var dt = Math.min(0.05, (now - lastT) / 1000) || 0.016;
    lastT = now;
    if (!v.open && !menuOpen) {
      if (vis.hero) orbitTick(now, dt);
      if (vis.ticker) tickerTick(dt);
      if (vis.reel) reelTick(dt, now);
    }
    W.requestAnimationFrame(frame);
  }

  /* ---------- go ---------- */
  setFront(0, true);
  applyLang();
  onResize();
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(onResize);
  W.addEventListener('load', onResize);
  route();
  W.requestAnimationFrame(frame);
})();
