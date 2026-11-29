const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const start=html.indexOf('function beginEnemyRise('),end=html.indexOf('function placeEnemyAtSpawn(',start);
const c={elapsed:25};vm.createContext(c);vm.runInContext(html.slice(start,end),c);
for(const [height,scale] of [[2.745,1],[4.65,2],[16.5,1],[49,1]]){
 const w={outer:{position:{x:5,y:17,z:3},scale:{y:scale}},fallSpeed:10,climbing:true};
 c.beginEnemyRise(w,height);assert.equal(w.outer.position.y,17-height*scale);assert.equal(w.spawnRise.poseAt,25);
 for(let i=0;i<3;i++){assert.equal(c.tickEnemyRise(w,.25),true);assert.equal(w.outer.position.x,5);assert.equal(w.outer.position.z,3)}
 assert.equal(w.outer.position.y,17);assert.equal(w.fallSpeed,0);assert.equal(w.spawnRise,undefined);assert.equal(c.tickEnemyRise(w,.1),false);
 w.outer.position.y=40;c.beginEnemyRise(w);c.tickEnemyRise(w,2);assert.equal(w.outer.position.y,40);assert.equal(w.spawnHeight,height);
}
assert.ok(html.includes('if(tickEnemyRise(w,dt))continue;w.hitCooldown='));
assert.ok(html.includes('if(w.hp<=0||w.spawnRise||!((w.boss'));
assert.ok(html.includes('q.copy(pos);beginEnemyRise(w);'));
assert.equal(html.split('beginEnemyRise(w,type.height)').length-1,2);
assert.ok(html.includes('beginEnemyRise(w,b.height)'));assert.ok(html.includes('beginEnemyRise(w,16.5)'));
console.log('Enemy emergence: scaled depths, .75-second rise, grounded finish, repositioning, and chase/contact/ranged attack gates passed.');
