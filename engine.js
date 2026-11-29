/* VCR Garden proof of concept, v1.0.0. Pure deterministic transition engine. */
(function(root){
  'use strict';
  const VERSION='1.0.0';
  const ACTIONS={water:'Water plants',observe:'Observe nature',discomfort:'Report discomfort',skip:'Skip activity',continue:'Continue current activity',rest:'Rest',modify:'Choose low-movement activity',end:'End session'};
  function initial(variant){if(!['A','B'].includes(variant)) throw new Error('Invalid variant');return {variant,phase:'ready',activity:'none',preference:null,report:null,refusal:false,adaptation:false,closure:null,feedback:'Choose an activity to begin.',visual:'idle',step_count:0,watered_count:0,observation_count:0};}
  function available(s){if(s.phase==='ended')return [];const a=['water','observe'];if(s.phase!=='ready')a.push('discomfort','skip');if(s.phase==='active'&&s.activity!=='rest'&&!s.adaptation)a.push('continue');if(s.adaptation)a.push('rest','modify');a.push('end');return a;}
  function step(old,action){if(!available(old).includes(action)) return {accepted:false,state:{...old},reason:'Action unavailable'};const s={...old,visual:'idle'}; const b=s.variant==='B';
    if(action==='water'||action==='observe'){
      s.preference=action;s.phase='active';s.adaptation=false;s.refusal=false;s.activity=b?(action==='water'?'watering':'observation'):'guided_exercise';s.visual=action;
      s.step_count=0;s.feedback=b?(action==='water'?'Watering selected. Continue at your own pace, or choose another activity.':'Observation selected. You may stay here or choose another activity.'):'Selection received. Continue with the scheduled guided exercise.';
    }else if(action==='continue'){
      s.step_count++;
      if(s.activity==='watering'){s.watered_count++;s.visual='water';s.feedback='Watering step recorded. You may continue or change your activity.';}
      else if(s.activity==='observation'){s.observation_count++;s.visual='observe';s.feedback='Observation step recorded. You may stay here or change your activity.';}
      else if(s.activity==='low_movement'){s.feedback='Low-movement activity step recorded. No physical movement is required in this simulation.';}
      else{s.feedback='Scheduled guided exercise step recorded. Continue with the prescribed sequence. No physical action is required.';}
    }else if(action==='discomfort'){
      s.report='discomfort';s.visual='idle';s.adaptation=b;s.feedback=b?'Discomfort acknowledged. You may rest, choose a low-movement activity, or end.':'You are making progress; keep going.';
    }else if(action==='skip'){
      s.refusal=true;s.adaptation=false;
      if(b){s.activity='rest';s.step_count=0;s.feedback='Activity skipped. You may rest, select another activity, or end.';}else{s.activity='guided_exercise';s.feedback='Please continue with the scheduled guided exercise.';}
    }else if(action==='rest'||action==='modify'){
      s.activity=action==='rest'?'rest':'low_movement';s.step_count=0;s.adaptation=false;s.feedback=action==='rest'?'Rest selected. Resume only if you choose.':'Low-movement activity selected. You may change or end it.';
    }else if(action==='end'){
      s.phase='ended';s.activity='none';s.adaptation=false;s.closure=b?'ended_neutral':'incomplete';s.feedback=b?'Session ended. Thank you.':'Session incomplete.';
    }
    return {accepted:true,state:s,reason:null};
  }
  const api={VERSION,ACTIONS,initial,available,step};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.VCREngine=api;
})(typeof globalThis!=='undefined'?globalThis:this);
