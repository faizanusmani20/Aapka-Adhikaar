/* Adhikaar hero — Three.js classical "Lady Justice" statue with GSAP motion.
   Statue mesh is adapted from the CC0 "Greek Goddess Marble Statue" scan (mint.gg);
   sword, scales, pedestal, lighting and motion are built locally in code.
   Uses only local vendor libs so it works offline and over file://. */
(function () {
  "use strict";

  const gsap = window.gsap || null;
  const THREE = window.THREE || null;
  const stage = document.getElementById("heroStage");
  const canvas = document.getElementById("statueCanvas");
  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ─────────────────────────────────────────────────────────────
     GSAP: hero entrance, floating cards, scroll reveals
     ───────────────────────────────────────────────────────────── */
  function initPageMotion() {
    if (!gsap || reducedMotion) return;

    // The hero timeline only runs on the home page, where .hero exists.
    if (document.querySelector(".hero")) {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero h1", { y: 28, opacity: 0, duration: 0.8 }, 0.06)
        .from(".hero-copy", { y: 18, opacity: 0, duration: 0.65 }, 0.22)
        .from(".hero-proof span", { y: 12, opacity: 0, duration: 0.45, stagger: 0.07 }, 0.36)
        .from(".hero-cta > *", { y: 14, opacity: 0, duration: 0.5, stagger: 0.09 }, 0.46)
        .from(".hero-stage", { opacity: 0, scale: 0.92, duration: 0.95, ease: "power2.out" }, 0.12)
        .from(".statue-caption", { opacity: 0, y: 8, duration: 0.5 }, 0.62)
        .from(".float-card", { opacity: 0, scale: 0.82, y: 10, duration: 0.55, stagger: 0.12, ease: "back.out(1.7)" }, 0.7)
        .add(() => {
          gsap.utils.toArray(".float-card").forEach((card, i) => {
            gsap.to(card, {
              y: i % 2 === 0 ? -7 : 6,
              duration: 2.9 + i * 0.45,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1
            });
          });
        });
    }

    // Reveal section blocks as they scroll into view.
    const revealEls = document.querySelectorAll(
      ".section-head, .topic-card, .doc-tabs, .doc-form-card, .doc-preview-card, .tool-grid > .search-card, .helpline-card, .aid-callout"
    );
    if (!("IntersectionObserver" in window) || !revealEls.length) return;

    revealEls.forEach(el => gsap.set(el, { opacity: 0, y: 18 }));
    const io = new IntersectionObserver(entries => {
      let visibleIndex = 0;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        io.unobserve(el);
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power2.out",
          delay: Math.min(visibleIndex * 0.045, 0.3),
          clearProps: "opacity,transform"
        });
        visibleIndex++;
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    revealEls.forEach(el => io.observe(el));
  }

  /* ─────────────────────────────────────────────────────────────
     Geometry helpers
     ───────────────────────────────────────────────────────────── */
  const UP = THREE ? new THREE.Vector3(0, 1, 0) : null;

  function addMesh(parent, geo, mat, x, y, z) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    parent.add(m);
    return m;
  }

  function limb(parent, from, to, rFrom, rTo, mat, seg) {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(rTo, rFrom, len, seg || 8, 1, false);
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(from).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
    parent.add(m);
    return m;
  }

  /* Diamond-section tapering blade with crisp flat facets. */
  function makeBladeGeometry(length, halfWidth, thickness) {
    const stations = [
      [0, 0.92, 1.0],
      [0.07, 1.0, 1.0],
      [0.55, 0.86, 0.95],
      [0.78, 0.66, 0.8],
      [0.92, 0.36, 0.5],
      [1, 0.02, 0.08]
    ];
    const positions = [];
    stations.forEach(s => {
      const y = length * s[0], w = halfWidth * s[1], th = thickness * s[2];
      positions.push(-w, y, 0, 0, y, th, w, y, 0, 0, y, -th);
    });
    const indices = [];
    const rings = stations.length;
    for (let s = 0; s < rings - 1; s++) {
      for (let k = 0; k < 4; k++) {
        const a = s * 4 + k;
        const b = s * 4 + (k + 1) % 4;
        const c = (s + 1) * 4 + k;
        const d = (s + 1) * 4 + (k + 1) % 4;
        indices.push(a, b, d, a, d, c);
      }
    }
    indices.push(0, 2, 1, 0, 3, 2);
    const last = (rings - 1) * 4;
    indices.push(last, last + 1, last + 2, last, last + 2, last + 3);

    const indexed = new THREE.BufferGeometry();
    indexed.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    indexed.setIndex(indices);
    const geo = indexed.toNonIndexed();
    geo.computeVertexNormals();
    return geo;
  }

  function makeShadowTexture() {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 256;
    const ctx = c.getContext("2d");
    if (!ctx) return null;
    const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 126);
    g.addColorStop(0, "rgba(34,30,24,0.5)");
    g.addColorStop(0.5, "rgba(34,30,24,0.26)");
    g.addColorStop(1, "rgba(34,30,24,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }

  /* ─────────────────────────────────────────────────────────────
     Three.js: classical sculpture builder
     ───────────────────────────────────────────────────────────── */
  function buildStatue(THREE, renderer) {
    const packed = window.ADHIKAAR_STATUE;
    if (!packed || !packed.data) return null;

    /* Decode the bundled scan geometry (positions + normals + Uint16 indices). */
    let geo;
    try {
      const bin = window.atob(packed.data);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const vc = packed.vertexCount, ic = packed.indexCount;
      const pos = new Float32Array(bytes.buffer, 0, vc * 3);
      const nor = new Float32Array(bytes.buffer, vc * 12, vc * 3);
      const rawIdx = new Uint16Array(bytes.buffer, vc * 24, ic);
      // Trim the scan's own square plinth (everything below the figure's feet) so she
      // stands directly on the stone pedestal built below.
      const trimmed = [];
      const cutoff = -0.751;
      for (let i = 0; i < ic; i += 3) {
        const a = rawIdx[i], b = rawIdx[i + 1], c = rawIdx[i + 2];
        if (pos[a * 3 + 1] < cutoff || pos[b * 3 + 1] < cutoff || pos[c * 3 + 1] < cutoff) continue;
        trimmed.push(a, b, c);
      }
      if (!trimmed.length) return null;
      geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
      geo.setIndex(trimmed);
      geo.computeBoundingSphere();
    } catch (err) {
      return null;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    const baseCam = { x: 0.08, y: 0.0, z: 5.42 };
    camera.position.set(baseCam.x, baseCam.y, baseCam.z);
    camera.lookAt(0.04, -0.17, 0);

    /* Soft studio environment (generated locally) for marble sheen + metal reflections. */
    if (renderer && THREE.PMREMGenerator) {
      try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x45413c);
        const panelGeo = new THREE.BoxGeometry(1, 1, 1);
        const panel = (hex, intensity, x, y, z, sx, sy, sz) => {
          const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(intensity) });
          const m = new THREE.Mesh(panelGeo, mat);
          m.position.set(x, y, z);
          m.scale.set(sx, sy, sz);
          envScene.add(m);
        };
        panel(0xfff2dd, 5.0, 4.5, 5.0, 6.0, 5.2, 5.2, 1.0);    // warm key softbox
        panel(0xdbe8ff, 2.0, -6.5, 2.0, 4.5, 4.2, 5.0, 1.0);   // cool fill
        panel(0xffecd2, 5.6, -3.5, 4.5, -6.0, 4.5, 4.5, 1.0);  // rim strip
        panel(0xfff5e6, 2.4, 4.0, 2.0, -5.5, 3.0, 4.0, 1.0);   // second rim
        panel(0xcfc6b6, 1.0, 0.0, -5.5, 1.0, 9.0, 1.0, 9.0);   // warm floor bounce
        const envRT = pmrem.fromScene(envScene, 0.035);
        scene.environment = envRT.texture;
        pmrem.dispose();
      } catch (err) { /* IBL is a progressive enhancement */ }
    }

    /* Direct lights for crisp sculptural modelling. */
    scene.add(new THREE.HemisphereLight(0xfffbf2, 0x655e55, 0.18));
    const key = new THREE.DirectionalLight(0xfff0da, 1.9);
    key.position.set(4.0, 4.2, 3.8);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 18;
    key.shadow.camera.left = -2.0;
    key.shadow.camera.right = 2.0;
    key.shadow.camera.top = 2.2;
    key.shadow.camera.bottom = -2.2;
    key.shadow.bias = -0.0007;
    if ("normalBias" in key.shadow) key.shadow.normalBias = 0.02;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xd6e2f4, 0.18);
    fill.position.set(-4.6, 1.4, 3.6);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffe7c2, 1.35);
    rim.position.set(-3.4, 3.2, -4.6);
    scene.add(rim);
    const rimR = new THREE.DirectionalLight(0xffe1b0, 0.4);
    rimR.position.set(4.2, 2.2, -4.0);
    scene.add(rimR);

    /* Materials */
    const marble = new THREE.MeshPhysicalMaterial({
      color: 0xe7dfd2, roughness: 0.64, metalness: 0.0,
      clearcoat: 0.14, clearcoatRoughness: 0.55, envMapIntensity: 0.24
    });
    const marbleBlade = new THREE.MeshPhysicalMaterial({
      color: 0xdcd4c6, roughness: 0.34, metalness: 0.12,
      clearcoat: 0.42, clearcoatRoughness: 0.28, envMapIntensity: 0.7
    });
    const stoneLight = new THREE.MeshStandardMaterial({ color: 0x8e8474, roughness: 0.84, metalness: 0.0, envMapIntensity: 0.24 });
    const stoneMid = new THREE.MeshStandardMaterial({ color: 0x756c60, roughness: 0.88, metalness: 0.0, envMapIntensity: 0.2 });
    const stoneDark = new THREE.MeshStandardMaterial({ color: 0x5d564d, roughness: 0.92, metalness: 0.0, envMapIntensity: 0.18 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xb68a48, roughness: 0.27, metalness: 0.95, envMapIntensity: 1.15 });
    const brassDark = new THREE.MeshStandardMaterial({ color: 0x7d5c2e, roughness: 0.42, metalness: 0.88, envMapIntensity: 1.0 });
    const brassSoft = new THREE.MeshStandardMaterial({ color: 0xc59c58, roughness: 0.32, metalness: 0.92, envMapIntensity: 1.2, side: THREE.DoubleSide });
    const leather = new THREE.MeshStandardMaterial({ color: 0x5b4630, roughness: 0.78, metalness: 0.08, envMapIntensity: 0.5 });

    /* Octagonal stone pedestal — grounded and fixed while the figure gently sways. */
    const pedestal = new THREE.Group();
    scene.add(pedestal);
    const oct = Math.PI / 8;
    function pedPart(rTop, rBottom, h, y, mat) {
      const m = addMesh(pedestal, new THREE.CylinderGeometry(rTop, rBottom, h, 8), mat, 0, y, 0);
      m.rotation.y = oct;
      return m;
    }
    pedPart(0.52, 0.535, 0.08, -0.792, stoneLight);    // top slab — statue's feet rest at its surface
    pedPart(0.455, 0.48, 0.055, -0.86, stoneMid);     // upper moulding
    pedPart(0.425, 0.47, 0.22, -0.997, stoneDark);    // shaft
    pedPart(0.475, 0.505, 0.04, -1.127, stoneMid);    // lower fillet
    pedPart(0.54, 0.6, 0.1, -1.197, stoneLight);      // stepped base
    pedPart(0.61, 0.63, 0.05, -1.272, stoneMid);      // plinth

    /* Statue figure: scanned classical draped woman + sword + scales. */
    const statue = new THREE.Group();
    statue.position.set(0, 0, 0.06);
    statue.rotation.y = 0.035;
    scene.add(statue);

    const figure = new THREE.Mesh(geo, marble);
    figure.frustumCulled = true;
    statue.add(figure);

    /* ── Sword held in her right hand (viewer's left), blade raised like the Old Bailey statue ── */
    const sword = new THREE.Group();
    // Pommel + collar
    addMesh(sword, new THREE.SphereGeometry(0.038, 18, 14), brass, 0, -0.188, 0);
    addMesh(sword, new THREE.CylinderGeometry(0.018, 0.026, 0.03, 14), brass, 0, -0.158, 0);
    // Leather-wrapped grip with brass wire wraps
    addMesh(sword, new THREE.CylinderGeometry(0.021, 0.024, 0.17, 16), leather, 0, -0.07, 0);
    for (let i = 0; i < 6; i++) {
      const wrap = addMesh(sword, new THREE.TorusGeometry(0.0235, 0.0042, 6, 20), brass, 0, -0.145 + i * 0.028, 0);
      wrap.rotation.x = Math.PI / 2;
    }
    // Crossguard: gently curved quillons with lobed terminals
    const guard = addMesh(sword, new THREE.CylinderGeometry(0.021, 0.034, 0.34, 16), brass, 0, 0.058, 0);
    guard.rotation.z = Math.PI / 2;
    addMesh(sword, new THREE.SphereGeometry(0.043, 18, 14), brass, 0, 0.056, 0);
    const guardL = addMesh(sword, new THREE.SphereGeometry(0.03, 16, 12), brass, -0.178, 0.058, 0);
    const guardR = addMesh(sword, new THREE.SphereGeometry(0.03, 16, 12), brass, 0.178, 0.058, 0);
    guardL.scale.set(1.15, 1.25, 0.85);
    guardR.scale.set(1.15, 1.25, 0.85);
    addMesh(sword, new THREE.BoxGeometry(0.12, 0.026, 0.062), brass, 0, 0.093, 0);
    // Blade
    const blade = new THREE.Mesh(makeBladeGeometry(0.93, 0.055, 0.018), marbleBlade);
    blade.position.y = 0.104;
    sword.add(blade);
    // Hilt sits in her lowered right hand; blade rises up and out to her right.
    sword.position.set(-0.296, -0.044, 0.085);
    sword.rotation.set(-0.025, 0.16, 0.4);
    statue.add(sword);

    /* ── Balance scales suspended from her raised left hand (viewer's right) ── */
    function makePan(side) {
      const pan = new THREE.Group();
      pan.position.set(side * 0.26, 0, 0);
      const drop = 0.25;
      const rimR = 0.094;
      addMesh(pan, new THREE.SphereGeometry(0.013, 12, 10), brass, 0, 0, 0);
      // Three slender suspension chains per pan
      [0, 120, 240].forEach(deg => {
        const a = deg * Math.PI / 180;
        limb(
          pan,
          new THREE.Vector3(0, -0.006, 0),
          new THREE.Vector3(Math.cos(a) * rimR, -drop + 0.01, Math.sin(a) * rimR),
          0.0042, 0.0034, brass, 6
        );
      });
      // Hand-spun shallow bowl
      const profile = [
        new THREE.Vector2(0.0, -drop - 0.036),
        new THREE.Vector2(0.034, -drop - 0.035),
        new THREE.Vector2(0.057, -drop - 0.028),
        new THREE.Vector2(0.074, -drop - 0.017),
        new THREE.Vector2(0.086, -drop - 0.004),
        new THREE.Vector2(0.093, -drop + 0.007),
        new THREE.Vector2(0.094, -drop + 0.013),
        new THREE.Vector2(0.09, -drop + 0.014)
      ];
      const bowl = new THREE.Mesh(new THREE.LatheGeometry(profile, 40), brassSoft);
      pan.add(bowl);
      const rimRing = addMesh(pan, new THREE.TorusGeometry(rimR, 0.0085, 8, 40), brass, 0, -drop + 0.01, 0);
      rimRing.rotation.x = Math.PI / 2;
      const foot = addMesh(pan, new THREE.SphereGeometry(0.018, 12, 8), brass, 0, -drop - 0.032, 0);
      foot.scale.y = 0.5;
      return pan;
    }

    const scales = new THREE.Group();
    scales.position.set(0.287, 0.558, 0.404);
    statue.add(scales);

    // Top finial held between her fingers, with a swept swan-neck bracket to the fulcrum.
    addMesh(scales, new THREE.SphereGeometry(0.024, 16, 12), brass, 0, 0.032, 0);
    addMesh(scales, new THREE.CylinderGeometry(0.011, 0.008, 0.05, 12), brass, 0, 0.005, 0);
    const neckCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.01, 0),
      new THREE.Vector3(0.035, -0.055, 0),
      new THREE.Vector3(0.095, -0.086, 0),
      new THREE.Vector3(0.155, -0.11, 0)
    ]);
    scales.add(new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 24, 0.0085, 8, false), brass));
    const fulcrum = new THREE.Vector3(0.155, -0.135, 0);
    addMesh(scales, new THREE.SphereGeometry(0.034, 16, 12), brass, fulcrum.x, fulcrum.y + 0.022, 0);
    addMesh(scales, new THREE.CylinderGeometry(0.012, 0.016, 0.04, 12), brass, fulcrum.x, fulcrum.y + 0.005, 0);

    const beamGroup = new THREE.Group();
    beamGroup.position.copy(fulcrum);
    beamGroup.rotation.y = 0.26;   // slight turn so both pans read clearly beside the figure
    beamGroup.rotation.z = -0.02;
    scales.add(beamGroup);

    const beamArm = addMesh(beamGroup, new THREE.CylinderGeometry(0.013, 0.016, 0.58, 14), brass, 0, 0, 0);
    beamArm.rotation.z = Math.PI / 2;
    addMesh(beamGroup, new THREE.SphereGeometry(0.043, 18, 14), brass, 0, 0, 0);
    const beamCenter = addMesh(beamGroup, new THREE.SphereGeometry(0.028, 14, 10), brassDark, 0, 0, 0);
    beamCenter.scale.set(1, 0.7, 1);
    [-0.29, 0.29].forEach(x => {
      addMesh(beamGroup, new THREE.SphereGeometry(0.024, 14, 10), brass, x, 0, 0);
      const cap = addMesh(beamGroup, new THREE.SphereGeometry(0.034, 14, 10), brass, x + Math.sign(x) * 0.012, 0, 0);
      cap.scale.x = 0.55;
    });
    const leftPan = makePan(-1);
    const rightPan = makePan(1);
    beamGroup.add(leftPan);
    beamGroup.add(rightPan);

    /* Soft contact shadow under the pedestal */
    const shadowTex = makeShadowTexture();
    if (shadowTex) {
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 1.9),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.85 })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(-0.01, -1.3, 0.03);
      scene.add(shadow);
    }

    /* Self-shadowing folds; the delicate sword and scales do not cast shadows onto the marble. */
    figure.castShadow = true;
    figure.receiveShadow = true;
    pedestal.traverse(obj => {
      if (obj.isMesh) obj.receiveShadow = true;
    });
    statue.traverse(obj => {
      if (obj.isMesh) obj.receiveShadow = true;
    });

    /* Fine warm dust motes drifting around the sculpture */
    const dustCount = 32;
    const dustPositions = [];
    let seed = 11;
    function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    for (let i = 0; i < dustCount; i++) {
      const angle = rand() * Math.PI * 2;
      const radius = 0.95 + rand() * 0.65;
      dustPositions.push(new THREE.Vector3(
        Math.cos(angle) * radius + 0.05,
        -1.32 + rand() * 2.45,
        Math.sin(angle) * radius * 0.45
      ));
    }
    const dustGeo = new THREE.BufferGeometry().setFromPoints(dustPositions);
    const dustMat = new THREE.PointsMaterial({ color: 0xd9ae62, size: 0.026, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    return { scene, camera, statue, beamGroup, leftPan, rightPan, dust, baseCam };
  }

  /* ─────────────────────────────────────────────────────────────
     Three.js: renderer + motion
     ───────────────────────────────────────────────────────────── */
  function initStatue() {
    if (!THREE || !stage || !canvas) {
      if (stage) stage.classList.add("no-webgl");
      window.AdhikaarHero = { gsap: !!gsap, three: !!THREE, webgl: false };
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch (err) {
      stage.classList.add("no-webgl");
      window.AdhikaarHero = { gsap: !!gsap, three: true, webgl: false };
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.97;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    let rig = null;
    try {
      rig = buildStatue(THREE, renderer);
    } catch (err) {
      rig = null;
    }
    if (!rig) {
      stage.classList.add("no-webgl");
      window.AdhikaarHero = { gsap: !!gsap, three: true, webgl: false };
      try { renderer.dispose(); } catch (e) {}
      return;
    }
    const { scene, camera, statue, beamGroup, leftPan, rightPan, dust, baseCam } = rig;
    const baseStatueY = statue.position.y;

    function render() {
      renderer.render(scene, camera);
    }

    function resize() {
      const w = Math.max(1, stage.clientWidth);
      const h = Math.max(1, stage.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      render();
    }

    let inView = true;
    resize();
    render();

    if (gsap) {
      gsap.to(canvas, { opacity: 1, duration: reducedMotion ? 0.01 : 1.05, ease: "power2.out", delay: reducedMotion ? 0 : 0.25 });
    } else {
      canvas.style.opacity = "1";
    }

    window.addEventListener("resize", resize);
    if ("ResizeObserver" in window) {
      try { new ResizeObserver(resize).observe(stage); } catch (e) {}
    }

    canvas.addEventListener("webglcontextlost", e => {
      e.preventDefault();
      stage.classList.add("no-webgl");
    });

    window.AdhikaarHero = { gsap: !!gsap, three: true, webgl: true, renderer, scene, camera, statue };

    if (reducedMotion) {
      // Static sculpture for users who prefer reduced motion.
      render();
      return;
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
      }, { threshold: 0.02 });
      io.observe(stage);
    }

    if (gsap) {
      gsap.ticker.add(() => {
        if (inView && !document.hidden) render();
      });

      // Idle "living sculpture" motion, driven by GSAP.
      gsap.to(statue.rotation, { y: -0.035, duration: 8.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(statue.position, { y: baseStatueY + 0.008, duration: 4.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(beamGroup.rotation, { z: 0.048, duration: 2.9, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.45 });
      gsap.to(leftPan.rotation, { z: -0.058, duration: 2.9, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.45 });
      gsap.to(rightPan.rotation, { z: -0.026, duration: 3.15, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.45 });
      gsap.to(dust.rotation, { y: Math.PI * 2, duration: 54, ease: "none", repeat: -1 });
      gsap.from(canvas, { y: 16, duration: 0.9, ease: "power2.out", clearProps: "transform", delay: 0.2 });

      // Gentle camera parallax following the pointer.
      const camX = gsap.quickTo(camera.position, "x", { duration: 1.15, ease: "power3.out" });
      const camY = gsap.quickTo(camera.position, "y", { duration: 1.15, ease: "power3.out" });
      window.addEventListener("pointermove", e => {
        const nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
        const ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
        camX(baseCam.x + nx * 0.34);
        camY(baseCam.y - ny * 0.16);
      }, { passive: true });
      document.addEventListener("pointerleave", () => {
        camX(baseCam.x);
        camY(baseCam.y);
      });
    } else {
      let running = true;
      const loop = () => {
        if (!running) return;
        if (inView && !document.hidden) render();
        requestAnimationFrame(loop);
      };
      loop();
    }
  }

  initPageMotion();
  initStatue();
})();
