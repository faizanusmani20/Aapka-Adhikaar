/* Adhikaar hero — Three.js "Lady Justice" statue with GSAP motion.
   Uses only local vendor libs so it works offline and over file://. */
(function () {
  "use strict";

  const gsap = window.gsap || null;
  const THREE = window.THREE || null;
  const stage = document.getElementById("heroStage");
  const canvas = document.getElementById("statueCanvas");
  const visual = document.querySelector(".hero-visual");
  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ─────────────────────────────────────────────────────────────
     GSAP: hero entrance, floating cards, scroll reveals
     ───────────────────────────────────────────────────────────── */
  function initPageMotion() {
    if (!gsap || reducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".eyebrow", { y: 16, opacity: 0, duration: 0.5 }, 0)
      .from(".hero h1", { y: 28, opacity: 0, duration: 0.8 }, 0.08)
      .from(".hero-copy", { y: 18, opacity: 0, duration: 0.65 }, 0.24)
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
     Three.js: sculpture builder
     ───────────────────────────────────────────────────────────── */
  function buildStatue(THREE) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    const baseCam = { x: 0.14, y: 0.3, z: 6.45 };
    camera.position.set(baseCam.x, baseCam.y, baseCam.z);
    camera.lookAt(0.08, -0.24, 0);

    // Lights — soft studio setup with warm gold and cool teal accents.
    scene.add(new THREE.HemisphereLight(0xffffff, 0x86b0a2, 0.66));
    const key = new THREE.DirectionalLight(0xfff1da, 1.28);
    key.position.set(4, 6, 7);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xbfe8dc, 0.46);
    fill.position.set(-5, 2.5, 5);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffc86a, 1.05);
    rim.position.set(-3.5, 4, -5);
    scene.add(rim);
    const under = new THREE.PointLight(0xffdca0, 0.34, 9);
    under.position.set(0.4, -1.1, 3.2);
    scene.add(under);

    // Materials — patinated bronze body with gold details.
    const patina = new THREE.MeshStandardMaterial({ color: 0x1c6653, roughness: 0.46, metalness: 0.4, side: THREE.DoubleSide });
    const patinaDark = new THREE.MeshStandardMaterial({ color: 0x0f4235, roughness: 0.54, metalness: 0.36 });
    const stone = new THREE.MeshStandardMaterial({ color: 0x0d2a23, roughness: 0.68, metalness: 0.18 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd79a2c, roughness: 0.28, metalness: 0.88 });
    const goldSoft = new THREE.MeshStandardMaterial({ color: 0xe6b54f, roughness: 0.36, metalness: 0.76, side: THREE.DoubleSide });
    const amber = new THREE.MeshStandardMaterial({ color: 0xc27f18, roughness: 0.34, metalness: 0.7 });

    const statue = new THREE.Group();
    statue.position.set(0.16, -0.04, 0);
    statue.rotation.y = -0.1;
    scene.add(statue);

    function add(parent, geo, mat, x, y, z) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x || 0, y || 0, z || 0);
      parent.add(m);
      return m;
    }

    function limbGeo(from, to, rFrom, rTo, mat, seg) {
      const dir = new THREE.Vector3().subVectors(to, from);
      const len = dir.length();
      const geo = new THREE.CylinderGeometry(rTo, rFrom, len, seg || 14, 1, false);
      const m = new THREE.Mesh(geo, mat);
      m.position.copy(from).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      return m;
    }

    const UP = new THREE.Vector3(0, 1, 0);

    /* Pedestal */
    const pedestal = new THREE.Group();
    statue.add(pedestal);
    add(pedestal, new THREE.CylinderGeometry(0.96, 1.06, 0.14, 56), stone, 0, -1.48, 0);
    add(pedestal, new THREE.CylinderGeometry(0.87, 0.95, 0.12, 56), patinaDark, 0, -1.34, 0);
    add(pedestal, new THREE.CylinderGeometry(0.79, 0.86, 0.28, 56), stone, 0, -1.12, 0);
    const trim = add(pedestal, new THREE.TorusGeometry(0.8, 0.022, 10, 72), gold, 0, -0.975, 0);
    trim.rotation.x = Math.PI / 2;
    const trim2 = add(pedestal, new THREE.TorusGeometry(0.885, 0.014, 8, 64), gold, 0, -1.275, 0);
    trim2.rotation.x = Math.PI / 2;

    /* Robe — flowing lathe silhouette */
    const robeProfile = [
      [0.0, -0.99], [0.62, -0.99], [0.66, -0.94], [0.62, -0.82],
      [0.57, -0.62], [0.52, -0.4], [0.46, -0.16], [0.39, 0.08],
      [0.33, 0.26], [0.31, 0.38], [0.35, 0.45], [0.32, 0.51], [0.0, 0.51]
    ].map(p => new THREE.Vector2(p[0], p[1]));
    const robe = add(statue, new THREE.LatheGeometry(robeProfile, 48), patina, 0, 0, 0);
    robe.rotation.y = Math.PI / 48;

    // Drapery accents — sculpted vertical folds down the front of the skirt.
    const foldMat = new THREE.MeshStandardMaterial({ color: 0x154b3c, roughness: 0.5, metalness: 0.34 });
    [-54, -36, -18, 0, 18, 36, 54].forEach(deg => {
      const a = deg * Math.PI / 180;
      const upper = new THREE.Vector3(Math.sin(a) * 0.47, -0.17, Math.cos(a) * 0.47);
      const lower = new THREE.Vector3(Math.sin(a) * 0.65, -0.92, Math.cos(a) * 0.65);
      statue.add(limbGeo(upper, lower, 0.016, 0.028, foldMat, 8));
    });

    // Gold hem + belt + pendant
    const hem = add(statue, new THREE.TorusGeometry(0.64, 0.02, 10, 72), gold, 0, -0.9, 0);
    hem.rotation.x = Math.PI / 2;
    const belt = add(statue, new THREE.TorusGeometry(0.385, 0.032, 10, 56), gold, 0, 0.1, 0);
    belt.rotation.x = Math.PI / 2;
    add(statue, new THREE.SphereGeometry(0.05, 16, 12), amber, 0, 0.01, 0.43);
    const chain = add(statue, new THREE.TorusGeometry(0.09, 0.012, 8, 24, Math.PI), gold, 0, 0.08, 0.42);
    chain.rotation.x = Math.PI;

    /* Torso, shoulders, neck and head */
    const chest = add(statue, new THREE.SphereGeometry(0.3, 28, 20), patina, 0, 0.49, 0);
    chest.scale.set(1.34, 0.95, 0.86);
    add(statue, new THREE.CylinderGeometry(0.075, 0.095, 0.17, 18), patinaDark, 0, 0.66, 0);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.83, 0.01);
    statue.add(headGroup);
    const head = add(headGroup, new THREE.SphereGeometry(0.185, 28, 22), patina, 0, 0, 0);
    head.scale.set(1, 1.08, 0.95);
    // Hair bun and simple hair cap at the back
    add(headGroup, new THREE.SphereGeometry(0.115, 18, 14), patinaDark, 0, 0.08, -0.15);
    const hair = add(headGroup, new THREE.SphereGeometry(0.192, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), patinaDark, 0, 0.015, -0.025);
    hair.rotation.x = -0.42;
    // Blindfold — the law is blind
    const blindfold = add(headGroup, new THREE.TorusGeometry(0.181, 0.037, 12, 44), gold, 0, 0.012, 0.012);
    blindfold.rotation.x = Math.PI / 2;
    blindfold.rotation.y = 0.02;
    blindfold.rotation.z = -0.06;
    // Ribbon tails flowing behind the head
    const tailMat = gold;
    const tail1 = limbGeo(new THREE.Vector3(0.15, 0.0, -0.1), new THREE.Vector3(0.27, -0.22, -0.24), 0.022, 0.012, tailMat, 8);
    const tail2 = limbGeo(new THREE.Vector3(0.14, 0.0, -0.12), new THREE.Vector3(0.2, -0.3, -0.3), 0.02, 0.01, tailMat, 8);
    headGroup.add(tail1, tail2);

    /* Arms — statue's right (viewer's left) holds the scales, left holds the sword */
    const shoulderR = new THREE.Vector3(-0.37, 0.49, 0.02);
    const elbowR = new THREE.Vector3(-0.66, 0.22, 0.1);
    const handR = new THREE.Vector3(-0.86, 0.42, 0.2);
    statue.add(limbGeo(shoulderR, elbowR, 0.088, 0.072, patina));
    add(statue, new THREE.SphereGeometry(0.078, 16, 12), patina, elbowR.x, elbowR.y, elbowR.z);
    statue.add(limbGeo(elbowR, handR, 0.072, 0.052, patina));
    add(statue, new THREE.SphereGeometry(0.066, 16, 12), patina, handR.x, handR.y, handR.z);
    const bangleR = add(statue, new THREE.TorusGeometry(0.064, 0.018, 8, 28), gold, handR.x - 0.035, handR.y - 0.055, handR.z - 0.015);
    bangleR.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(handR.x - elbowR.x, handR.y - elbowR.y, handR.z - elbowR.z).normalize());

    const shoulderL = new THREE.Vector3(0.37, 0.49, 0.02);
    const elbowL = new THREE.Vector3(0.56, 0.26, 0.13);
    const handL = new THREE.Vector3(0.67, 0.08, 0.2);
    statue.add(limbGeo(shoulderL, elbowL, 0.088, 0.072, patina));
    add(statue, new THREE.SphereGeometry(0.078, 16, 12), patina, elbowL.x, elbowL.y, elbowL.z);
    statue.add(limbGeo(elbowL, handL, 0.072, 0.052, patina));
    add(statue, new THREE.SphereGeometry(0.066, 16, 12), patina, handL.x, handL.y, handL.z);

    // Shoulder caps
    add(statue, new THREE.SphereGeometry(0.105, 16, 12), patina, shoulderR.x, shoulderR.y, shoulderR.z);
    add(statue, new THREE.SphereGeometry(0.105, 16, 12), patina, shoulderL.x, shoulderL.y, shoulderL.z);

    /* Scales of justice (hanging from statue's right hand) */
    const scales = new THREE.Group();
    scales.position.copy(handR);
    statue.add(scales);
    add(scales, new THREE.CylinderGeometry(0.011, 0.011, 0.13, 8), gold, 0, -0.07, 0);
    const beamGroup = new THREE.Group();
    beamGroup.position.set(0, -0.155, 0);
    beamGroup.rotation.z = 0.05;
    scales.add(beamGroup);

    const beam = add(beamGroup, new THREE.CylinderGeometry(0.017, 0.017, 0.78, 10), gold, 0, 0, 0);
    beam.rotation.z = Math.PI / 2;
    add(beamGroup, new THREE.SphereGeometry(0.04, 14, 12), amber, 0, 0, 0);
    add(beamGroup, new THREE.SphereGeometry(0.032, 12, 10), gold, -0.39, 0, 0);
    add(beamGroup, new THREE.SphereGeometry(0.032, 12, 10), gold, 0.39, 0, 0);

    function makePan(side) {
      const pan = new THREE.Group();
      pan.position.set(side * 0.39, 0, 0);
      beamGroup.add(pan);
      const drop = 0.39;
      const rimR = 0.16;
      [[rimR, 0], [-rimR / 2, rimR * 0.866], [-rimR / 2, -rimR * 0.866]].forEach(([x, z]) => {
        pan.add(limbGeo(new THREE.Vector3(0, 0, 0), new THREE.Vector3(x, -drop, z), 0.0055, 0.0055, gold, 6));
      });
      const bowl = add(pan, new THREE.SphereGeometry(rimR, 26, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), goldSoft, 0, -drop, 0);
      bowl.scale.y = 0.82;
      const rim = add(pan, new THREE.TorusGeometry(rimR, 0.012, 8, 36), gold, 0, -drop, 0);
      rim.rotation.x = Math.PI / 2;
      return pan;
    }
    const leftPan = makePan(-1);
    const rightPan = makePan(1);

    /* Sword (held pointing down by statue's left hand) */
    const sword = new THREE.Group();
    sword.position.copy(handL);
    sword.rotation.z = -0.045;
    sword.rotation.x = 0.05;
    statue.add(sword);
    add(sword, new THREE.SphereGeometry(0.045, 14, 10), gold, 0, 0.21, 0);
    add(sword, new THREE.CylinderGeometry(0.025, 0.028, 0.22, 12), patinaDark, 0, 0.08, 0);
    add(sword, new THREE.BoxGeometry(0.28, 0.045, 0.075), gold, 0, -0.075, 0);
    add(sword, new THREE.SphereGeometry(0.036, 12, 10), amber, -0.145, -0.075, 0);
    add(sword, new THREE.SphereGeometry(0.036, 12, 10), amber, 0.145, -0.075, 0);
    const blade = add(sword, new THREE.CylinderGeometry(0.052, 0.007, 0.86, 4, 1), goldSoft, 0, -0.56, 0);
    blade.rotation.y = Math.PI / 4;
    blade.scale.z = 0.42;

    /* Gold dust motes floating around the statue */
    const dustCount = 42;
    const dustPositions = [];
    let seed = 7;
    function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    for (let i = 0; i < dustCount; i++) {
      const angle = rand() * Math.PI * 2;
      const radius = 0.85 + rand() * 0.75;
      dustPositions.push(new THREE.Vector3(
        Math.cos(angle) * radius,
        -1.25 + rand() * 2.5,
        Math.sin(angle) * radius * 0.65
      ));
    }
    const dustGeo = new THREE.BufferGeometry().setFromPoints(dustPositions);
    const dustMat = new THREE.PointsMaterial({ color: 0xe7a62a, size: 0.034, transparent: true, opacity: 0.75, depthWrite: false, sizeAttenuation: true });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    return { scene, camera, statue, beamGroup, leftPan, rightPan, headGroup, dust, baseCam };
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
    renderer.toneMappingExposure = 1.05;

    const rig = buildStatue(THREE);
    const { scene, camera, statue, beamGroup, leftPan, rightPan, headGroup, dust, baseCam } = rig;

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
      gsap.to(statue.rotation, { y: 0.12, duration: 7.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(statue.position, { y: 0.025, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(beamGroup.rotation, { z: 0.105, duration: 2.5, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.5 });
      gsap.to(leftPan.rotation, { z: 0.075, duration: 2.85, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.2 });
      gsap.to(rightPan.rotation, { z: -0.075, duration: 2.85, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.2 });
      gsap.to(headGroup.rotation, { z: 0.035, duration: 4.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(dust.rotation, { y: Math.PI * 2, duration: 48, ease: "none", repeat: -1 });
      gsap.from(canvas, { y: 16, duration: 0.9, ease: "power2.out", clearProps: "transform", delay: 0.2 });

      // Gentle camera parallax following the pointer.
      const camX = gsap.quickTo(camera.position, "x", { duration: 1.15, ease: "power3.out" });
      const camY = gsap.quickTo(camera.position, "y", { duration: 1.15, ease: "power3.out" });
      window.addEventListener("pointermove", e => {
        const nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
        const ny = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - 0.5) * 2));
        camX(baseCam.x + nx * 0.42);
        camY(baseCam.y - ny * 0.2);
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
