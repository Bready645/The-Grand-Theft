import * as THREE from 'three';
import { World } from '../world/World.js';
import { PlayerController } from '../player/PlayerController.js';
import { VehicleSystem } from '../vehicles/VehicleSystem.js';
import { Environment } from '../systems/Environment.js';
import { HUD } from '../ui/HUD.js';
export class Game {
  constructor({onProgress=()=>{}}={}) {
    this.onProgress=onProgress; this.clock=new THREE.Clock(); this.running=false; this.paused=false; this.money=2500;
    this.scene=new THREE.Scene(); this.scene.background=new THREE.Color(0x91b8c6); this.scene.fog=new THREE.Fog(0x91b8c6,100,620);
    this.camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,1200);
    this.renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
    this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)); this.renderer.setSize(innerWidth,innerHeight);
    this.renderer.shadowMap.enabled=true; this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace=THREE.SRGBColorSpace; this.renderer.toneMapping=THREE.ACESFilmicToneMapping;
    document.querySelector('#game-root').append(this.renderer.domElement);
    this.world=new World(this.scene); this.environment=new Environment(this.scene);
    this.player=new PlayerController(this.scene,this.camera,this.renderer.domElement);
    this.vehicles=new VehicleSystem(this.scene,this.player);
    this.hud=new HUD(this); this.bindEvents();
  }
  async initialize(){
    this.onProgress('Generating Port Azure…');
    await this.world.build();
    this.onProgress('Preparing the streets…');
    this.vehicles.createStarterVehicle(new THREE.Vector3(12,0,18));
    this.player.spawn(new THREE.Vector3(0,0,12));
    this.hud.drawMap(this.world);
    this.onProgress('Finishing the world…');
  }
  async start(){this.running=true;this.paused=false;this.player.setEnabled(true);this.clock.start();this.animate();}
  animate=()=>{
    if(!this.running)return;
    requestAnimationFrame(this.animate);
    const dt=Math.min(this.clock.getDelta(),.04);
    if(!this.paused){
      this.player.update(dt,this.vehicles);
      this.vehicles.update(dt);
      this.environment.update(dt);
      this.hud.update(dt);
    }
    this.renderer.render(this.scene,this.camera);
  };
  bindEvents(){
    addEventListener('resize',()=>{this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight);});
    addEventListener('keydown',e=>{
      if(e.code==='Escape'){if(!document.querySelector('#world-map').classList.contains('hidden'))this.closeMap();else this.pause();}
      if(e.code==='KeyM'&&!this.paused)this.openMap();
      if(e.code==='KeyE'&&!this.paused)this.vehicles.toggleEntry();
    });
  }
  pause(){if(!this.running||this.paused)return;this.paused=true;this.player.setEnabled(false);document.querySelector('#pause-menu').classList.remove('hidden');}
  resume(){this.paused=false;this.player.setEnabled(true);document.querySelector('#pause-menu').classList.add('hidden');}
  openMap(){this.paused=true;this.player.setEnabled(false);document.querySelector('#world-map').classList.remove('hidden');this.hud.drawBigMap(this.world);}
  closeMap(){document.querySelector('#world-map').classList.add('hidden');this.paused=false;this.player.setEnabled(true);}
  save(){const p=this.player.getPosition();localStorage.setItem('tgt-save-v1',JSON.stringify({x:p.x,z:p.z,money:this.money,clock:this.environment.timeOfDay}));}
}