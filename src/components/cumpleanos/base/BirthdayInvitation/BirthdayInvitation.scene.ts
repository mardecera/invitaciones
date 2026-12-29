import {
  Color,
  DoubleSide,
  InstancedMesh,
  MeshBasicMaterial,
  Object3D,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
} from "three";
import { createOpeningTimeline } from "./BirthdayInvitation.helpers";
import type { CoverScene } from "./BirthdayInvitation.types";
import { createWaxSeal } from "./BirthdayInvitation.wax";

export const createCoverScene = (
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  style: CSSStyleDeclaration,
): CoverScene => {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(1000, 667, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(0, 3, 1, -1, 0.1, 10);
  camera.position.z = 6;
  const texture = new Texture(image);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  const { timeline, envelope } = createOpeningTimeline();
  const wax = createWaxSeal(texture, timeline);
  scene.add(wax.seal);

  const confetti = new InstancedMesh(
    new PlaneGeometry(0.035, 0.065),
    new MeshBasicMaterial({ side: DoubleSide }),
    32,
  );
  const palette = ["#f17157", "#d5a238", "#ac3529"];
  const pieces = Array.from({ length: confetti.count }, (_, index) => {
    confetti.setColorAt(index, new Color(palette[index % palette.length]));
    return { x: Math.random() * 3, delay: Math.random() * 0.25 };
  });
  const piece = new Object3D();
  confetti.frustumCulled = false;
  confetti.visible = false;
  scene.add(confetti);
  const render = () => {
    const { fold, lift, drop, fade, confettiTime } = envelope;
    style.setProperty("--fold-angle", `${180 * fold}deg`);
    style.setProperty("--flap-layer", fold < 0.5 ? "4" : "1");
    style.setProperty("--drop", String(drop));
    style.setProperty("--shell-opacity", String(1 - fade));
    style.setProperty("--lift", String(lift));
    confetti.visible = confettiTime > 0;
    if (confetti.visible) {
      pieces.forEach(({ x, delay }, index) => {
        const t = (confettiTime - delay) / 0.75;
        piece.position.set(
          x + 0.18 * Math.sin(index + t * 6),
          1.1 - 2.3 * t,
          4,
        );
        piece.rotation.set(9 * t, index, index + 4 * t);
        piece.updateMatrix();
        confetti.setMatrixAt(index, piece.matrix);
      });
      confetti.instanceMatrix.needsUpdate = true;
    }
    renderer.render(scene, camera);
  };

  const open = (onComplete: () => void) => {
    render();
    style.setProperty("--seal-opacity", "0");
    timeline.eventCallback("onUpdate", render);
    timeline.eventCallback("onComplete", onComplete);
    timeline.play();
  };

  const dispose = () => {
    timeline.kill();
    for (const key of [
      "--seal-opacity",
      "--fold-angle",
      "--flap-layer",
      "--drop",
      "--shell-opacity",
      "--lift",
    ]) {
      style.removeProperty(key);
    }
    texture.dispose();
    wax.dispose();
    confetti.geometry.dispose();
    confetti.material.dispose();
    confetti.dispose();
    renderer.dispose();
  };

  return { open, dispose };
};
