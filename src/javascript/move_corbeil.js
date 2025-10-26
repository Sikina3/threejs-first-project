import * as THREE from "three";
import { camera, scene } from "./scene.js";

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let selectedObject = null;
let dragEnabled = false;

const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const planeIntersect = new THREE.Vector3();

function onMouseDown(event) {
  if (!dragEnabled) return;
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(scene.children, true);

  if (intersects.length > 0) {
    const obj = intersects[0].object;
    if (obj.name.startsWith("corps_poubelle")) {
      selectedObject = obj;
    }
  }
}

function onMouseMove(event) {
  if (!dragEnabled || !selectedObject) return;
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  raycaster.ray.intersectPlane(plane, planeIntersect);

  if (planeIntersect) {
    selectedObject.position.x = planeIntersect.x;
    selectedObject.position.z = planeIntersect.z;
    // selectedObject.position.y = 0;
  }
}

function onMouseUp() {
  selectedObject = null;
}

function enableDragAndDrop() {
  window.addEventListener("mousedown", onMouseDown);
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
}

function setDragEnabled(state) {
  dragEnabled = state;
}

export { enableDragAndDrop, setDragEnabled };
