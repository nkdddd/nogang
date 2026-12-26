{
const CH="https://www.youtube.com/channel/UCYTmPgr--s2x3hJW14wDx_g";
const VIDS={
 1:[{id:"J8Cjz13KdFE",t:"선사 시대부터 고조선까지 한 번에 (1화)"},{id:"r9xy3kSlksc",t:"부여·고구려·옥저·동예·삼한 한 번에 (2화)"},{id:"bHoynT9tCGE",t:"선사 시대 유물 3글자로 끝! 주·빗·비 (쇼츠)"}],
 2:[{id:"H7wvsLvYM2s",t:"한강의 주인은 세 번 바뀌었다, 삼국의 성립과 발전 (3화)"},{id:"glTj_vol8nI",t:"철의 나라 가야는 왜 삼국이 되지 못했을까 (4화)",at:"2026-12-25T22:00:00Z"}],
 3:[{id:"cEbVHlPJNq8",t:"고구려가 이겼는데 통일은 신라? 삼국 통일 한 번에 (5화)",at:"2026-12-26T22:00:00Z"}]
};
const EXAM={n:82,date:"2027-02-13"};
const COL=["#7a8f3a","#3d7f6e","#2f6f8f","#4b5fa8","#8a4f9a","#b0486e","#c4532f","#9a6a2a","#566270","#6f7c77"];
const N=["①","②","③","④","⑤"];
const I={
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 book:'<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/><path d="M8 7h8M8 11h6"/>',
 test:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 9 2 2 4-4M8 16h8"/>',
 wrong:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9.5 12.5l5 5m0-5-5 5"/>',
 me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',chev:'<path d="m9 5 7 7-7 7"/>',
 shuf:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',play:'<path d="M7 4v16l13-8z"/>',
 redo:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',cloud:'<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>',
 card:'<rect x="3" y="5" width="14" height="16" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v14"/><path d="M7 10h6M7 14h4"/>',
 yt:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>'
};
const ic=(k,f)=>`<svg viewBox="0 0 24 24" fill="${f?"currentColor":"none"}" stroke="currentColor" stroke-width="${f?0:2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

QS.forEach((q,i)=>{q.id=i;const r=(i*7+2)%5;const w=q.c.slice(1);const o=[];let k2=0;for(let k=0;k<5;k++)o.push(k===r?q.c[0]:w[k2++]);q.o=o;q.ans=r});
const unitQs=u=>QS.filter(q=>q.u===u).map(q=>q.id);
const SETS=[0,1,2].map(s=>{const out=[];UNITS.forEach(U=>unitQs(U.id).forEach((id,i)=>{if(i%3===s)out.push(id)}));return out});
const uOf=id=>UNITS.find(x=>x.id===QS[id].u);
const CARD_L=(typeof CARDS!=="undefined"?CARDS:[]).map((c,i)=>Object.assign(c,{i,cnt:c.n.split("·").length,key:c.k+"|"+c.a})).sort((a,b)=>b.cnt-a.cnt||a.u-b.u);
const cardsOf=u=>CARD_L.filter(c=>!u||c.u===u);

const KEY="hk-sim-v1",LAST="hk-sim-last";
let st={res:{},wrong:[],card:{},mock:{},g:{}};
try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(x&&x.res)st=Object.assign(st,x)}catch(e){}
st.card=st.card||{};st.mock=st.mock||{};st.g=Object.assign({xp:0,days:{},badges:{},solved:0,best:0},st.g||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){};window.HK?.onSave?.(st)};
const getLast=()=>{try{return JSON.parse(localStorage.getItem(LAST)||"null")}catch(e){return null}};
const setLast=z=>{try{z?localStorage.setItem(LAST,JSON.stringify({label:z.label,code:z.code,ids:z.ids,pos:z.pos})):localStorage.removeItem(LAST)}catch(e){}};

const TABS=[["home","홈","home"],["units","단원","book"],["sets","실전","test"],["wrong","오답","wrong"],["me","내 정보","me"]];
let view={v:"home",d:0};

/* 게임: 경험치·레벨·연속 학습·오늘의 미션·배지·단원 별점 */
const TITLES=["서당 학동","서당 학동","유생","유생","생원","생원","진사","진사","급제","급제","홍문관 학사","홍문관 학사","대제학"];
const dkey=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>dkey(new Date());
const lvl=()=>Math.floor((st.g.xp||0)/200)+1;
const title=l=>TITLES[Math.min(l-1,TITLES.length-1)];
function dayRec(){const t=today();let d=st.g.d;if(!d||d.date!==t)d=st.g.d={date:t,n:0,cur:0,mx:0,cards:0,done:[]};return d}
function streak(){let n=0;const d=new Date();if(!st.g.days[today()])d.setDate(d.getDate()-1);while(st.g.days[dkey(d)]){n++;d.setDate(d.getDate()-1)}return n}
const MISSIONS=[{id:"m1",t:"문제 10개 풀기",goal:10,get:d=>d.n,xp:30},{id:"m2",t:"3문제 연속으로 맞히기",goal:3,get:d=>d.mx,xp:20},{id:"m3",t:"빈출 카드 10장 넘기기",goal:10,get:d=>d.cards,xp:20}];
const BADGES=[["first","첫걸음","첫 문제를 풀었어요"],["c5","5연속","5문제 연속 정답"],["c10","10연속","10문제 연속 정답"],["s3","3일 연속","3일 연속으로 공부"],["s7","7일 연속","7일 연속으로 공부"],["n100","100문제","누적 100문제 풀기"],["all","전 범위","모든 문제를 한 번씩"],["star3","단원 정복","한 단원에서 별 세 개"],["mock70","2급 합격선","모의고사 70점 이상"],["mock80","1급 실력","모의고사 80점 이상"],["tl8","연표 달인","연표 훈련 8개 이상"],["cardall","카드 마스터","빈출 카드를 모두 알아요"]];
function stars(u){const r=rate(unitQs(u));if(!r.d)return 0;const s=r.d/r.n,a=r.ok/r.d;return s>=0.9&&a>=0.8?3:s>=0.7&&a>=0.6?2:s>=0.3?1:0}
const starTxt=n=>"★".repeat(n)+"☆".repeat(3-n);
function gain(xp,act){
 const g=st.g,d=dayRec(),before=lvl(),msg=[];
 g.xp=(g.xp||0)+xp;g.days[d.date]=(g.days[d.date]||0)+1;
 if(act)act(d);
 MISSIONS.forEach(m=>{if(!d.done.includes(m.id)&&m.get(d)>=m.goal){d.done.push(m.id);g.xp+=m.xp;msg.push("미션 완료: "+m.t+" +"+m.xp+"XP")}});
 const all=rate(QS.map(q=>q.id)),sk=streak(),mb=st.mock.m50?.best||0;
 const cond={first:all.d>=1,c5:(g.best||0)>=5,c10:(g.best||0)>=10,s3:sk>=3,s7:sk>=7,n100:(g.solved||0)>=100,all:all.d>=all.n,star3:UNITS.some(U=>stars(U.id)===3),mock70:mb>=70,mock80:mb>=80,tl8:(st.mock.tl?.best||0)>=8,cardall:CARD_L.length>0&&CARD_L.every(c=>st.card[c.key])};
 BADGES.forEach(([id,n])=>{if(cond[id]&&!g.badges[id]){g.badges[id]=today();msg.push("배지 획득: "+n)}});
 if(lvl()>before)msg.push("레벨 업! Lv."+lvl()+" "+title(lvl()));
 msg.forEach((m,i)=>setTimeout(()=>toast(m),600+2000*i));
}
function lvlBar(){const x=st.g.xp||0,l=lvl(),inL=x%200,sk=streak();
 return `<div class="lv"><div class="lvt"><b>Lv.${l} ${title(l)}</b><span>${sk?`연속 ${sk}일째 공부 중`:"오늘 첫 문제를 풀어 보세요"}</span></div><div class="lvb"><i style="width:${inL/2}%"></i></div><small>${x} XP · 다음 레벨까지 ${200-inL}XP</small></div>`}
function missions(){const d=dayRec();
 return `<div class="sec">오늘의 미션 · ${d.done.length}/3 완료</div><div class="card ms">${MISSIONS.map(m=>{const v=Math.min(m.goal,m.get(d)),ok=d.done.includes(m.id);
  return `<div class="mi ${ok?"on":""}"><span class="ck">${ok?"✓":""}</span><div class="mt"><b>${m.t}</b><div class="lvb"><i style="width:${v/m.goal*100}%"></i></div></div><small>${ok?"완료":v+"/"+m.goal}<br>+${m.xp}XP</small></div>`}).join("")}</div>`}
function stageMap(){
 const cur=(UNITS.find(U=>stars(U.id)<2)||UNITS[UNITS.length-1]).id,total=UNITS.reduce((a,U)=>a+stars(U.id),0);
 const cells=UNITS.map((U,i)=>{const row=Math.floor(i/5),col=row%2?4-i%5:i%5,s=stars(U.id);
  return `<button class="tile s${s} ${U.id===cur?"cur":""}" data-unit="${U.id}" style="grid-row:${row+1};grid-column:${col+1};--c:${COL[i]}" aria-label="${U.id}단원 ${esc(U.name)} 별 ${s}개"><span class="tn">${U.id}</span><span class="ts">${starTxt(s)}</span>${U.id===cur?`<span class="me">여기</span>`:""}</button>`}).join("");
 return `<div class="sec">단원 지도 · 별 ${total}/30</div><div class="map3d"><div class="board">${cells}</div></div>
 <p class="mut maphint">칸을 누르면 그 단원으로 가요. 단원 문제의 70%를 풀고 60%를 맞히면 별 두 개, 90%를 풀고 80%를 맞히면 별 세 개예요.</p>`}

/* 해설 보강: 헷갈리는 쟁점과 문항 유형 팁 */
const ISS=typeof ISSUES!=="undefined"?ISSUES:[];
function issuesFor(q){const txt=q.q+" "+q.d+" "+q.c.join(" ");
 return ISS.map(s=>{const h=s.k.filter(k=>txt.includes(k)).length;return {s,h,n:h+(s.u===q.u?1.5:0)}}).filter(x=>x.h>=(x.s.u===q.u?1:2)).sort((a,b)=>b.n-a.n).slice(0,1).map(x=>x.s)}
function qtype(q){
 if(/사이|시기에 있었던|이후|이전|순서/.test(q.q))return "시기 판단 문제예요. 선지마다 연도를 떠올려 두 사건 밖에 있는 것을 지우세요. 실전 탭의 연표 훈련으로 따로 연습할 수 있어요.";
 if(/옳지 않은/.test(q.q))return "'옳지 않은 것' 문제예요. 네 개는 같은 시대·대상이고 하나만 다른 시대 것이에요.";
 if(/'왕'|국왕/.test(q.q))return "왕 문제예요. 사료 속 단서로 왕을 정한 뒤, 바로 앞뒤 왕의 업적이 오답으로 섞여 있는지 확인하세요.";
 if(/'그'|인물|사람/.test(q.q))return "인물 문제예요. 그 사람의 대표 업적 두세 개를 묶어 외우세요. 같은 시대 다른 인물의 업적이 오답으로 나와요.";
 return ""}
function extraExp(q){const is=issuesFor(q),t=qtype(q);
 return (t||q.p===3?`<div class="tip">${q.p===3?`<b>고난도 3점</b> `:""}${esc(t||"강사들이 고난도로 꼽는 배점이에요. 해설의 비교 묶음까지 함께 봐 두세요.")}</div>`:"")+is.map(s=>`<div class="iss"><b>헷갈리는 쟁점 · ${esc(s.t)}</b><p>${esc(s.x)}</p></div>`).join("")}


/* 화면 이동: 휴대폰 뒤로 가기와 맞춤 */
function go(v,mode){
 v.d=mode==="push"?(view.d||0)+1:(mode==="tab"?0:(view.d||0));
 view=v;
 try{mode==="push"?history.pushState({view:v},""):history.replaceState({view:v},"")}catch(e){}
 render();window.scrollTo(0,0);
}
function upd(){try{history.replaceState({view},"")}catch(e){};render()}
function back(){ if(view.d>0)history.back(); else go({v:"home"},"tab") }
addEventListener("popstate",e=>{view=e.state?.view||{v:"home",d:0};closeSheet();render();window.scrollTo(0,0)});

function rate(ids){const d=ids.filter(i=>st.res[i]);const ok=d.filter(i=>st.res[i].ok).length;return{n:ids.length,d:d.length,ok}}
function dday(){const t=new Date(EXAM.date+"T00:00:00+09:00")-new Date();return Math.ceil(t/864e5)}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),1800)}
function sheet(title,msg,okLabel,onOk){
 closeSheet();const s=document.createElement("div");s.className="sheet";s.id="sheet";
 s.innerHTML=`<div role="dialog" aria-modal="true"><h3>${esc(title)}</h3><p>${esc(msg)}</p><div class="row2"><button class="btn" data-x="cancel">취소</button><button class="btn pri" data-x="ok">${esc(okLabel)}</button></div></div>`;
 s.addEventListener("click",e=>{const x=e.target.closest("[data-x]")?.dataset.x;if(e.target===s||x==="cancel")closeSheet();if(x==="ok"){closeSheet();onOk()}});
 document.body.appendChild(s);
}
function closeSheet(){$("#sheet")?.remove()}

/* 위쪽 바와 탭 */
function bar(){
 const v=view.v,q=v==="quiz"||v==="done"||v==="mock"||v==="mockdone"||v==="tlq"||v==="tldone";
 $("#bar").className="appbar"+(q?" quizbar":"");
 const titles={home:"한능검 심화",units:"단원 정리",sets:"실전",wrong:"오답 노트",me:"내 정보",cards:"빈출 정답 카드"};
 let left="",title="",right="";
 if(v==="quiz"){left=`<button class="ib" data-a="quit" aria-label="그만 풀기">${ic("close")}</button>`;title=esc(view.label)}
 else if(v==="mock"){left=`<button class="ib" data-a="mquit" aria-label="그만 풀기">${ic("close")}</button>`;title="모의고사";right=`<span class="tm" id="mt">${mClock(mLeft(view))}</span>`}
 else if(v==="tlq"){left=`<button class="ib" data-a="back" aria-label="그만 풀기">${ic("close")}</button>`;title="연표 훈련"}
 else if(v==="tldone"){left=`<button class="ib" data-a="home" aria-label="닫기">${ic("close")}</button>`;title="연표 훈련 결과"}
 else if(v==="tl"){left=`<button class="ib" data-a="back" aria-label="뒤로">${ic("back")}</button>`;title="연표"}
 else if(v==="mockdone"){left=`<button class="ib" data-a="home" aria-label="닫기">${ic("close")}</button>`;title="모의고사 결과"}
 else if(v==="done"){left=`<button class="ib" data-a="home" aria-label="닫기">${ic("close")}</button>`;title="결과"}
 else if(v==="unit"){left=`<button class="ib" data-a="back" aria-label="뒤로">${ic("back")}</button>`;title=esc(UNITS.find(x=>x.id===view.u).name)}
 else if(v==="cards"){left=`<button class="ib" data-a="back" aria-label="뒤로">${ic("back")}</button>`;title="빈출 정답 카드"}
 else{title=titles[v]||"한능검 심화";left=`<span style="width:8px"></span>`}
 if(!q){const u=window.HK?.user;right=`<button class="ib" data-tab="me" aria-label="내 정보"><span class="ava">${u?.photo?`<img src="${esc(u.photo)}" alt="" referrerpolicy="no-referrer">`:u?esc((u.name||"나")[0]):ic("me")}</span></button>`}
 $("#barIn").innerHTML=left+`<h1>${title}</h1>`+right;
 const p=v==="tlq"?`<div class="prog"><i style="width:${Math.round((view.pos+(view.pick!==null?1:0))/view.qs.length*100)}%"></i></div>`:v==="mock"?`<div class="prog"><i style="width:${Math.round(view.a.filter(x=>x!==null).length/view.ids.length*100)}%"></i></div>`:v==="quiz"?`<div class="prog"><i style="width:${Math.round((view.pos+(view.pick!==null?1:0))/view.ids.length*100)}%"></i></div>`:"";
 $("#bar").insertAdjacentHTML("beforeend",p);
 const tabV=v==="tl"?"sets":v==="unit"?"units":v==="cards"?"home":v;
 $("#tabs").innerHTML=TABS.map(([k,l,i])=>`<button data-tab="${k}" ${tabV===k?'aria-current="page"':""}>${ic(i)}<span>${l}</span>${k==="wrong"&&st.wrong.length?`<em class="badge">${st.wrong.length}</em>`:""}</button>`).join("");
 const noTab=q||v==="unit"||v==="cards"||v==="tl";
 $("#shell").className="shell "+(noTab?"noTab":"hasTab");
}

/* 화면들 */
function home(){
 const all=rate(QS.map(q=>q.id)),dd=dday(),last=getLast();
 const pct=all.d?Math.round(all.ok/all.d*100):0;
 const tot=UNITS.reduce((a,U)=>a+parseFloat(U.share),0);
 return `<div class="hello"><span class="dd">${EXAM.n}회 시험 ${dd>0?"D-"+dd:dd===0?"D-DAY":"끝"}</span>
 <h2>${all.d?"오늘도 한 세트 해볼까요?":"첫 문제부터 시작해요"}</h2><p>최근 심화 66~81회 기출을 바탕으로 만든 변형 문제 ${QS.length}개</p>${lvlBar()}
 <div class="hstats"><div><b>${all.d}</b><span>푼 문제</span></div><div><b>${all.d?pct+"%":"–"}</b><span>정답률</span></div><div><b>${st.wrong.length}</b><span>오답 노트</span></div></div>
 ${last&&last.pos<last.ids.length?`<button class="btn" data-a="resume">${ic("play",1)} 이어 풀기 · ${esc(last.label)} ${last.pos+1}/${last.ids.length}</button>`:`<button class="btn" data-start="s0">${ic("play",1)} 실전 세트 1 시작</button>`}</div>
 <div class="quick">
  <button data-start="r10"><span class="qi">${ic("shuf")}</span>랜덤<br>10문제</button>
  <button data-start="w" ${st.wrong.length?"":"data-empty"}><span class="qi r">${ic("redo")}</span>틀린 문제<br>다시 풀기</button>
  <button data-a="cards"><span class="qi">${ic("card")}</span>빈출 정답<br>카드</button>
 </div>
 ${missions()}${stageMap()}<div class="sec">시대별 출제 비중</div>
 <div class="card"><b>근대와 일제강점기가 3분의 1이에요</b><div class="mut">최근 심화 7개 회차(75~81회) 350문항 기준</div>
 <div class="share">${UNITS.map((U,i)=>`<i style="flex:${parseFloat(U.share)/tot};background:${COL[i]}"></i>`).join("")}</div>
 <div class="lg">${UNITS.map((U,i)=>`<span><i style="background:${COL[i]}"></i>${esc(U.name.split("(")[0])} ${U.share}</span>`).join("")}</div></div>

 <p class="foot">문제는 한국사능력검정시험 심화 기출의 출제 경향을 바탕으로 새로 만든 변형 문제예요. 실제 기출은 국사편찬위원회 <a href="https://www.historyexam.go.kr/practice" target="_blank" rel="noopener">기출문제 풀기</a>에서 풀 수 있어요.</p>`;
}
function unitList(){
 return `<div class="list">${UNITS.map((U,i)=>{const r=rate(unitQs(U.id));return `<button class="li" data-unit="${U.id}"><span class="num" style="background:${COL[i]}">${U.id}</span><span class="t"><b>${esc(U.name)}</b><small><span class="st">${starTxt(stars(U.id))}</span> 비중 ${U.share} · ${r.n}문항 · ${r.d?`정답 ${r.ok}/${r.d}`:"아직 안 풀었어요"}</small><span class="bar"><i style="width:${r.n?Math.round(r.ok/r.n*100):0}%"></i></span></span>${ic("chev")}</button>`}).join("")}</div>`;
}
function units(){return `<div class="sec">단원마다 핵심 정리 · 키워드 · 함정 · 강의</div>${unitList()}`}
function vids(u){
 const L=VIDS[u];
 if(!L)return `<p class="mut" style="margin:0">이 단원 강의는 준비 중이에요.</p><a class="btn" style="margin-top:12px" href="${CH}" target="_blank" rel="noopener">${ic("yt")} 교과서 역사 한 장 채널</a>`;
 return L.map(v=>{const soon=v.at&&Date.now()<Date.parse(v.at);const when=soon?new Date(v.at).toLocaleString("ko-KR",{month:"long",day:"numeric",hour:"numeric"})+" 공개 예정":"유튜브에서 보기";
  const inner=`<span class="th" style="background-image:url(https://i.ytimg.com/vi/${v.id}/mqdefault.jpg)${soon?";opacity:.5":""}"></span><span><b>${esc(v.t)}</b><small>${when}</small></span>`;
  return soon?`<div class="vid">${inner}</div>`:`<a class="vid" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">${inner}</a>`}).join("");
}
function unit(){
 const u=view.u,U=UNITS.find(x=>x.id===u),i=UNITS.indexOf(U),r=rate(unitQs(u)),tab=view.tab||"sum";
 const body=tab==="iss"?(ISS.filter(s=>s.u===u).map(s=>`<div class="iss"><b>${esc(s.t)}</b><p>${esc(s.x)}</p></div>`).join("")||`<p class="mut" style="margin:0">이 단원 쟁점은 준비 중이에요.</p>`):tab==="sum"?U.sum.map(s=>s.startsWith("## ")?`<h3 class="sh">${esc(s.slice(3))}</h3>`:`<ul class="sum"><li>${esc(s)}</li></ul>`).join("")
  :tab==="card"?cardList(u)
  :tab==="key"?`<div class="chips">${U.keys.map(k=>`<span>${esc(k)}</span>`).join("")}</div><div class="trap" style="margin-top:16px"><b>함정 주의</b>${esc(U.trap)}</div>`
  :vids(u);
 return `<div class="uhead"><span class="num" style="background:${COL[i]}">${U.id}</span><div><div class="mut">출제 비중 ${U.share} · ${r.n}문항</div><h2>${esc(U.name)}</h2></div></div>
 <div class="seg" role="group">${[["sum","정리"],["iss","쟁점"],["card","빈출"],["key","함정"],["vid","강의"]].map(([k,l])=>`<button data-seg="${k}" aria-pressed="${tab===k}">${l}</button>`).join("")}</div>
 <div class="card">${body}</div>
 <div class="dock"><button class="btn pri" data-start="u${u}">${ic("play",1)} 이 단원 ${r.n}문항 풀기${r.d?` · 정답 ${r.ok}/${r.d}`:""}</button></div>`;
}
function cardList(u){
 const L=cardsOf(u);
 if(!L.length)return `<p class="mut" style="margin:0">이 단원은 16개 회차에서 2회 이상 정답이 된 사실이 없어요. 핵심 정리와 문제로 공부해 주세요.</p>`;
 return `<p class="mut" style="margin:0 0 8px">66~81회 심화에서 두 번 이상 정답이 된 짝이에요.</p><div class="clist">${L.map(c=>`<div class="ci"><b>${esc(c.k)}</b><span>→ ${esc(c.a)}</span><small>${c.cnt}회 · ${esc(c.n)}회</small></div>`).join("")}</div>
 <button class="btn pri" style="margin-top:14px" data-cards="${u}">${ic("card")} 이 단원 카드로 외우기</button>`;
}
function cards(){
 const u=view.cu||0,L=cardsOf(u),k=L.filter(c=>st.card[c.key]).length;
 if(view.i>=L.length)return `<div class="card" style="text-align:center"><h2 style="margin:6px 0">한 바퀴 다 봤어요</h2><p class="mut">${L.length}장 중 ${k}장을 안다고 표시했어요.</p><div class="row2"><button class="btn" data-a="cardre">처음부터</button><button class="btn pri" data-a="cardleft">모르는 카드만</button></div></div>`;
 const c=L[view.i],U=UNITS.find(x=>x.id===c.u),f=view.flip;
 return `<div class="chips cf">${[0,...new Set(CARD_L.map(c=>c.u))].sort((a,b)=>a-b).map(x=>`<button data-cu="${x}" aria-pressed="${u===x}">${x?esc(UNITS.find(y=>y.id===x).name.split("(")[0]):"전체 "+CARD_L.length}</button>`).join("")}</div>
 <div class="qmeta"><span>${view.i+1} / ${L.length} · ${esc(U.name)}</span><span class="pt">아는 카드 ${k}</span></div>
 <button class="fc ${f?"on":""}" data-a="flip"><small>${f?"정답":"이 대상의 단골 정답은?"}</small><b>${esc(f?c.a:c.k)}</b>${f?`<span class="mut">${esc(c.k)} · 기출 ${c.cnt}회 (${esc(c.n)}회)</span>`:`<span class="mut">눌러서 정답 보기</span>`}</button>
 <div class="dock">${f?`<div class="row2"><button class="btn" data-know="0">다시 볼래요</button><button class="btn pri" data-know="1">알아요</button></div>`:`<button class="btn" data-a="flip">정답 보기</button>`}</div>`;
}
function sets(){
 const m=st.mock.m50,g=getMock(),gl=g?mLeft(g):0;
 return `<div class="sec">실제 시험처럼 50문항 · 80분</div>
 <div class="card mk"><b>실전 모의고사</b><p class="mut">단원 비중대로 50문항을 골라 80분 안에 풀어요. 끝나면 100점 만점 점수와 급수(70점 이상 2급)를 알려 줘요.</p>${m?`<p class="mk-s">최고 ${m.best}점 · 최근 ${m.last}점 (${grade(m.last)}) · ${m.n}회 응시</p>`:""}${gl?`<button class="btn pri" data-a="mresume">${ic("play",1)} 이어 풀기 · 남은 시간 ${Math.ceil(gl/60000)}분</button><div style="height:8px"></div><button class="btn" data-a="mock">새로 시작</button>`:`<button class="btn pri" data-a="mock">${ic("play",1)} 모의고사 시작</button>`}</div>
 <div class="sec">시기 판단 연습</div>
 <div class="card mk"><b>연표 훈련</b><p class="mut">두 사건 사이에 일어난 일을 고르는 문제를 연표 ${TLS.length}개 사건에서 새로 만들어요. 실제 시험에서 자주 나오는 유형이에요.</p>${st.mock.tl?`<p class="mk-s">최고 ${st.mock.tl.best}/10 · ${st.mock.tl.n}회 연습</p>`:""}<div class="row2"><button class="btn pri" data-a="tlstart">10문제 풀기</button><button class="btn" data-a="tlview">연표 보기</button></div></div>
 <div class="sec">실제 시험처럼 선사부터 현대까지 시대순</div>
 <div class="list">${SETS.map((s,i)=>{const r=rate(s);return `<button class="li" data-start="s${i}"><span class="num" style="background:var(--g)">${i+1}</span><span class="t"><b>실전 세트 ${i+1}</b><small>${s.length}문항 · ${r.d?`정답 ${r.ok}/${r.d}`:"아직 안 풀었어요"}</small><span class="bar"><i style="width:${Math.round(r.ok/r.n*100)}%"></i></span></span>${ic("chev")}</button>`}).join("")}
 <button class="li" data-start="r20"><span class="num" style="background:var(--r)">${ic("shuf")}</span><span class="t"><b>랜덤 모의 20문항</b><small>모든 단원에서 무작위로 골라요</small></span>${ic("chev")}</button></div>
 <p class="foot">세트 셋을 합치면 모든 문제를 한 번씩 풀어요. 실제 기출 50문항은 국사편찬위원회 <a href="https://www.historyexam.go.kr/practice" target="_blank" rel="noopener">기출문제 풀기</a>에서 풀 수 있어요.</p>`;
}
function wrong(){
 if(!st.wrong.length)return `<div class="card empty"><div class="qi">${ic("wrong")}</div><h2>틀린 문제가 없어요</h2><p class="mut">풀다가 틀린 문제가 여기 모이고, 다시 풀어 맞히면 빠져요.</p><button class="btn pri" data-start="r10" style="margin-top:16px">랜덤 10문제 풀기</button></div>`;
 return `<div class="sec">다시 풀어 맞힌 문제는 목록에서 빠져요</div>
 <div class="list">${st.wrong.map(id=>{const q=QS[id],U=uOf(id);return `<div class="wi"><div class="mut">${esc(U.name)} · ${q.p}점 · 틀린 횟수 ${st.res[id]?.miss||1}</div><p>${esc(q.q)}</p><div class="mut" style="margin-top:4px">${esc(q.d.split("\n")[0].slice(0,60))}${q.d.length>60?"…":""}</div></div>`}).join("")}</div>
 <div class="dock"><button class="btn red" data-start="w">${ic("redo")} 틀린 문제 ${st.wrong.length}개 다시 풀기</button></div>`;
}
function me(){
 const u=window.HK?.user,ready=!!window.HK?.login,all=rate(QS.map(q=>q.id));
 const rows=UNITS.map(U=>{const r=rate(unitQs(U.id));return `<tr><td>${esc(U.name)}</td><td class="mut" style="text-align:right">${r.d}/${r.n}</td><td>${r.d?Math.round(r.ok/r.d*100)+"%":"–"}</td></tr>`}).join("");
 return `<div class="card"><div class="prof"><span class="ava">${u?.photo?`<img src="${esc(u.photo)}" alt="" referrerpolicy="no-referrer">`:u?esc((u.name||"나")[0]):ic("me")}</span><div style="flex:1"><b style="font-size:18px">${u?esc(u.name):"로그인하지 않았어요"}</b><div class="mut">${u?"기록이 계정에 저장되고 있어요":"기록은 이 휴대폰에만 저장돼요"}</div></div></div>
 <div style="margin-top:16px">${u?`<button class="btn" data-a="logout">로그아웃</button>`:ready?`<button class="btn pri" data-a="login">${ic("cloud")} 구글로 로그인하고 기록 저장</button>`:`<button class="btn" disabled>로그인 준비 중…</button>`}</div>
 ${u?"":`<p class="mut" style="margin:10px 0 0">우리집 학습플래너와 같은 계정이에요. 로그인하면 다른 기기에서도 이어서 풀 수 있어요.</p>`}</div>
 <div class="sec">내 기록 · ${all.d}/${all.n}문제 · 정답률 ${all.d?Math.round(all.ok/all.d*100)+"%":"–"}</div>
 <div class="card" style="padding:6px 16px"><table><tbody>${rows}</tbody></table></div>
 <div class="sec">레벨</div><div class="card lvc">${lvlBar()}</div>
 <div class="sec">배지 · ${Object.keys(st.g.badges).length}/${BADGES.length}</div><div class="badges">${BADGES.map(([id,n,dsc])=>`<div class="bd ${st.g.badges[id]?"on":""}"><b>${n}</b><small>${dsc}</small></div>`).join("")}</div>
 <div class="sec">홈 화면에 앱으로 추가</div>
 <div class="card mut" style="line-height:1.7">아이폰: 사파리 아래쪽 공유 버튼 → <b>홈 화면에 추가</b><br>안드로이드: 크롬 오른쪽 위 ⋮ → <b>홈 화면에 추가</b> 또는 <b>앱 설치</b></div>
 <p class="foot">문제는 한국사능력검정시험 심화 기출의 출제 경향을 바탕으로 새로 만든 변형 문제예요. 실제 기출은 국사편찬위원회 <a href="https://www.historyexam.go.kr/practice" target="_blank" rel="noopener">기출문제 풀기</a>에서 풀 수 있어요. 강의: <a href="${CH}" target="_blank" rel="noopener">교과서 역사 한 장</a></p>`;
}

