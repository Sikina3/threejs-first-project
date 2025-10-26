// loaders.js
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { scene } from "./scene.js";
import { setupBuildingColliders } from "./collisions/colliders_buildings.js";
import { setupRestaurantColliders } from "./collisions/colliders.restaurant.js";
import { setupFenceColliders } from "./collisions/colliders_fefy.js";
import { setupCrecheColliders } from "./collisions/colliders_creche.js";
import {
  setup_corbeil_colliders,
  setup_lampadaire_colliders,
  setup_car_colliders,
} from "./collisions/othre_colliders.js";

let car, car2, doorHamburger, doorMat1, doorMat2;

function loadCityModel(url, onLoaded) {
  const loader = new GLTFLoader();

  function listObjects(object, depth = 0) {
    console.log("  ".repeat(depth) + object.name);
    object.children.forEach((child) => listObjects(child, depth + 1));
  }

  loader.load(
    url,
    (gltf) => {
      console.log("Modèle chargé:", gltf);
      const model = gltf.scene;
      scene.add(model);
      listObjects(model);
      console.log(listObjects);

      // références utiles
      doorHamburger = model.getObjectByName("Porte_Hamburger");
      doorMat1 = model.getObjectByName("porte_droite_maternelle");
      doorMat2 = model.getObjectByName("porte_gauche_maternelle");
      car = model.getObjectByName("Car002");
      car2 = model.getObjectByName("Car003");

      // appeler les fonctions spécialisées
      setupBuildingColliders(model);
      setupRestaurantColliders(model, doorHamburger);
      // passer doorLeft puis doorRight (ici doorMat2 = gauche, doorMat1 = droite)
      setupCrecheColliders(model, doorMat2, doorMat1);
      setupFenceColliders(model);
      setup_car_colliders(model);
      setup_corbeil_colliders(model);
      setup_lampadaire_colliders(model);

      if (onLoaded) onLoaded(model);
    },
    undefined,
    (error) => {
      console.error("Erreur lors du chargement GLB:", error);
    }
  );
}

export { loadCityModel, car, car2, doorHamburger, doorMat1, doorMat2 };
