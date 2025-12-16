// collisions.js
import * as THREE from "three";

const colliders = [];

/**
 * Ajoute un objet à la liste des obstacles.
 * Calcule sa boîte englobante (Bounding Box) pour les tests.
 * object : THREE.Object3D (Mesh ou Group)
 */
function addCollider(object) {
  const box = new THREE.Box3().setFromObject(object);
  colliders.push({ object, box });
}

/**
 * Vérifie si la position future du joueur entre en collision avec un obstacle.
 * newPosition : THREE.Vector3 (Position future potentielle)
 * return true si une collision est détectée
 */
function checkCollisions(newPosition) {
  // Dimensions approximatives du joueur (largeur, hauteur, profondeur)
  const playerSize = new THREE.Vector3(1, 2.5, 1);
  
  // Création de la boîte englobante du joueur à la nouvelle position
  const playerBox = new THREE.Box3().setFromCenterAndSize(
    newPosition.clone(),
    playerSize
  );

  for (let c of colliders) {
    // Mise à jour de la box de l'obstacle (au cas où il aurait bougé)
    c.box.setFromObject(c.object);
    
    // Test d'intersection entre la box du joueur et celle de l'obstacle
    if (c.box.intersectsBox(playerBox)) {
      return true;
    }
  }
  return false;
}

export { colliders, addCollider, checkCollisions };
