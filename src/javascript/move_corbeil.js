import * as THREE from "three";
import { camera, scene } from "./scene.js";
import { showFeedback } from "./feedback.js";

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let selectedObject = null;
let dragEnabled = false;
let isDragging = false;

// Plan invisible pour projeter le mouvement de la souris
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const planeIntersect = new THREE.Vector3();

// Gestion du clic souris pour attraper un objet
function onMouseDown(event) {
  if (!dragEnabled) return;
  
  // Conversion des coordonnées souris en coordonnées normalisées (-1 à +1)
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(scene.children, true);

  if (intersects.length > 0) {
    const obj = intersects[0].object;
    // Vérifie si l'objet cliqué est une poubelle
    if (obj.name.startsWith("corps_poubelle")) {
      selectedObject = obj;
      isDragging = true;
    }
  }
}

// Déplacement de l'objet avec la souris
function onMouseMove(event) {
  if (!dragEnabled || !selectedObject) return;
  
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  // Intersection avec le plan horizontal pour déterminer la nouvelle position
  raycaster.ray.intersectPlane(plane, planeIntersect);

  if (planeIntersect) {
    selectedObject.position.x = planeIntersect.x;
    selectedObject.position.z = planeIntersect.z;
    // selectedObject.position.y = 0; // On garde la hauteur d'origine
  }
}

function onMouseUp() {
  if (selectedObject && isDragging) {
    showFeedback("Poubelle déplacée");
    isDragging = false;
  }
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