/* 풀이 */
function pickIds(n){const a=QS.map(q=>q.id);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n).sort((x,y)=>QS[x].u-QS[y].u)}
function start(code){
 let ids,label;
 if(code[0]==="u"){const u=+code.slice(1);ids=unitQs(u);label=UNITS.find(x=>x.id===u).name}
 else if(code[0]==="s"){const s=+code.slice(1);ids=SETS[s].slice();label="실전 세트 "+(s+1)}
 else if(code[0]==="r"){const n=+code.slice(1);ids=pickIds(n);label=n===10?"랜덤 10문제":"랜덤 모의 "+n+"문항"}
 else{ids=st.wrong.slice();label="틀린 문제 다시 풀기"}
 if(!ids.length)return toast("아직 틀린 문제가 없어요");
 const z={v:"quiz",label,code,ids,pos:0,pick:null,ok:0,miss:[]};setLast(z);go(z,"push");
}
function quiz(){
 const z=view,id=z.ids[z.pos],q=QS[id],U=uOf(id),pk=z.pick;
 const ch=q.o.map((c,k)=>{let cls="";if(pk!==null){if(k===q.ans)cls="ok";else if(k===pk)cls="no"}return `<button class="choice ${cls}" data-pick="${k}" ${pk!==null?"disabled":""}><b>${k+1}</b><span>${esc(c)}</span></button>`}).join("");
 const ok=pk===q.ans;
 const exp=pk===null?"":`<div class="exp ${ok?"okk":"no"}" role="status"><strong>${ok?"정답이에요":"틀렸어요 · 정답 "+(q.ans+1)+"번"}</strong>${ok&&z.combo>=2?`<span class="combo">${z.combo}연속!</span>`:""}<span class="xpg">+${z.xp||0}XP</span><p>${esc(q.e)}</p>${extraExp(q)}</div>`;
 return `<div class="qmeta"><span>${z.pos+1} / ${z.ids.length} · ${esc(U.name)}</span><span class="pt">${q.p}점</span></div>
 <p class="q">${esc(q.q)}</p>${q.d?`<div class="data">${esc(q.d)}</div>`:""}<div class="choices">${ch}</div>${exp}
 <div class="dock">${pk===null?`<button class="btn" disabled>답을 골라 주세요</button>`:`<button class="btn pri" data-a="next">${z.pos+1<z.ids.length?"다음 문제":"결과 보기"}</button>`}</div>`;
}
function pick(k){
 const z=view;if(z.pick!==null)return;const id=z.ids[z.pos],q=QS[id];z.pick=k;const ok=k===q.ans;
 const r=st.res[id]||{n:0,miss:0};r.n++;r.ok=ok;if(!ok)r.miss=(r.miss||0)+1;st.res[id]=r;
 if(ok){z.ok++;st.wrong=st.wrong.filter(x=>x!==id)}else{z.miss.push(id);if(!st.wrong.includes(id))st.wrong.push(id);navigator.vibrate?.(40)}
 z.combo=ok?(z.combo||0)+1:0;st.g.solved=(st.g.solved||0)+1;if(z.combo>(st.g.best||0))st.g.best=z.combo;
 z.xp=ok?5*q.p+(z.combo>=3?5:0):1;z.gx=(z.gx||0)+z.xp;
 gain(z.xp,d=>{d.n++;d.cur=ok?(d.cur||0)+1:0;d.mx=Math.max(d.mx,d.cur)});
 save();upd();
 requestAnimationFrame(()=>$(".exp")?.scrollIntoView({behavior:"smooth",block:"nearest"}));
}
function next(){
 const z=view;
 if(z.pos+1<z.ids.length){z.pos++;z.pick=null;setLast(z);go(z);window.scrollTo(0,0)}
 else{setLast(null);go({v:"done",label:z.label,code:z.code,n:z.ids.length,ok:z.ok,miss:z.miss,gx:z.gx||0})}
}
function done(){
 const z=view,pct=Math.round(z.ok/z.n*100),C=2*Math.PI*52;
 return `<div class="card" style="text-align:center"><div class="mut">${esc(z.label)}</div>
 <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="60" cy="60" r="52" fill="none" stroke="${pct>=60?"var(--ok)":"var(--r)"}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*pct/100} ${C}"/></svg><div><b>${pct}%</b><span>${z.ok} / ${z.n} 정답</span></div></div>
 <p class="xpl">+${z.gx||0} XP · Lv.${lvl()} ${title(lvl())}</p><p class="mut" style="margin:0 0 16px">${z.miss.length?`틀린 ${z.miss.length}문제는 오답 노트에 담았어요.`:"모두 맞혔어요. 멋져요!"}</p>
 ${z.miss.length?`<button class="btn red" data-a="retry">${ic("redo")} 틀린 문제만 바로 다시 풀기</button><div style="height:10px"></div>`:""}
 <div class="row2"><button class="btn" data-start="${z.code}">처음부터 다시</button><button class="btn" data-a="home">홈으로</button></div></div>
 ${z.miss.length?`<div class="sec">틀린 문제 해설</div><div class="list">${z.miss.map(id=>{const q=QS[id];return `<div class="wi"><p>${esc(q.q)}</p><div class="a">정답 ${q.ans+1}번 · ${esc(q.o[q.ans])}</div><p class="mut" style="font-size:14px;line-height:1.65">${esc(q.e)}</p></div>`}).join("")}</div>`:""}`;
}

