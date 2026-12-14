
import * as THREE from 'three';

// 1. CREACIÓN DE LA ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x141826);

// 2. CONFIGURACIÓN DE LA CÁMARA
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 5;

// 3. CONFIGURACIÓN DEL RENDERIZADOR
const canvasElement = document.querySelector('#mi-canvas');

const renderer = new THREE.WebGLRenderer({
    canvas: canvasElement,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 4. CONSTRUCCIÓN DE UNA MALLA 3D
const geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);

const material = new THREE.MeshBasicMaterial({
    color: 0x0066cc,
    wireframe: true
});

const cubo = new THREE.Mesh(geometry, material);

scene.add(cubo);

// 5. BUCLE DE ANIMACIÓN
function animate() {
    requestAnimationFrame(animate);

    cubo.rotation.x += 0.01;
    cubo.rotation.y += 0.01;

    renderer.render(scene, camera);
}

// 6. INICIAR ANIMACIÓN
animate();

// 7. RESPONSIVIDAD
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});
