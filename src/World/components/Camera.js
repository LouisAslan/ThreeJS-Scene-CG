import * as THREE from 'three';

class Camera {
  static create() {
    const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 100);
    camera.position.set(-0.1, 1.38, 1.65);
    return camera;
  }
}

export { Camera };