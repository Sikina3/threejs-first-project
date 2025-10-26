// colliders_buildings.js
import { addCollider } from "../collisions";
import * as THREE from "three";
import { scene } from "../scene.js";

const buildingNames = [
  "Appartement_1",
  "Appartement_2",
  "Appartement_3",
  "Hopital",
  // "Maternelle",
  "Poste_de_police",
  "Maison",
  "Magasin_de_tortue",
];

function setupBuildingColliders(model) {
  model.traverse((child) => {
    if (child.name && buildingNames.includes(child.name)) {
      addCollider(child);

      // debug visuel
      if (window.DEBUG_COLLISIONS) {
        const box = new THREE.Box3().setFromObject(child);
        const helper = new THREE.Box3Helper(box, 0xff0000);
        scene.add(helper);
      }
    }
  });
}

export { setupBuildingColliders };
