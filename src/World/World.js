import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GuiControls } from './systems/GuiControls.js';
import { Camera } from './components/Camera.js';
import { Scene } from './components/Scene.js';
import { Light } from './components/Light.js';
import { Renderer } from './systems/Renderer.js';
import { Resizer } from './systems/Resizer.js';

import { createFloor } from './components/Floor.js';
import { createWalls } from './components/Walls.js';
import { createLedStrip } from './components/LedStrip.js';
import { createStageWithPhysics } from './components/Stage.js';
import { createPouf } from './components/Pouf.js';

let camera, renderer, scene, controls, resizer, mainGroup, stage, clock;

class World {
  constructor(container) {
    camera = Camera.create();
    renderer = Renderer.create();
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.append(renderer.domElement);

    resizer = new Resizer(container, camera, renderer);
    clock = new THREE.Clock();

    controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.35, -1.8);
    controls.update();

    const guiControls = new GuiControls();
    scene = Scene.create();
    Scene.setBackgroundColor(scene, 0x090c10);

    mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Monta estrutura da sala, janelas, iluminação com reflexo no teto e o puff
    mainGroup.add(
      createFloor(),
      createWalls(),
      createLedStrip(),
      createPouf()
    );

    mainGroup.add(Light.createAmbientLight(0xffead8, 0.5));

    guiControls.addCameraFolder(camera, controls);
    guiControls.addSceneFolder(scene);
    guiControls.datGui.close();
  }

  async init() {
    stage = await createStageWithPhysics();
    mainGroup.add(stage);
  }

  render() {
    renderer.setAnimationLoop(() => {
      const delta = clock.getDelta();
      if (stage && stage.tick) stage.tick(delta);
      controls.update();
      renderer.render(scene, camera);
    });
  }
}

export { World };