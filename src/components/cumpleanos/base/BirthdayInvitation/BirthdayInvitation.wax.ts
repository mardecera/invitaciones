import type { gsap } from "gsap";
import {
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  Shape,
  ShapeGeometry,
  TetrahedronGeometry,
  type Texture,
  Vector2,
} from "three";

// Cada grieta va del centro al borde. Las piezas vecinas comparten la misma
// arista para reconstruir el estampado sin huecos antes de la rotura.
const cuts = [
  [
    [0.46, 0.63],
    [0.52, 0.68],
    [0.49, 0.79],
    [0.57, 1],
  ],
  [
    [0.61, 0.6],
    [0.69, 0.56],
    [0.77, 0.66],
    [1, 0.72],
  ],
  [
    [0.61, 0.42],
    [0.58, 0.34],
    [0.71, 0.23],
    [0.68, 0.15],
    [0.8, 0],
  ],
  [
    [0.43, 0.39],
    [0.47, 0.34],
    [0.33, 0.2],
    [0.36, 0.13],
    [0.27, 0],
  ],
  [
    [0.36, 0.57],
    [0.29, 0.52],
    [0.18, 0.62],
    [0, 0.58],
  ],
];

const fragments = [
  { corner: [[1, 1]], x: 0.65, y: 0.75, spin: -1.1, delay: 0.02 },
  { corner: [[1, 0]], x: 1, y: -0.25, spin: 1.4, delay: 0.05 },
  { corner: [], x: 0.08, y: -1, spin: -0.7, delay: 0 },
  { corner: [[0, 0]], x: -0.94, y: -0.4, spin: -1.5, delay: 0.03 },
  { corner: [[0, 1]], x: -0.65, y: 0.8, spin: 0.95, delay: 0.07 },
];

export const createWaxSeal = (
  texture: Texture,
  timeline: gsap.core.Timeline,
) => {
  const seal = new Group();
  seal.position.set(1.5, -0.1, 0);
  seal.scale.setScalar(0.69);
  timeline
    .to(seal.scale, { x: 0.64, y: 0.63, duration: 0.12, ease: "power2.in" }, 0)
    .to(
      seal.scale,
      { x: 0.69, y: 0.69, duration: 0.14, ease: "back.out(2)" },
      "crack",
    );

  fragments.forEach(({ corner, x, y, spin, delay }, index) => {
    const next = cuts[(index + 1) % cuts.length];
    const outline = [
      [0.5, 0.5],
      ...cuts[index],
      ...corner,
      ...next.slice().reverse(),
    ];
    const shape = new Shape(outline.map(([u, v]) => new Vector2(u, v)));
    const geometry = new ShapeGeometry(shape);
    const material = new MeshBasicMaterial({
      map: texture,
      transparent: true,
      side: DoubleSide,
      depthWrite: false,
    });
    const piece = new Mesh(geometry, material);
    // Conservar las UV originales y girar cada trozo sobre su propio centro.
    const cx = x * 0.28;
    const cy = y * 0.28;
    geometry.translate(-0.5 - cx, -0.5 - cy, 0);
    piece.position.set(cx, cy, 0);
    seal.add(piece);

    const release = `release+=${delay}`;
    const rise = 0.1 + y * 0.065;
    timeline
      .to(
        piece.position,
        {
          x: cx + x * 0.045,
          y: cy + y * 0.045,
          duration: 0.08,
          ease: "power3.out",
        },
        `crack+=${delay}`,
      )
      .to(
        piece.position,
        { x: cx + x * 0.88, duration: 0.55, ease: "power1.out" },
        release,
      )
      .to(
        piece.position,
        { y: cy + 0.18 + y * 0.27, duration: rise, ease: "power2.out" },
        release,
      )
      .to(
        piece.position,
        { y: -1.85, duration: 0.55 - rise, ease: "power2.in" },
        `release+=${delay + rise}`,
      )
      .to(
        piece.rotation,
        { x: y, y: x * 1.3, z: spin, duration: 0.55, ease: "power1.in" },
        release,
      )
      .to(
        material,
        { opacity: 0, duration: 0.21, ease: "power1.in" },
        `release+=${delay + 0.31}`,
      );
  });

  const chipGeometry = new TetrahedronGeometry(0.038);
  for (let i = 0; i < 10; i++) {
    const chip = new Mesh(
      chipGeometry,
      new MeshBasicMaterial({
        color: i % 2 ? 0x990e08 : 0xd33728,
      }),
    );
    seal.add(chip);
    const angle = (i * Math.PI) / 5;
    const radius = i % 2 ? 0.92 : 0.68;
    const start = `release+=${i * 0.006}`;
    chip.scale.setScalar(0);
    timeline
      .set(chip.scale, { x: 1, y: 1, z: 1 }, start)
      .to(
        chip.position,
        {
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius,
          duration: 0.36,
          ease: "power2.out",
        },
        start,
      )
      .to(chip.rotation, { x: 4, z: angle, duration: 0.36 }, start)
      .to(
        chip.scale,
        { x: 0, y: 0, z: 0, duration: 0.36, ease: "power2.in" },
        start,
      );
  }

  const dispose = () => {
    chipGeometry.dispose();
    for (const mesh of seal.children) {
      if (!(mesh instanceof Mesh)) continue;
      if (mesh.geometry !== chipGeometry) mesh.geometry.dispose();
      mesh.material.dispose();
    }
  };
  return { seal, dispose };
};
