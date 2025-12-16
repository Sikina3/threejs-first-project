// controls.js
import { PointerLockControls } from "three/examples/jsm/controls/PointerLockControls.js";
import { camera, renderer, scene } from "./scene.js";

// Initialisation des contrôles PointerLock (vue FPS)
const controls = new PointerLockControls(camera, renderer.domElement);
scene.add(controls.getObject());

const keys = {};

// Gestion des événements clavier (appui/relâchement)
document.addEventListener("keydown", (e) => (keys[e.code] = true));
document.addEventListener("keyup", (e) => (keys[e.code] = false));

// Active le verrouillage du curseur pour la navigation
function enablePointerLock() {
  controls.lock();
}

export { controls, keys, enablePointerLock };
