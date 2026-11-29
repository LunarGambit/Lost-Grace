// Aggregate same-frame hits by source; retain at most 1,200 frames.
export class DamageHistory {
 constructor(){this.clear()}
 clear(){this.frames=[];this.lastTime=-Infinity;this.truncated=false}
 record(time,kind,source,amount){
  if(!Number.isFinite(time)||!Number.isFinite(amount)||amount<=0)return;
  if(time<this.lastTime)this.clear();
  this.lastTime=time;this.prune(time);
  let frame=this.frames.at(-1);
  if(!frame||frame.time!==time){frame={time,entries:new Map()};this.frames.push(frame)}
  const key=kind+'|'+source,entry=frame.entries.get(key)||{kind,source,amount:0,count:0};
  entry.amount+=amount;entry.count++;frame.entries.set(key,entry);
  if(this.frames.length>1200){this.frames.shift();this.truncated=true}
 }
 prune(time){while(this.frames.length&&this.frames[0].time<time-10)this.frames.shift()}
 summary(time){
  this.prune(time);const grouped=new Map();let damage=0,healing=0;
  for(const frame of this.frames)for(const entry of frame.entries.values()){
   const key=entry.kind+'|'+entry.source,row=grouped.get(key)||{...entry,amount:0,count:0};
   row.amount+=entry.amount;row.count+=entry.count;grouped.set(key,row);
   if(entry.kind==='damage')damage+=entry.amount;else if(entry.kind==='healing')healing+=entry.amount;
  }
  return {damage,healing,truncated:this.truncated,rows:[...grouped.values()].sort((a,b)=>b.amount-a.amount)};
 }
}
