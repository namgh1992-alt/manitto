/* ============================================================
   우리 반 마니또 — 구글 Apps Script 서버 (Code.gs)
   1) 구글 스프레드시트 > 확장 프로그램 > Apps Script 에 이 내용을 통째로 붙여 넣어요.
   2) 위쪽에서 setup 함수를 골라 한 번 실행하고 권한을 허용해요.
   3) 배포 > 새 배포 > 웹 앱 (실행: 나, 액세스 권한: 모든 사용자) 로 배포해요.
   4) 나온 웹 앱 주소를 index.html 의 API_URL 에 붙여 넣어요.
   ============================================================ */
const POOL={
warm:["마니또의 책상 서랍에 응원 쪽지 몰래 넣기","마니또가 잘하는 점 3가지를 적은 칭찬 카드 몰래 전달하기","기간 동안 아침마다 마니또에게 반에서 가장 먼저 인사하기","마니또 이름으로 삼행시를 지어 쪽지로 남기기","종이접기 선물(하트, 별, 학)을 만들어 마니또 자리에 몰래 두기","마니또 얼굴을 귀엽게 그린 그림을 몰래 선물하기","마니또에게 \"오늘 멋지다!\"라고 직접 말하기","마니또가 발표하면 가장 크게 박수 쳐 주기","마니또 신발장에 응원 붙임쪽지 붙이기 (나중에 깨끗이 떼기)","기간 동안 마니또와 하이파이브 5번 하기","응원 문구를 쓴 종이 책갈피를 만들어 마니또 책에 몰래 끼우기","마니또 이름이 들어간 짧은 시를 써서 몰래 전달하기","웃긴 수수께끼 쪽지를 남기고 다음 날 정답 쪽지 보내기","친구들 앞에서 마니또의 좋은 점을 한 번 칭찬하기","마니또가 좋아하는 색으로 꾸민 행운 카드 만들어 주기","마니또를 위한 '오늘의 운세' 쪽지를 써서 몰래 넣기","마니또를 위한 미니 상장(웃음왕 상, 친절왕 상)을 만들어 몰래 주기","마니또의 작품(그림, 글)을 보고 칭찬 쪽지 남기기","네잎클로버 그림에 행운 메시지를 적어 몰래 선물하기","마니또가 힘들어 보일 때 \"괜찮아?\" 하고 물어봐 주기","마니또만을 위한 응원 구호를 만들어 쪽지로 전달하기","마니또 이름을 예쁜 글씨로 꾸민 이름 카드 만들어 주기","마니또에게 고마웠던 일을 떠올려 감사 쪽지 쓰기","직접 그린 웃는 얼굴 그림을 마니또 자리에 두기","학교 도서관에서 마니또가 좋아할 책을 골라 추천 쪽지 쓰기","쉬는 시간에 마니또에게 종이비행기 편지 보내기 (안전하게!)","마니또에 관한 OX 퀴즈 3문제를 쪽지로 만들어 주기","'오늘도 화이팅' 종이 왕관을 만들어 마니또 책상에 올려 두기","쉬는 시간에 마니또에게 재미있는 이야기 하나 들려주기","다른 친구 1명에게 마니또를 칭찬해 달라고 부탁하기 (칭찬 릴레이)","\"너랑 같은 반이라 좋아\" 쪽지 몰래 남기기","마니또를 위한 종이 메달을 만들어 몰래 걸어 두기","마니또가 좋아하는 것을 알아내서 그 그림을 그려 주기","마니또를 위한 응원 노래 가사를 짧게 지어 쪽지로 주기","마니또의 하루를 응원하는 '오늘의 한 줄'을 세 번 보내기","마니또 이름 첫 글자로 꾸민 멋진 글자 카드 만들어 주기"],
help:["마니또의 실내화를 가지런히 정리해 주기","마니또가 떨어뜨린 물건을 재빨리 주워 주기","마니또 책상 주변 쓰레기를 몰래 주워 주기","급식 뒤 마니또의 식판 정리를 함께 도와주기","마니또 책상 위 지우개 가루를 몰래 치워 주기","마니또가 모르는 문제를 친절하게 알려 주기","마니또에게 필요한 학용품을 먼저 빌려 주기","마니또 사물함 앞 바닥을 몰래 청소하기","마니또의 청소 구역을 함께 도와주기","하교 뒤 마니또의 의자를 책상 안으로 넣어 주기","마니또가 1인 1역을 할 때 옆에서 도와주기","마니또의 무거운 짐(책, 준비물)을 함께 들어 주기","체육 시간에 마니또의 팀을 가장 크게 응원하기","마니또가 놓친 알림장 내용을 정리해서 알려 주기","마니또의 연필 3자루를 뾰족하게 깎아 두기","쉬는 시간에 마니또에게 먼저 같이 놀자고 하기","쉬는 시간에 마니또와 공기놀이나 보드게임 함께 하기","줄 설 때 마니또에게 한 번 자리 양보하기","학습지를 나눠 줄 때 마니또에게 가장 먼저 가져다주기","마니또의 우산이나 외투를 정리해서 걸어 주기","마니또가 준비물을 깜빡하면 내 것 나눠 쓰기","모둠 활동에서 마니또 의견을 먼저 물어봐 주기","마니또가 발표할 때 고개를 끄덕이며 끝까지 들어 주기","마니또의 받아쓰기나 구구단 연습 상대가 되어 주기","마니또 책상 위 책을 반듯하게 정리해 두기","마니또가 칠판 당번일 때 함께 지워 주기","마니또를 우리 모둠 놀이에 초대하기","이번 주 시간표를 예쁘게 써서 마니또에게 주기","마니또가 혼자 있으면 옆에 가서 말 걸어 주기","마니또의 색연필, 사인펜 정리를 도와주기","마니또가 실수하면 \"괜찮아, 다음에 잘하면 돼!\" 말해 주기","내가 아는 공부 꿀팁이나 놀이 꿀팁을 마니또에게 알려 주기","마니또가 우유 당번이면 같이 우유를 날라 주기","마니또가 찾는 물건을 함께 찾아 주기","마니또의 학급 게시물이 떨어졌으면 다시 붙여 주기","마니또의 책가방 지퍼가 열려 있으면 살짝 알려 주기"],
clue:["쪽지 끝에 내 이름 초성 한 글자를 숨겨 쓰기","\"나도 너처럼 ○○를 좋아해\" 쪽지로 공통점 힌트 주기","내 별명을 수수께끼로 만들어 마니또에게 전달하기","\"나는 교실 ○○쪽에 앉아\" 자리 힌트 쪽지 남기기","내 생일이 있는 달을 그림으로 그려 쪽지에 넣기 (예: 눈사람=12월)","기간 동안 마니또에게만 나만의 손 신호 보내기","쪽지에 나만의 서명 마크를 그리고 매번 똑같이 쓰기","내가 좋아하는 급식 메뉴를 쪽지로 알려 주기","마니또와 일부러 눈 3번 마주치고 웃기","내 이름 글자 수만큼 ○를 그린 쪽지 보내기","진짜 힌트 1개와 가짜 힌트 1개를 섞은 쪽지 보내기","마니또 앞에서 '마니또'라는 말을 자연스럽게 한 번 하기","내가 좋아하는 과목을 퀴즈로 내서 알려 주기","내 장래 희망을 그림 힌트로 그려 주기","쉬는 시간에 마니또 바로 옆에 5분 동안 있어 보기","내 모둠 번호를 암호로 바꿔 알려 주기","마니또에게 가위바위보 3판 하자고 하기 (진 사람이 칭찬 한마디)","거울에 비춰야 읽히는 거꾸로 글씨로 힌트 쓰기","내 이름 마지막 글자를 다른 낱말 속에 숨겨 알려 주기","몰래 마니또와 같은 포즈 따라 하기 (3번)","오늘 내 옷 색깔을 힌트로 쪽지에 남기기","내가 좋아하는 동물을 쪽지 서명 대신 그려 넣기","마니또가 쪽지로 질문하면 '예/아니오'로만 답해 주기","내 이름 속 글자로 시작하는 낱말 3개를 쪽지에 쓰기","마니또 앞에서 나만의 유행어나 웃음소리 한 번 하기","내가 가장 좋아하는 숫자를 쪽지로 알려 주기","마니또가 볼 때만 손가락 하트 만들기","마니또 앞에서 나만의 개인기 살짝 보여 주기","가=1, 나=2… 숫자 암호로 내 이름 한 글자 알려 주기","나를 상징하는 물건 하나를 쪽지 그림에 그려 넣기","내가 쓰는 필통 색깔을 힌트로 알려 주기","내가 쉬는 시간에 자주 하는 놀이를 힌트로 알려 주기","쪽지를 내가 잘 접는 모양으로 접어서 매번 같은 모양으로 주기","내가 좋아하는 색으로 쪽지 테두리를 그려서 매번 같은 색으로 보내기","\"나는 ○○ 시간에 손을 제일 많이 들어\" 힌트 쪽지 보내기","내가 잘하는 운동을 수수께끼로 알려 주기"]
};
const DAILY=["마니또에게 반에서 가장 먼저 인사하기","마니또에게 칭찬 한마디 직접 말하기","마니또를 한 번 웃게 만들기","마니또와 하이파이브 하기","마니또의 물건 하나를 몰래 정리해 주기","쪽지함으로 마니또에게 응원 쪽지 보내기","마니또에게 \"고마워\"라고 말할 일 만들기","마니또 자리 주변 쓰레기 몰래 줍기","쉬는 시간에 마니또와 한 번 같이 놀기","마니또가 발표하면 가장 크게 박수 치기","종이접기 선물을 만들어 마니또 자리에 몰래 두기","마니또에게 \"오늘 어땠어?\" 물어보기","마니또에게 엄지척 3번 보내기","급식 시간에 마니또에게 \"맛있게 먹어!\" 말하기","마니또의 좋은 점 하나를 쪽지함으로 보내기","마니또에게 수수께끼 하나 내기","마니또에게 필요한 것을 먼저 빌려주기","하교할 때 마니또에게 \"내일 봐!\" 인사하기","마니또 이름을 다정하게 불러 주며 인사하기","마니또를 위한 그림 한 장 그려 몰래 두기","마니또와 가위바위보 하고 이긴 사람이 칭찬하기","쪽지함으로 마니또에게 힌트 쪽지 하나 보내기","마니또의 하루를 응원하는 쪽지 몰래 넣기","마니또가 들고 있는 짐 함께 들어 주기"];
const UNLOCK=[1,2,3,5,7];
const pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const fd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>REQ_TODAY||fd(new Date());
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return fd(d)};
const dLabel=s=>{const d=pd(s);return`${d.getMonth()+1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]})`};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pin4=()=>String(1000+Math.floor(Math.random()*9000));
const pick=a=>a[Math.floor(Math.random()*a.length)];
let S=null,REQ_TODAY='';
const stu=id=>S.students.find(s=>s.id===id);
const giverOf=rid=>Object.keys(S.target).find(g=>S.target[g]===rid);
const finalGuess=id=>{const g=S.guesses[id]||[];return g[g.length-1]};
const gName=g=>g==='남'?'남학생':g==='여'?'여학생':'성별 미입력';
function cho(name){const ch=name.length>=3?name[1]:name[0];const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return ch;return 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(c/588)]}
function done(id){return{p:(S.missions[id]||[]).filter(m=>m.done).length,d:Object.keys(S.dailyDone[id]||{}).length}}
function dateList(){const out=[];if(!S.start||!S.end)return out;const d=pd(S.start),e=pd(S.end);let n=0;while(d<=e&&n++<120){const w=d.getDay();if(!(S.skipWeekend&&(w===0||w===6)))out.push(fd(d));d.setDate(d.getDate()+1)}return out}
function buildDays(all){const ds=dateList(),nd={},used=new Set();ds.forEach(x=>{if(!all&&S.days[x]){nd[x]=S.days[x];used.add(S.days[x])}});let pool=shuffle(DAILY.filter(t=>!used.has(t)));ds.forEach(x=>{if(!nd[x]){if(!pool.length)pool=shuffle(DAILY);nd[x]=pool.pop()}});S.days=nd}
function rerollDay(x){const used=new Set(Object.values(S.days));let c=DAILY.filter(t=>!used.has(t));if(!c.length)c=DAILY.filter(t=>t!==S.days[x]);S.days[x]=pick(c)}

