// loaders.js
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { scene } from "./scene.js";
import * as THREE from "three";
import { addCollider } from "./collisions.js";

const buildingNames = [
  "Appartement_1",
  "Appartement_2",
  "Appartement_3",
  "Hopital",
  "Maternelle",
  "Poste_de_police",
  "Maison",
  "Magasin_de_tortue",
  // "Restaurant_hamburger",
];

let car, car2;
let doorHamburger;

function loadCityModel(url) {
  const loader = new GLTFLoader();

  loader.load(
    url,
    (gltf) => {
      console.log("Modèle chargé: ", gltf);
      const model = gltf.scene;
      scene.add(model);

      model.traverse((child) => {
        if (child.name) {
          console.log("Objet trouvé:", child.name);
        }
      });

      doorHamburger = model.getObjectByName("Porte_Hamburger");
      if (doorHamburger) {
        addCollider(doorHamburger);
      }

      car = model.getObjectByName("Car001");
      car2 = model.getObjectByName("Car003");

      // traverse sans filtrer par isMesh — on ajoute tout objet dont le nom match
      model.traverse((child) => {
        if (child.name && buildingNames.includes(child.name)) {
          addCollider(child);

          // debug visuel : afficher la Box3 si tu veux (active en mettant window.DEBUG_COLLISIONS = true)
          if (window.DEBUG_COLLISIONS) {
            const box = new THREE.Box3().setFromObject(child);
            const helper = new THREE.Box3Helper(box, 0xff0000);
            // garde une référence si tu veux le retirer après
            scene.add(helper);
          }
        }

        if (child.name === "Restaurant_hamburger") {
          // calculer la box englobante du resto
          const box = new THREE.Box3().setFromObject(child);
          const width = box.max.x - box.min.x;
          const depth = box.max.z - box.min.z;
          const sizeY = box.max.y - box.min.y;

          const thickness = 0.3; // épaisseur "arbitraire", pas grave si approximatif
          // const doorWidth = 2; // largeur de la porte (ajuste à ton modèle)
          const centerX = (box.min.x + box.max.x) / 2;
          const centerZ = (box.min.z + box.max.z) / 2;
          const centerY = sizeY / 2;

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

          // Mur droit
          const rightWall = new THREE.Mesh(
            new THREE.BoxGeometry(thickness, sizeY, depth),
            new THREE.MeshBasicMaterial({
              color: 0xff0000,
              opacity: 0.5,
              visible: true,
            })
          );
          rightWall.position.set(box.max.x, centerY, centerZ);
          scene.add(rightWall);
          addCollider(rightWall);

          // Façade avant : coupée en deux parties (gauche et droite de la porte)
          const frontLeft = new THREE.Mesh(
            new THREE.BoxGeometry(doorBox.min.x - box.min.x, sizeY, thickness),
            new THREE.MeshBasicMaterial({
              color: 0x00ff00,
              opacity: 0.3,
              visible: true,
            })
          );
          frontLeft.position.set(
            box.min.x + (doorBox.min.x - box.min.x) / 2,
            centerY,
            box.max.z
          );
          scene.add(frontLeft);
          addCollider(frontLeft);

          const frontRight = new THREE.Mesh(
            new THREE.BoxGeometry(
              box.max.x - (doorCX + doorWidth / 2),
              sizeY,
              thickness
            ),
            new THREE.MeshBasicMaterial({
              color: 0xff00ff,
              opacity: 0.4,
              visible: true,
            })
          );
          frontRight.position.set(
            (doorCX + doorWidth / 2 + box.max.x) / 2,
            centerY,
            box.max.z
          );
          scene.add(frontRight);
          addCollider(frontRight);
        }
      });

      console.log(
        "colliders count:",
        (window.collidersCount = (window.collidersCount || 0) + 1)
      );
      // plus utile: afficher la longueur réelle après ajout
      import("./collisions.js").then((m) =>
        console.log("colliders length:", m.colliders.length)
      );
    },
    undefined,
    (error) => {
      console.error("Erreur lors du chargement GLB: ", error);
    }
  );
}

export { loadCityModel, car, car2, doorHamburger };
