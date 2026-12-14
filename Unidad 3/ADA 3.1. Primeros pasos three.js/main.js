
import * as THREE from 'three';

// ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x141826);

// CÁMARA
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 5;

// RENDERIZADOR WEBGL
const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

document.querySelector('#app').appendChild(renderer.domElement);

// ILUMINACIÓN
const luzAmbiental = new THREE.AmbientLight(0xffffff, 1.5);
scene.add(luzAmbiental);

const luzDireccional = new THREE.DirectionalLight(0xffffff, 2);
luzDireccional.position.set(4, 6, 5);
scene.add(luzDireccional);

// GRUPO DEL SEMÁFORO
const grupoSemaforo = new THREE.Group();
scene.add(grupoSemaforo);

// CARCASA
const geometry = new THREE.BoxGeometry(1.4, 3.6, 0.6);

const material = new THREE.MeshStandardMaterial({
  color: 0x222222,
  roughness: 0.5,
  metalness: 0.3
});

const semaforo = new THREE.Mesh(geometry, material);
grupoSemaforo.add(semaforo);

// LUCES
const geometriaEsfera = new THREE.SphereGeometry(0.42, 32, 32);

const materialRojo = new THREE.MeshStandardMaterial({
  color: 0xff0000,
  emissive: 0x550000
});

const materialAmarillo = new THREE.MeshStandardMaterial({
  color: 0xffff00,
  emissive: 0x555500
});

const materialVerde = new THREE.MeshStandardMaterial({
  color: 0x00ff00,
  emissive: 0x005500
});

const luzRoja = new THREE.Mesh(geometriaEsfera, materialRojo);
luzRoja.position.set(0, 1.2, 0.35);

const luzAmarilla = new THREE.Mesh(geometriaEsfera, materialAmarillo);
luzAmarilla.position.set(0, 0, 0.35);

const luzVerde = new THREE.Mesh(geometriaEsfera, materialVerde);
luzVerde.position.set(0, -1.2, 0.35);

grupoSemaforo.add(luzRoja, luzAmarilla, luzVerde);

// ANIMACIÓN
function animate() {
  requestAnimationFrame(animate);

  grupoSemaforo.rotation.y += 0.01;

  renderer.render(scene, camera);
}

animate();
// RESPONSIVIDAD
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
