import * as THREE from 'three';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

function createLedStrip() {
  RectAreaLightUniformsLib.init();
  const group = new THREE.Group();

  // Perfil luminoso contínuo de ponta a ponta no teto
  const stripMesh = new THREE.Mesh(
    new THREE.BoxGeometry(5.1, 0.025, 0.05),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfff4e4,
      emissiveIntensity: 3.5,
    })
  );
  stripMesh.position.set(0, 2.99, -1.05);
  group.add(stripMesh);

  // Luz linear (RectAreaLight) apontada para cima/frente para iluminar o teto e sanca
  const ceilingGlow = new THREE.RectAreaLight(0xfff0dd, 4.0, 5.0, 0.4);
  ceilingGlow.position.set(0, 2.95, -1.05);
  ceilingGlow.lookAt(0, 3.2, -1.8);
  group.add(ceilingGlow);

  // Luz pontual principal para projetar sombras suaves na arquibancada e no puff
  const mainLight = new THREE.PointLight(0xffe8d0, 4.2, 12, 1.3);
  mainLight.position.set(0, 2.82, -1.05);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.set(1024, 1024);
  mainLight.shadow.bias = -0.0005;
  group.add(mainLight);

  return group;
}

export { createLedStrip };