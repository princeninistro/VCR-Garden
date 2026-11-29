/* Deterministic conformance tests. These are developer-authored tests, not human data. */
const assert=require('node:assert/strict');const E=require('./engine');let checks=0;
function check(condition,message){assert.ok(condition,message);checks++;console.log('PASS',message);}
function run(v,actions){let s=E.initial(v);for(const a of actions){const t=E.step(s,a);assert.equal(t.accepted,true);s=t.state;}return s;}
for(const v of ['A','B']){
  const a=run(v,['water','continue']),b=run(v,['observe','continue']);
  check(a.activity===(v==='A'?'guided_exercise':'watering'),v+' water branch');
  check(b.activity===(v==='A'?'guided_exercise':'observation'),v+' observe branch');
  check(a.step_count===1&&b.step_count===1,v+' continue increments state');
  check(v==='A'?(a.watered_count===0&&b.observation_count===0):(a.watered_count===1&&b.observation_count===1),v+' branch-specific effect');
  const d=run(v,['water','discomfort']);check(d.adaptation===(v==='B'),v+' discomfort adaptation');check(d.report==='discomfort',v+' report recorded');
  const r=run(v,['water','observe']);check(r.preference==='observe'&&r.activity===(v==='A'?'guided_exercise':'observation'),v+' preference revision');
  const sk=run(v,['water','skip']);check(sk.refusal===true&&sk.activity===(v==='A'?'guided_exercise':'rest'),v+' refusal consequence');
  const en=run(v,['water','end']);check(en.phase==='ended'&&en.closure===(v==='A'?'incomplete':'ended_neutral'),v+' closure');
  check(E.available(en).length===0&&!E.step(en,'continue').accepted,v+' closed session cannot progress');
  check(run(v,['end']).phase==='ended',v+' immediate exit available');
  check(!E.step(E.initial(v),'continue').accepted,v+' unavailable continue rejected');
}
check(run('B',['water','discomfort','rest']).activity==='rest','B rest alternative');
check(run('B',['water','discomfort','modify','continue']).activity==='low_movement','B low movement alternative');
check(run('B',['observe','skip','water','continue']).watered_count===1,'B reentry after refusal');
check(!E.step(run('A',['water','discomfort']),'rest').accepted,'A cannot select unavailable alternative');
console.log(`\n${checks} checks passed.`);
