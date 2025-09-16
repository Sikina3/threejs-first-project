import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// === Scene de base ===
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 5, 10);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// === Charger ton modèle GLB ===
const loader = new GLTFLoader();
loader.load("monModele.glb", (gltf) => {
  scene.add(gltf.scene);
});

// === Générer les particules pluie ===
const rainCount = 10000;
const rainGeometry = new THREE.BufferGeometry();
const rainPositions = [];

for (let i = 0; i < rainCount; i++) {
  const x = (Math.random() - 0.5) * 100; // largeur zone
  const y = Math.random() * 100;         // hauteur max
  const z = (Math.random() - 0.5) * 100; // profondeur zone
  rainPositions.push(x, y, z);
}

rainGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(rainPositions, 3)
);

const rainMaterial = new THREE.PointsMaterial({
  color: 0xaaaaaa,
  size: 0.1,
  transparent: true,
});

const rain = new THREE.Points(rainGeometry, rainMaterial);
scene.add(rain);

// === Animation ===
function animate() {
  requestAnimationFrame(animate);

  const positions = rainGeometry.attributes.position.array;
  for (let i = 0; i < positions.length; i += 3) {
    positions[i + 1] -= 0.2; // vitesse de chute (axe Y)
    if (positions[i + 1] < 0) {
      positions[i + 1] = 100; // réinitialise en haut
    }
  }
  rainGeometry.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
}
animate();
