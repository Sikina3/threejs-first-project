// controls.js
import { PointerLockControls } from "three/examples/jsm/controls/PointerLockControls.js";
import { camera, renderer, scene } from "./scene.js";

const controls = new PointerLockControls(camera, renderer.domElement);
scene.add(controls.getObject());

const keys = {};

// clavier
document.addEventListener("keydown", (e) => (keys[e.code] = true));
document.addEventListener("keyup", (e) => (keys[e.code] = false));

// fonction pour activer le lock souris
function enablePointerLock() {
  controls.lock();
}

export { controls, keys, enablePointerLock };
