import { controls, keys, enablePointerLock } from "./controls.js";
import { checkCollisions, colliders, addCollider } from "./collisions.js";
import { scene, camera, renderer } from "./scene.js";
import { addLights } from "./lights.js";
import { loadCityModel, doorHamburger } from "./loaders.js";
import * as THREE from "three";

addLights();
loadCityModel("/resources/models/ville.glb");

const sceneCont = document.getElementById("scene-container");
renderer.setSize(sceneCont.clientWidth, sceneCont.clientHeight);
sceneCont.appendChild(renderer.domElement);
sceneCont.addEventListener("click", enablePointerLock);

window.addEventListener("resize", () => {
  camera.aspect = sceneCont.clientWidth / sceneCont.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(sceneCont.clientWidth, sceneCont.clientHeight);
});

const clock = new THREE.Clock();

// état de la porte
const doorHamburgerState = {
  isOpen: false,
  animating: false
};

// fonction toggle pour ouvrir / fermer
function toggleDoor(door, state) {
  if (!door || state.animating) return;

  state.animating = true;
  const duration = 1; // secondes
  const startRotation = door.rotation.y;
  const targetRotation = state.isOpen
    ? startRotation + Math.PI / 2 // fermer
    : startRotation - Math.PI / 2; // ouvrir

  // si on ouvre, on retire la collision
  if (!state.isOpen) {
    const index = colliders.findIndex(c => c.object === door);
    if (index !== -1) colliders.splice(index, 1);
  }

  const animStart = performance.now();

  function animate(time) {
    const t = Math.min((time - animStart) / (duration * 1000), 1);
    door.rotation.y = THREE.MathUtils.lerp(startRotation, targetRotation, t);

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      state.isOpen = !state.isOpen;
      state.animating = false;

      // si on referme, on remet le collider
      if (!state.isOpen) addCollider(door);
    }
  }

  requestAnimationFrame(animate);
}

// interaction clavier
document.addEventListener("keydown", (e) => {
  if (e.code === "KeyE" && doorHamburger) {
    const player = controls.getObject();
    const distance = player.position.distanceTo(doorHamburger.position);
    if (distance < 3) {
      toggleDoor(doorHamburger, doorHamburgerState);
    }
  }
});

function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  const speed = 5; // unités / seconde
  const moveDistance = speed * delta;

  const player = controls.getObject();
  const oldPos = player.position.clone();

  if (keys["KeyW"]) controls.moveForward(moveDistance);
  if (keys["KeyS"]) controls.moveForward(-moveDistance);
  if (keys["KeyA"]) controls.moveRight(-moveDistance);
  if (keys["KeyD"]) controls.moveRight(moveDistance);

  const newPos = player.position.clone();
  if (checkCollisions(newPos)) {
    player.position.copy(oldPos);
  }

  // verrouiller la hauteur
  player.position.y = 2.5;

  renderer.render(scene, camera);
}

animate();
