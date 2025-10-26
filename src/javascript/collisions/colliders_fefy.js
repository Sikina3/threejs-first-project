// colliders_fefy.js
import * as THREE from "three";
import { addCollider } from "../collisions.js";
import { scene } from "../scene.js";

function setupFenceColliders(model) {
  const fefy = model.getObjectByName("fefy");

  if (!fefy) {
    console.warn("Aucun object 'fefy' trouvé");
    return;
  }

  const box = new THREE.Box3().setFromObject(fefy);
  const width = box.max.x - box.min.x;
  const depth = box.max.z - box.min.z;
  const height = box.max.y - box.min.y;
  const centerX = (box.min.x + box.max.x) / 2;
  const centerY = (box.min.y + box.max.y) / 2;
  const centerZ = (box.min.z + box.max.z) / 2;
  const thickness = 0.3;

  const rightwall = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, thickness),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  rightwall.position.set(centerX, centerY, box.min.z + 0.2);
  scene.add(rightwall);
  addCollider(rightwall);

  const backwall = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, height, depth),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  backwall.position.set(box.min.x + 0.2, centerY, centerZ);
  scene.add(backwall);
  addCollider(backwall);

  const leftwall = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, thickness),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  leftwall.position.set(centerX, centerY, box.max.z - 0.2);
  scene.add(leftwall);
  addCollider(leftwall);

  const frontWall_left = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, height, (depth + 6.5) / 2),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  frontWall_left.position.set(box.max.x - 0.2, centerY, centerZ + 4);
  scene.add(frontWall_left);
  addCollider(frontWall_left);

  const frontWall_right = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, height, (depth - 18) / 2),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  frontWall_right.position.set(box.max.x - 0.2, centerY, centerZ - 11);
  scene.add(frontWall_right);
  addCollider(frontWall_right);
}

export { setupFenceColliders };