function hints(rid){const g=stu(giverOf(rid));if(!g)return[];const c=done(g.id),n=c.p+c.d,o=S.clues[rid]||[];
const nm=ids=>ids.map(id=>(stu(id)||{}).name).filter(Boolean).join(', '),card=(k,t,ic,x)=>({k:k,t:t,ic:ic,x:x||[]});
const exCard=(k,ids,lead,ic)=>ids.length?card(k,lead+': '+nm(ids),ic,ids):card(k,'이 카드는 비어 있어요. 다음 힌트를 기다려요!',ic);
const ms=S.missions[g.id]||[],mw=ms.find(m=>m.cat==='warm'),mc=ms.find(m=>m.cat==='clue');
// 이름에서 나오는 힌트(글자 수, 초성, 받침)는 쓰지 않아요. 이름이 2·4글자인 친구가 바로 드러날 수 있어서요.
const L=[g.gender&&S.pairMode!=='same'?card('성별 카드',`내 마니또는 ${gName(g.gender)}이에요.`,'h-gender'):exCard('제외 카드',o.slice(6,9),'이 친구들은 내 마니또가 아니에요','h-out1'),
exCard('제외 카드',o.slice(0,3),'이 친구들은 내 마니또가 아니에요','h-out1'),
card('미션 엿보기 카드',mw?`내 마니또가 나를 위해 받은 미션이에요: 「${mw.text}」 이런 일을 해 준 친구가 누구였지?`:'이 카드는 비어 있어요. 다음 힌트를 기다려요!','s-warm'),
exCard('제외 카드 2',o.slice(3,6),'이 친구들도 아니에요','h-out2'),
card('단서 미션 카드',mc?`내 마니또는 이런 단서를 남기기로 했어요: 「${mc.text}」 쪽지와 행동을 잘 살펴봐요!`:'이 카드는 비어 있어요.','s-clue')];
return L.map((x,i)=>Object.assign(x,{open:n>=UNLOCK[i],need:UNLOCK[i]}))}
function autoX(rid){return hints(rid).filter(h=>h.open).reduce((a,h)=>a.concat(h.x),[])}
function pts(id){const c=done(id),m=c.p*10+c.d*5,g=finalGuess(id),det=g&&g.who===giverOf(id)?20:0,rg=finalGuess(S.target[id]),hid=!(rg&&rg.who===id)&&c.p>=2?15:0;return{m,det,hid,t:m+det+hid}}

