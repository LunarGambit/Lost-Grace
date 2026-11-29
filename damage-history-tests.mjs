
import assert from 'node:assert/strict';
import {DamageHistory} from './damage-history.js';
const h=new DamageHistory();
h.record(1,'damage','Wolf contact',3);h.record(1,'damage','Wolf contact',3);
h.record(2,'healing','On-hit',2.16);
assert.equal(h.summary(2).damage,6);assert.equal(h.summary(2).healing,2.16);
assert.equal(h.summary(2).rows[0].count,2);
h.record(12,'damage','Locust Swarm',20);
assert.equal(h.summary(12).damage,20);
h.record(0,'damage','New life',1);assert.equal(h.summary(0).damage,1);
h.clear();assert.equal(h.summary(0).damage,0);
for(let i=0;i<2000;i++)h.record(i/1000,'damage','Crowd',1);
assert.ok(h.frames.length<=1200);assert.equal(h.summary(2).truncated,true);
console.log('Damage history aggregation, expiry, rewind and storage limit passed.');
