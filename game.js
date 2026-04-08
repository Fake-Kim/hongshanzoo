// game.js - 红山物语 核心逻辑
let G={day:1,season:'春',year:1,money:10000,rep:30,visitors:50,edu:10,sci:0,
  animals:[],logs:[],actionsLeft:3,selId:null,
  totalRescued:0,totalReleased:0,enrichDone:0,evtsDone:0,
  buffs:{feed:0,heal:0,enrich:0,income:0}};

// 工具
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function rand(a,b){return Math.floor(Math.random()*(b-a+1))+a}
function pick(a){return a[rand(0,a.length-1)]}
function season(d){const r=(d-1)%120;return r<30?'春':r<60?'夏':r<90?'秋':'冬'}
function tempRange(s){return{春:[10,22],夏:[25,38],秋:[8,20],冬:[-5,10]}[s]}
function sel(){return G.animals.find(a=>a.id===G.selId)||null}
function addLog(m,t){G.logs.unshift({msg:m,type:t||'info',day:G.day});if(G.logs.length>80)G.logs.length=80;renderLog();}

// 存档
function saveGame(){localStorage.setItem('hz_save',JSON.stringify(G));
  const t=document.getElementById('saveToast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1600);}
function loadGame(){const r=localStorage.getItem('hz_save');if(!r)return;
  try{G=JSON.parse(r);if(!G.buffs)G.buffs={feed:0,heal:0,enrich:0,income:0};if(!G.sci)G.sci=0;
    document.getElementById('startScreen').style.display='none';document.getElementById('app').style.display='block';
    renderAll();addLog('📂 存档读取成功！','good');}catch(e){alert('存档损坏');}}
function hasSave(){return!!localStorage.getItem('hz_save')}

// 创建动物
function createAnimal(sp,rescue,info){
  const d=SPECIES[sp];if(!d)return null;
  const NM={'亚洲象':['暖暖','大宝','云朵'],'金钱豹':['桃子','金豆','墨点'],'红猩猩':['小黑','毛毛','椰子'],
    '细尾獴':['哨兵','豆丁','花生'],'丹顶鹤':['仙仙','云鹤','朝阳'],'赤狐':['火火','橘子','秋风'],
    '獐':['鹿鹿','青青','水草'],'狼':['苍牙','夜影','北风']};
  return{id:Date.now()+rand(1,9999),name:NM[sp]?pick(NM[sp]):sp,species:sp,emoji:d.emoji,
    health:rescue?rand(30,50):rand(72,90),mood:rescue?rand(20,40):rand(55,75),
    stress:rescue?rand(40,60):rand(8,22),hunger:rand(15,35),
    enrichments:[],fedToday:false,trainedToday:false,
    isRescue:!!rescue,rescueInfo:info||'',canRelease:false,daysInCare:0,
    habLv:rescue?0:1,personality:pick(['好奇','慵懒','活泼','警觉','温顺','倔强']),quizDone:false};}

// 科研buff
function updateBuffs(){
  G.buffs.feed=G.sci>=10?Math.min(3,Math.floor(G.sci/15)+1):0;
  G.buffs.heal=G.sci>=25?Math.min(4,Math.floor(G.sci/20)+1):0;
  G.buffs.enrich=G.sci>=40?Math.min(3,Math.floor(G.sci/30)+1):0;
  G.buffs.income=G.sci>=60?Math.min(5,Math.floor(G.sci/25)+1):0;}

// ========== 渲染 ==========
function renderTopbar(){
  document.getElementById('dateDisplay').textContent='第'+G.year+'年 第'+(((G.day-1)%120)+1)+'天';
  document.getElementById('seasonDisplay').textContent=G.season+({春:'🌸',夏:'☀️',秋:'🍂',冬:'❄️'}[G.season]);
  document.getElementById('moneyDisplay').textContent='¥'+G.money.toLocaleString();
  document.getElementById('repDisplay').textContent=G.rep;
  document.getElementById('visitorDisplay').textContent=G.visitors+'/天';
  document.getElementById('sciDisplay').textContent='科研'+G.sci;
  document.getElementById('app').className='season-'+{春:'spring',夏:'summer',秋:'autumn',冬:'winter'}[G.season];}

function renderAnimalList(){
  const c=document.getElementById('animalList');
  let h='<h3>🦊 园区动物 <span style="font-weight:400;font-size:.85em;color:var(--dim)">('+G.animals.length+')</span></h3>';
  G.animals.forEach(a=>{
    const act=a.id===G.selId?'active':'';
    const sc=a.stress>60?'var(--danger)':a.stress>30?'var(--warn)':'var(--accent)';
    h+='<div class="animal-card '+act+'" onclick="selectAnimal('+a.id+')">'
      +'<div class="animal-avatar">'+a.emoji+'</div><div class="animal-info">'
      +'<div class="name">'+a.name+(a.isRescue?' <span class="badge badge-blue">救护</span>':'')+'</div>'
      +'<div class="species-tag">'+a.species+' · '+a.personality+'</div>'
      +'<div class="bars">'
      +'<div class="bar-row"><span class="label">健康</span><div class="bar-track"><div class="bar-fill hp" style="width:'+a.health+'%"></div></div><span class="bar-val">'+a.health+'</span></div>'
      +'<div class="bar-row"><span class="label">心情</span><div class="bar-track"><div class="bar-fill mood" style="width:'+a.mood+'%"></div></div><span class="bar-val">'+a.mood+'</span></div>'
      +'<div class="bar-row"><span class="label">压力</span><div class="bar-track"><div class="bar-fill stress" style="width:'+a.stress+'%;background:'+sc+'"></div></div><span class="bar-val">'+a.stress+'</span></div>'
      +'</div></div></div>';});
  c.innerHTML=h;}

function renderHabitat(){
  const p=document.getElementById('habitatPanel');const a=sel();
  if(!a){p.innerHTML='<div class="panel" style="text-align:center;color:var(--dim);padding:32px;font-size:1.05em">👈 选择一只动物查看场馆与科普</div>';return;}
  const sp=SPECIES[a.species];if(!sp||!sp.habitat){p.innerHTML='';return;}
  const h=sp.habitat,lv=clamp(a.habLv,0,3);
  let dots='';for(let i=0;i<4;i++)dots+='<div class="lvl-dot'+(i<=lv?' filled':'')+'"></div>';
  let tags='';a.enrichments.forEach(e=>{tags+='<span class="htag active">'+e+'</span>';});
  if(!tags)tags='<span class="htag">暂无丰容</span>';
  p.innerHTML='<div class="habitat-view fade-in"><div class="habitat-bg">'+h.icon+'</div><div class="habitat-info">'
    +'<div class="habitat-name">'+h.icon+' '+h.name+' <span class="badge badge-'+(lv>=3?'green':lv>=2?'blue':lv>=1?'yellow':'red')+'">Lv.'+(lv+1)+'</span></div>'
    +'<div class="habitat-desc">'+h.scenes[lv]+'<br><em style="color:var(--accent);font-size:.88em">"'+h.desc[lv]+'"</em></div>'
    +'<div class="habitat-tags">'+tags+'</div>'
    +'<div class="habitat-level">'+dots+'</div></div></div>';}

function renderActions(){
  const g=document.getElementById('actionGrid');const a=sel();const nS=!a;const nA=G.actionsLeft<=0;
  const fc=Math.max(80,100-G.buffs.feed*5),hc=Math.max(120,200-G.buffs.heal*10);
  const acts=[
    {e:'🍖',n:'喂食',d:'科学配比饲料',c:'¥'+fc,f:'feed',dis:nS||nA||(a&&a.fedToday)},
    {e:'🧩',n:'丰容',d:'丰富生活环境',c:'查看方案',f:'enrichMenu',dis:nS||nA},
    {e:'🏥',n:'体检护理',d:'健康检查治疗',c:'¥'+hc,f:'checkup',dis:nS||nA},
    {e:'🎓',n:'行为训练',d:'正向强化训练',c:'¥150',f:'train',dis:nS||nA||(a&&a.trainedToday)},
    {e:'🚑',n:'野生救护',d:'接收伤病动物',c:'视情况',f:'rescue',dis:nA},
    {e:'🏡',n:'野化放归',d:'评估并放归',c:'¥500',f:'release',dis:nS||nA||!(a&&a.isRescue)},
    {e:'🏗️',n:'场馆升级',d:'提升场馆等级',c:'¥2000',f:'upgrade',dis:nS||nA||G.money<2000||(a&&a.habLv>=3)},
    {e:'🛒',n:'引进动物',d:'兄弟动物园引进',c:'¥3000',f:'acquire',dis:nA||G.money<3000},
    {e:'📢',n:'科普教育',d:'公众教育活动',c:'¥500',f:'educate',dis:nA||G.money<500},
    {e:'🔬',n:'科研合作',d:'与高校联合研究',c:'¥800',f:'research',dis:nA||G.money<800},
  ];
  g.innerHTML=acts.map(x=>'<div class="action-btn'+(x.dis?' disabled':'')+'" onclick="'+(x.dis?'':x.f+'()')+'">'
    +'<span class="emoji">'+x.e+'</span><div class="aname">'+x.n+'</div><div class="adesc">'+x.d+'</div><div class="cost">'+x.c+'</div></div>').join('');
  document.getElementById('actionTitle').innerHTML='🛠️ 今日行动 <span style="font-size:.82em;color:var(--warn)">(剩余'+G.actionsLeft+'次)</span>';}

function renderRightBar(){
  const rb=document.getElementById('rightBar');let h='';const a=sel();
  if(a){
    const sp=SPECIES[a.species]||{};const wf=Math.round((a.health+a.mood+(100-a.stress))/3);
    const wb=wf>=70?'green':wf>=40?'yellow':'red';
    h+='<div class="detail-card fade-in"><h4 style="font-size:1.15em">'+a.emoji+' '+a.name+'</h4>'
      +'<div class="detail-row"><span class="dl">物种 / 食性</span><span>'+a.species+' / '+(sp.diet||'')+'</span></div>'
      +'<div class="detail-row"><span class="dl">社交 / 性格</span><span>'+(sp.social||'')+' / '+a.personality+'</span></div>'
      +'<div class="detail-row"><span class="dl">福利评分</span><span class="badge badge-'+wb+'">'+wf+'</span></div>'
      +'<div class="detail-row"><span class="dl">场馆等级</span><span>Lv.'+(a.habLv+1)+' / 4</span></div>';
    if(a.isRescue)h+='<div class="detail-row"><span class="dl">在院</span><span>'+a.daysInCare+'天</span></div>'
      +'<div class="detail-row"><span class="dl">放归</span><span class="badge badge-'+(a.canRelease?'green':'yellow')+'">'+(a.canRelease?'✅可放归':'❌未达标')+'</span></div>';
    h+='</div>';
    // 科普
    if(sp.facts){
      h+='<div class="edu-card fade-in"><h4>📖 你知道吗？</h4><div class="edu-body">'+sp.facts+'</div><div class="edu-source">—— 红山动物园·自然科普</div>';
      if(sp.trivia&&sp.trivia.length&&!a.quizDone){
        const q=sp.trivia[rand(0,sp.trivia.length-1)];
        h+='<div class="edu-quiz"><div class="quiz-q">🧠 '+q.q+'</div><div class="quiz-options">';
        q.opts.forEach(function(o,i){h+='<div class="quiz-opt" onclick="ansQuiz('+a.id+','+i+','+q.ans+',\''+encodeURIComponent(q.ex)+'\')">'+o+'</div>';});
        h+='</div></div>';}
      else if(a.quizDone)h+='<div style="margin-top:10px;font-size:.82em;color:var(--accent)">✅ 已完成问答 (+教育 +声誉)</div>';
      h+='</div>';}}
  // 经营
  h+='<div class="detail-card"><h4>📊 经营数据</h4>'
    +'<div class="detail-row"><span class="dl">动物</span><span>'+G.animals.length+'</span></div>'
    +'<div class="detail-row"><span class="dl">救护/放归</span><span>'+G.totalRescued+'/'+G.totalReleased+'</span></div>'
    +'<div class="detail-row"><span class="dl">丰容项目</span><span>'+G.enrichDone+'</span></div>'
    +'<div class="detail-row"><span class="dl">运营</span><span>'+G.day+'天</span></div></div>';
  // 科研buff
  if(G.sci>0){
    h+='<div class="detail-card"><h4>🔬 科研增益 <span class="badge badge-purple">'+G.sci+'</span></h4>'
      +'<div style="font-size:.82em;color:var(--dim);margin-bottom:8px">科研投入的持续加成：</div><div class="buff-list">';
    if(G.buffs.feed)h+='<div class="buff-item positive">🍖 喂食-¥'+G.buffs.feed*5+'</div>';
    if(G.buffs.heal)h+='<div class="buff-item positive">🏥 医疗-¥'+G.buffs.heal*10+'</div>';
    if(G.buffs.enrich)h+='<div class="buff-item positive">🧩 丰容效果+'+G.buffs.enrich*10+'%</div>';
    if(G.buffs.income)h+='<div class="buff-item positive">💰 日收入+¥'+G.buffs.income*30+'</div>';
    if(G.sci<10)h+='<div class="buff-item" style="color:var(--dim)">🔒 ≥10解锁喂食减费</div>';
    if(G.sci>=10&&G.sci<25)h+='<div class="buff-item" style="color:var(--dim)">🔒 ≥25解锁医疗减费</div>';
    if(G.sci>=25&&G.sci<40)h+='<div class="buff-item" style="color:var(--dim)">🔒 ≥40解锁丰容增效</div>';
    if(G.sci>=40&&G.sci<60)h+='<div class="buff-item" style="color:var(--dim)">🔒 ≥60解锁收入加成</div>';
    h+='</div></div>';}
  rb.innerHTML=h;}

function renderLog(){const b=document.getElementById('logBox');
  b.innerHTML=G.logs.slice(0,50).map(l=>'<div class="log-entry '+l.type+'"><span class="time">[第'+l.day+'天]</span>'+l.msg+'</div>').join('');}

function renderAll(){renderTopbar();renderAnimalList();renderHabitat();renderActions();renderRightBar();}

// ========== 科普问答 ==========
function ansQuiz(aid,chosen,correct,exEnc){
  const a=G.animals.find(x=>x.id===aid);if(!a)return;a.quizDone=true;
  const ex=decodeURIComponent(exEnc);
  if(chosen===correct){G.edu+=3;G.rep=clamp(G.rep+2,0,100);addLog('🧠 答对了！'+ex,'edu');}
  else{G.edu+=1;addLog('🧠 答错啦~'+ex,'edu');}
  renderAll();}

// ========== 操作 ==========
function selectAnimal(id){G.selId=id;renderAll();}

function feed(){const a=sel();if(!a||G.actionsLeft<=0||a.fedToday)return;
  const sp=SPECIES[a.species],food=sp?pick(sp.needs.idealDiet):'饲料';
  const cost=Math.max(80,100-G.buffs.feed*5);
  G.money-=cost;a.fedToday=true;G.actionsLeft--;
  a.hunger=clamp(a.hunger-40,0,100);a.health=clamp(a.health+rand(3,7),0,100);a.mood=clamp(a.mood+rand(4,9),0,100);
  addLog('🍖 给'+a.name+'投喂了'+food+'，吃得很满足！','good');renderAll();}

function checkup(){const a=sel();if(!a||G.actionsLeft<=0)return;
  const cost=Math.max(120,200-G.buffs.heal*10);G.money-=cost;G.actionsLeft--;
  const iss=[];if(a.health<50)iss.push('体重偏低');if(a.stress>60)iss.push('应激反应');if(a.mood<30)iss.push('刻板行为');
  a.health=clamp(a.health+rand(6,12),0,100);a.stress=clamp(a.stress-rand(4,9),0,100);
  addLog('🏥 '+a.name+'体检'+(iss.length?'发现：'+iss.join('、')+' 已治疗':'一切健康！'),iss.length?'warn':'good');renderAll();}

function train(){const a=sel();if(!a||G.actionsLeft<=0||a.trainedToday)return;
  G.money-=150;a.trainedToday=true;G.actionsLeft--;
  a.stress=clamp(a.stress-rand(5,12),0,100);a.mood=clamp(a.mood+rand(4,8),0,100);
  const m=pick(['目标棒训练','称重脱敏','笼门训练','医疗配合训练','自愿采血训练']);
  addLog('🎓 对'+a.name+'进行「'+m+'」，正向强化完成','good');
  addLog('💡 行为训练≠马戏表演，是让动物自愿配合体检治疗，减少麻醉风险。','edu');renderAll();}

function enrichMenu(){const a=sel();if(!a||G.actionsLeft<=0)return;
  let h='<h3 style="text-align:center">🧩 为'+a.name+'选择丰容</h3>';
  h+='<p>丰容是提高动物福利的核心——丰富环境、激发天性、减少刻板行为。'+(G.buffs.enrich?'<br><span style="color:var(--accent)">🔬 科研加成：效果+'+G.buffs.enrich*10+'%</span>':'')+'</p>';
  h+='<div class="choices" style="max-height:400px;overflow-y:auto">';
  for(const[cat,items]of Object.entries(ENRICH_CATALOG)){items.forEach(it=>{
    const has=a.enrichments.includes(it.name);
    h+='<div class="choice-btn" onclick="doEnrich(\''+it.name+'\','+it.cost+','+it.mood+','+it.stress+','+it.health+','+it.sci+')"'+(has?' style="opacity:.3;pointer-events:none"':'')+'>'
      +'<div class="ctitle">['+cat+'] '+it.name+(has?' ✅':'')+'</div>'
      +'<div class="ceffect">'+it.desc+' | 心情+'+it.mood+' 压力'+it.stress+' 健康+'+it.health+(it.sci?' 🔬+'+it.sci:'')+' | ¥'+it.cost+'</div></div>';});}
  h+='</div>';showModal('','',h,true);}

function doEnrich(name,cost,mood,stress,health,sci){
  if(G.money<cost){addLog('💰 资金不足','bad');closeModal();return;}
  const a=sel();if(!a)return;const b=1+G.buffs.enrich*0.1;
  G.money-=cost;G.actionsLeft--;G.enrichDone++;G.sci+=sci;
  a.mood=clamp(a.mood+Math.round(mood*b),0,100);a.stress=clamp(a.stress+Math.round(stress*b),0,100);a.health=clamp(a.health+health,0,100);
  a.enrichments.push(name);updateBuffs();
  addLog('🧩 为'+a.name+'实施「'+name+'」！'+(sci?'(🔬+'+sci+')':''),'good');closeModal();renderAll();}

function rescue(){if(G.actionsLeft<=0)return;const r=pick(RESCUE_LIST);
  let h='<p style="font-size:1.05em">'+r.story+'</p><p style="margin:10px 0">'+r.emoji+' <b>'+r.species+'</b> | 费用¥'+r.cost+'</p>'
    +'<div style="background:rgba(167,139,250,.08);border-radius:10px;padding:12px;margin:10px 0;font-size:.88em;color:var(--dim);line-height:1.7"><b style="color:var(--purple)">📖 </b>'+r.fact+'</div>';
  showModal('🚑 野生动物救护','',h,true,[
    {text:'接收救护 (¥'+r.cost+')',action:function(){
      if(G.money<r.cost){addLog('💰 不足','bad');closeModal();return;}
      G.money-=r.cost;G.actionsLeft--;G.totalRescued++;
      const nm=r.species+'·'+pick(['小白','阿花','豆子','圆圆','小灰','点点','团团']);
      const na={id:Date.now()+rand(1,999),name:nm,species:r.species,emoji:r.emoji,
        health:rand(25,45),mood:rand(15,35),stress:rand(50,70),hunger:rand(50,80),
        enrichments:[],fedToday:false,trainedToday:false,isRescue:true,rescueInfo:r.story,
        canRelease:false,daysInCare:0,habLv:0,personality:pick(['警觉','虚弱','胆小','坚强']),quizDone:false};
      G.animals.push(na);addLog('🚑 救护了'+r.emoji+nm+'！','good');
      addLog('📖 '+r.fact.slice(0,50)+'…','edu');closeModal();renderAll();}},
    {text:'暂时无力接收',action:function(){addLog('😔 未能救护'+r.species,'warn');G.actionsLeft--;closeModal();renderAll();}}]);}

function release(){const a=sel();if(!a||!a.isRescue||G.actionsLeft<=0)return;
  if(!a.canRelease){addLog('⚠️ '+a.name+'未达标(健康≥70 压力≤25 在院≥10天)','warn');return;}
  showModal('🏡 野化放归','',
    '<p>'+a.name+'经'+a.daysInCare+'天救护，状态达标。</p><p>健康:'+a.health+' 心情:'+a.mood+' 压力:'+a.stress+'</p>'
    +'<p style="background:rgba(74,222,128,.08);padding:10px;border-radius:10px;font-size:.88em"><b>🌿 </b>救护终极目标是回归自然。放归前进行"去人性化"——打破喂食规律，减少人类接触。</p>',
    false,[
    {text:'执行放归 (¥500)',action:function(){
      G.money-=500;G.actionsLeft--;G.totalReleased++;G.rep=clamp(G.rep+12,0,100);G.edu+=8;G.sci+=3;updateBuffs();
      G.animals=G.animals.filter(x=>x.id!==a.id);G.selId=null;
      addLog('🏡🎉 '+a.name+'放归自然！声誉+12 教育+8 科研+3','good');closeModal();renderAll();}},
    {text:'再观察',action:function(){closeModal();}}]);}

function upgrade(){const a=sel();if(!a||G.actionsLeft<=0||G.money<2000||a.habLv>=3)return;
  G.money-=2000;G.actionsLeft--;a.habLv=clamp(a.habLv+1,0,3);
  a.mood=clamp(a.mood+12,0,100);a.stress=clamp(a.stress-12,0,100);a.health=clamp(a.health+5,0,100);
  const sp=SPECIES[a.species];const desc=sp&&sp.habitat?sp.habitat.scenes[a.habLv]:'升级完成';
  addLog('🏗️ '+a.name+'场馆→Lv.'+(a.habLv+1)+'：'+desc,'good');
  addLog('📊 心情+12 压力-12 健康+5','info');renderAll();}

function acquire(){if(G.actionsLeft<=0||G.money<3000)return;
  const avail=Object.keys(SPECIES).filter(s=>!G.animals.some(a=>a.species===s));
  if(!avail.length){addLog('所有物种都已在园','warn');return;}
  const sp=pick(avail);const d=SPECIES[sp];
  showModal('🛒 引进','','<p>可引进 '+d.emoji+' <b>'+sp+'</b></p>'
    +'<div style="background:rgba(167,139,250,.08);border-radius:10px;padding:12px;margin:10px 0;font-size:.88em;color:var(--dim)"><b style="color:var(--purple)">📖</b> '+d.facts.slice(0,100)+'…</div>',
    false,[
    {text:'确认引进 (¥3000)',action:function(){G.money-=3000;G.actionsLeft--;
      const na=createAnimal(sp);G.animals.push(na);
      addLog('🛒 引进'+na.emoji+na.name+'('+sp+')！','good');closeModal();renderAll();}},
    {text:'再考虑',action:function(){closeModal();}}]);}

function educate(){if(G.actionsLeft<=0||G.money<500)return;G.money-=500;G.actionsLeft--;
  const es=[{n:'举办"认识本土野生动物"科普展',edu:10,rep:5,vis:10,log:'市民：原来小区就有刺猬和貉！'},
    {n:'"动物福利与我们"讲座',edu:12,rep:6,vis:5,log:'家长：再也不看动物表演了'},
    {n:'夜观萤火虫自然教育',edu:8,rep:8,vis:15,log:'孩子眼里闪着和萤火虫一样的光'},
    {n:'动物行为直播',edu:6,rep:4,vis:20,log:'豹子桃子午觉直播破百万'},
    {n:'儿童自然画作展',edu:14,rep:7,vis:8,log:'5岁孩子画"不要给动物表演"全网泪目'}];
  const e=pick(es);G.edu+=e.edu;G.rep=clamp(G.rep+e.rep,0,100);G.visitors=clamp(G.visitors+e.vis,10,500);
  addLog('📢 '+e.n,'good');addLog('💬 "'+e.log+'"','edu');
  addLog('📊 教育+'+e.edu+' 声誉+'+e.rep+' 客流+'+e.vis,'info');renderAll();}

function research(){if(G.actionsLeft<=0||G.money<800)return;G.money-=800;G.actionsLeft--;
  const ts=[{n:'动物行为学观察',sci:8,edu:5,log:'发现新丰容评估方法'},
    {n:'遗传多样性分析',sci:10,edu:3,log:'建立基因数据库'},
    {n:'丰容效果评估',sci:7,edu:6,log:'论文：丰容使刻板行为减少62%'},
    {n:'兽医学临床研究',sci:8,edu:4,log:'开发无创体检流程'},
    {n:'营养学配方优化',sci:6,edu:3,log:'优化饲料降低成本'},
    {n:'本土物种种群调查',sci:9,edu:8,log:'红外相机发现3种新增城市野生动物'},
    {n:'游客行为与动物压力研究',sci:7,edu:10,log:'推动限流反而提升口碑'}];
  const t=pick(ts);G.sci+=t.sci;G.edu+=t.edu;G.rep=clamp(G.rep+rand(3,6),0,100);updateBuffs();
  addLog('🔬 启动「'+t.n+'」','good');addLog('📊 科研+'+t.sci+' 教育+'+t.edu,'info');
  addLog('💬 "'+t.log+'"','edu');renderAll();}

// ========== 弹窗 ==========
function showModal(title,desc,html,isCust,btns){
  const m=document.getElementById('modal');
  if(isCust&&!btns){m.innerHTML=html;}
  else if(isCust&&btns){m.innerHTML=html+'<div class="choices" id="modalChoices"></div>';
    btns.forEach(b=>{const d=document.createElement('div');d.className='choice-btn';d.innerHTML='<div class="ctitle">'+b.text+'</div>';d.onclick=b.action;document.getElementById('modalChoices').appendChild(d);});}
  else{m.innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><div class="choices" id="modalChoices"></div>';
    if(btns)btns.forEach(b=>{const d=document.createElement('div');d.className='choice-btn';d.innerHTML='<div class="ctitle">'+b.text+'</div>';d.onclick=b.action;document.getElementById('modalChoices').appendChild(d);});}
  document.getElementById('modalOverlay').classList.add('show');}
function closeModal(){document.getElementById('modalOverlay').classList.remove('show');
  document.getElementById('modal').innerHTML='<h3 id="modalTitle"></h3><p id="modalDesc"></p><div class="choices" id="modalChoices"></div>';}
document.getElementById('modalOverlay').addEventListener('click',function(e){if(e.target===e.currentTarget)closeModal();});

// ========== 事件 ==========
function triggerEvent(){if(Math.random()>0.5)return;const ev=pick(EVENTS);
  showModal(ev.title,ev.desc,'',false,ev.choices.map(c=>({
    text:c.text+(c.effect.money?' ('+(c.effect.money>0?'+':'')+'\u00a5'+c.effect.money+')':''),
    action:function(){
      if(c.riskBad&&Math.random()<c.riskBad.prob){applyEff(c.riskBad.effect);addLog('⚠️ '+ev.title+'：'+c.riskBad.result,'bad');}
      else{applyEff(c.effect);addLog('📌 '+ev.title+'：'+c.result,'info');}
      G.evtsDone++;closeModal();renderAll();}})));}
function applyEff(e){
  if(e.money)G.money+=e.money;if(e.rep)G.rep=clamp(G.rep+e.rep,0,100);
  if(e.visitors)G.visitors=clamp(G.visitors+e.visitors,0,999);
  if(e.edu)G.edu+=e.edu;if(e.sci){G.sci+=e.sci;updateBuffs();}
  if(e.allMood)G.animals.forEach(a=>{a.mood=clamp(a.mood+e.allMood,0,100);});
  if(e.allStress)G.animals.forEach(a=>{a.stress=clamp(a.stress+e.allStress,0,100);});
  if(e.allHealth)G.animals.forEach(a=>{a.health=clamp(a.health+e.allHealth,0,100);});}

// ========== 天数推进 ==========
function nextDay(){
  G.day++;G.season=season(G.day);G.year=Math.floor((G.day-1)/120)+1;
  G.actionsLeft=3+(G.rep>=50?1:0)+(G.rep>=75?1:0)+(G.sci>=30?1:0);
  const tr=tempRange(G.season),todayT=rand(tr[0],tr[1]);

  G.animals.forEach(a=>{
    const sp=SPECIES[a.species];
    a.hunger=clamp(a.hunger+rand(12,22),0,100);
    if(a.hunger>70){a.health=clamp(a.health-rand(3,6),0,100);a.mood=clamp(a.mood-4,0,100);}
    if(sp&&sp.needs&&sp.needs.temp){const[lo,hi]=sp.needs.temp;
      if(todayT<lo||todayT>hi){a.stress=clamp(a.stress+rand(5,10),0,100);a.mood=clamp(a.mood-3,0,100);}
      if(a.habLv>=2&&(todayT<lo||todayT>hi))a.stress=clamp(a.stress-3,0,100);}
    if(a.habLv>=1)a.mood=clamp(a.mood+1,0,100);
    if(a.habLv>=2)a.stress=clamp(a.stress-1,0,100);
    if(a.habLv>=3){a.mood=clamp(a.mood+1,0,100);a.health=clamp(a.health+1,0,100);}
    if(a.enrichments.length>=2)a.mood=clamp(a.mood+rand(1,2),0,100);
    if(a.enrichments.length>=4)a.stress=clamp(a.stress-rand(1,2),0,100);
    a.health=clamp(a.health+rand(0,2),0,100);
    if(a.stress>0)a.stress=clamp(a.stress-rand(0,2),0,100);
    if(a.stress>70){a.health=clamp(a.health-rand(2,5),0,100);a.mood=clamp(a.mood-rand(3,5),0,100);}
    a.fedToday=false;a.trainedToday=false;
    if(a.isRescue){a.daysInCare++;if(a.health>=70&&a.stress<=25&&a.daysInCare>=10)a.canRelease=true;}
  });

  const base=G.visitors*rand(8,14),repB=G.rep>50?rand(200,400):0,sciB=G.buffs.income*30;
  const income=base+repB+sciB;G.money+=income;
  const cost=G.animals.length*rand(50,90);G.money-=cost;

  const avgW=G.animals.length?Math.round(G.animals.reduce((s,a)=>s+(a.health+a.mood+(100-a.stress))/3,0)/G.animals.length):0;
  if(avgW>=70)G.visitors=clamp(G.visitors+rand(1,4),10,500);
  else if(avgW<40)G.visitors=clamp(G.visitors-rand(2,6),10,500);
  if(G.edu>50&&G.rep<90)G.rep=clamp(G.rep+1,0,100);

  G.animals=G.animals.filter(a=>{
    if(a.health<=0){addLog('💔 '+a.emoji+a.name+'离世了…愿它安息','bad');G.rep=clamp(G.rep-5,0,100);return false;}return true;});
  if(G.selId&&!G.animals.find(a=>a.id===G.selId))G.selId=null;

  addLog('📅 第'+G.year+'年第'+(((G.day-1)%120)+1)+'天 | '+G.season+' '+todayT+'℃ | 收入¥'+income+' 支出¥'+cost);
  triggerEvent();renderAll();
  if(G.day%10===0)saveGame();
  if((G.day-1)%120===0&&G.day>1)yearSummary();}

function yearSummary(){
  const avgW=G.animals.length?Math.round(G.animals.reduce((s,a)=>s+(a.health+a.mood+(100-a.stress))/3,0)/G.animals.length):0;
  let grade,comment;
  if(avgW>=80&&G.rep>=70){grade='🏆 卓越';comment='你的动物园已成行业标杆！红山精神在此延续。';}
  else if(avgW>=60&&G.rep>=50){grade='⭐ 优秀';comment='动物福利和教育都不错！';}
  else if(avgW>=40){grade='👍 合格';comment='基本保障了福利，仍有空间。';}
  else{grade='⚠️ 需改进';comment='动物们过得不好，需更多关注。';}
  showModal('📊 第'+(G.year-1)+'年总结','',
    '<p style="font-size:1.1em">评级：<b>'+grade+'</b></p><p>'+comment+'</p>'
    +'<div style="text-align:left;margin:16px 0;font-size:.9em;line-height:2.2">'
    +'<div>🦊 动物：'+G.animals.length+'</div><div>❤️ 福利：'+avgW+'</div>'
    +'<div>💰 资金：¥'+G.money.toLocaleString()+'</div><div>⭐ 声誉：'+G.rep+'</div>'
    +'<div>👥 客流：'+G.visitors+'/天</div><div>🎓 教育：'+G.edu+'</div>'
    +'<div>🔬 科研：'+G.sci+'</div>'
    +'<div>🚑 救护：'+G.totalRescued+' | 放归：'+G.totalReleased+'</div>'
    +'<div>🧩 丰容：'+G.enrichDone+'</div></div>',false,
    [{text:'继续新的一年 🌸',action:function(){closeModal();}}]);}

// 启动
function startGame(){document.getElementById('startScreen').style.display='none';
  document.getElementById('app').style.display='block';
  G={day:1,season:'春',year:1,money:10000,rep:30,visitors:50,edu:10,sci:0,
    animals:[],logs:[],actionsLeft:3,selId:null,totalRescued:0,totalReleased:0,enrichDone:0,evtsDone:0,
    buffs:{feed:0,heal:0,enrich:0,income:0}};
  G.animals=[createAnimal('金钱豹'),createAnimal('细尾獴'),createAnimal('赤狐'),createAnimal('丹顶鹤')];
  addLog('🌿 动物园开园！初始4位居民入住。','good');
  addLog('💡 点击左侧动物查看场馆和科普知识，右侧有问答哦！','edu');
  renderAll();}

// 初始化
window.onload=function(){if(hasSave())document.getElementById('loadBtn').style.display='inline-block';};
