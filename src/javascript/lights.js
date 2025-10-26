import * as THREE from "three";
import { scene } from "./scene";

let dirLight, hemiLight, ambientLight;

function addLights() {
  dirLight = new THREE.DirectionalLight(0xffffff, 2);
  dirLight.position.set(10, 20, 10);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 2048;
  dirLight.shadow.mapSize.height = 2048;
  scene.add(dirLight);

  hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
  hemiLight.position.set(0, 20, 0);
  scene.add(hemiLight);

  ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
  scene.add(ambientLight);
}

function setGlobalLight(night) {
  if (night) {
    dirLight.intensity = 0;
    hemiLight.intensity = 0.1;
    ambientLight.intensity = 0.05;
  } else {
    dirLight.intensity = 2;
    hemiLight.intensity = 0.6;
    ambientLight.intensity = 0.3;
  }
}

export { addLights, setGlobalLight };
