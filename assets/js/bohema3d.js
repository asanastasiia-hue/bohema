/* Bohema 3D: chessboard with lipsticks + leopard dice. Requires window.THREE (r160). */
(function () {
  var THREE = window.THREE;
  if (!THREE) return;

  function roomEnv(bright) {
    var scene = new THREE.Scene();
    var g = new THREE.BoxGeometry();
    g.deleteAttribute('uv');
    var roomMat = new THREE.MeshStandardMaterial({ side: THREE.BackSide, color: bright ? 0x7a5a50 : 0x3a2622 });
    var boxMat = new THREE.MeshStandardMaterial({ color: 0x2a1a18 });
    var main = new THREE.PointLight(0xffffff, 900, 28, 2);
    main.position.set(0.418, 16.199, 0.3); scene.add(main);
    var room = new THREE.Mesh(g, roomMat); room.position.set(-0.757, 13.219, 0.717); room.scale.set(31.713, 28.305, 28.591); scene.add(room);
    [[-10.906, 2.009, 1.846, -0.195, 2.328, 7.905, 4.651], [-5.607, -0.754, -0.758, 0.994, 1.97, 1.534, 3.955], [6.167, 0.857, 7.803, 0.561, 3.927, 6.285, 3.687], [-2.017, 0.018, 6.124, 0.333, 2.002, 4.566, 2.064], [2.291, -0.756, -2.621, -0.286, 1.546, 1.552, 1.496], [-2.193, -0.369, -5.547, 0.516, 3.875, 3.487, 2.986]].forEach(function (b) {
      var m = new THREE.Mesh(g, boxMat); m.position.set(b[0], b[1], b[2]); m.rotation.set(0, b[3], 0); m.scale.set(b[4], b[5], b[6]); scene.add(m);
    });
    function area(i, p, s, col) { var mm = new THREE.MeshBasicMaterial({ color: col || 0xffffff }); mm.color.multiplyScalar(i); var m = new THREE.Mesh(g, mm); m.position.set(p[0], p[1], p[2]); m.scale.set(s[0], s[1], s[2]); scene.add(m); }
    area(50, [-16.116, 14.37, 8.208], [0.1, 2.428, 2.739], 0xffe2c0);
    area(50, [-16.109, 18.021, -8.207], [0.1, 2.425, 2.751]);
    area(17, [14.904, 12.198, -1.832], [0.15, 4.265, 6.331], 0xffd7b0);
    area(60, [-0.462, 8.89, 14.52], [4.38, 5.441, 0.088]); area(80, [9, 6, 10], [0.1, 6, 0.6], 0xfff0dc); area(80, [-9, 6, 10], [0.1, 6, 0.6], 0xfff0dc);
    area(20, [3.235, 11.486, -12.541], [2.5, 2.0, 0.1]);
    area(100, [0, 20, 0], [1, 0.1, 1]);
    return scene;
  }

  var _tn = null;
  function getUv(faceDir, normal, uvAxis, projAxis, radius, side) {
    var tot = 2 * Math.PI * radius / 4, center = Math.max(side - 2 * radius, 0), halfArc = Math.PI / 4;
    _tn.copy(normal); _tn[projAxis] = 0; _tn.normalize();
    var arcUv = 0.5 * tot / (tot + center);
    var arcAng = 1.0 - (_tn.angleTo(faceDir) / halfArc);
    if (Math.sign(_tn[uvAxis]) === 1) return arcAng * arcUv;
    var lenUv = center / (tot + center);
    return lenUv + arcUv + arcUv * (1.0 - arcAng);
  }
  function roundedBox(w, h, d, segs, r) {
    _tn = _tn || new THREE.Vector3();
    segs = segs * 2 + 1;
    r = Math.min(w / 2, h / 2, d / 2, r);
    var geo = new THREE.BoxGeometry(1, 1, 1, segs, segs, segs);
    var groups = geo.groups.slice();
    var ni = geo.toNonIndexed();
    var pos = ni.attributes.position.array, nor = ni.attributes.normal.array, uvs = ni.attributes.uv.array;
    var p = new THREE.Vector3(), n = new THREE.Vector3(), fd = new THREE.Vector3();
    var box = new THREE.Vector3(w, h, d).divideScalar(2).subScalar(r);
    var half = 0.5 / segs, faceTris = pos.length / 6;
    for (var i = 0, j = 0; i < pos.length; i += 3, j += 2) {
      p.fromArray(pos, i); n.copy(p);
      n.x -= Math.sign(n.x) * half; n.y -= Math.sign(n.y) * half; n.z -= Math.sign(n.z) * half; n.normalize();
      pos[i] = box.x * Math.sign(p.x) + n.x * r; pos[i + 1] = box.y * Math.sign(p.y) + n.y * r; pos[i + 2] = box.z * Math.sign(p.z) + n.z * r;
      nor[i] = n.x; nor[i + 1] = n.y; nor[i + 2] = n.z;
      var side = Math.floor(i / faceTris);
      if (side === 0) { fd.set(1, 0, 0); uvs[j] = getUv(fd, n, 'z', 'y', r, d); uvs[j + 1] = 1 - getUv(fd, n, 'y', 'z', r, h); }
      else if (side === 1) { fd.set(-1, 0, 0); uvs[j] = 1 - getUv(fd, n, 'z', 'y', r, d); uvs[j + 1] = 1 - getUv(fd, n, 'y', 'z', r, h); }
      else if (side === 2) { fd.set(0, 1, 0); uvs[j] = 1 - getUv(fd, n, 'x', 'z', r, w); uvs[j + 1] = getUv(fd, n, 'z', 'x', r, d); }
      else if (side === 3) { fd.set(0, -1, 0); uvs[j] = 1 - getUv(fd, n, 'x', 'z', r, w); uvs[j + 1] = 1 - getUv(fd, n, 'z', 'x', r, d); }
      else if (side === 4) { fd.set(0, 0, 1); uvs[j] = 1 - getUv(fd, n, 'x', 'y', r, w); uvs[j + 1] = 1 - getUv(fd, n, 'y', 'x', r, h); }
      else { fd.set(0, 0, -1); uvs[j] = getUv(fd, n, 'x', 'y', r, w); uvs[j + 1] = 1 - getUv(fd, n, 'y', 'x', r, h); }
    }
    ni.groups = groups;
    return ni;
  }

  function setup(canvas, fov) {
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    var scene = new THREE.Scene();
    var pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(roomEnv(), 0.04).texture;
    var camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
    function size() {
      var w = canvas.clientWidth || 300, h = canvas.clientHeight || 300;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }
    size();
    var ro = window.ResizeObserver ? new ResizeObserver(size) : null;
    if (ro) ro.observe(canvas);
    var visible = true;
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }) : null;
    if (io) io.observe(canvas);
    var tick = null, raf = 0, alive = true;
    function loop(t) { if (!alive) return; raf = requestAnimationFrame(loop); if (!visible) return; if (tick) tick(t / 1000); renderer.render(scene, camera); }
    raf = requestAnimationFrame(loop);
    return {
      renderer: renderer, scene: scene, camera: camera,
      onTick: function (f) { tick = f; },
      dispose: function () { alive = false; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); renderer.dispose(); }
    };
  }

  function loadImg(url, cb) { var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { cb(im); }; im.onerror = function () { cb(null); }; im.src = url; }

  function furTexture(img, repeat) {
    var t = new THREE.Texture(img);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]); t.needsUpdate = true; return t;
  }

  var GOLD = function () { return new THREE.MeshPhysicalMaterial({ color: 0xffdc8c, metalness: 1, roughness: 0.14, clearcoat: 0.4 }); };

  /* ---------- lipstick ---------- */
  function bulletGeo(r, h, slant) {
    // classic bullet: straight body, clean slanted face with a softly rounded rim
    var g = new THREE.CylinderGeometry(r, r, h, 72, 24, false);
    var p = g.attributes.position, bev = 0.09 * h, k = 0.07;
    for (var i = 0; i < p.count; i++) {
      var x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      var top = h / 2 - ((x + r) / (2 * r)) * slant;
      var ny = -h / 2 + (y + h / 2) / h * (top + h / 2);
      var d = top - ny, rad = Math.sqrt(x * x + z * z);
      if (d < bev && rad > r * 0.5) {
        var f = 1 - k * Math.pow(1 - d / bev, 2);
        p.setX(i, x * f); p.setZ(i, z * f); ny -= 0.25 * k * r * Math.pow(1 - d / bev, 2);
      }
      p.setY(i, ny);
    }
    g.computeVertexNormals(); return g;
  }
  var CHROME = function () { return new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.05, envMapIntensity: 2.2 }); };
  var BLACK = function () { return new THREE.MeshPhysicalMaterial({ color: 0x08080a, metalness: 0.2, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.03 }); };
  function cyl(r, h, mat, y) { var m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 72), mat); m.position.y = y + h / 2; return m; }
  function box(w, h, mat, y, rad) { var m = new THREE.Mesh(roundedBox(w, h, w, 3, rad || 0.05), mat); m.position.y = y + h / 2; return m; }
  function ring(r, tube, mat, y) { var m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 16, 72), mat); m.rotation.x = Math.PI / 2; m.position.y = y; return m; }

  function lipstick(spec, fur) {
    var grp = new THREE.Group(), y = 0, R = 0.4, sleeveR, sleeveMat = GOLD(), sleeveH = 0.55;
    var t = spec.type;
    if (t === 'square-gold') {           // square gold case, gold square collar
      grp.add(box(0.8, 1.25, GOLD(), 0, 0.04)); y = 1.25;
      grp.add(box(0.84, 0.06, GOLD(), y - 0.03, 0.02));
      sleeveR = 0.27; sleeveH = 0.5;
    } else if (t === 'chrome-rings') {   // black lacquer base, chrome body with stacked rings
      grp.add(cyl(0.4, 0.55, BLACK(), 0)); y = 0.55;
      grp.add(cyl(0.405, 0.06, CHROME(), y)); y += 0.06;
      grp.add(cyl(0.39, 0.75, CHROME(), y));
      for (var k = 0; k < 4; k++) grp.add(ring(0.392, 0.018, CHROME(), y + 0.12 + k * 0.17));
      y += 0.75; sleeveR = 0.31; sleeveMat = CHROME(); sleeveH = 0.5;
      grp.add(ring(0.315, 0.02, CHROME(), y + 0.05));
    } else if (t === 'chrome-glass') {   // chrome tube with a rose glass window
      grp.add(cyl(0.36, 0.35, CHROME(), 0)); y = 0.35;
      grp.add(cyl(0.355, 0.6, new THREE.MeshPhysicalMaterial({ color: 0xd9a3a4, roughness: 0.08, transmission: 0.55, thickness: 0.4, ior: 1.5, clearcoat: 1, clearcoatRoughness: 0.02 }), y));
      grp.add(cyl(0.22, 0.6, new THREE.MeshPhysicalMaterial({ color: 0x9c5560, roughness: 0.4 }), y));
      y += 0.6; grp.add(cyl(0.36, 0.45, CHROME(), y)); y += 0.45;
      sleeveR = 0.3; sleeveMat = CHROME(); sleeveH = 0.4;
    } else if (t === 'couture') {        // square gold base, round gold barrel
      grp.add(box(0.74, 0.9, GOLD(), 0, 0.03)); y = 0.9;
      grp.add(cyl(0.34, 0.12, GOLD(), y)); y += 0.12;
      sleeveR = 0.31; sleeveH = 0.62;
    } else if (t === 'leo') {
      var lm = new THREE.MeshPhysicalMaterial({ map: fur ? furTexture(fur, [1.2, 0.6]) : null, color: fur ? 0xffffff : 0xc9965a, roughness: 0.7, clearcoat: 0.7, clearcoatRoughness: 0.15 });
      grp.add(cyl(0.4, 0.08, GOLD(), 0)); grp.add(cyl(0.4, 1.1, lm, 0.08)); y = 1.18;
      grp.add(cyl(0.405, 0.1, GOLD(), y)); y += 0.1; sleeveR = 0.31;
    } else {                              // black lacquer with gold bands
      grp.add(cyl(0.38, 0.07, GOLD(), 0)); grp.add(cyl(0.38, 1.15, BLACK(), 0.07)); y = 1.22;
      grp.add(cyl(0.385, 0.08, GOLD(), y)); y += 0.08; sleeveR = 0.3;
    }
    grp.add(cyl(sleeveR, sleeveH, sleeveMat, y)); y += sleeveH;
    grp.add(ring(sleeveR, 0.012, sleeveMat, y));
    var bR = sleeveR - 0.035, bH = spec.bh || 0.8;
    var bullet = new THREE.Mesh(bulletGeo(bR, bH, bR * 1.5), new THREE.MeshPhysicalMaterial({ color: spec.bullet, roughness: spec.matte ? 0.62 : 0.34, clearcoat: spec.matte ? 0.05 : 0.45, clearcoatRoughness: 0.25, sheen: spec.matte ? 0.4 : 0, sheenColor: new THREE.Color(0xffc0c0) }));
    bullet.position.y = y - 0.08 + bH / 2; bullet.rotation.y = spec.turn || 0; grp.add(bullet);
    grp.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    return grp;
  }

  function board(canvas, opts) {
    opts = opts || {};
    var S = setup(canvas, 30);
    var scene = S.scene, cam = S.camera;
    cam.position.set(0, 8.6, 12.6); cam.lookAt(0, 0.5, 0.2);
    var key = new THREE.DirectionalLight(0xffe7c8, 1.6);
    key.position.set(-4, 9, 5); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -5; key.shadow.camera.right = 5; key.shadow.camera.top = 5; key.shadow.camera.bottom = -5; key.shadow.radius = 4; key.shadow.bias = -0.0005;
    scene.add(key);
    var rim = new THREE.SpotLight(0xffc89a, 30, 30, 0.6, 0.6); rim.position.set(5, 6, -5); scene.add(rim);

    var T = 1.5, N = 4, half = T * N / 2;
    var mirror = new THREE.MeshPhysicalMaterial({ color: 0xf6e4c8, metalness: 0.9, roughness: 0.2 });
    var lacquer = new THREE.MeshPhysicalMaterial({ color: 0x3a0610, metalness: 0, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03 });
    var tileGeo = new THREE.BoxGeometry(T - 0.02, 0.12, T - 0.02);
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var m = new THREE.Mesh(tileGeo, (r + c) % 2 === 0 ? mirror : lacquer);
      m.position.set(-half + T / 2 + c * T, 0.06, -half + T / 2 + r * T); m.receiveShadow = true; scene.add(m);
    }
    var base = new THREE.Mesh(roundedBox(T * N + 1.1, 0.35, T * N + 1.1, 3, 0.08), new THREE.MeshPhysicalMaterial({ color: 0x3b2112, roughness: 0.35, clearcoat: 0.8 }));
    base.position.y = -0.12; base.receiveShadow = true; scene.add(base);
    var fw = 0.36, fh = 0.26, L = T * N + fw * 2;
    [[0, -half - fw / 2, L, fw], [0, half + fw / 2, L, fw], [-half - fw / 2, 0, fw, T * N], [half + fw / 2, 0, fw, T * N]].forEach(function (f) {
      var fr = new THREE.Mesh(roundedBox(f[2], fh, f[3], 2, 0.07), GOLD());
      fr.position.set(f[0], fh / 2, f[1]); fr.castShadow = true; fr.receiveShadow = true; scene.add(fr);
    });

    var specs = [
      { type: 'square-gold', bullet: 0x8c0612 },
      { type: 'chrome-rings', bullet: 0x6e0a14, matte: true },
      { type: 'chrome-glass', bullet: 0x5a1a16 },
      { type: 'leo', bullet: 0x5a0a18 },
      { type: 'couture', bullet: 0x9a0a10, matte: true },
      { type: 'black', bullet: 0x8a3a40 }
    ];
    var cells = [[0, 1], [0, 3], [1, 0], [1, 2], [2, 1], [3, 2]];
    var pieces = [];
    var sc = 1.02;
    var build = function (fur) {
      specs.forEach(function (sp, i) {
        var l = lipstick(sp, fur); l.scale.setScalar(sc);
        var rc = cells[i];
        l.position.set(-half + T / 2 + rc[1] * T, 0.12, -half + T / 2 + rc[0] * T);
        l.rotation.y = -Math.PI / 2 + [0.35, -0.25, 0.5, -0.45, 0.2, -0.6][i];
        l.userData = { baseY: 0.12, lift: 0, target: 0, baseRot: l.rotation.y };
        scene.add(l); pieces.push(l);
      });
    };
    if (opts.fur) loadImg(opts.fur, build); else build(null);

    var halo = new THREE.PointLight(0xffd59a, 0, 3.5, 2); scene.add(halo);
    var active = -1, t0 = 0;
    S.onTick(function (t) {
      pieces.forEach(function (p, i) {
        var u = p.userData; u.target = i === active ? 1 : 0;
        u.lift += (u.target - u.lift) * 0.08;
        p.position.y = u.baseY + u.lift * 0.75;
        p.rotation.y = u.baseRot + (i === active ? (t - t0) * 0.9 : 0) * u.lift;
        if (i === active) { halo.position.set(p.position.x, p.position.y + 1.2, p.position.z + 0.4); halo.intensity = 6 * u.lift; }
      });
      scene.rotation.y = Math.sin(t * 0.25) * 0.05;
    });
    return {
      highlight: function (k) { active = k - 1; t0 = performance.now() / 1000; },
      dispose: S.dispose
    };
  }

  /* ---------- dice ---------- */
  var PIPS = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.27, .27], [.5, .5], [.73, .73]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.27, .25], [.73, .25], [.27, .5], [.73, .5], [.27, .75], [.73, .75]] };
  function heart(ctx, x, y, s) {
    ctx.beginPath(); ctx.moveTo(x, y + s * 0.35);
    ctx.bezierCurveTo(x - s * 0.05, y + s * 0.3, x - s * 0.5, y + s * 0.05, x - s * 0.5, y - s * 0.18);
    ctx.bezierCurveTo(x - s * 0.5, y - s * 0.42, x - s * 0.18, y - s * 0.5, x, y - s * 0.26);
    ctx.bezierCurveTo(x + s * 0.18, y - s * 0.5, x + s * 0.5, y - s * 0.42, x + s * 0.5, y - s * 0.18);
    ctx.bezierCurveTo(x + s * 0.5, y + s * 0.05, x + s * 0.05, y + s * 0.3, x, y + s * 0.35);
    ctx.closePath();
  }
  function faceTex(v, fur, renderer) {
    var c = document.createElement('canvas'); c.width = c.height = 512;
    var x = c.getContext('2d');
    if (fur) { var tc = document.createElement('canvas'); tc.width = 640; tc.height = Math.round(360 * fur.height / fur.width); tc.getContext('2d').drawImage(fur, 0, 0, tc.width, tc.height); x.fillStyle = x.createPattern(tc, 'repeat'); x.fillRect(0, 0, 512, 512); }
    else { x.fillStyle = '#c9965a'; x.fillRect(0, 0, 512, 512); }
    var g = x.createRadialGradient(256, 256, 120, 256, 256, 360); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,20,5,.35)'); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    PIPS[v].forEach(function (p) {
      var s = v === 1 ? 150 : 96;
      x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 10; x.shadowOffsetY = 4;
      heart(x, p[0] * 512, p[1] * 512, s); x.fillStyle = '#8e1b2f'; x.fill(); x.restore();
      heart(x, p[0] * 512, p[1] * 512, s); x.lineWidth = 7; x.strokeStyle = '#e6cd8e'; x.stroke();
      var hg = x.createLinearGradient(p[0] * 512 - s / 2, p[1] * 512 - s / 2, p[0] * 512 + s / 2, p[1] * 512 + s / 2);
      hg.addColorStop(0, 'rgba(255,255,255,.35)'); hg.addColorStop(0.5, 'rgba(255,255,255,0)'); heart(x, p[0] * 512, p[1] * 512, s * 0.8); x.fillStyle = hg; x.fill();
    });
    var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
  }
  // box material order: +x, -x, +y, -y, +z, -z
  var VALS = [3, 4, 1, 6, 2, 5];
  var NORMALS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  function restQuat(v, yaw) {
    var idx = VALS.indexOf(v);
    var n = new THREE.Vector3().fromArray(NORMALS[idx]);
    var q = new THREE.Quaternion().setFromUnitVectors(n, new THREE.Vector3(0, 1, 0));
    var qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    return qy.multiply(q);
  }
  function dice(canvas, opts) {
    opts = opts || {};
    var S = setup(canvas, 28);
    var scene = S.scene, cam = S.camera;
    cam.position.set(2.3, 2.6, 3.1); cam.lookAt(0, 0.05, 0);
    var key = new THREE.DirectionalLight(0xffe7c8, 1.6); key.position.set(-2, 5, 3); scene.add(key);
    var mesh = null, value = 1, start = null, from = null, to = restQuat(1, 0.6), dur = 1.5;
    var spinAxis = new THREE.Vector3(1, 0.4, 0.2).normalize();
    loadImg(opts.fur, function (fur) {
      var mats = VALS.map(function (v) { return new THREE.MeshPhysicalMaterial({ map: faceTex(v, fur, S.renderer), roughness: 0.55, clearcoat: 1, clearcoatRoughness: 0.12 }); });
      mesh = new THREE.Mesh(roundedBox(1.4, 1.4, 1.4, 4, 0.2), mats);
      mesh.quaternion.copy(to); scene.add(mesh);
      // gold edge glints via thin outline
    });
    S.onTick(function (t) {
      if (!mesh) return;
      if (start === null) { mesh.position.y = Math.sin(t * 1.6) * 0.04; return; }
      var k = Math.min(1, (performance.now() / 1000 - start) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      var spin = new THREE.Quaternion().setFromAxisAngle(spinAxis, (1 - e) * Math.PI * 6);
      mesh.quaternion.copy(from).slerp(to, e).premultiply(spin);
      mesh.position.y = Math.abs(Math.sin(e * Math.PI * 3)) * (1 - e) * 0.8;
      if (k >= 1) { start = null; mesh.quaternion.copy(to); mesh.position.y = 0; }
    });
    return {
      roll: function (v) { if (!mesh) return; value = v; from = mesh.quaternion.clone(); to = restQuat(v, 0.4 + Math.random() * 0.4); start = performance.now() / 1000; spinAxis = new THREE.Vector3(Math.random() - 0.5, Math.random(), Math.random() - 0.5).normalize(); },
      dispose: S.dispose
    };
  }


  /* ---------- hero: one big luxury lipstick, driven by scroll progress ---------- */
  function dustTex() {
    var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d');
    var gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(0.25, 'rgba(255,215,140,.8)'); gr.addColorStop(1, 'rgba(255,200,120,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function hero(canvas, opts) {
    opts = opts || {};
    var S = setup(canvas, 28), scene = S.scene, cam = S.camera;
    S.renderer.toneMappingExposure = 1.2; var pm2 = new THREE.PMREMGenerator(S.renderer); scene.environment = pm2.fromScene(roomEnv(true), 0.04).texture;
    var key = new THREE.DirectionalLight(0xffe2c0, 2.4); key.position.set(-3, 5, 4); scene.add(key);
    var rim = new THREE.SpotLight(0xff9a7a, 60, 30, 0.5, 0.7); rim.position.set(4, 3, -4); scene.add(rim);
    var top = new THREE.PointLight(0xffd9a0, 18, 12, 2); top.position.set(0, 5, 2); scene.add(top);

    var L = new THREE.Group(); scene.add(L);
    var R = 0.56, gold = GOLD(); gold.envMapIntensity = 1.7; gold.color.set(0xffe19a); gold.roughness = 0.12;
    var leoMat = new THREE.MeshPhysicalMaterial({ color: 0xc9965a, roughness: 0.6, clearcoat: 0.8, clearcoatRoughness: 0.12 });
    function add(m, y) { m.position.y = y; L.add(m); return m; }
    add(new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.16, 96), gold), 0.08);
    add(new THREE.Mesh(new THREE.CylinderGeometry(R * 0.995, R * 0.995, 1.5, 96, 1, true), leoMat), 0.16 + 0.75);
    add(new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.5, 96), gold), 1.66 + 0.25);
    [0.16, 1.66].forEach(function (y) { var t = new THREE.Mesh(new THREE.TorusGeometry(R, 0.022, 16, 96), gold); t.rotation.x = Math.PI / 2; add(t, y); });
    var t2 = new THREE.Mesh(new THREE.TorusGeometry(R, 0.02, 16, 96), gold); t2.rotation.x = Math.PI / 2; add(t2, 2.16);
    // inner sleeve that rises with the bullet
    var inner = new THREE.Group(); inner.position.y = 2.16; L.add(inner);
    var sR = R * 0.8;
    var sleeve = new THREE.Mesh(new THREE.CylinderGeometry(sR, sR, 0.7, 96), gold); sleeve.position.y = 0.35 - 0.7; inner.add(sleeve);
    var bR = sR - 0.05, bH = 1.05;
    var bullet = new THREE.Mesh(bulletGeo(bR, bH, bR * 1.5), new THREE.MeshPhysicalMaterial({ color: 0x5e0310, roughness: 0.36, clearcoat: 0.5, clearcoatRoughness: 0.22, envMapIntensity: 0.6 }));
    bullet.position.y = -bH / 2 - 0.03; bullet.rotation.y = -Math.PI / 2; inner.add(bullet);
    // cap
    var cap = new THREE.Group(); L.add(cap); var capMat = gold.clone(); capMat.transparent = true;
    var capBody = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.02, R * 1.02, 1.55, 96), capMat); cap.add(capBody);
    var capTop = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.9, R * 1.02, 0.08, 96), capMat); capTop.position.y = 0.815; cap.add(capTop);
    var capRing = new THREE.Mesh(new THREE.TorusGeometry(R * 1.02, 0.025, 16, 96), capMat); capRing.rotation.x = Math.PI / 2; capRing.position.y = -0.4; cap.add(capRing);
    if (opts.fur) loadImg(opts.fur, function (img) { if (!img) return; leoMat.map = furTexture(img, [3, 2.4]); leoMat.map.wrapS = leoMat.map.wrapT = THREE.RepeatWrapping; leoMat.color.set(0xffffff); leoMat.needsUpdate = true; });

    // gold dust
    var N = 420, pos = new Float32Array(N * 3), spd = new Float32Array(N);
    for (var i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 9; pos[i * 3 + 1] = Math.random() * 7 - 1.5; pos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 0.5; spd[i] = 0.05 + Math.random() * 0.15; }
    var pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.06, map: dustTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 }));
    scene.add(dust);

    var progress = 0, cur = 0, mx = 0, my = 0, cmx = 0, cmy = 0;
    var ease = function (x) { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    S.onTick(function (t) {
      cur += (progress - cur) * (opts.instant ? 1 : 0.08); cmx += (mx - cmx) * 0.05; cmy += (my - cmy) * 0.05;
      var cw = Math.max(1, canvas.clientWidth), ch = Math.max(1, canvas.clientHeight), asp = cw / ch, narrow = asp < 0.8;
      var a1 = ease(cur / 0.16), a2 = ease((cur - 0.13) / 0.17), b = ease((cur - 0.3) / 0.3), c = ease((cur - 0.62) / 0.38), sh = ease((cur - 0.18) / 0.14);
      // framing: keep the whole lipstick in view with a margin on any screen
      var tanH = Math.tan(cam.fov * Math.PI / 360);
      var hh = narrow ? Math.max(2.6, 1.35 / asp) : Math.max(2.2, 1.5 / asp);
      // no zoom-in at the end: keep the whole lipstick in frame
      var dist = hh / tanH, hw = hh * asp;
      // lipstick body
      L.rotation.y = t * 0.25 + cur * Math.PI * 1.2 + cmx * 0.3;
      L.rotation.z = 0.1 - 0.1 * b + Math.sin(t * 0.6) * 0.015;
      L.rotation.x = cmy * 0.08;
      L.position.y = -1.6 + Math.sin(t * 0.9) * 0.04;
      L.position.x = narrow ? 0 : hw * 0.3 * sh;
      // cap: straight up along the axis first, then away and fade
      cap.position.set(a2 * 1.6, 1.66 + 0.775 + a1 * 1.9 + a2 * 2.2, 0);
      cap.rotation.set(0, 0, -0.45 * a2);
      capMat.opacity = 1 - a2; cap.visible = a2 < 0.995;
      // bullet twists up only after the cap is gone
      inner.position.y = 2.16 + b * 0.42; inner.rotation.y = b * Math.PI * 1.5; bullet.position.y = -bH / 2 - 0.03 + b * 0.68;
      // camera
      var cy = 0.05 + b * 0.3, look = narrow ? cy - hh * (0.19 + 0.09 * b) : cy - 0.3 * b;
      cam.position.set(cmx * 0.35 + L.position.x * 0.15, look + 0.5 + cmy * 0.15, dist); cam.lookAt(L.position.x * 0.15, look, 0);
      // dust drift
      var P = pg.attributes.position;
      for (var i = 0; i < N; i++) { var y = P.getY(i) + spd[i] * 0.012; if (y > 5.5) y = -1.5; P.setY(i, y); }
      P.needsUpdate = true; dust.rotation.y = t * 0.02;
    });
    addEventListener('pointermove', function (e) { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    return { setProgress: function (p) { progress = p; }, dispose: S.dispose };
  }

  window.Bohema3D = { board: board, dice: dice, hero: hero, _face: faceTex, _lib: { roomEnv: roomEnv, roundedBox: roundedBox, bulletGeo: bulletGeo, lipstick: lipstick, GOLD: GOLD } };
})();
