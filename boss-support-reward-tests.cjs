const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const between=(a,b)=>html.slice(html.indexOf('function '+a+'('),html.indexOf('function '+b+'('));
class Object3D{constructor(){this.position={set(x,y,z){Object.assign(this,{x,y,z})}};this.scale={setScalar(){}};}}
for(const phase of ['combat','boss'])for(const elite of [false,true])for(const elapsed of [100,1000,2000]){
 const calls=[],math=Object.create(Math);let rolls=0;math.random=()=>++rolls===2?(elite?0:1):.5;
 const c={Math:math,THREE:{Object3D},waveMode:true,waveRun:{phase,kill:()=>{calls.push('quota');return null}},elapsed,SAVAGE_MODEL_INDEX:6,prepareEnemyRenderType:()=>({duration:1}),ordinarySpawnDistance:()=>10,player:{outer:{position:{x:0,z:0}}},ordinarySavageHp:()=>12,enemyDamageTypeForModel:()=> 'magic',files:[],placeEnemyAtSpawn:()=>{},beginEnemyRise:()=>{},wolves:[],enemyGridDirty:false,
 remove:(list,w)=>list.splice(list.indexOf(w),1),gold:0,kills:0,$:()=>({}),spreadPestilence:()=>{},triggerPlauge:()=>{},triggerRiot:()=>{},currentAbility:()=>({}),itemCount:()=>0,prototypeShared:()=>0,EXPERIENCE_GAIN_MULTIPLIER:1,testLevelUp:n=>calls.push(['xp',n]),tryDropEliteChest:()=>calls.push('eliteChest'),recordBuffEligibleKill:()=>calls.push('buffEligible'),buffDropChance:()=>1,dropPowerup:()=>calls.push('buff'),recordLootEligibleKill:()=>calls.push('lootEligible'),enemyLootDropChance:()=>1,rollEnemyDrop:()=>({}),dropItem:()=>calls.push('item'),itemDefs:[]};
 vm.createContext(c);vm.runInContext(between('spawnEnemy','spawnRaidElite'),c);vm.runInContext(html.split(/\r?\n/).find(line=>line.startsWith('function killEnemy(')),c);
 vm.runInContext('spawnEnemy()',c);const w=c.wolves[0];assert.equal(!!w.randomElite,elite);assert.equal(w.waveSupport,phase==='boss');
 // Kill both origins DURING the boss fight: pre-boss survivors must retain rewards.
 c.waveRun.phase='boss';w.hp=0;c.target=w;vm.runInContext('killEnemy(target)',c);
 assert.equal(c.wolves.length,0);
 if(phase==='boss'){assert.deepEqual(calls,[]);assert.equal(c.kills,0);assert.equal(c.gold,0)}else{assert.ok(calls.some(x=>Array.isArray(x)&&x[0]==='xp'&&x[1]===(elite?80:8)));assert.equal(calls.includes('eliteChest'),elite);assert.ok(calls.includes('item'));assert.ok(calls.includes('buff'));assert.equal(c.kills,1)}
}
console.log('PASS: boss support normal/elites at all three elite tiers award no XP, currency, drops, or kill credit; pre-boss survivors retain rewards during boss fights.');