function parseRoster(t){return t.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const p=l.split(/[\s,]+/).filter(Boolean);let g='';const z=p[p.length-1];if(p.length>1&&/^(남|여|남자|여자|남학생|여학생|M|F|m|f)$/.test(z)){p.pop();g=/^(여|여자|여학생|F|f)$/.test(z)?'여':'남'}return{name:p.join(' '),gender:g}})}
function newClass(list,demo){const o=S||{};
S={v:2,title:o.title||'우리 반 마니또',teacherPin:o.teacherPin||'0000',start:o.start||today(),end:o.end||addDays(9),skipWeekend:o.skipWeekend!==false,days:o.days||{},phase:'setup',demo:!!demo,pairMode:o.pairMode||'mix',useRules:!!o.useRules,rules:o.rules||[],
students:list.map((s,i)=>({id:'s'+(i+1),no:i+1,name:s.name,gender:s.gender,pin:demo?'1111':pin4()})),target:{},missions:{},clues:{},guesses:{},notes:[],dailyDone:{},board:{},seen:{}};
const e=assign();buildDays(false);return e}
function cycle(g,ok){const n=g.length,path=[g[0]],used=new Set(path);let steps=0;
const go=()=>{if(++steps>20000)return false;if(path.length===n)return n<2||ok(path[n-1],path[0]);const cur=path[path.length-1];for(const nx of shuffle(g)){if(used.has(nx)||!ok(cur,nx))continue;path.push(nx);used.add(nx);if(go())return true;path.pop();used.delete(nx)}return false};
return go()?path:null}
function makePairs(){const byName={};S.students.forEach(s=>byName[s.name]=s.id);const fixO={},fixI={},avoid=new Set();
if(S.useRules)for(const r of S.rules){const a=byName[r.a],b=byName[r.b];if(!a||!b||a===b)continue;if(r.t==='fix'){if(fixO[a]||fixI[b])return'한 학생에게 고정 짝이 겹쳐요. 지정 목록을 확인해 주세요';fixO[a]=b;fixI[b]=a}else{avoid.add(a+'|'+b);avoid.add(b+'|'+a)}}
let groups;if(S.pairMode==='same'){const by=g=>S.students.filter(s=>s.gender===g).map(s=>s.id),u=by('');groups=[by('남'),by('여')].filter(g=>g.length);if(u.length){if(u.length>=3)groups.push(u);else{groups.sort((x,y)=>y.length-x.length);groups[0]=groups[0].concat(u)}}if(groups.some(g=>g.length<2))return'같은 성별끼리 하려면 남녀 각각 2명 이상 있어야 해요'}else groups=[S.students.map(s=>s.id)];
const gi={};groups.forEach((g,i)=>g.forEach(id=>gi[id]=i));
for(const a in fixO)if(gi[a]!==gi[fixO[a]])return'고정 짝이 서로 다른 성별이라 같은 성별끼리 모드와 맞지 않아요';
const ok=(a,b)=>a!==b&&!avoid.has(a+'|'+b)&&(!fixO[a]||fixO[a]===b)&&(!fixI[b]||fixI[b]===a);const T={};
for(const g of groups){let res=null;for(let t=0;t<30&&!res;t++)res=cycle(shuffle(g),ok);if(!res)return'조건이 너무 많아서 짝을 만들 수 없어요. 지정을 조금 줄여 주세요';res.forEach((a,i)=>T[a]=res[(i+1)%res.length])}
S.target=T;return''}
function uniqPin(){const used=new Set(S.students.map(s=>s.pin));let p;do p=pin4();while(used.has(p));return p}
function assign(){const err=makePairs();if(err)return err;
const order={};for(const k in POOL)order[k]=shuffle(POOL[k]);
S.missions={};S.students.forEach((s,i)=>{S.missions[s.id]=['warm','help','clue'].map(k=>({cat:k,text:order[k][i%order[k].length],done:false,at:0}))});
S.clues={};S.students.forEach(r=>{const g=stu(giverOf(r.id)),oth=S.students.filter(s=>s.id!==r.id&&s.id!==g.id);S.clues[r.id]=[...shuffle(oth.filter(s=>s.gender===g.gender)),...shuffle(oth.filter(s=>s.gender!==g.gender))].slice(0,9).map(s=>s.id)});
S.guesses={};S.notes=[];S.dailyDone={};S.board={};S.seen={};return''}
function reroll(sid,i){const m=S.missions[sid][i],used=new Set(Object.values(S.missions).flat().map(x=>x.text));let c=POOL[m.cat].filter(t=>!used.has(t));if(!c.length)c=POOL[m.cat].filter(t=>t!==m.text);Object.assign(m,{text:pick(c),done:false,at:0})}
function demo(){
const R="김가온 남,이나래 여,박도윤 남,최라희 여,정민준 남,강보라 여,조서진 남,윤아린 여,장하준 남,임다은 여,한지호 남,오수아 여,서준우 남,신예린 여,권태오 남,황소율 여,안시우 남,송하늘 여,류지안 남,전채원 여,홍이준 남,고은솔 여,문도현 남,배윤슬 여";
S=null;newClass(parseRoster(R.split(',').join('\n')),true);S.phase='play';S.start=addDays(-3);S.end=addDays(6);buildDays(true);
const past=dateList().filter(x=>x<today());
S.students.forEach((s,i)=>{S.missions[s.id].forEach((m,j)=>{if((i*7+j*3)%5<2){m.done=true;m.at=Date.now()}});S.dailyDone[s.id]={};past.forEach((x,k)=>{if((i+k)%3)S.dailyDone[s.id][x]=true})});
const a=S.students;
S.guesses[a[0].id]=[{who:a[5].id,why:'쪽지 글씨가 동글동글해서',at:Date.now()-2e8}];
S.guesses[a[3].id]=[{who:giverOf(a[3].id),why:'미션 엿보기 카드랑 쪽지 글씨가 딱 맞아!',at:Date.now()-1e8}];
const t=Date.now();
S.notes=[{id:'n1',from:a[1].id,to:S.target[a[1].id],kind:'t',text:'오늘 발표 진짜 멋졌어! 누군지는 비밀~',at:t-9e7,st:'ok',okAt:t-8e7},
{id:'n2',from:a[0].id,to:giverOf(a[0].id),kind:'g',text:'쪽지 고마워! 혹시 너 우리 모둠이야?',at:t-5e7,st:'ok',okAt:t-4e7},
{id:'n3',from:a[2].id,to:S.target[a[2].id],kind:'t',text:'내일 체육 시간에 너희 팀 응원할게. 힌트: 나는 축구를 좋아해!',at:t-3e6,st:'wait'},
{id:'n4',from:a[6].id,to:S.target[a[6].id],kind:'t',text:'너 그림 진짜 잘 그리더라. 나도 배우고 싶어',at:t-1e6,st:'wait'}]}
const PHASES=['setup','play','reveal'];
function growClues(){(S.students||[]).forEach(r=>{const c=S.clues[r.id]=S.clues[r.id]||[];if(c.length>=9)return;const gid=giverOf(r.id),g=stu(gid);if(!g)return;
 const oth=S.students.filter(s=>s.id!==r.id&&s.id!==gid&&c.indexOf(s.id)<0);[...oth.filter(s=>s.gender===g.gender),...oth.filter(s=>s.gender!==g.gender)].slice(0,9-c.length).forEach(s=>c.push(s.id))})}
