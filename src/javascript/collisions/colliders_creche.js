import * as THREE from "three";
import { scene } from "../scene";
import { addCollider } from "../collisions";

function setupCrecheColliders(model, doorLeft, doorRight) {
  const creche = model.getObjectByName("Maternelle");

  if (!creche) {
    console.log("creche n'existe pas");
  }

  const box = new THREE.Box3().setFromObject(creche);
  const width = box.max.x - box.min.x;
  const depth = box.max.z - box.min.z;
  const height = box.max.y - box.min.y;

  const centerX = (box.min.x + box.max.x) / 2;
  const centerZ = (box.min.z + box.max.z) / 2;
  const centerY = height / 2;
  const thickness = 0.3;

  //Tracage de mur
  const leftwall = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, thickness),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  leftwall.position.set(centerX, centerY, box.min.z);
  scene.add(leftwall);
  addCollider(leftwall);

  const rightWall = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, thickness),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  rightWall.position.set(centerX, centerY, box.max.z);
  scene.add(rightWall);
  addCollider(rightWall);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, height, depth),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  backWall.position.set(box.min.x, centerY, centerZ);
  scene.add(backWall);
  addCollider(backWall);

  const centerwallL = new THREE.Mesh(
    new THREE.BoxGeometry(width / 2 - 5, height, thickness),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  centerwallL.position.set(centerX + 2.3, centerY, centerZ - 1);
  scene.add(centerwallL);
  addCollider(centerwallL);

  const centerwallR = new THREE.Mesh(
    new THREE.BoxGeometry(width / 2 - 5, height, thickness),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  centerwallR.position.set(centerX - 2.3, centerY, centerZ - 1);
  scene.add(centerwallR);
  addCollider(centerwallR);

  const rightFront = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, height, depth - 5),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  rightFront.position.set(box.max.x, centerY, centerZ + 2);
  scene.add(rightFront);
  addCollider(rightFront);

  const leftFront = new THREE.Mesh(
    new THREE.BoxGeometry(thickness, height, depth / 2 - 10),
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );
  leftFront.position.set(box.max.x, centerY, centerZ - 10.9);
  scene.add(leftFront);
  addCollider(leftFront);
}

export { setupCrecheColliders };
