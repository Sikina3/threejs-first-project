// main.js
import { controls, keys, enablePointerLock } from "./controls.js";
import { checkCollisions, colliders, addCollider } from "./collisions.js";
import { scene, camera, renderer } from "./scene.js";
import { addLights, setGlobalLight } from "./lights.js";
import {
  loadCityModel,
  doorHamburger,
  doorMat1,
  doorMat2,
  car,
  car2,
} from "./loaders.js";
import * as THREE from "three";
import { enableDragAndDrop, setDragEnabled } from "./move_corbeil.js";
import { showFeedback } from "./feedback.js";
import { createRain, toggleRain, updateRain } from "./weather.js";

// Initialisation des lumières et de la pluie
addLights();
createRain();
loadCityModel("/resources/models/ville.glb", onModelLoaded);

// Variable pour gérer l'état jour/nuit
let isNight = false;

const sceneCont = document.getElementById("scene-container");
renderer.setSize(sceneCont.clientWidth, sceneCont.clientHeight);
sceneCont.appendChild(renderer.domElement);
sceneCont.addEventListener("click", enablePointerLock);

// Gestion du redimensionnement de la fenêtre
window.addEventListener("resize", () => {
  camera.aspect = sceneCont.clientWidth / sceneCont.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(sceneCont.clientWidth, sceneCont.clientHeight);
});

const clock = new THREE.Clock();

const lamp = []; // Tableau pour stocker les lumières des lampadaires

// Callback appelé une fois le modèle chargé
function onModelLoaded(model) {
  model.traverse((obj) => {
    // Si l'objet est un lampadaire, on lui ajoute une lumière
    if (obj.name && obj.name.startsWith("lampadaire")) {
      const spot = new THREE.SpotLight(0xffeeaa, 20, 20, Math.PI / 4, 0.3, 2);
      spot.position.set(
        obj.position.x + 0.1,
        obj.position.y + 0.8,
        obj.position.z
      );
      spot.target.position.set(
        obj.position.x,
        obj.position.y - 5,
        obj.position.z
      );
      scene.add(spot);
      scene.add(spot.target);
      lamp.push(spot);
    }
  });
}

// Gestion du bouton lumière
document.getElementById("btn-light").addEventListener("click", () => {
  isNight = !isNight;
  setNightMode(isNight);
});

// Gestion du bouton pluie
document.getElementById("btn-rain").addEventListener("click", () => {
  isRaining = !isRaining;
  toggleRain(isRaining);
  showFeedback(isRaining ? "Pluie activée" : "Pluie désactivée");
});

let isRaining = false;
// Gestion des raccourcis clavier
document.addEventListener("keydown", (e) => {
  if (e.code === "KeyP") {
    isRaining = !isRaining;
    toggleRain(isRaining);
    showFeedback(isRaining ? "Pluie activée" : "Pluie désactivée");
  }
  if (e.code === "KeyL") {
    isNight = !isNight;
    setNightMode(isNight);
  }
});

// Fonction pour basculer entre jour et nuit
function setNightMode(night) {
  lamp.forEach((spot) => {
    spot.visible = night;
  });

  setGlobalLight(night);

  scene.background = night
    ? new THREE.Color(0x000022)
    : new THREE.Color(0x87ceeb);

  showFeedback(night ? "Mode Nuit" : "Mode Jour");
}

// ===========================
// Gestion des portes
// ===========================

// état de la porte hamburger
const doorHamburgerState = {
  isOpen: false,
  animating: false,
};

// état des portes de la crèche (side: "left" ou "right")
const doorMat1State = { isOpen: false, animating: false, side: "right" }; // porte droite
const doorMat2State = { isOpen: false, animating: false, side: "left" }; // porte gauche

// fonction toggle générique (gère sens gauche/droite)
// Fonction générique pour ouvrir/fermer une porte
// Gère l'animation de rotation
function toggleDoor(door, state) {
  if (!door || state.animating) return;

  state.animating = true;
  const duration = 1; // durée en secondes
  const startRotation = door.rotation.y;
  const angle = Math.PI / 2;
  const direction = state.side === "left" ? -1 : 1;
  
  // Calcul de la rotation cible selon l'état actuel
  const delta = (state.isOpen ? -1 : 1) * direction * angle;
  const targetRotation = startRotation + delta;

  const animStart = performance.now();

  function animate(time) {
    const t = Math.min((time - animStart) / (duration * 1000), 1);
    door.rotation.y = THREE.MathUtils.lerp(startRotation, targetRotation, t);

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      state.isOpen = !state.isOpen;
      state.animating = false;
    }
  }

  requestAnimationFrame(animate);
}

// interaction clavier
document.addEventListener("keydown", (e) => {
  if (e.code === "KeyE") {
    const player = controls.getObject();

    // porte hamburger
    if (
      doorHamburger &&
      player.position.distanceTo(doorHamburger.position) < 3
    ) {
      toggleDoor(doorHamburger, doorHamburgerState);
      showFeedback(
        doorHamburgerState.isOpen ? "Porte fermée" : "Porte ouverte"
      );
    }

    // porte maternelle droite
    if (doorMat1 && player.position.distanceTo(doorMat1.position) < 3) {
      toggleDoor(doorMat1, doorMat1State);
      showFeedback(doorMat1State.isOpen ? "Porte fermée" : "Porte ouverte");
    }

    // porte maternelle gauche
    if (doorMat2 && player.position.distanceTo(doorMat2.position) < 3) {
      toggleDoor(doorMat2, doorMat2State);
      showFeedback(doorMat2State.isOpen ? "Porte fermée" : "Porte ouverte");
    }
  }

  if (e.code === "KeyR") {
    if (document.pointerLockElement) {
      // quitter pointer lock pour voir la souris
      document.exitPointerLock();
      setDragEnabled(true);
      console.log("Mode Drag activé");
    } else {
      // relancer pointer lock pour revenir en FPS
      const sceneCont = document.getElementById("scene-container");
      sceneCont.requestPointerLock();
      setDragEnabled(false);
      console.log("Mode FPS activé");
    }
  }
});

let car2direction = 1;
let car2rotation = 190;

// Gestion du déplacement des voitures
function moveCars(delta) {
  if (car) {
    car.position.z -= 2 * delta;
  }
  if (car2) {
    car2.position.x += car2direction * delta;
    car2.rotation.y = car2rotation;

    // Demi-tour si la voiture atteint les limites
    if (car2.position.x > 130.39646816253662) {
      car2direction = -1;
      car2rotation = -1.5707963267948966;
    } else if (car2.position.x < -20) {
      car2direction = 1;
      car2rotation = 190;
    }
  }
}

// ===========================
// Boucle d'animation
// ===========================
function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();

  updateRain(); // Animation de la pluie
  moveCars(1);

  const speed = 5; // Vitesse de déplacement
  const moveDistance = speed * delta;

  const player = controls.getObject();
  const oldPos = player.position.clone();

  // Déplacement du joueur
  if (keys["KeyW"]) controls.moveForward(moveDistance);
  if (keys["KeyS"]) controls.moveForward(-moveDistance);
  if (keys["KeyA"]) controls.moveRight(-moveDistance);
  if (keys["KeyD"]) controls.moveRight(moveDistance);

  // Vérification des collisions
  const newPos = player.position.clone();
  if (checkCollisions(newPos)) {
    player.position.copy(oldPos);
  }

  // Verrouiller la hauteur du joueur (pour ne pas voler)
  player.position.y = 2.5;

  renderer.render(scene, camera);
}

enableDragAndDrop();

animate();
