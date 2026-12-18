import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// A visual model of the portable unit, in local coordinates around its centre.
function generator() {
  const group = new T.Group();
  const black = 0x151619,
    steel = 0x969a9c,
    orange = 0xff6202,
    rubber = 0x08090b;
  const batches = new Map<number, T.BufferGeometry[]>();
  const add = (
    geo: T.BufferGeometry,
    color: number,
    x: number,
    y: number,
    z: number,
  ) => {
    if (!batches.has(color)) batches.set(color, []);
    geo.translate(x, y, z);
    batches.get(color)!.push(geo.index ? geo.toNonIndexed() : geo);
  };
  function box(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.02,
  ) {
    add(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      c,
      x,
      y,
      z,
    );
  }
  function drum(
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    l: number,
    axis = "x",
    sides = 32,
  ) {
    const geo = new T.CylinderGeometry(r, r, l, sides);
    if (axis === "x") geo.rotateZ(Math.PI / 2);
    if (axis === "z") geo.rotateX(Math.PI / 2);
    add(geo, c, x, y, z);
  }
  for (const s of [-1, 1]) {
    const line = new T.Shape();
    line.moveTo(-1.78, -1.26);
    line.lineTo(1.78, -1.26);
    line.quadraticCurveTo(2.1, -1.26, 2.1, -0.94);
    line.lineTo(2.1, 0.94);
    line.quadraticCurveTo(2.1, 1.26, 1.78, 1.26);
    line.lineTo(-1.78, 1.26);
    line.quadraticCurveTo(-2.1, 1.26, -2.1, 0.94);
    line.lineTo(-2.1, -0.94);
    line.quadraticCurveTo(-2.1, -1.26, -1.78, -1.26);
    const frame = new T.CatmullRomCurve3(
      line
        .getPoints(10)
        .slice(0, -1)
        .map((p) => new T.Vector3(p.x, p.y, 0)),
      true,
      "catmullrom",
      0.01,
    );
    add(new T.TubeGeometry(frame, 140, 0.079, 12, true), black, 0, 0, s * 1.13);
    for (const end of [-1, 1]) {
      drum(black, s * 1.59, end * 1.26, 0, 0.078, 2.26, "z");
      box(rubber, s * 1.6, -1.31, end * 1.13, 0.25, 0.19, 0.22, 0.045);
    }
    box(black, 0, -1.13, s * 0.69, 3.7, 0.12, 0.24);
    box(black, 0, 0.36, s * 1.03, 4.07, 0.68, 0.2, 0.056);
    for (const x of [-1.93, -0.37, 1.89])
      for (const y of [0.11, 0.61])
        drum(steel, x, y, s * 1.14, 0.032, 0.03, "z", 6);
  }
  box(orange, 0, 0.88, 0, 3.98, 0.49, 2.04, 0.145);
  box(orange, 0, 0.74, 0, 4.04, 0.065, 2.12);
  drum(steel, -0.55, 1.13, 0, 0.31, 0.055, "y");
  drum(black, -0.55, 1.19, 0, 0.27, 0.1, "y", 12);
  box(black, 0.87, 1.14, 0.04, 0.42, 0.045, 0.25);
  box(steel, 0.87, 1.165, 0.04, 0.27, 0.015, 0.11);
  box(0xf23912, 0.9, 1.18, 0.04, 0.025, 0.02, 0.1);
  for (const s of [-1, 1]) {
    box(black, s * 2, 0.37, 0, 0.14, 0.63, 2.16);
    box(black, s * 1.18, -1, 0, 0.4, 0.18, 1.46);
  }
  drum(black, 0, -0.49, 0, 0.51, 3.67);
  drum(steel, -0.21, -0.45, 0, 0.56, 1.13);
  for (let i = 0; i < 9; i++)
    drum(steel, -0.8 + i * 0.067, -0.45, 0, 0.6, 0.032);
  for (let i = 0; i < 14; i++)
    drum(
      i % 2 ? rubber : black,
      0.5 + i * 0.084,
      -0.49,
      0,
      i % 2 ? 0.53 : 0.57,
      0.078,
    );
  drum(orange, 1.64, -0.48, 0, 0.56, 0.24);
  drum(black, 1.85, -0.48, 0, 0.46, 0.3);
  drum(rubber, 2.02, -0.48, 0, 0.35, 0.06);
  drum(orange, 2.06, -0.48, 0, 0.16, 0.05);
  box(black, -1.41, -0.51, 0, 1.08, 1.1, 1.76, 0.11);
  box(orange, -1.94, -0.49, 0, 0.1, 1, 1.63, 0.075);
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 9; i++)
      box(
        black,
        -2,
        -0.82 + 0.105 * j,
        -0.64 + i * 0.16,
        0.028,
        0.06,
        0.112,
        0,
      );
  for (let i = 0; i < 7; i++)
    box(steel, -0.29, -0.34 + 0.063 * i, 0.63, 0.8, 0.035, 0.54, 0);
  box(steel, -0.28, -0.6, 0.62, 0.85, 0.54, 0.45, 0.09);
  drum(black, -0.28, -0.62, 0.89, 0.21, 0.15, "z");
  drum(orange, -0.28, -0.62, 0.98, 0.11, 0.045, "z");
  box(black, 0.47, -0.23, -0.76, 1.7, 0.49, 0.4, 0.07);
  for (let i = 0; i < 13; i++)
    box(rubber, -0.96 + i * 0.145, 0.37, -1.135, 0.06, 0.32, 0.015, 0);
  for (const [x, c, r] of [
    [0.61, rubber, 0.165],
    [1.06, 0x006cd6, 0.165],
    [1.58, 0xe42c0a, 0.09],
  ]) {
    drum(steel, x, 0.36, 1.15, r + 0.025, 0.04, "z");
    drum(c, x, 0.36, 1.205, r, 0.085, "z");
    box(c, x, 0.51, 1.21, 0.13, 0.056, 0.066);
  }
  for (const [color, geos] of batches) {
    const metalness = color === steel ? 0.78 : color === rubber ? 0.05 : 0.36;
    const merged = mergeGeometries(geos);
    group.add(
      new T.Mesh(
        merged,
        new T.MeshStandardMaterial({
          color,
          metalness,
          roughness: color === rubber ? 0.72 : 0.31,
        }),
      ),
    );
    geos.forEach((g) => g.dispose());
  }
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 176;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#151619";
  ctx.fillRect(0, 0, 768, 176);
  ctx.fillStyle = "#fff";
  ctx.font = "900 136px Arial";
  ctx.fillText("KEMAGE", 126, 138, 618);
  ctx.fillStyle = "#ff7300";
  ctx.fill(new Path2D("M111 7 21 95H63L30 168 124 71H80Z"));
  const label = new T.CanvasTexture(canvas);
  label.colorSpace = T.SRGBColorSpace;
  const plaque = new T.Mesh(
    new T.PlaneGeometry(2.08, 0.49),
    new T.MeshBasicMaterial({ map: label }),
  );
  plaque.position.set(-0.77, 0.37, 1.137);
  group.add(plaque);
  return group;
}