function fixS(){S.pairMode=S.pairMode||'mix';S.rules=S.rules||[];S.useRules=!!S.useRules;S.seen=S.seen||{};S.board=S.board||{};S.dailyDone=S.dailyDone||{};S.days=S.days||{};S.clues=S.clues||{};S.guesses=S.guesses||{};S.notes=S.notes||[];growClues()}
function pubView(){const t=today();return{title:S.title,start:S.start,end:S.end,phase:S.phase,demo:!!S.demo,today:t,mission:S.phase==='play'?(S.days[t]||''):'',students:S.students.map(s=>({id:s.id,name:s.name}))}}
function studentView(sid){const me=stu(sid),t=today(),T=stu(S.target[sid]),ib=S.notes.filter(n=>n.to===sid&&n.st==='ok');
const v={id:sid,name:me.name,phase:S.phase,title:S.title,today:t,mission:S.days[t]||'',dates:dateList(),
missions:(S.missions[sid]||[]).map(m=>({cat:m.cat,text:m.text,done:!!m.done})),dailyDone:S.dailyDone[sid]||{},target:T?T.name:'',
classmates:S.students.filter(s=>s.id!==sid).map(s=>({id:s.id,name:s.name})),
hints:hints(sid).map(h=>h.open?h:{k:h.k,ic:h.ic,open:false,need:h.need}),autoX:autoX(sid),board:S.board[sid]||[],
guesses:(S.guesses[sid]||[]).map(g=>({who:g.who,name:(stu(g.who)||{}).name||'',why:g.why})),
inbox:ib.map(n=>({kind:n.kind,text:n.text,at:n.okAt||0})),unread:ib.filter(n=>(n.okAt||0)>(S.seen[sid]||0)).length,
sent:S.notes.filter(n=>n.from===sid).map(n=>({kind:n.kind,text:n.text,st:n.st})),points:pts(sid).t};
if(S.phase==='reveal'){const G=stu(giverOf(sid)),fg=finalGuess(sid);v.reveal={giver:G?G.name:'',guessed:fg?((stu(fg.who)||{}).name||''):'',right:!!(fg&&G&&fg.who===G.id)}}
return v}
const STUDENT_ACTS=['me','pDone','dDone','sus','guess','note','seen'];
function handle(req){req=req||{};REQ_TODAY=/^\d{4}-\d{2}-\d{2}$/.test(req.today||'')?req.today:'';fixS();
const a=req.a,R=(res,dirty)=>({res:res,dirty:!!dirty});
if(a==='pub')return R({pub:pubView()});
if(STUDENT_ACTS.indexOf(a)>=0){const me=stu(req.sid);if(!me||String(req.pin)!==String(me.pin))return R({err:'비밀번호가 달라요',auth:1});
 if(S.phase==='setup')return R({err:'아직 마니또를 배정하는 중이에요',auth:1});
 const live=S.phase==='play';let d=false,msg='';
 if(a==='pDone'&&live){const m=(S.missions[me.id]||[])[+req.i];if(m){m.done=!m.done;m.at=Date.now();d=true;msg=m.done?'기간 미션 성공! 들키지 않았겠지?':''}}
 if(a==='dDone'&&live){const t=today();if(S.days[t]){const dd=S.dailyDone[me.id]=S.dailyDone[me.id]||{};if(dd[t])delete dd[t];else{dd[t]=true;msg='오늘의 미션 성공!'}d=true}}
 if(a==='sus'){const b=S.board[me.id]=S.board[me.id]||[],j=b.indexOf(req.id);if(stu(req.id)){if(j<0)b.push(req.id);else b.splice(j,1);d=true}}
 if(a==='guess'&&live){const gs=S.guesses[me.id]=S.guesses[me.id]||[];if(gs.length>=3)return R({err:'추리 기회를 모두 썼어요',me:studentView(me.id)});if(!stu(req.who)||req.who===me.id)return R({err:'용의자를 골라 주세요'});gs.push({who:req.who,why:String(req.why||'').slice(0,120),at:Date.now()});d=true;msg='추리 제출 완료! 정답은 공개식에서'}
 if(a==='note'&&live){const tx=String(req.text||'').trim().slice(0,100);if(!tx)return R({err:'쪽지 내용을 써 주세요'});const kind=req.kind==='g'?'g':'t',to=kind==='t'?S.target[me.id]:giverOf(me.id);S.notes.push({id:'n'+Date.now()+Math.floor(Math.random()*1000),from:me.id,to:to,kind:kind,text:tx,at:Date.now(),st:'wait'});d=true;msg='우체통에 넣었어요. 선생님이 확인하면 전달돼요'}
 if(a==='seen'){S.seen[me.id]=Date.now();d=true}
 return R({me:studentView(me.id),msg:msg},d)}
if(a&&a[0]==='t'){if(String(req.tpin)!==String(S.teacherPin))return R({err:'선생님 비밀번호가 달라요',auth:1});
 const r=tAct(a,req);return R({full:S,msg:r.msg||'',err:r.err||''},r.d)}
return R({err:'알 수 없는 요청이에요'})}
function tAct(a,q){const ok=m=>({d:true,msg:m||''}),no=e=>({err:e||'처리하지 못했어요'});
const N=id=>S.notes.find(x=>x.id===id),str=(v,n)=>String(v==null?'':v).trim().slice(0,n);
switch(a){
case 'tget':return{};
case 'tTitle':S.title=str(q.v,40)||'우리 반 마니또';return ok();
case 'tDates':S.start=str(q.start,10);S.end=str(q.end,10);if(S.start&&S.end&&S.start<=S.end){buildDays(false);return ok('기간에 맞춰 오늘의 미션을 맞췄어요')}return ok();
case 'tPin':if(!/^\d{4}$/.test(q.v||''))return no('숫자 4개로 써 주세요');S.teacherPin=q.v;return ok('선생님 비밀번호를 바꿨어요');
case 'tWeekend':S.skipWeekend=!!q.v;buildDays(false);return ok();
case 'tMode':S.pairMode=q.v==='same'?'same':'mix';return ok('짝만 다시 섞기를 누르면 적용돼요');
case 'tRules':S.useRules=!!q.v;return ok();
case 'tAddRule':{const A=str(q.ra,20),B=str(q.rb,20),t=q.rt==='avoid'?'avoid':'fix';if(!A||A===B)return no('서로 다른 학생을 골라 주세요');if(t==='fix'&&S.rules.some(r=>r.t==='fix'&&(r.a===A||r.b===B)))return no('이미 고정 짝이 있는 학생이에요');S.rules.push({a:A,b:B,t:t});return ok()}
case 'tDelRule':S.rules.splice(+q.i,1);return ok();
case 'tStuPin':{const s=stu(q.id),v=str(q.v,4);if(!s)return no('학생을 찾지 못했어요');if(!/^\d{4}$/.test(v))return no('숫자 4개로 써 주세요');if(S.students.some(x=>x!==s&&x.pin===v))return no('다른 학생과 같은 비밀번호예요');s.pin=v;return ok(s.name+'의 비밀번호를 바꿨어요')}
case 'tNewPin':{const s=stu(q.id);if(!s)return no('학생을 찾지 못했어요');s.pin=uniqPin();return ok(s.name+'의 새 비밀번호: '+s.pin)}
case 'tAllPins':S.students.forEach(s=>s.pin='');S.students.forEach(s=>s.pin=uniqPin());return ok('새로 만들었어요');
case 'tPhase':if(PHASES.indexOf(q.v)<0)return no();S.phase=q.v;return ok();
case 'tBuild':{const list=(q.list||[]).filter(x=>x&&x.name).map(x=>({name:str(x.name,20),gender:x.gender==='남'||x.gender==='여'?x.gender:''}));if(list.length<3)return no('3명 이상 써 주세요');const bak=JSON.stringify(S),e=newClass(list,false);if(e){S=JSON.parse(bak);return no(e)}return ok(list.length+'명 배정 완료! 비밀번호 카드를 나눠 주세요')}
case 'tReshuffle':{const e=assign();return e?no(e):ok('다시 섞었어요')}
case 'tDay':{const v=str(q.v,80);if(!v||!(q.date in S.days))return no();S.days[q.date]=v;return ok('저장했어요')}
case 'tRegenDay':if(q.date in S.days){rerollDay(q.date);return ok()}return no();
case 'tRegenAll':buildDays(true);return ok('새로 만들었어요');
case 'tNoteOk':{const n=N(q.id);if(!n)return no('쪽지를 찾지 못했어요');const v=str(q.text,100);if(v)n.text=v;n.st='ok';n.okAt=Date.now();return ok('익명으로 전달했어요')}
case 'tNoteNo':{const n=N(q.id);if(!n)return no('쪽지를 찾지 못했어요');n.st='no';return ok('돌려보냈어요')}
case 'tNoteEdit':{const n=N(q.id),v=str(q.text,100);if(n&&v){n.text=v;return ok()}return no()}
case 'tOkAll':{const t=Date.now();S.notes.filter(n=>n.st==='wait').forEach(n=>{n.st='ok';n.okAt=t});return ok('모두 전달했어요')}
case 'tDelNote':S.notes=S.notes.filter(n=>n.id!==q.id);return ok();
case 'tReroll':if((S.missions[q.id]||[])[+q.i]){reroll(q.id,+q.i);return ok()}return no();
case 'tEditMis':{const m=(S.missions[q.id]||[])[+q.i],v=str(q.v,100);if(m&&v){m.text=v;return ok()}return no()}
case 'tToggleMis':{const m=(S.missions[q.id]||[])[+q.i];if(m){m.done=!m.done;m.at=Date.now();return ok()}return no()}
case 'tRestore':{const o=q.data;if(!o||!o.students||!o.target||o.v!==2)return no('백업 코드가 올바르지 않아요');S=o;fixS();return ok('불러왔어요')}
case 'tWipe':{const p=S.teacherPin;demo();S.teacherPin=p;return ok('예시 반으로 돌아갔어요')}
}
return no('알 수 없는 요청이에요')}