/* 연표 훈련: 사이 시기 문제 */
const TLS=typeof TL!=="undefined"?TL:[];
const yStr=y=>y<0?"기원전 "+(-y)+"년":y+"년";
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function tlMake(){
 const n=TLS.length;let i,j;do{i=rnd(n-2);j=i+2+rnd(5)}while(j>=n);
 const x=i+1+rnd(j-i-1);let lo=Math.max(0,i-8),hi=Math.min(n-1,j+8);
 let pool=[];for(let k=lo;k<=hi;k++)if(k<i||k>j)pool.push(k);
 while(pool.length<4){lo=Math.max(0,lo-4);hi=Math.min(n-1,hi+4);pool=[];for(let k=lo;k<=hi;k++)if(k<i||k>j)pool.push(k)}
 const opts=shuf([x,...shuf(pool).slice(0,4)]);
 return {a:i,b:j,x,o:opts,ans:opts.indexOf(x)};
}
function tlStart(){go({v:"tlq",qs:Array.from({length:10},tlMake),pos:0,pick:null,ok:0},"push")}
function tlq(){
 const z=view,q=z.qs[z.pos],pk=z.pick,A=TLS[q.a],B=TLS[q.b];
 const ch=q.o.map((k,m)=>{let cls="";if(pk!==null){if(m===q.ans)cls="ok";else if(m===pk)cls="no"}return `<button class="choice ${cls}" data-tlpick="${m}" ${pk!==null?"disabled":""}><b>${m+1}</b><span>${esc(TLS[k].t)}.${pk!==null?` <small class="mut">(${yStr(TLS[k].y)})</small>`:""}</span></button>`}).join("");
 const ok=pk===q.ans;
 const exp=pk===null?"":`<div class="exp ${ok?"okk":"no"}" role="status"><strong>${ok?"정답이에요":"틀렸어요 · 정답 "+(q.ans+1)+"번"}</strong><p>${esc(TLS[q.x].t)}(${yStr(TLS[q.x].y)})만 ${yStr(A.y)}과 ${yStr(B.y)} 사이에 있어요. 선지마다 괄호 안의 연도를 확인해 보세요.</p></div>`;
 return `<div class="qmeta"><span>${z.pos+1} / ${z.qs.length} · 시기 판단</span><span class="pt">맞힌 ${z.ok}</span></div>
 <p class="q">(가) 시기에 있었던 사실로 옳은 것은?</p><div class="data">${esc(A.t)} (${yStr(A.y)})\n↓\n(가)\n↓\n${esc(B.t)} (${yStr(B.y)})</div><div class="choices">${ch}</div>${exp}
 <div class="dock">${pk===null?`<button class="btn" disabled>답을 골라 주세요</button>`:`<button class="btn pri" data-a="tlnext">${z.pos+1<z.qs.length?"다음 문제":"결과 보기"}</button>`}</div>`;
}
function tldone(){
 const z=view,m=st.mock.tl||{};
 return `<div class="card" style="text-align:center"><div class="mut">연표 훈련 10문제</div><div style="font-size:44px;font-weight:800;margin:14px 0 4px">${z.ok} / 10</div>
 <p class="mut" style="margin:0 0 16px">최고 기록 ${m.best||0}개 · ${m.n||0}회 연습${z.ok<7?" · 연표 보기에서 시대별 순서를 한 번 훑어보세요":""}</p>
 <button class="btn pri" data-a="tlstart">새 10문제</button><div style="height:10px"></div><div class="row2"><button class="btn" data-a="tlview">연표 보기</button><button class="btn" data-a="home">홈으로</button></div></div>`;
}
function tlview(){
 const u=view.tu||0,L=TLS.filter(e=>!u||e.u===u);
 return `<div class="chips cf">${[0,...UNITS.filter(U=>TLS.some(e=>e.u===U.id)).map(U=>U.id)].map(x=>`<button data-tu="${x}" aria-pressed="${u===x}">${x?esc(UNITS.find(y=>y.id===x).name.split("(")[0]):"전체 "+TLS.length}</button>`).join("")}</div>
 <div class="card tlv">${L.map((e,i)=>`${i===0||L[i-1].u!==e.u?`<h3 class="sh">${esc(UNITS.find(y=>y.id===e.u).name)}</h3>`:""}<div class="tr"><b>${yStr(e.y)}</b><span>${esc(e.t)}</span></div>`).join("")}</div>
 <div class="dock"><button class="btn pri" data-a="tlstart">사이 시기 10문제 풀기</button></div>`;
}

