export class Career{
  constructor(player, aiManager, track){
    this.player = player;
    this.aiManager = aiManager;
    this.track = track;
    this.currentLap = 1;
    this.totalLaps = 3;
    this.checkpoints = [];
  }

  update(){
    // Contagem simples de volta
    if(this.player.mesh.position.z < -1000*this.currentLap){
      this.currentLap++;
      if(this.currentLap>this.totalLaps){
        alert(`Corrida concluída! Posição final: ${this.player.position}`);
        this.currentLap = 1;
      }
    }
  }
}
