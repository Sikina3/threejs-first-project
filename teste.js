import * as THREE from "three";
import { PointerLockControls } from "three/examples/jsm/controls/PointerLockControls.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Sky blue background

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 1.7, 5); // Start slightly above the ground

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Lighting
const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
scene.add(light);

//sol
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshPhongMaterial({ color: 0x228b22 }) // Forest green
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

//ajout du cube
const cube = new THREE.BoxGeometry(2, 2, 2);
const cubeMaterial = new THREE.MeshPhongMaterial({ color: 0xff0000 }); // Red color
for (let i = 0; i < 10; i++) {
  const cubeMesh = new THREE.Mesh(cube, cubeMaterial);
  cubeMesh.position.set(
    (Math.random() - 0.5) * 50,
    1,
    (Math.random() - 0.5) * 50
  );
  scene.add(cubeMesh);
}

const controls = new PointerLockControls(camera, document.body);
scene.add(controls.getObject());

document.addEventListener("click", () => {
  controls.lock();
});

const keys = { forward: false, backward: false, left: false, right: false };
const velocity = new THREE.Vector3();
const direction = new THREE.Vector3();
const speed = 5.0;

document.addEventListener("keydown", (event) => {
  if (event.code === "KeyW") keys.forward = true;
  if (event.code === "KeyS") keys.backward = true;
  if (event.code === "KeyA") keys.left = true;
  if (event.code === "KeyD") keys.right = true;
});

document.addEventListener("keyup", (event) => {
  if (event.code === "KeyW") keys.forward = false;
  if (event.code === "KeyS") keys.backward = false;
  if (event.code === "KeyA") keys.left = false;
  if (event.code === "KeyD") keys.right = false;
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();

  velocity.set(0, 0, 0);
  direction.set(0, 0, 0);

  if (keys.forward) direction.z += 1; // W = avancer
  if (keys.backward) direction.z -= 1; // S = reculer
  if (keys.left) direction.x -= 1; // A = gauche
  if (keys.right) direction.x += 1; // D = droite

  if (direction.length() > 0) {
    direction.normalize();
    velocity.copy(direction).multiplyScalar(speed * delta);
    controls.moveRight(velocity.x);
    controls.moveForward(velocity.z);
  }

  controls.getObject().position.y = 1.7;
  renderer.render(scene, camera);
}

animate();
