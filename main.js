import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.155.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.155.0/examples/jsm/loaders/GLTFLoader.js';
import { Player } from './player.js';
import { AIManager } from './ai.js';
import { Track } from './track.js';
import { Career } from './career.js';

let scene, camera, renderer;
let player, aiManager, track, career;
let keys = {};
let mode = 'free'; // 'free' ou 'career'

window.startFreeMode = () => { mode = 'free'; initGame(); };
window.startCareer = () => { mode = 'career'; initGame(); };

async function initGame() {
  document.getElementById("menu").style.display = 'none';
  document.getElementById("hud").style.display = 'block';
  document.getElementById("back").style.display = 'block';

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87ceeb);

  camera = new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 5000);
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  document.body.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.4));
  const sun = new THREE.DirectionalLight(0xffffff, 1);
  sun.position.set(100, 200, 100);
  scene.add(sun);

  track = new Track(scene);

  player = new Player(scene, new GLTFLoader(), track);

  aiManager = new AIManager(scene, new GLTFLoader(), track, 9, player);

  if(mode==='career') career = new Career(player, aiManager, track);

  animate();
}

// CONTROLES
document.addEventListener("keydown", e => keys[e.key.toLowerCase()] = true);
document.addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);

// LOOP PRINCIPAL
function animate(){
  requestAnimationFrame(animate);
  if(!player.loaded) return;

  player.update(keys);
  aiManager.update();
  track.update(player);

  if(career) career.update();

  camera.position.set(player.mesh.position.x*0.4, 6, player.mesh.position.z + 12);
  camera.lookAt(player.mesh.position);

  renderer.render(scene, camera);

  document.getElementById("speed").innerText = Math.abs(player.speed*100).toFixed(0);
  document.getElementById("position").innerText = player.position;
  if(career){
    document.getElementById("lap").innerText = career.currentLap;
    document.getElementById("maxLap").innerText = career.totalLaps;
  }
}

// Resize
window.addEventListener("resize",()=>{
  camera.aspect = innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
