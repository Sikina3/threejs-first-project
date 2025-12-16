import * as THREE from "three";
import { scene } from "./scene.js";

let rainSystem, rainGeo, rainCount = 15000;
let rainMaterial;
let isRaining = false;

// Initialisation du système de pluie
function createRain() {
  rainGeo = new THREE.BufferGeometry();
  const positions = [];
  const velocities = [];

  for (let i = 0; i < rainCount; i++) {
    // Positions aléatoires dans une zone autour du centre
    positions.push(
      Math.random() * 400 - 200, // x
      Math.random() * 500 - 250, // y
      Math.random() * 400 - 200  // z
    );
    velocities.push(0); // vitesse initiale
  }

  rainGeo.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );

  rainMaterial = new THREE.PointsMaterial({
    color: 0xaaaaaa,
    size: 0.3, // Taille des gouttes
    transparent: true,
    opacity: 0.8,
  });

  rainSystem = new THREE.Points(rainGeo, rainMaterial);
  rainSystem.visible = false; // Caché par défaut
  scene.add(rainSystem);
}

function toggleRain(state) {
  isRaining = state;
  if (rainSystem) {
    rainSystem.visible = isRaining;
  }
}

// Mise à jour de la position des gouttes à chaque frame
function updateRain() {
  if (!isRaining || !rainSystem) return;

  const positions = rainSystem.geometry.attributes.position.array;

  for (let i = 0; i < rainCount; i++) {
    const index = i * 3;
    
    // Faire tomber la goutte
    positions[index + 1] -= 0.7 + Math.random() * 0.1;
    
    // Effet de vent (léger déplacement en x)
    positions[index] -= 0.1;

    // Réinitialiser si la goutte passe sous le sol
    if (positions[index + 1] < -10) {
      positions[index + 1] = 200;
      positions[index] = Math.random() * 400 - 200; // Reset x pour rester dans la zone
    }
  }

  rainSystem.geometry.attributes.position.needsUpdate = true;
}

export { createRain, toggleRain, updateRain };
