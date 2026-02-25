import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.163/build/three.module.js";

const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.2, 5);
scene.add(camera);

const ambient = new THREE.AmbientLight(0xffffff, 0.45);
scene.add(ambient);

const key = new THREE.DirectionalLight(0x9ab5ff, 1.2);
key.position.set(2, 3, 4);
scene.add(key);

const rim = new THREE.PointLight(0x5ee7ff, 1.6, 20);
rim.position.set(-4, -1, 3);
scene.add(rim);

const torso = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.9, 1.6, 14, 28),
  new THREE.MeshStandardMaterial({
    color: 0x6474ff,
    roughness: 0.35,
    metalness: 0.25,
    emissive: 0x1d225c,
    emissiveIntensity: 0.35
  })
);
scene.add(torso);

const ring = new THREE.Mesh(
  new THREE.TorusGeometry(1.35, 0.08, 18, 120),
  new THREE.MeshStandardMaterial({ color: 0x72deff, roughness: 0.2, metalness: 0.65 })
);
ring.rotation.x = Math.PI / 2;
scene.add(ring);

const particles = new THREE.Group();
const dotGeo = new THREE.SphereGeometry(0.03, 10, 10);
const dotMat = new THREE.MeshStandardMaterial({ color: 0xd2f6ff, emissive: 0x4f8bb8, emissiveIntensity: 0.8 });
for (let i = 0; i < 36; i += 1) {
  const dot = new THREE.Mesh(dotGeo, dotMat);
  const angle = (Math.PI * 2 * i) / 36;
  const r = 2 + Math.random() * 0.45;
  dot.position.set(Math.cos(angle) * r, (Math.random() - 0.5) * 2.6, Math.sin(angle) * r);
  particles.add(dot);
}
scene.add(particles);

let pointerX = 0;
let pointerY = 0;
window.addEventListener("pointermove", (event) => {
  pointerX = (event.clientX / window.innerWidth) * 2 - 1;
  pointerY = (event.clientY / window.innerHeight) * 2 - 1;
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();

function animate() {
  const t = clock.getElapsedTime();

  torso.rotation.y = t * 0.5 + pointerX * 0.35;
  torso.rotation.x = pointerY * 0.1;
  torso.position.y = Math.sin(t * 1.4) * 0.12;

  ring.rotation.z = t * 0.9;
  ring.position.y = Math.cos(t * 1.1) * 0.2;

  particles.rotation.y = -t * 0.23;
  particles.rotation.x = Math.sin(t * 0.3) * 0.2;

  camera.position.x += (pointerX * 0.45 - camera.position.x) * 0.04;
  camera.position.y += (0.2 + -pointerY * 0.2 - camera.position.y) * 0.04;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();
