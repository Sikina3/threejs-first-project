import * as THREE from "three";

// Création de la scène Three.js
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Couleur bleu ciel par défaut

// Configuration de la caméra (FOV, Ratio, Near, Far)
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 2.5, 5); // Position initiale du joueur

// Configuration du moteur de rendu
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.shadowMap.enabled = true; // Activer les ombres
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

export { scene, camera, renderer };
