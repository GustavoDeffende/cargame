export class AIManager{
  constructor(scene, loader, track, count, player){
    this.ais = [];
    this.player = player;
    this.track = track;
    for(let i=0;i<count;i++){
      loader.load('https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/VC/glTF/VC.gltf', gltf=>{
        const ai = gltf.scene.clone();
        ai.scale.set(1.2,1.2,1.2);
        ai.position.set((Math.random()*40-20)*0.7,0,-(i+1)*50);
        ai.speed = 0.2 + Math.random()*0.15;
        scene.add(ai);
        this.ais.push(ai);
      });
    }
  }

  update(){
    this.ais.forEach(ai=>{
      ai.position.z -= ai.speed;
      if(ai.position.z > this.player.mesh.position.z + 2) ai.position.z -= ai.speed*1.05;
      ai.position.x += (Math.random()-0.5)*0.05;
      ai.position.x = Math.min(Math.max(ai.position.x,-20),20);
    });

    // Atualiza posição do player
    this.player.position = 1 + this.ais.filter(ai=>ai.position.z<this.player.mesh.position.z).length;
  }
}
