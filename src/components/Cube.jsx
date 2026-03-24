import * as THREE from 'three';

export default function Cube() {
  const loader = new THREE.TextureLoader();

  const materials = [
    new THREE.MeshBasicMaterial({ map: loader.load('/right.jpg') }),
    new THREE.MeshBasicMaterial({ map: loader.load('/left.jpg') }),
    new THREE.MeshBasicMaterial({ map: loader.load('/top.jpg') }),
    new THREE.MeshBasicMaterial({ map: loader.load('/bottom.jpg') }),
    new THREE.MeshBasicMaterial({ map: loader.load('/img1.jpg') }),
    new THREE.MeshBasicMaterial({ map: loader.load('/back.jpg') }),
  ];

  const geometry = new THREE.BoxGeometry(16, 16, 16);
  const mesh = new THREE.Mesh(geometry, materials);

     const texture = loader.load('/img/back.jpg');
      texture.minFilter = THREE.LinearFilter; 
      texture.magFilter = THREE.LinearFilter;

  return mesh;
}