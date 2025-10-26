import * as THREE from "three";
import { scene } from "../scene";
import { addCollider } from "../collisions";

function setup_corbeil_colliders(model) {
  const found = [];

  model.traverse((obj) => {
    if (obj.name && obj.name.startsWith("corps_poubelle_")) {
      addCollider(obj);
      found.push(obj.name);
    }
  });

  console.log(`✅ ${found.length} corbeilles détectées:`, found);
}

function setup_lampadaire_colliders(model) {
  model.traverse((obj) => {
    if (obj.name && obj.name.startsWith("lampadaire")) {
      addCollider(obj);
    }
  });
}

function setup_car_colliders(model){
  model.traverse((obj) => {
    if (obj.name && obj.name.startsWith("Car")) {
      addCollider(obj);
    }
  });
}

export { setup_corbeil_colliders, setup_lampadaire_colliders, setup_car_colliders };