/* ==== 구글 Apps Script 서버 부분 ==== */
var DATA_SHEET = 'data';
// 저장할 스프레드시트를 찾아요.
// 1) 스프레드시트에서 확장 프로그램 > Apps Script 로 만든 경우: 그 스프레드시트를 써요.
// 2) script.google.com 에서 따로 만든 경우: 처음 한 번 '우리 반 마니또 기록' 스프레드시트를 새로 만들어
//    내 드라이브에 두고, 그 뒤로 계속 그 파일을 써요. (기존 시트를 쓰려면 아래 SHEET_ID 에 시트 주소의 ID를 넣어요.)
var SHEET_ID = '';
var SS_CACHE_ = null;
function ss_() {
  if (SS_CACHE_) return SS_CACHE_;
  var props = PropertiesService.getScriptProperties();
  var id = SHEET_ID || props.getProperty('sheetId');
  if (id) { SS_CACHE_ = SpreadsheetApp.openById(id); return SS_CACHE_; }
  var act = null;
  try { act = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) {}
  if (act) { props.setProperty('sheetId', act.getId()); SS_CACHE_ = act; return act; }
  var ss = SpreadsheetApp.create('우리 반 마니또 기록');
  props.setProperty('sheetId', ss.getId());
  SS_CACHE_ = ss;
  return ss;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

// 구글 캐시에 상태를 함께 넣어 두고 먼저 읽어요. (스프레드시트를 매번 읽지 않아서 빨라요)
var CACHE_CHUNK = 25000;
function cacheGet_() {
  try {
    var c = CacheService.getScriptCache(), n = Number(c.get('S_n') || 0);
    if (!n) return null;
    var keys = [];
    for (var i = 0; i < n; i++) keys.push('S_' + i);
    var m = c.getAll(keys), t = '';
    for (var j = 0; j < n; j++) { if (m[keys[j]] == null) return null; t += m[keys[j]]; }
    return t;
  } catch (e) { return null; }
}
function cachePut_(t) {
  try {
    var o = {}, n = 0;
    for (var i = 0; i < t.length; i += CACHE_CHUNK) o['S_' + (n++)] = t.slice(i, i + CACHE_CHUNK);
    o.S_n = String(n);
    CacheService.getScriptCache().putAll(o, 21600);
  } catch (e) {}
}

function loadS_() {
  var t = cacheGet_();
  if (t) { try { return JSON.parse(t); } catch (e) {} }
  var sh = ss_().getSheetByName(DATA_SHEET);
  if (!sh) return null;
  var n = sh.getLastRow();
  if (!n) return null;
  var v = sh.getRange(1, 1, n, 1).getValues().map(function (r) { return String(r[0]).replace(/^~/, ''); }).join('');
  if (!v) return null;
  try { var o = JSON.parse(v); cachePut_(v); return o; } catch (e) { return null; }
}

function saveS_() {
  var ss = ss_(), sh = ss.getSheetByName(DATA_SHEET);
  if (!sh) { sh = ss.insertSheet(DATA_SHEET); sh.hideSheet(); }
  var t = JSON.stringify(S), parts = [];
  // 앞에 ~ 를 붙여서 시트가 수식이나 숫자로 바꾸지 않게 해요
  for (var i = 0; i < t.length; i += 40000) parts.push(['~' + t.slice(i, i + 40000)]);
  var last = sh.getLastRow();
  sh.getRange(1, 1, parts.length, 1).setValues(parts);
  if (last > parts.length) sh.getRange(parts.length + 1, 1, last - parts.length, 1).clearContent();
  cachePut_(t);
}

// 선생님이 보기 편한 '현황', '쪽지' 시트 (1분에 한 번만 새로 써요)
function writeSheets_() {
  var props = PropertiesService.getScriptProperties(), now = Date.now();
  if (now - Number(props.getProperty('lastSheet') || 0) < 60000) return;
  props.setProperty('lastSheet', String(now));
  var ss = ss_();
  var get = function (n) { return ss.getSheetByName(n) || ss.insertSheet(n); };
  var a = get('현황'); a.clearContents();
  var rows = [['이름', '성별', '챙기는 친구', '기간 미션', '오늘의 미션 누적', '추리', '점수', '비밀번호']];
  S.students.forEach(function (s) {
    var c = done(s.id);
    rows.push([s.name, s.gender || '', (stu(S.target[s.id]) || {}).name || '', c.p + '/3', c.d, (S.guesses[s.id] || []).length + '/3', pts(s.id).t, "'" + s.pin]);
  });
  a.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  var b = get('쪽지'); b.clearContents();
  var st = { wait: '확인 중', ok: '전달함', no: '돌려보냄' };
  var nr = [['보낸 시각', '보낸 사람', '받는 사람', '종류', '내용', '상태']];
  S.notes.forEach(function (n) {
    nr.push([new Date(n.at), (stu(n.from) || {}).name || '', (stu(n.to) || {}).name || '', n.kind === 'g' ? '마니또에게 답장' : '챙기는 친구에게', "'" + n.text, st[n.st] || n.st]);
  });
  b.getRange(1, 1, nr.length, nr[0].length).setValues(nr);
}

function doGet() {
  return out_({ ok: true, msg: '마니또 서버가 켜져 있어요. 이 주소를 index.html 의 API_URL 에 붙여 넣으세요.' });
}

function doPost(e) {
  var req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out_({ err: '잘못된 요청이에요' }); }
  var readOnly = ['pub', 'me', 'tget'].indexOf(req.a) >= 0;
  var lock = LockService.getScriptLock();
  if (!readOnly && !lock.tryLock(25000)) return out_({ err: '사람이 많아요. 잠시 뒤에 다시 눌러 주세요' });
  try {
    S = loadS_();
    if (!S) { demo(); saveS_(); }
    var r = handle(req);
    if (r.dirty) saveS_();
    if (req.a === 'tget' && !r.res.err) { try { writeSheets_(); } catch (x) {} }
    return out_(r.res);
  } catch (x) {
    return out_({ err: '서버 오류: ' + x.message });
  } finally {
    if (!readOnly) lock.releaseLock();
  }
}

// 처음 설치할 때 한 번 실행하면 권한 확인과 예시 반 만들기를 해 줘요
function setup() {
  try { CacheService.getScriptCache().remove('S_n'); } catch (e) {}
  S = loadS_();
  if (!S) { demo(); saveS_(); }
  PropertiesService.getScriptProperties().deleteProperty('lastSheet');
  writeSheets_();
  Logger.log('준비 완료! 학생 ' + S.students.length + '명');
  Logger.log('기록 스프레드시트 주소: ' + ss_().getUrl());
}
