export class Player{
  constructor(scene, loader, track){
    this.mesh = null;
    this.speed = 0;
    this.position = 1;
    this.loaded = false;
    this.track = track;

    loader.load('https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/VC/glTF/VC.gltf', gltf=>{
      this.mesh = gltf.scene;
      this.mesh.scale.set(1.2,1.2,1.2);
      this.mesh.position.set(0,0,0);
      scene.add(this.mesh);
      this.loaded = true;
    });
  }

  update(keys){
    if(!this.mesh) return;
    if(keys['w']) this.speed+=0.01;
    if(keys['s']) this.speed-=0.01;
    this.speed *= 0.96;
    this.speed = Math.min(Math.max(this.speed,-0.2),0.5);

    this.mesh.position.z -= this.speed;
    if(keys['a']) this.mesh.position.x -=0.15;
    if(keys['d']) this.mesh.position.x +=0.15;
    this.mesh.position.x = Math.min(Math.max(this.mesh.position.x,-20),20);

    // Dano visual simples se sair da pista
    if(!this.track.isOnRoad(this.mesh.position)) this.mesh.traverse(m=>{
      if(m.material) m.material.color.setHex(0xffaa00);
    });
  }
}
