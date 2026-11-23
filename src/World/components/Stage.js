import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';

async function createStageWithPhysics() {
  await RAPIER.init();
  const world = new RAPIER.World({ x: 0.0, y: -9.81, z: 0.0 });

  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0xa1401e, roughness: 0.55 });
  const ventMat = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.5 });

  // Degrau Inferior (Base chanfrada encostada na parede z = -2.42)
  const lowerShape = new THREE.Shape();
  lowerShape.moveTo(-2.42, 0.0);
  lowerShape.lineTo(2.42, 0.0);
  lowerShape.lineTo(2.42, 1.35);
  lowerShape.lineTo(1.65, 1.95);
  lowerShape.lineTo(-0.55, 1.95);
  lowerShape.lineTo(-1.35, 1.45);
  lowerShape.lineTo(-2.42, 1.45);
  lowerShape.closePath();

  const lowerGeo = new THREE.ExtrudeGeometry(lowerShape, { depth: 0.42, bevelEnabled: false });
  lowerGeo.rotateX(Math.PI / 2);
  const lowerStep = new THREE.Mesh(lowerGeo, woodMat);
  lowerStep.position.set(0, 0.42, -2.42);
  lowerStep.castShadow = true;
  lowerStep.receiveShadow = true;
  group.add(lowerStep);

  // Degrau Superior (Plataforma chanfrada limpa, sem almofadas)
  const upperShape = new THREE.Shape();
  upperShape.moveTo(-2.42, 0.0);
  upperShape.lineTo(2.42, 0.0);
  upperShape.lineTo(2.42, 0.75);
  upperShape.lineTo(1.55, 1.25);
  upperShape.lineTo(-0.35, 1.25);
  upperShape.lineTo(-0.95, 0.85);
  upperShape.lineTo(-2.42, 0.85);
  upperShape.closePath();

  const upperGeo = new THREE.ExtrudeGeometry(upperShape, { depth: 0.40, bevelEnabled: false });
  upperGeo.rotateX(Math.PI / 2);
  const upperStep = new THREE.Mesh(upperGeo, woodMat);
  upperStep.position.set(0, 0.82, -2.42);
  upperStep.castShadow = true;
  upperStep.receiveShadow = true;
  group.add(upperStep);

  // Detalhes das tomadas/passa-cabos pretos na face frontal do degrau superior
  const vent1 = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.05, 0.02), ventMat);
  vent1.position.set(1.25, 0.72, -1.16);

  const vent2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.045, 0.02), ventMat);
  vent2.position.set(-0.80, 0.72, -1.46);
  vent2.rotation.y = -0.58;
  group.add(vent1, vent2);

  // --- FÍSICA RAPIER ---
  // Colisor estático representando a superfície do degrau superior (y = 0.82)
  const floorBody = world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(0.4, 0.82, -1.75));
  world.createCollider(RAPIER.ColliderDesc.cuboid(1.2, 0.02, 0.5), floorBody);

  // Pequeno objeto cilíndrico branco sobre o degrau superior simulado com física no Rapier
  const propMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.022, 0.045, 12),
    new THREE.MeshStandardMaterial({ color: 0xf5f5f5 })
  );
  propMesh.castShadow = true;
  group.add(propMesh);

  const propBody = world.createRigidBody(
    RAPIER.RigidBodyDesc.dynamic().setTranslation(0.42, 1.35, -1.65)
  );
  world.createCollider(RAPIER.ColliderDesc.cylinder(0.0225, 0.022).setRestitution(0.25), propBody);

  group.tick = (delta) => {
    world.timestep = Math.min(delta, 0.05);
    world.step();
    const pos = propBody.translation();
    const rot = propBody.rotation();
    propMesh.position.set(pos.x, pos.y, pos.z);
    propMesh.quaternion.set(rot.x, rot.y, rot.z, rot.w);
  };

  return group;
}

export { createStageWithPhysics };