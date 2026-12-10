import * as THREE from 'three';
const mat=(color,roughness=1)=>new THREE.MeshStandardMaterial({color,roughness});
export class World {
  constructor(scene){this.scene=scene;this.buildings=[];this.roads=[];this.districts=[{name:'PORT AZURE',x:0,z:0,r:115},{name:'OLD QUARTER',x:-145,z:45,r:80},{name:'DOCKLANDS',x:150,z:-70,r:90},{name:'SUNCOAST',x:35,z:190,r:95}];}
  async build(){
    const ground=new THREE.Mesh(new THREE.PlaneGeometry(720,720),mat(0x627d62));ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;this.scene.add(ground);
    const water=new THREE.Mesh(new THREE.PlaneGeometry(720,170),new THREE.MeshStandardMaterial({color:0x286477,roughness:.28,metalness:.12}));water.rotation.x=-Math.PI/2;water.position.set(0,-.02,-275);this.scene.add(water);
    this.addRoad(0,0,390,18);this.addRoad(0,0,18,390);this.addRoad(-145,45,220,13);this.addRoad(150,-70,190,14);this.addRoad(35,190,240,14);
    for(let x=-180;x<=180;x+=34)for(let z=-150;z<=150;z+=34){
      if(Math.abs(x)<23||Math.abs(z)<23||Math.abs(x+145)<12||Math.abs(z-45)<10||Math.abs(x-150)<12||Math.abs(z+70)<10)continue;
      this.addBuilding(x,z);
    }
    this.addPark(-105,-100,58,44);this.addPark(100,125,52,48);this.addPier(45,-205);
    this.addStreetLights();this.addTrees();
  }
  addRoad(x,z,w,d){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,.12,d),mat(0x30383c));mesh.position.set(x,.015,z);mesh.receiveShadow=true;this.scene.add(mesh);this.roads.push({x,z,w,d});for(let t=-Math.min(w,d)/2+4;t<Math.min(w,d)/2-2;t+=12){const horizontal=w>d;const dash=new THREE.Mesh(new THREE.BoxGeometry(horizontal?5:.22,.025,horizontal?.22:5),mat(0xd5cba1));dash.position.set(x+(horizontal?t:0),.09,z+(horizontal?0:t));this.scene.add(dash);}}
  addBuilding(x,z){
    const downtown=Math.abs(x)<100&&Math.abs(z)<100;const h=downtown?18+Math.random()*48:7+Math.random()*16;const width=13+Math.random()*8;const depth=13+Math.random()*8;
    const colors=downtown?[0x78858b,0x9b9c91,0x596a72,0xb0a997]:[0xc6b99d,0xb5a58f,0x87968c,0xd1c9b7];
    const group=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(width,h,depth),mat(colors[Math.floor(Math.random()*colors.length)],.85));body.position.y=h/2;body.castShadow=true;body.receiveShadow=true;group.add(body);
    const roof=new THREE.Mesh(new THREE.BoxGeometry(width+.6,.6,depth+.6),mat(0x51595b));roof.position.y=h+.25;group.add(roof);
    const floors=Math.max(1,Math.floor(h/3.4));
    for(let y=1.8;y<h-1;y+=3.3)for(let side=-1;side<=1;side+=2){
      const win=new THREE.Mesh(new THREE.BoxGeometry(2.1,1.25,.08),new THREE.MeshStandardMaterial({color:0x6d9aaa,emissive:0x172b32,roughness:.25,metalness:.25}));win.position.set(side*(width/2+.045),y,0);group.add(win);
    }
    const door=new THREE.Mesh(new THREE.BoxGeometry(2.2,3,.12),mat(0x493c31));door.position.set(0,1.5,depth/2+.07);group.add(door);
    group.position.set(x,0,z);this.scene.add(group);this.buildings.push({x,z,width,depth,height:h});
  }
  addPark(x,z,w,d){const grass=new THREE.Mesh(new THREE.BoxGeometry(w,.16,d),mat(0x78946b));grass.position.set(x,.03,z);this.scene.add(grass);for(let i=0;i<18;i++)this.addTree(x+(Math.random()-.5)*w*.8,z+(Math.random()-.5)*d*.8);}
  addTree(x,z){const g=new THREE.Group();const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,4,7),mat(0x6b4d36));trunk.position.y=2;const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(2.4,1),mat(0x416d4d));crown.position.y=5;g.add(trunk,crown);g.position.set(x,0,z);this.scene.add(g);}
  addTrees(){for(let i=0;i<90;i++){const x=(Math.random()-.5)*500,z=(Math.random()-.5)*480;if(Math.abs(x)<22||Math.abs(z)<22)continue;this.addTree(x,z);}}
  addPier(x,z){const deck=new THREE.Mesh(new THREE.BoxGeometry(70,.8,18),mat(0x8b7657));deck.position.set(x,.8,z);this.scene.add(deck);for(let i=-30;i<=30;i+=10){const p=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,7,8),mat(0x554d40));p.position.set(x+i,-2,z-7);this.scene.add(p);p=this.scene.add;}}
  addStreetLights(){for(let x=-170;x<=170;x+=42){for(const z of [-14,14]){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,7,7),mat(0x333c40));pole.position.set(x,3.5,z);this.scene.add(pole);const lamp=new THREE.Mesh(new THREE.BoxGeometry(1.2,.2,.5),mat(0xd8d4aa));lamp.position.set(x,7,z);this.scene.add(lamp);}}}
  districtAt(p){return this.districts.reduce((best,d)=>Math.hypot(p.x-d.x,p.z-d.z)<Math.hypot(p.x-best.x,p.z-best.z)?d:best,this.districts[0]).name;}
}