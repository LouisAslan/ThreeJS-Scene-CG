import * as THREE from 'three';

function createWalls() {
  const group = new THREE.Group();

  // Tinta laranja terracota acetinada (roughness 0.35 no teto para capturar o reflexo da fita de LED)
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xc95329, roughness: 0.55 });
  const ceilingMat = new THREE.MeshPhysicalMaterial({
    color: 0xc24d24,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.25,
    clearcoatRoughness: 0.3,
  });

  const frameMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.35 });
  const latchMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.4 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e242b,
    roughness: 0.1,
    metalness: 0.2,
    reflectivity: 0.9,
    clearcoat: 1.0,
  });

  // Paredes laterais laranja
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.2, 6), wallMat);
  rightWall.position.set(2.5, 1.6, 0);
  rightWall.receiveShadow = true;

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.15, 3.2, 6), wallMat);
  leftWall.position.set(-2.5, 1.6, 0);
  leftWall.receiveShadow = true;
  group.add(rightWall, leftWall);

  // Teto principal e sanca/rebaixo no fundo (recebem os reflexos da fita de LED)
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.2, 6), ceilingMat);
  ceiling.position.set(0, 3.1, 0);

  const soffit = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.35, 1.35), ceilingMat);
  soffit.position.set(0, 2.85, -1.85);
  soffit.castShadow = true;
  soffit.receiveShadow = true;
  group.add(ceiling, soffit);

  // Parede do fundo ao redor do vão da janela
  const bottomWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.35, 0.15), wallMat);
  bottomWall.position.set(0, 0.675, -2.5);
  bottomWall.receiveShadow = true;

  const topWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.75, 0.15), wallMat);
  topWall.position.set(0, 2.725, -2.5);
  topWall.receiveShadow = true;

  const leftSideWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.0, 0.15), wallMat);
  leftSideWall.position.set(-2.3, 1.85, -2.5);

  const rightSideWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 0.15), wallMat);
  rightSideWall.position.set(1.9, 1.85, -2.5);

  group.add(bottomWall, topWall, leftSideWall, rightSideWall);

  // --- JANELA BRANCA DETALHADA (4 colunas x 2 linhas + trincos pretos) ---
  const winW = 3.4;
  const winH = 1.02;
  const winX = -0.4;
  const winY = 1.85;

  const glass = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), glassMat);
  glass.position.set(winX, winY, -2.52);
  group.add(glass);

  // Moldura externa
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.04, 0.055, 0.09), frameMat);
  topBar.position.set(winX, winY + winH / 2, -2.48);

  const botBar = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.04, 0.055, 0.09), frameMat);
  botBar.position.set(winX, winY - winH / 2, -2.48);

  // Travessa horizontal divisória (deixando a parte superior ligeiramente menor como na foto)
  const midHorizBar = new THREE.Mesh(new THREE.BoxGeometry(winW, 0.045, 0.08), frameMat);
  midHorizBar.position.set(winX, winY + 0.10, -2.48);
  group.add(topBar, botBar, midHorizBar);

  // 5 montantes verticais (4 colunas) + trincos pretos na base de cada folha inferior
  const colW = winW / 4;
  for (let i = 0; i <= 4; i++) {
    const xPos = (winX - winW / 2) + colW * i;
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.05, winH, 0.09), frameMat);
    vBar.position.set(xPos, winY, -2.48);
    group.add(vBar);

    if (i < 4) {
      const centerCol = xPos + colW / 2;
      // Trinco preto na base da janela
      const latchBase = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.025, 0.03), latchMat);
      latchBase.position.set(centerCol, winY - winH / 2 + 0.025, -2.44);

      const latchHandle = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.045, 0.02), latchMat);
      latchHandle.position.set(centerCol + 0.015, winY - winH / 2 + 0.04, -2.43);

      group.add(latchBase, latchHandle);
    }
  }

  return group;
}

export { createWalls };