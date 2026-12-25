{
const CH="https://www.youtube.com/channel/UCYTmPgr--s2x3hJW14wDx_g";
const VIDS={
 1:[{id:"J8Cjz13KdFE",t:"선사 시대부터 고조선까지 한 번에 (1화)"},{id:"r9xy3kSlksc",t:"부여·고구려·옥저·동예·삼한 한 번에 (2화)"},{id:"bHoynT9tCGE",t:"선사 시대 유물 3글자로 끝! 주·빗·비 (쇼츠)"}],
 2:[{id:"H7wvsLvYM2s",t:"한강의 주인은 세 번 바뀌었다, 삼국의 성립과 발전 (3화)"},{id:"glTj_vol8nI",t:"철의 나라 가야는 왜 삼국이 되지 못했을까 (4화)",at:"2026-12-25T22:00:00Z"}],
 3:[{id:"cEbVHlPJNq8",t:"고구려가 이겼는데 통일은 신라? 삼국 통일 한 번에 (5화)",at:"2026-12-26T22:00:00Z"}]
};
const COL=["#7a8f3a","#3d7f6e","#2f6f8f","#4b5fa8","#8a4f9a","#b0486e","#c4532f","#9a6a2a","#566270","#6f7c77"];
const N=["①","②","③","④","⑤"];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
QS.forEach((q,i)=>{q.id=i;const r=(i*7+2)%5;const wrong=q.c.slice(1);const ord=[];let w=0;for(let k=0;k<5;k++)ord.push(k===r?q.c[0]:wrong[w++]);q.o=ord;q.ans=r;});
const unitQs=u=>QS.filter(q=>q.u===u).map(q=>q.id);
const SETS=[0,1,2].map(s=>{const out=[];UNITS.forEach(U=>unitQs(U.id).forEach((id,i)=>{if(i%3===s)out.push(id)}));return out});
const KEY="hk-sim-v1";
let st={res:{},wrong:[]};
try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x&&x.res)st=x}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){};window.HK?.onSave?.(st)};
let view={v:"home"};
const hot=window.claude?.hot;
hot?.snapshot?.(()=>view);
function stats(){
 const done=Object.keys(st.res).length;const ok=Object.values(st.res).filter(r=>r.ok).length;
 $("#stats").innerHTML=[[done+" / "+QS.length,"푼 문제"],[done?Math.round(ok/done*100)+"%":"–","최근 정답률"],[st.wrong.length+"문제","오답 노트"]].map(([b,s])=>`<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("");
}
function unitRate(u){const ids=unitQs(u);const d=ids.filter(i=>st.res[i]);const ok=d.filter(i=>st.res[i].ok).length;return {n:ids.length,d:d.length,ok}}
function go(v){view=v;render();window.scrollTo({top:0})}
function navMark(){document.querySelectorAll("#nav button").forEach(b=>b.setAttribute("aria-current",String(b.dataset.v===view.v||(view.v==="unit"&&b.dataset.v==="units"))));$("#hero").hidden=view.v==="quiz"||view.v==="done"}
function band(){
 const tot=UNITS.reduce((a,U)=>a+parseFloat(U.share),0);
 return `<div class="band" role="group" aria-label="시대별 출제 비중">${UNITS.map((U,i)=>`<button type="button" data-unit="${U.id}" style="flex:${parseFloat(U.share)/tot};background:${COL[i]}" title="${esc(U.name)} ${U.share}">${U.share}</button>`).join("")}</div>
 <div class="legend">${UNITS.map((U,i)=>`<span><i style="background:${COL[i]}"></i>${esc(U.name)} ${U.share}</span>`).join("")}</div>`;
}
function unitCards(){
 return `<div class="grid">${UNITS.map(U=>{const r=unitRate(U.id);return `<div class="card"><h3>${U.id}. ${esc(U.name)}</h3><div class="meta">출제 비중 ${U.share} · ${r.n}문항 · ${r.d?`정답 ${r.ok}/${r.d}`:"아직 안 풀었어요"}</div><div class="meter"><i style="width:${r.n?Math.round(r.ok/r.n*100):0}%"></i></div><div class="row"><button class="btn" type="button" data-unit="${U.id}">정리 보기</button><button class="btn pri" type="button" data-start="u${U.id}">풀기</button></div></div>`}).join("")}</div>`;
}
function home(){
 return `<section><h2>근대와 일제강점기가 3분의 1이에요</h2><p class="lead">최근 심화 3개 회차 150문항을 시대별로 나눈 비중이에요. 막대를 누르면 그 단원 정리로 가요.</p>${band()}</section>
 <section><h2>단원별로 풀기</h2>${unitCards()}</section>
 <section><h2>실전처럼 풀기</h2>${setCards()}</section>`;
}
function setCards(){return `<div class="grid">${SETS.map((s,i)=>{const d=s.filter(id=>st.res[id]);const ok=d.filter(id=>st.res[id].ok).length;return `<div class="card"><h3>실전 세트 ${i+1}</h3><div class="meta">선사부터 현대까지 시대순 ${s.length}문항 · ${d.length?`정답 ${ok}/${d.length}`:"아직 안 풀었어요"}</div><div class="row"><button class="btn pri" type="button" data-start="s${i}">시작</button></div></div>`}).join("")}</div>`}
function vids(u){
 const L=VIDS[u];
 if(!L)return `<p class="note">이 단원 강의는 준비 중이에요. <a href="${CH}" target="_blank" rel="noopener">교과서 역사 한 장 채널</a>에서 새 강의를 먼저 볼 수 있어요.</p>`;
 return `<div class="vids">${L.map(v=>{const soon=v.at&&Date.now()<Date.parse(v.at);const when=soon?new Date(v.at).toLocaleString("ko-KR",{month:"long",day:"numeric",hour:"numeric"})+" 공개":"";return soon?`<div class="vid"><span>${esc(v.t)}</span><small>${when}</small></div>`:`<a class="vid" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><span>${esc(v.t)}</span><small>유튜브에서 보기</small></a>`}).join("")}</div>`;
}
function unit(u){
 const U=UNITS.find(x=>x.id===u);const r=unitRate(u);
 return `<section><p class="meta">단원 ${U.id} · 출제 비중 ${U.share}</p><h2>${esc(U.name)}</h2>
 <div class="row" style="margin:6px 0 18px"><button class="btn pri" type="button" data-start="u${u}">이 단원 ${r.n}문항 풀기</button><button class="btn" type="button" data-v="units">단원 목록</button></div>
 <h3 style="font-size:20px;margin:0 0 8px">핵심 정리</h3><ul class="sum">${U.sum.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></section>
 <section><h3 style="font-size:20px;margin:0 0 8px">단골 키워드</h3><div class="chips">${U.keys.map(k=>`<span>${esc(k)}</span>`).join("")}</div></section>
 <section><h3 style="font-size:20px;margin:0 0 8px">함정 주의</h3><div class="trap">${esc(U.trap)}</div></section>
 <section><h3 style="font-size:20px;margin:0 0 8px">강의 영상</h3>${vids(u)}</section>`;
}
function units(){return `<section><h2>단원 정리</h2><p class="lead">단원마다 핵심 정리, 단골 키워드, 함정, 강의 영상을 모았어요.</p>${unitCards()}</section>`}
function sets(){return `<section><h2>실전 세트</h2><p class="lead">실제 시험처럼 선사부터 현대까지 시대순으로 섞인 세트예요. 세트 셋을 합치면 모든 문제를 한 번씩 풀어요.</p>${setCards()}</section>`}
function wrong(){
 if(!st.wrong.length)return `<section><h2>오답 노트</h2><p class="lead">아직 틀린 문제가 없어요. 문제를 풀다 틀리면 여기에 모이고, 다시 풀어 맞히면 빠져요.</p><button class="btn pri" type="button" data-v="home">문제 풀러 가기</button></section>`;
 return `<section><h2>오답 노트 ${st.wrong.length}문제</h2><p class="lead">다시 풀어 맞힌 문제는 목록에서 빠져요.</p><div class="row" style="margin-bottom:14px"><button class="btn red" type="button" data-start="w">틀린 문제 다시 풀기</button></div>
 <div class="list">${st.wrong.map(id=>{const q=QS[id];const U=UNITS.find(x=>x.id===q.u);return `<div class="item"><div class="meta">${esc(U.name)} · ${q.p}점 · 틀린 횟수 ${st.res[id]?.miss||1}</div><div>${esc(q.q)}</div><div class="note">${esc(q.d.split("\n")[0].slice(0,70))}${q.d.length>70?"…":""}</div></div>`}).join("")}</div></section>`;
}
function start(code){
 let ids,label;
 if(code[0]==="u"){const u=+code.slice(1);ids=unitQs(u);label=UNITS.find(x=>x.id===u).name}
 else if(code[0]==="s"){const s=+code.slice(1);ids=SETS[s].slice();label="실전 세트 "+(s+1)}
 else {ids=st.wrong.slice();label="틀린 문제 다시 풀기"}
 if(!ids.length)return;
 go({v:"quiz",label,code,ids,pos:0,pick:null,ok:0,miss:[]});
}
function quiz(){
 const z=view,q=QS[z.ids[z.pos]],U=UNITS.find(x=>x.id===q.u),pk=z.pick;
 const ch=q.o.map((c,k)=>{let cls="";if(pk!==null){if(k===q.ans)cls="ok";else if(k===pk)cls="no"}return `<button type="button" class="choice ${cls}" data-pick="${k}" ${pk!==null?"disabled":""}><b>${N[k]}</b><span>${esc(c)}</span></button>`}).join("");
 const exp=pk===null?"":`<div class="exp" role="status"><strong class="${pk===q.ans?"ok":"no"}">${pk===q.ans?"정답이에요.":"틀렸어요. 정답은 "+N[q.ans]+"이에요."}</strong><p style="margin:6px 0 0">${esc(q.e)}</p></div><div class="row" style="margin-top:14px"><button class="btn pri" type="button" id="next">${z.pos+1<z.ids.length?"다음 문제":"결과 보기"}</button></div>`;
 return `<section><div class="qhead"><span class="meta">${esc(z.label)}</span><button class="btn" type="button" data-v="home">그만 풀기</button></div>
 <div class="prog"><i style="width:${Math.round(z.pos/z.ids.length*100)}%"></i></div>
 <div class="qhead"><span class="qno">${z.pos+1} / ${z.ids.length}</span><span class="meta">${esc(U.name)} · ${q.p}점</span></div>
 <p class="q">${esc(q.q)}</p>${q.d?`<div class="data">${esc(q.d)}</div>`:""}<div class="choices">${ch}</div>${exp}</section>`;
}
function pick(k){
 const z=view;if(z.pick!==null)return;const id=z.ids[z.pos],q=QS[id];z.pick=k;const ok=k===q.ans;
 const r=st.res[id]||{n:0,miss:0};r.n++;r.ok=ok;if(!ok)r.miss=(r.miss||0)+1;st.res[id]=r;
 if(ok){z.ok++;st.wrong=st.wrong.filter(x=>x!==id)}else{z.miss.push(id);if(!st.wrong.includes(id))st.wrong.push(id)}
 save();render();
}
function next(){const z=view;if(z.pos+1<z.ids.length){z.pos++;z.pick=null;render();window.scrollTo({top:0})}else go({v:"done",label:z.label,code:z.code,n:z.ids.length,ok:z.ok,miss:z.miss})}
function done(){
 const z=view,pct=Math.round(z.ok/z.n*100);
 return `<section><p class="meta">${esc(z.label)}</p><div class="big">${z.ok} / ${z.n}</div><p class="lead" style="margin-top:8px">정답률 ${pct}%예요. ${z.miss.length?`틀린 ${z.miss.length}문제는 오답 노트에 담았어요.`:"모두 맞혔어요."}</p>
 <div class="row">${z.miss.length?`<button class="btn red" type="button" data-retry="1">틀린 문제만 바로 다시 풀기</button>`:""}<button class="btn" type="button" data-start="${z.code}">처음부터 다시</button><button class="btn" type="button" data-v="home">홈</button></div></section>
 ${z.miss.length?`<section><h3 style="font-size:20px;margin:0 0 8px">틀린 문제 해설</h3><div class="list">${z.miss.map(id=>{const q=QS[id];return `<div class="item"><div>${esc(q.q)}</div><div class="note">정답 ${N[q.ans]} ${esc(q.o[q.ans])}</div><p style="margin:6px 0 0">${esc(q.e)}</p></div>`}).join("")}</div></section>`:""}`;
}
function mine(){
 const rows=UNITS.map(U=>{const r=unitRate(U.id);return `<tr><td>${esc(U.name)}</td><td>${r.d} / ${r.n}</td><td>${r.d?Math.round(r.ok/r.d*100)+"%":"–"}</td></tr>`}).join("");
 const u=window.HK?.user;
 return `<section><h2>내 기록</h2><p class="lead">${u?esc(u)+" 계정에 저장되고 있어요. 다른 기기에서 같은 계정으로 들어오면 이어서 풀 수 있어요.":"로그인하면 기록이 계정에 저장돼요. 지금은 이 브라우저에만 저장돼요."}</p>
 <table><thead><tr><th>단원</th><th>푼 문제</th><th>정답률</th></tr></thead><tbody>${rows}</tbody></table></section>`;
}
function render(){
 navMark();stats();
 const v=view.v;
 $("#app").innerHTML=v==="units"?units():v==="unit"?unit(view.u):v==="sets"?sets():v==="wrong"?wrong():v==="quiz"?quiz():v==="done"?done():v==="mine"?mine():home();
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.id==="brand")return go({v:"home"});
 if(b.id==="next")return next();
 if(b.dataset.v)return go({v:b.dataset.v});
 if(b.dataset.unit)return go({v:"unit",u:+b.dataset.unit});
 if(b.dataset.start)return start(b.dataset.start);
 if(b.dataset.pick!==undefined)return pick(+b.dataset.pick);
 if(b.dataset.retry){const z=view;return go({v:"quiz",label:"틀린 문제 다시 풀기",code:"w",ids:z.miss.slice(),pos:0,pick:null,ok:0,miss:[]})}
});
document.addEventListener("keydown",e=>{if(view.v!=="quiz"||e.target.closest("input,textarea"))return;if(view.pick===null&&/^[1-5]$/.test(e.key))pick(+e.key-1);else if(view.pick!==null&&(e.key==="Enter"||e.key==="ArrowRight")){e.preventDefault();next()}});
window.HK={get:()=>st,set:s=>{if(!s||!s.res)return;st={res:s.res,wrong:s.wrong||[]};try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){};render()},rerender:()=>render()};
const boot=d=>{if(d&&d.v)view=d;render()};
hot?.ready?hot.ready(boot):boot(hot?.data);
}
