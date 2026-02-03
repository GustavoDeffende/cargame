import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.155.0/build/three.module.js';
export class Track{
  constructor(scene){
    this.obstacles = [];
    // Estrada Asfalto
    const roadGeo = new THREE.PlaneGeometry(40,5000);
    const roadMat = new THREE.MeshStandardMaterial({color:0x222222});
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI/2;
    road.receiveShadow = true;
    scene.add(road);

    // Estrada Terra
    const dirtGeo = new THREE.PlaneGeometry(40,2000);
    const dirtMat = new THREE.MeshStandardMaterial({color:0x886633});
    const dirt = new THREE.Mesh(dirtGeo,dirtMat);
    dirt.position.z = -2500;
    dirt.rotation.x = -Math.PI/2;
    scene.add(dirt);

    // Obstáculos
    for(let i=0;i<30;i++){
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(2,2,2),
        new THREE.MeshStandardMaterial({color:0x444444})
      );
      box.position.set(Math.random()*40-20,1,-Math.random()*4500);
      scene.add(box);
      this.obstacles.push(box);
    }
  }

  isOnRoad(pos){
    return pos.x > -20 && pos.x < 20;
  }

  update(player){}
}