export function mount(section: HTMLElement, chapter: (index:number)=>void) {
  const viewer = section.querySelector<HTMLElement>(".viewer")!;
  const orbit = viewer.querySelector<HTMLElement>(".orbit")!;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!context) {
    document.querySelector(".explore span")!.textContent = "Voir le groupe";
    return;
  }
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(31, 1, 0.1, 70);
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  pmrem.dispose();
  room.dispose();
  const key = new T.DirectionalLight(0xffeddf, 2.1);
  key.position.set(3, 6, 4);
  const rim = new T.DirectionalLight(0xff9556, 3.4);
  rim.position.set(-4, 3, -4);
  const unit = generator();
  scene.add(key, rim, unit);
  const state = { progress: 0, angle: 0 };
  function draw() {
    const p = state.progress;
    const d =
      Math.max(8.45, 10.55 / camera.aspect) *
      (1 - 0.05 * Math.sin(p * Math.PI));
    camera.position.set(0, d * (0.23 + 0.24 * Math.sin(Math.PI * p)), d);
    camera.lookAt(0, 0, 0);
    unit.rotation.y = 0.56 + p * 5.02 + state.angle;
    renderer.render(scene, camera);
  }
  viewer.prepend(canvas);
  canvas.setAttribute(
    "aria-label",
    "Maquette du groupe KEMAGE. Utilisez les boutons de rotation ou faites glisser horizontalement.",
  );
  function resize() {
    const w = viewer.clientWidth,
      h = viewer.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    draw();
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(viewer);
  gsap.registerPlugin(ScrollTrigger);
  section.classList.add("live");
  orbit.hidden = false;
  let last = -1;
  const motion = gsap.to(state, {
    progress: 1,
    ease: "none",
    onUpdate: draw,
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.42,
      onUpdate(self) {
        const next=Math.min(2,Math.floor(self.progress*3));
        if(last!==next){chapter(next);last=next;}
        section.querySelector<HTMLElement>(".progress")!.style.transform =
          "scaleX(" + self.progress + ")";
      },
    },
  });
  orbit.querySelectorAll("button").forEach((b, i) =>
    b.addEventListener("click", () => {
      gsap.to(state, {
        angle: state.angle + ((i ? 1 : -1) * Math.PI) / 3,
        overwrite: "auto",
        duration: 0.46,
        ease: "power3.out",
        onUpdate: draw,
      });
    }),
  );
  let previous = 0;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    previous = e.clientX;
    gsap.killTweensOf(state, "angle");
  };
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    state.angle += (e.clientX - previous) * 0.011;
    previous = e.clientX;
    draw();
  };
  canvas.addEventListener("webglcontextlost", () => {
    motion.scrollTrigger?.kill();
    motion.kill();
    observer.disconnect();
    section.classList.remove("live");
    orbit.hidden = true;
    canvas.remove();
  });
}
