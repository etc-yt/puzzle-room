// 합치기 판이 깨지는지, 한 자리에만 떨어뜨려도 깨지는지 자동 플레이로 확인
// node 검증_합치기.js 측정 [시작] [간격] : 판별 필요 횟수와 완화 정도를 찾는다 / node 검증_합치기.js 확인 [시작] [간격]
const t=require('fs').readFileSync(__dirname+'/index.html','utf8').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const{mergeStage,seqTier,stepJar,RAD}=new Function(t+';return{mergeStage,seqTier,stepJar,RAD}')();
const mk=(t,x,y)=>({t,x,y,px:x,py:y,a:0,age:0,hi:0}),cp=W=>W.map(b=>({...b}));
function run(lv,how,ease){const g=mergeStage(lv,ease);let W=g.w.map(b=>({...mk(...b),nd:g.nd})),k=0,d=0,over=false,f=0;const F=55;
 const drop=(V,c,x)=>{let kk=0,o=false;V.push({...mk(c,x,30),py:29});for(let i=0;i<F&&!o;i++)o=stepJar(V,q=>{if(g.nd?q===-2:q>=0&&q+1===g.T)kk++},g.obs,f+i,400-g.up);return[kk,o]};
 while(k<g.c&&d<90&&!over){const c=seqTier(lv,d,g.kinds),L=RAD[c]+.05;let V=W,kk,o;
  if(typeof how==='string')[kk,o]=drop(V,c,how==='왼벽'?L:how==='오른벽'?300-L:how==='가운데'?150:L+Math.random()*(300-2*L));
  else{let best;for(let i=0;i<9;i++){const Q=cp(W),[a,b]=drop(Q,c,L+(300-2*L)*i/8);let e=a*50-Q.length*3-(b?99:0);for(let i=0;i<Q.length;i++){const p=Q[i];e+=p.y/500;if(p.y-RAD[p.t]<110)e-=2.5;for(let j=i+1;j<Q.length;j++)if(p.t===Q[j].t&&p.t<10&&Math.hypot(p.x-Q[j].x,p.y-Q[j].y)<RAD[p.t]*2+18)e++}if(g.nd)for(const s of Q)if(s.t===11)for(const p of Q)if(p.t<10)e+=p.t**1.6*Math.max(0,1-Math.hypot(p.x-s.x,p.y-s.y)/170)*.6;e+=Math.random()*how;if(!best||e>best[0])best=[e,Q,a,b]}V=best[1];kk=best[2];o=best[3]}
  W=V;k+=kk;over=o;f+=F;d++}return k>=g.c?d:999}
const[mode,from=1,step=1]=process.argv.slice(2);
for(let lv=+from;lv<=100;lv+=+step){if(mode==='측정'){for(let e=0;e<=7;e++){const s=[run(lv,.5,e),run(lv,.5,e),run(lv,1.2,e)].filter(x=>x<999).sort((a,b)=>a-b);if(s.length>1||e===7){console.log('R',JSON.stringify([lv,s[s.length>>1]||60,e]));break}}}
 else{const g=mergeStage(lv),s=[.5,.5,1.2].map(n=>run(lv,n)<=g.drops?1:0).reduce((a,b)=>a+b);console.log('R',JSON.stringify([lv,g.T,g.c,g.drops,s,Math.min(run(lv,'왼벽'),run(lv,'오른벽'))<=g.drops?1:0,run(lv,'가운데')<=g.drops?1:0,run(lv,'아무데나')<=g.drops?1:0]))}}
