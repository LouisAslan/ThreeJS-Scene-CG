import * as THREE from 'three';

function createPouf() {
  const poufGroup = new THREE.Group();

  const fabricMat = new THREE.MeshStandardMaterial({
    color: 0x7c8694, // Tom cinza-azulado do tecido
    roughness: 0.88,
  });

  const legMat = new THREE.MeshStandardMaterial({
    color: 0x4a2c18, // Madeira escura dos pés
    roughness: 0.6,
  });

  // Corpo cilíndrico estofado com bordas arredondadas (CapsuleGeometry ou cilindro + torus)
  const bodyGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.34, 32);
  const bodyMesh = new THREE.Mesh(bodyGeo, fabricMat);
  bodyMesh.position.y = 0.21;
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  poufGroup.add(bodyMesh);

  // Borda superior arredondada
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.03, 32), fabricMat);
  topCap.position.y = 0.395;
  topCap.castShadow = true;
  poufGroup.add(topCap);

  // 4 pés curtos de madeira inclinados na base
  const legGeo = new THREE.CylinderGeometry(0.018, 0.012, 0.06, 12);
  const angles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];

  angles.forEach((angle) => {
    const leg = new THREE.Mesh(legGeo, legMat);
    const radius = 0.16;
    leg.position.set(Math.cos(angle) * radius, 0.03, Math.sin(angle) * radius);
    leg.castShadow = true;
    poufGroup.add(leg);
  });

  // Posiciona o puff no canto inferior esquerdo, próximo ao degrau
  poufGroup.position.set(-1.15, 0, -0.35);

  return poufGroup;
}

export { createPouf };