const assert=require('assert/strict');
(async()=>{const tabs=await(await fetch('http://127.0.0.1:9229/json')).json(),ws=new WebSocket(tabs[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const pending=new Map(),errors=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){pending.get(m.id)?.(m);pending.delete(m.id);}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails);};const send=(method,params={})=>new Promise(r=>{const n=++id;pending.set(n,r);ws.send(JSON.stringify({id:n,method,params}));});const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails));return r.result.result.value;};const wait=ms=>new Promise(r=>setTimeout(r,ms));
await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url:'http://127.0.0.1:8765/?waveIntegrationTest=1'});for(let i=0;i<60;i++){await wait(1000);if(await evaluate('window.waveIntegration?.state().ready'))break;}assert.equal(await evaluate('window.waveIntegration?.state().ready'),true);

const report=await evaluate('waveIntegration.damageTest()');
assert.ok(report.damage>=110);assert.ok(report.healing>0);
assert.equal(Math.round(report.damage-report.healing),100);
const text=await evaluate("document.querySelector('#defeatDamageHistory').innerText");
assert.match(text,/Diagnostic lethal damage/);assert.match(text,/HP restored/);
assert.equal(await evaluate("document.querySelector('#end').style.display"),'flex');
assert.equal(errors.length,0,JSON.stringify(errors));
console.log('Browser lethal damage, actual healing and defeat report passed.',report);
ws.close();})().catch(e=>{console.error(e);process.exit(1)});