/* 모의고사 50문항 · 80분 */
const MK="hk-sim-mock",MCNT=[3,4,3,7,4,5,7,9,5,3],MLIM=80*60*1000;
const getMock=()=>{try{return JSON.parse(localStorage.getItem(MK)||"null")}catch(e){return null}};
const setMock=z=>{try{z?localStorage.setItem(MK,JSON.stringify({ids:z.ids,a:z.a,t0:z.t0,pos:z.pos})):localStorage.removeItem(MK)}catch(e){}};
const mLeft=z=>Math.max(0,z.t0+MLIM-Date.now());
const mClock=ms=>{const s=Math.ceil(ms/1000);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const grade=s=>s>=80?"1급":s>=70?"2급":s>=60?"3급":"불합격";
function mockStart(resume){
 let z;
 if(resume){const m=getMock();if(!m||!mLeft(m))return toast("이어 풀 모의고사가 없어요");z=Object.assign({v:"mock"},m)}
 else{const ids=[];UNITS.forEach((U,i)=>{const a=unitQs(U.id);for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}ids.push(...a.slice(0,MCNT[i]).sort((x,y)=>x-y))});
  z={v:"mock",ids,a:ids.map(()=>null),t0:Date.now(),pos:0}}
 setMock(z);go(z,"push");
}
function mock(){
 const z=view,id=z.ids[z.pos],q=QS[id],U=uOf(id),sel=z.a[z.pos],n=z.a.filter(x=>x!==null).length,last=z.pos+1===z.ids.length;
 const ch=q.o.map((c,k)=>`<button class="choice ${sel===k?"sel":""}" data-mpick="${k}"><b>${k+1}</b><span>${esc(c)}</span></button>`).join("");
 const grid=z.ids.map((x,i)=>`<button class="${z.a[i]!==null?"on":""} ${i===z.pos?"cur":""}" data-mgo="${i}">${i+1}</button>`).join("");
 return `<div class="qmeta"><span>${z.pos+1} / ${z.ids.length} · ${esc(U.name)}</span><span class="pt">${q.p}점</span></div>
 <p class="q">${esc(q.q)}</p>${q.d?`<div class="data">${esc(q.d)}</div>`:""}<div class="choices">${ch}</div>
 <div class="sec">답안지 · ${n}/${z.ids.length} 표시</div><div class="mgrid">${grid}</div>
 <button class="btn" data-a="msubmit" style="margin-top:12px">답안 제출하기</button>
 <div class="dock"><div class="row2"><button class="btn" data-a="mprev" ${z.pos?"":"disabled"}>이전</button>${last?`<button class="btn pri" data-a="msubmit">제출하기</button>`:`<button class="btn pri" data-a="mnext">다음</button>`}</div></div>`;
}
function mockSubmit(auto){
 const z=view;if(z.v!=="mock")return;
 let tot=0,got=0;const miss=[],by={};
 z.ids.forEach((id,i)=>{const q=QS[id],ok=z.a[i]===q.ans;tot+=q.p;const b=by[q.u]||(by[q.u]={n:0,ok:0});b.n++;
  if(ok){got+=q.p;b.ok++}
  const r=st.res[id]||{n:0,miss:0};r.n++;r.ok=ok;if(!ok)r.miss=(r.miss||0)+1;st.res[id]=r;
  if(ok)st.wrong=st.wrong.filter(x=>x!==id);else{miss.push(id);if(!st.wrong.includes(id))st.wrong.push(id)}});
 const score=Math.round(got/tot*100),m=st.mock.m50||{best:0,n:0};
 st.mock.m50={best:Math.max(m.best||0,score),last:score,n:(m.n||0)+1,at:Date.now()};gain(10+Math.round(score/2));
 save();setMock(null);
 go({v:"mockdone",score,ok:z.ids.length-miss.length,n:z.ids.length,miss,by,auto,used:Math.min(MLIM,Date.now()-z.t0),a:z.a,ids:z.ids});
}
function mockdone(){
 const z=view,g=grade(z.score),C=2*Math.PI*52,pass=z.score>=70;
 const rows=UNITS.map(U=>{const b=z.by[U.id];return b?`<tr><td>${esc(U.name)}</td><td class="mut" style="text-align:right">${b.ok}/${b.n}</td><td>${Math.round(b.ok/b.n*100)}%</td></tr>`:""}).join("");
 const weak=UNITS.filter(U=>z.by[U.id]).map(U=>({U,r:z.by[U.id].ok/z.by[U.id].n})).sort((a,b)=>a.r-b.r).slice(0,2).filter(x=>x.r<0.7);
 return `<div class="card" style="text-align:center"><div class="mut">모의고사 50문항${z.auto?" · 시간 종료로 자동 제출":""}</div>
 <div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="60" cy="60" r="52" fill="none" stroke="${pass?"var(--ok)":"var(--r)"}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*z.score/100} ${C}"/></svg><div><b>${z.score}점</b><span>${g}</span></div></div>
 <p style="margin:0 0 6px;font-weight:700">${z.score>=80?"1급 점수예요. 이대로만 가면 돼요!":z.score>=70?"2급 합격선(70점)을 넘었어요.":"2급까지 "+(70-z.score)+"점 남았어요."}</p>
 <p class="mut" style="margin:0 0 16px">${z.ok}/${z.n}문항 정답 · 걸린 시간 ${Math.round(z.used/60000)}분${weak.length?` · 약한 단원: ${weak.map(x=>esc(x.U.name)).join(", ")}`:""}</p>
 <div class="row2"><button class="btn" data-a="mock">새 모의고사</button><button class="btn" data-a="home">홈으로</button></div></div>
 <p class="foot" style="margin-top:10px">점수는 배점(1~3점)을 반영해 100점 만점으로 바꾼 값이에요. 심화는 80점 이상 1급, 70점 이상 2급, 60점 이상 3급이에요.</p>
 <div class="sec">단원별 결과</div><div class="card" style="padding:6px 16px"><table><tbody>${rows}</tbody></table></div>
 ${z.miss.length?`<div class="sec">틀린 문제 해설 · ${z.miss.length}개 (오답 노트에 담았어요)</div><div class="list">${z.miss.map(id=>{const q=QS[id],i=z.ids.indexOf(id),my=z.a[i];return `<div class="wi"><div class="mut">${i+1}번 · ${q.p}점 · 내 답 ${my===null?"없음":(my+1)+"번"}</div><p>${esc(q.q)}</p><div class="a">정답 ${q.ans+1}번 · ${esc(q.o[q.ans])}</div><p class="mut" style="font-size:14px;line-height:1.65">${esc(q.e)}</p></div>`}).join("")}</div>`:""}`;
}
setInterval(()=>{if(view.v!=="mock")return;const l=mLeft(view),t=$("#mt");if(t){t.textContent=mClock(l);t.classList.toggle("warn",l<5*60000)}if(!l)mockSubmit(true)},1000);

