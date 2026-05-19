import * as THREE from "three";
import { SparkRenderer, SplatMesh } from "@sparkjsdev/spark";

function initSplatSpecimen(stage) {
  if (stage.dataset.splatReady === "true") return;
  stage.dataset.splatReady = "true";

  const splatUrl = stage.dataset.splatUrl;
  const specimenLabel = stage.dataset.splatLabel || "SPECIMEN";
  const specimenScale = Number(stage.dataset.splatScale || 1.18);
  const canvasHost = stage.querySelector(".splat-canvas");
  const loader = stage.querySelector(".splat-loader span");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.01, 100);
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  canvasHost.appendChild(renderer.domElement);

  const spark = new SparkRenderer({ renderer });
  scene.add(spark);

  const pivot = new THREE.Group();
  pivot.position.set(0, 0, -3);
  pivot.rotation.set(-0.08, 0.22, 0);
  scene.add(pivot);

  const specimen = new SplatMesh({
    url: splatUrl,
    onProgress(event) {
      if (!loader || !event.lengthComputable) return;
      const percent = Math.max(1, Math.min(99, Math.round((event.loaded / event.total) * 100)));
      loader.textContent = `LOADING 3D SPECIMEN ${percent}%`;
    },
    onLoad() {
      stage.classList.add("is-loaded");
      if (loader) loader.textContent = "3D SPECIMEN READY";
    }
  });

  specimen.quaternion.set(1, 0, 0, 0);
  specimen.scale.setScalar(specimenScale);
  pivot.add(specimen);

  specimen.initialized.catch((error) => {
    stage.classList.add("is-error");
    if (loader) loader.textContent = "3D SPECIMEN LOAD FAILED";
    console.error(`${specimenLabel} splat failed to load`, error);
  });

  let targetX = pivot.rotation.x;
  let targetY = pivot.rotation.y;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  function resize() {
    const rect = canvasHost.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    camera.position.set(0, 0, 0);
    specimen.scale.setScalar(width < 520 ? specimenScale * 0.83 : specimenScale);
  }

  function pointerDown(event) {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    stage.classList.add("is-dragging");
    stage.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  }

  function pointerMove(event) {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    targetY += dx * 0.010;
    targetX += dy * 0.007;
    targetX = Math.max(-0.9, Math.min(0.72, targetX));
    event.preventDefault();
  }

  function pointerUp(event) {
    dragging = false;
    stage.classList.remove("is-dragging");
    stage.releasePointerCapture?.(event.pointerId);
  }

  stage.addEventListener("pointerdown", pointerDown);
  stage.addEventListener("pointermove", pointerMove);
  stage.addEventListener("pointerup", pointerUp);
  stage.addEventListener("pointercancel", pointerUp);

  const observer = new ResizeObserver(resize);
  observer.observe(canvasHost);
  resize();

  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const t = clock.getElapsedTime();
    if (!dragging) {
      targetY += 0.0026;
      targetX += (Math.sin(t * 0.75) * 0.08 - targetX + 0.04) * 0.012;
    }
    pivot.rotation.x += (targetX - pivot.rotation.x) * 0.09;
    pivot.rotation.y += (targetY - pivot.rotation.y) * 0.09;
    renderer.render(scene, camera);
  });
}

function initAllButterflySplats() {
  document.querySelectorAll("[data-splat-specimen]").forEach(initSplatSpecimen);
}

function scheduleButterflySplatInit() {
  initAllButterflySplats();
  window.setTimeout(initAllButterflySplats, 120);
  window.setTimeout(initAllButterflySplats, 520);
  window.setTimeout(initAllButterflySplats, 1400);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", scheduleButterflySplatInit);
} else {
  scheduleButterflySplatInit();
}

window.addEventListener("load", scheduleButterflySplatInit);
