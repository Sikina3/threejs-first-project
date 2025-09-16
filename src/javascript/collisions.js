// collisions.js
import * as THREE from "three";

const colliders = [];

/**
 * Ajoute un objet comme collider.
 * object : THREE.Object3D (Mesh ou Group)
 */
function addCollider(object) {
  const box = new THREE.Box3().setFromObject(object);
  colliders.push({ object, box });
}

/**
 * Vérifie collision avec la position passée (centre du joueur).
 * newPosition : THREE.Vector3
 * return true si collision
 */
function checkCollisions(newPosition) {
  // taille approximative du joueur (ajuste si besoin)
  const playerSize = new THREE.Vector3(1, 2.5, 1);
  const playerBox = new THREE.Box3().setFromCenterAndSize(
    newPosition.clone(),
    playerSize
  );

  for (let c of colliders) {
    // mettre à jour la box du collider (si l'objet bouge ou si c'est nécessaire)
    c.box.setFromObject(c.object);
    if (c.box.intersectsBox(playerBox)) {
      return true;
    }
  }
  return false;
}

export { colliders, addCollider, checkCollisions };
