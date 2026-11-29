const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const html=fs.readFileSync(__dirname+'/index.html','utf8'),source=html.split(/\r?\n/).find(x=>x.startsWith('function nearestPrototypeObelisk('));const ob={outer:{position:{x:0,y:30,z:0}},interactionMinY:30,interactionMaxY:50},c={player:{outer:{position:{x:2,y:30,z:0}}},obelisks:[ob],prototypeShared:()=>0};vm.createContext(c);vm.runInContext(source,c);for(const y of [22,30,40,50,58]){c.player.outer.position.y=y;assert.equal(c.nearestPrototypeObelisk(),ob)}for(const y of [21.9,58.1]){c.player.outer.position.y=y;assert.equal(c.nearestPrototypeObelisk(),null)}c.player.outer.position.y=45;c.player.outer.position.x=12.1;assert.equal(c.nearestPrototypeObelisk(),null);c.prototypeShared=()=>100;assert.equal(c.nearestPrototypeObelisk(),ob);c.player=null;assert.equal(c.nearestPrototypeObelisk(),null);console.log('Obelisk interaction covers full model height, preserves vertical padding, horizontal range and range bonuses.');

(async()=>{
 const THREE=await import('./three-view/package/build/three.module.js');
 const spawn=html.split(/\r?\n/).find(x=>x.startsWith('function spawnObelisks('));
 const scene=new THREE.Scene(),locations=[{position:new THREE.Vector3(50,80,20),section:1},{position:new THREE.Vector3(-50,-40,20),section:2}];
 const ctx={THREE,obelisks:[],powerupGlowTexture:null,findObeliskLocations:()=>locations,wrap:()=>{
  const outer=new THREE.Group(),model=new THREE.Mesh(new THREE.BoxGeometry(2,20,2),new THREE.MeshBasicMaterial());model.position.y=10;outer.add(model);scene.add(outer);return {outer,model};
 },player:{outer:{position:new THREE.Vector3()}},prototypeShared:()=>0};
 vm.createContext(ctx);vm.runInContext(spawn+'\n'+source,ctx);ctx.spawnObelisks({});
 for(let i=0;i<locations.length;i++){
  const ob=ctx.obelisks[i],base=locations[i].position;
  assert.equal(ob.interactionMinY,base.y,'Bounds must include terrain elevation');
  assert.equal(ob.interactionMaxY,base.y+20);
  for(const offset of [0,10,20]){ctx.player.outer.position.copy(base).add(new THREE.Vector3(3,offset,0));assert.equal(ctx.nearestPrototypeObelisk(),ob)}
  ctx.player.outer.position.copy(base).add(new THREE.Vector3(13,10,0));assert.equal(ctx.nearestPrototypeObelisk(),null);
 }
 console.log('Actual Three.js spawn bounds and interaction passed on high and low terrain.');
})().catch(error=>{console.error(error);process.exitCode=1});