function render(){
 bar();
 const v=view.v;
 $("#app").innerHTML=v==="cards"?cards():v==="units"?units():v==="unit"?unit():v==="sets"?sets():v==="wrong"?wrong():v==="me"?me():v==="quiz"?quiz():v==="mock"?mock():v==="tlq"?tlq():v==="tldone"?tldone():v==="tl"?tlview():v==="mockdone"?mockdone():v==="done"?done():home();
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.closest("#sheet"))return;
 const d=b.dataset;
 if(d.tab)return go({v:d.tab},"tab");
 if(d.unit)return go({v:"unit",u:+d.unit,tab:"sum"},"push");
 if(d.seg){view.tab=d.seg;return upd()}
 if(d.cards!==undefined)return go({v:"cards",cu:+d.cards,i:0,flip:false},"push");
 if(d.cu!==undefined){view.cu=+d.cu;view.i=0;view.flip=false;return upd()}
 if(d.know!==undefined){const L=cardsOf(view.cu||0),c=L[view.i];if(d.know==="1")st.card[c.key]=1;else delete st.card[c.key];gain(d.know==="1"?2:1,r=>r.cards++);save();
  view.i++;if(view.left)while(view.i<L.length&&st.card[L[view.i].key])view.i++;view.flip=false;return upd()}
 if(d.start)return start(d.start);
 if(d.pick!==undefined)return pick(+d.pick);
 if(d.mpick!==undefined){view.a[view.pos]=+d.mpick;setMock(view);if(view.pos+1<view.ids.length){view.pos++;setMock(view);upd();window.scrollTo(0,0)}else upd();return}
 if(d.tlpick!==undefined){const z=view;if(z.pick!==null)return;z.pick=+d.tlpick;if(z.pick===z.qs[z.pos].ans)z.ok++;else navigator.vibrate?.(40);upd();requestAnimationFrame(()=>$(".exp")?.scrollIntoView({behavior:"smooth",block:"nearest"}));return}
 if(d.tu!==undefined){view.tu=+d.tu;return upd()}
 if(d.mgo!==undefined){view.pos=+d.mgo;setMock(view);upd();window.scrollTo(0,0);return}
 switch(d.a){
  case"next":return next();
  case"mock":return mockStart(false);
  case"tlstart":return tlStart();
  case"tlview":return go({v:"tl",tu:0},"push");
  case"tlnext":{const z=view;if(z.pos+1<z.qs.length){z.pos++;z.pick=null;upd();window.scrollTo(0,0);return}const m=st.mock.tl||{best:0,n:0};st.mock.tl={best:Math.max(m.best||0,z.ok),last:z.ok,n:(m.n||0)+1,at:Date.now()};gain(5*z.ok);save();return go({v:"tldone",ok:z.ok})}
  case"mresume":return mockStart(true);
  case"mprev":if(view.pos>0){view.pos--;setMock(view);upd();window.scrollTo(0,0)}return;
  case"mnext":if(view.pos+1<view.ids.length){view.pos++;setMock(view);upd();window.scrollTo(0,0)}return;
  case"msubmit":{const n=view.a.filter(x=>x===null).length;return sheet("답안을 제출할까요?",n?"아직 "+n+"문항에 답하지 않았어요. 빈 문항은 틀린 것으로 채점해요.":"제출하면 바로 채점해요.","제출하기",()=>mockSubmit(false))}
  case"mquit":return sheet("모의고사를 멈출까요?","표시한 답과 남은 시간은 저장돼요. 실전 탭에서 이어 풀 수 있고, 시간은 계속 흘러요.","멈추기",back);
  case"cards":return go({v:"cards",cu:0,i:0,flip:false},"push");
  case"flip":view.flip=!view.flip;return upd();
  case"cardre":view.i=0;view.left=false;view.flip=false;return upd();
  case"cardleft":{const L=cardsOf(view.cu||0);const j=L.findIndex(c=>!st.card[c.key]);if(j<0)return toast("모든 카드를 안다고 표시했어요");view.i=j;view.left=true;view.flip=false;return upd()}
  case"back":return back();
  case"home":return go({v:"home"},"tab");
  case"quit":{const z=view;if(z.pos===0&&z.pick===null){setLast(null);return back()}
   return sheet("그만 풀까요?","지금까지 푼 문제 기록은 저장돼요. 홈에서 이어 풀 수 있어요.","그만 풀기",back)}
  case"resume":{const L=getLast();if(!L)return;return go({v:"quiz",label:L.label,code:L.code,ids:L.ids,pos:L.pos,pick:null,ok:0,miss:[]},"push")}
  case"retry":{const z=view;const nz={v:"quiz",label:"틀린 문제 다시 풀기",code:"w",ids:z.miss.slice(),pos:0,pick:null,ok:0,miss:[]};setLast(nz);return go(nz)}
  case"login":return window.HK?.login?.();
  case"logout":return sheet("로그아웃할까요?","이 휴대폰에 있는 기록은 그대로 남아요.","로그아웃",()=>window.HK?.logout?.());
 }
});
document.addEventListener("keydown",e=>{if(view.v==="mock"&&/^[1-5]$/.test(e.key)){const b=document.querySelector(`[data-mpick="${+e.key-1}"]`);b&&b.click();return}if(view.v!=="quiz")return;if(view.pick===null&&/^[1-5]$/.test(e.key))pick(+e.key-1);else if(view.pick!==null&&(e.key==="Enter"||e.key==="ArrowRight")){e.preventDefault();next()}});

window.HK=Object.assign(window.HK||{},{get:()=>st,set:s=>{if(!s||!s.res)return;st={res:s.res,wrong:s.wrong||[],card:s.card||st.card||{},mock:s.mock||st.mock||{},g:Object.assign({xp:0,days:{},badges:{},solved:0,best:0},s.g||st.g||{})};try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){};render()},rerender:()=>render(),toast});
try{history.replaceState({view},"")}catch(e){}
render();
}
