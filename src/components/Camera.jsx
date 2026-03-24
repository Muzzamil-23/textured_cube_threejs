import * as THREE from 'three';

export default function Camera() {
  const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    1,
    1000
  );

  camera.position.z = 56;

  return camera;
}