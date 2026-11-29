const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const source=html.slice(html.indexOf('function meleeImpact('),html.indexOf('function isPlayerAirborne('));
function enemy(x,hp=1000){return {hp,outer:{position:{x,clone(){return this},distanceToSquared(p){return (x-p.x)**2}}}}}
for(const copies of [0,1,3])for(const hourglass of [0,1]){
 const enemies=[enemy(0),enemy(10),enemy(11),enemy(13)],hits=[],heals=[],visuals=[];
 const c={wolves:enemies,itemCount:id=>id==='iron-hammer'?copies:id==='timeless-hourglass'?hourglass:0,nearbyEnemies:()=>enemies,weaponHit:(e,d,crit)=>{e.hp-=d;hits.push([e,d,crit])},prototypeHealOnHit:(m,n)=>{heals.push(n);return n},gearStats:()=>({healing:6}),itemBlastVisual:(p,r)=>visuals.push(r),elapsed:1};
 vm.createContext(c);vm.runInContext(source,c);assert.equal(c.meleeImpact({},enemies[0],100,true),true);
 const repeats=copies?1+hourglass:1;assert.equal(enemies[0].hp,1000-100*repeats);assert.equal(enemies[1].hp,copies?1000-100*repeats:1000);assert.equal(enemies[2].hp,copies===3?1000-100*repeats:1000);assert.equal(enemies[3].hp,1000);assert.equal(heals.length,hits.length);assert.ok(hits.every(h=>h[2]));assert.deepEqual(visuals,copies?[10+copies-1]:[]);
 enemies[0].hp=0;const before=hits.length;assert.equal(c.meleeImpact({},enemies[0],100,true),false);assert.equal(hits.length,before);
}
assert.equal((html.match(/meleeImpact\(member,victim,damage,critical>1\)/g)||[]).length,2);
assert.ok(html.includes('meleeImpact(member,target,damage,meleeCrit>1)'));
assert.ok(!html.includes('attackIronWave'));assert.ok(!html.includes('tickIronWaves'));assert.ok(!html.includes('ironShatterGeometry'));
console.log('Iron Hammer melee explosions: full damage, radius/copies, Hourglass, critical hits, per-hit healing, no recursion, dead targets, and both melee paths passed.');
