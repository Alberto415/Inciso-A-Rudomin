import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import './style.css';

// Escena, renderizado y la camara
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a2b3c);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Perspectiva de la Camara con FOV, radio y Clipping Planes
const camera = new THREE.PerspectiveCamera(
    75,                                     // FOV
    window.innerWidth / window.innerHeight, // Aspecto de Ratio
    0.1,                                    // Near clipping plane
    1000                                    // Far clipping plane
);
camera.position.set(5, 5, 8);


// LUCES

// luz ambiente
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.7);
scene.add(hemiLight);

// sombras activadas
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 5);
dirLight.castShadow = true;
scene.add(dirLight);

// materiales distintos)
const materialStandard = new THREE.MeshStandardMaterial({ color: 0xff8800 });
const materialToon = new THREE.MeshToonMaterial({ color: 0x00ccff });

// figuras geometriacas

// Cuerpo del pez
const boxPez = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 1), materialStandard);
boxPez.position.x = -2;
boxPez.castShadow = true;
scene.add(boxPez);

// SphereGeometry
const esferaBurbuja = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 32), materialToon);
esferaBurbuja.position.set(0, 2, 0);
esferaBurbuja.castShadow = true;
scene.add(esferaBurbuja);

// Cilidnro
const cilindroAlga = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 2, 32), materialToon);
cilindroAlga.position.set(2, 0, 0);
cilindroAlga.castShadow = true;
scene.add(cilindroAlga);

// Anillo
const toroAro = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.2, 16, 100), materialStandard);
toroAro.position.set(-2, 3, -1);
toroAro.castShadow = true;
scene.add(toroAro);

// Suelo
const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: 0x111111 })
);
plane.rotation.x = -Math.PI / 2;
plane.position.y = -1.5;
plane.receiveShadow = true;
scene.add(plane);

//  Controles
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // Hace que el movimiento sea más suave

// resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 6. LOOP de la animacion

function animate() {
    requestAnimationFrame(animate);

    const time = Date.now() * 0.001;

    boxPez.rotation.y = Math.sin(time) * 0.5;
    esferaBurbuja.position.y = 2 + Math.sin(time * 2) * 0.3;
    toroAro.rotation.x += 0.02;
    toroAro.rotation.y += 0.01;

    controls.update();

    renderer.render(scene, camera);
}

animate();