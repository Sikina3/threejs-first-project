// colliders_restaurant.js
import * as THREE from "three";
import { scene } from "../scene.js";
import { addCollider } from "../collisions.js";

function setupRestaurantColliders(model, doorHamburger) {
  const resto = model.getObjectByName("Restaurant_hamburger");
  if (!resto) return;

  const box = new THREE.Box3().setFromObject(resto);
  const width = box.max.x - box.min.x;
  const depth = box.max.z - box.min.z;
  const sizeY = box.max.y - box.min.y;
  const centerX = (box.min.x + box.max.x) / 2;
  const centerZ = (box.min.z + box.max.z) / 2;
  const centerY = sizeY / 2;
  const thickness = 0.3;

  // Porte
  const doorBox = new THREE.Box3().setFromObject(doorHamburger);
  const doorCX = (doorBox.min.x + doorBox.max.x) / 2;
  const doorWidth = doorBox.max.x - doorBox.min.x;

  // Mur arrière
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, sizeY, thickness),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  backWall.position.set(centerX, centerY, box.min.z);
  scene.add(backWall);
  addCollider(backWall);

  // Mur gauche
  const leftWall = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, sizeY, depth),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  leftWall.position.set(box.min.x, centerY, centerZ);
  scene.add(leftWall);
  addCollider(leftWall);

  // Mur droit (arrière)
  const rightWall = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, sizeY, depth - 7),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  rightWall.position.set(box.max.x, centerY, centerZ - 3);
  scene.add(rightWall);
  addCollider(rightWall);

  // Mur droit (près de la porte)
  const rightWallNearDoor = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, sizeY, depth - 7),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  rightWallNearDoor.position.set(box.max.x - 6.4, centerY, centerZ + 3);
  scene.add(rightWallNearDoor);
  addCollider(rightWallNearDoor);

  // Façade avant (gauche de la porte)
  const frontLeft = new THREE.Mesh(
    new THREE.BoxGeometry(doorBox.min.x - box.min.x, sizeY, thickness),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  frontLeft.position.set(
    box.min.x + (doorBox.min.x - box.min.x) / 2,
    centerY,
    box.max.z
  );
  scene.add(frontLeft);
  addCollider(frontLeft);

  // Façade avant (droite de la porte)
  const frontRight = new THREE.Mesh(
    new THREE.BoxGeometry(
      box.max.x - (doorCX + doorWidth / 2) - 6.5,
      sizeY,
      thickness
    ),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  frontRight.position.set(
    (doorCX + doorWidth / 2 + box.max.x) / 2 - 3,
    centerY,
    box.max.z
  );
  scene.add(frontRight);
  addCollider(frontRight);
}

export { setupRestaurantColliders };
