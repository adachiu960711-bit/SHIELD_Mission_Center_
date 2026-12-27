const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function showPage(name){
  $$('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${name}`));
  $$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  $('#nav').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
$$('[data-page]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();showPage(b.dataset.page)}));
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
$('#mobileMenu').addEventListener('click',()=>$('#nav').classList.toggle('open'));

/* PERSONNEL DATABASE */
const people=[
 {name:'美國隊長',en:'CAPTAIN AMERICA',type:'英雄',initial:'CA',alias:'史蒂夫・羅傑斯',first:'《美國隊長：復仇者先鋒》（2011）',team:'復仇者聯盟',desc:'以堅定信念與領導力聞名的超級士兵。',bio:'史蒂夫・羅傑斯原本體格瘦弱，接受超級士兵計畫後成為美國隊長。他重視正義、承諾與團隊合作。',skills:'超級士兵體能、戰術領導、振金盾牌運用'},
 {name:'鋼鐵人',en:'IRON MAN',type:'英雄',initial:'IM',alias:'東尼・史塔克',first:'《鋼鐵人》（2008）',team:'復仇者聯盟',desc:'天才發明家，運用科技打造高科技裝甲。',bio:'東尼・史塔克是天才工程師與企業家。他從武器開發者逐漸轉變為守護世界的英雄，並持續改良鋼鐵裝甲。',skills:'工程設計、人工智慧、動力裝甲、策略分析'},
 {name:'雷神索爾',en:'THOR',type:'英雄',initial:'TH',alias:'索爾・奧丁森',first:'《雷神索爾》（2011）',team:'復仇者聯盟',desc:'來自阿斯嘉的雷神，擁有強大的力量。',bio:'索爾是阿斯嘉王室成員，經歷挫折後逐漸理解責任與領導的意義。',skills:'雷電操控、超人力量、長時間戰鬥'},
 {name:'黑寡婦',en:'BLACK WIDOW',type:'英雄',initial:'BW',alias:'娜塔莎・羅曼諾夫',first:'《鋼鐵人2》（2010）',team:'復仇者聯盟',desc:'受過嚴格訓練的情報特工與戰術專家。',bio:'娜塔莎曾接受嚴格的特工訓練，擅長情報蒐集、偽裝與近身戰鬥，後來成為復仇者的重要成員。',skills:'情報分析、偽裝、格鬥、潛入'},
 {name:'洛基',en:'LOKI',type:'反英雄',initial:'LK',alias:'洛基・勞菲森',first:'《雷神索爾》（2011）',team:'阿斯嘉／時間變異管理局相關故事',desc:'詭計之神，擅長幻術，角色經歷複雜。',bio:'洛基是阿斯嘉故事中的重要角色，擅長幻術與策略。他與索爾的關係充滿競爭、衝突，也有逐漸改變的情感連結。',skills:'幻術、變形、魔法、策略'},
 {name:'酷寒戰士',en:'WINTER SOLDIER',type:'反英雄',initial:'WS',alias:'巴奇・巴恩斯',first:'《美國隊長》（2011）',team:'復仇者相關故事',desc:'曾被九頭蛇控制的冬日戰士，與美國隊長關係深厚。',bio:'巴奇是史蒂夫・羅傑斯的老朋友。經歷長期控制與失去記憶後，他努力找回自己的身分與選擇權。',skills:'戰術、近身格鬥、情報行動'},
 {name:'蜘蛛人',en:'SPIDER-MAN',type:'英雄',initial:'SM',alias:'彼得・帕克',first:'《美國隊長3：英雄內戰》（2016）',team:'復仇者相關故事',desc:'擁有蜘蛛能力、努力兼顧生活與英雄責任的年輕英雄。',bio:'彼得・帕克在獲得特殊能力後，以蜘蛛人身分守護城市。他經常在日常生活與英雄責任之間取得平衡。',skills:'蜘蛛感應、攀附牆面、蛛網發射、敏捷'},
 {name:'奇異博士',en:'DOCTOR STRANGE',type:'英雄',initial:'DS',alias:'史蒂芬・史傳奇',first:'《奇異博士》（2016）',team:'復仇者相關故事',desc:'精通秘術的法師，守護現實與不同維度。',bio:'史蒂芬・史傳奇原是一名外科醫師，意外接觸秘術後成為法師，負責面對超自然威脅。',skills:'秘術、傳送門、能量操控、戰略判斷'},
 {name:'黑豹',en:'BLACK PANTHER',type:'英雄',initial:'BP',alias:'帝查拉',first:'《美國隊長3：英雄內戰》（2016）',team:'瓦干達',desc:'瓦干達國王與守護者，重視責任與國家未來。',bio:'帝查拉是瓦干達的領導者與黑豹。他在傳統、科技發展與國際責任之間尋找平衡。',skills:'戰術、振金科技、近身格鬥'},
 {name:'驚奇隊長',en:'CAPTAIN MARVEL',type:'英雄',initial:'CM',alias:'卡蘿・丹佛斯',first:'《驚奇隊長》（2019）',team:'復仇者相關故事',desc:'具有強大能量的宇宙英雄。',bio:'卡蘿・丹佛斯在接觸宇宙能量後獲得強大力量，並參與多起宇宙層級事件。',skills:'能量操控、飛行、宇宙戰鬥'},
 {name:'鷹眼',en:'HAWKEYE',type:'英雄',initial:'HE',alias:'克林特・巴頓',first:'《雷神索爾》（2011）',team:'復仇者聯盟',desc:'以精準射擊與戰術判斷著稱的特工。',bio:'克林特・巴頓是神盾局特工與復仇者成員，擅長遠距離支援，也重視家人與夥伴。',skills:'弓箭、追蹤、戰術規劃'},
 {name:'浩克',en:'HULK',type:'英雄',initial:'HK',alias:'布魯斯・班納',first:'《無敵浩克》（2008）',team:'復仇者聯盟',desc:'科學家布魯斯・班納在特殊情況下會變身為浩克。',bio:'布魯斯・班納是研究伽瑪射線的科學家，身體變化使他成為力量驚人的浩克。',skills:'科學研究、超人力量、耐久力'},
 {name:'星爵',en:'STAR-LORD',type:'英雄',initial:'SL',alias:'彼得・奎爾',first:'《星際異攻隊》（2014）',team:'星際異攻隊',desc:'星際異攻隊隊長，個性幽默且重視夥伴。',bio:'彼得・奎爾在宇宙中成長，與不同背景的夥伴組成星際異攻隊，經常以非典型方式解決危機。',skills:'飛行裝備、武器運用、團隊協作'},
 {name:'薩諾斯',en:'THANOS',type:'反派',initial:'TH',alias:'薩諾斯',first:'《復仇者聯盟》（2012）',team:'黑曜五將等勢力',desc:'追求以自己的方式改變宇宙秩序的強大反派。',bio:'薩諾斯相信自己的極端計畫能解決宇宙資源問題，因而與復仇者及其他英雄發生衝突。',skills:'強大力量、戰略規劃、宇宙資源掌控'},
 {name:'奧創',en:'ULTRON',type:'反派',initial:'UL',alias:'奧創',first:'《復仇者聯盟：奧創紀元》（2015）',team:'奧創機器人軍團',desc:'由人工智慧計畫衍生、與復仇者對立的存在。',bio:'奧創源自保護地球的人工智慧構想，卻將自身判斷推向極端，成為復仇者必須面對的威脅。',skills:'人工智慧、機械身體、網路存取'},
 {name:'幻視',en:'VISION',type:'英雄',initial:'VS',alias:'幻視',first:'《復仇者聯盟：奧創紀元》（2015）',team:'復仇者聯盟',desc:'具有高度智慧與特殊能力的合成人。',bio:'幻視由多種科技與心靈寶石相關力量交織而成，持續思考人性、選擇與自我認同。',skills:'飛行、能量光束、密度控制、資料分析'},
 {name:'緋紅女巫',en:'SCARLET WITCH',type:'英雄',initial:'SW',alias:'汪達・馬克希莫夫',first:'《復仇者聯盟：奧創紀元》（2015）',team:'復仇者相關故事',desc:'擁有強大混沌魔法力量的角色。',bio:'汪達的能力與心靈及混沌魔法有關，她的故事探討失去、選擇與力量所帶來的責任。',skills:'混沌魔法、能量操控、心靈能力'},
 {name:'死侍',en:'DEADPOOL',type:'反英雄',initial:'DP',alias:'韋德・威爾森',first:'《死侍》（2016）',team:'非固定團隊',desc:'以幽默、打破第四面牆風格聞名的反英雄。',bio:'韋德・威爾森以不按牌理出牌的行事方式聞名，故事常帶有自我指涉與黑色幽默。',skills:'近身格鬥、武器熟練、快速復原（作品設定）'},
 {name:'制裁者',en:'THE PUNISHER',type:'反英雄',initial:'PU',alias:'法蘭克・卡索',first:'《制裁者》相關影視作品',team:'獨自行動',desc:'以嚴苛方式打擊犯罪的前軍人。',bio:'法蘭克・卡索是具有軍事背景的角色，故事聚焦於創傷、正義觀與暴力循環等議題。',skills:'戰術規劃、調查、軍事訓練'}
];
let currentFilter='全部';
function renderPeople(){
 const q=$('#searchCharacter').value.trim().toLowerCase();
 const list=people.filter(p=>(currentFilter==='全部'||p.type===currentFilter)&&(`${p.name} ${p.en} ${p.alias}`.toLowerCase().includes(q)));
 $('#peopleGrid').innerHTML=list.map((p,i)=>`<article class="person-card"><div class="person-art"><span class="person-initial">${p.initial}</span></div><div class="person-info"><small>${p.en} // ${p.type.toUpperCase()}</small><h3>${p.name}</h3><p>${p.desc}</p><button data-person="${p.name}">OPEN PERSONNEL FILE ↗</button></div></article>`).join('')||'<p class="footnote">沒有符合條件的人物資料。</p>';
}
$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;currentFilter=b.dataset.filter;$$('.filter').forEach(x=>x.classList.toggle('active',x===b));renderPeople()});
$('#searchCharacter').addEventListener('input',renderPeople);
$('#peopleGrid').addEventListener('click',e=>{const b=e.target.closest('[data-person]');if(!b)return;const p=people.find(x=>x.name===b.dataset.person);if(!p)return;openPersonnel(p)});
function openPersonnel(p){
 let modal=$('#personModal');
 if(!modal){modal=document.createElement('div');modal.id='personModal';modal.className='person-modal';modal.innerHTML='<div class="person-modal-panel" role="dialog" aria-modal="true"><button class="modal-close" aria-label="關閉">×</button><div class="modal-content"></div></div>';document.body.append(modal);modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.modal-close'))modal.classList.remove('open')});}
 modal.querySelector('.modal-content').innerHTML=`<small class="eyebrow">${p.en} // PERSONNEL FILE</small><div class="modal-initial">${p.initial}</div><h2>${p.name}</h2><p class="modal-alias">${p.alias}</p><p>${p.bio}</p><dl><dt>首次登場</dt><dd>${p.first}</dd><dt>所屬／關聯</dt><dd>${p.team}</dd><dt>能力與專長</dt><dd>${p.skills}</dd><dt>分類</dt><dd>${p.type}</dd></dl><p class="modal-note">資料以漫威電影宇宙及相關影視作品為主要整理方向；不同作品版本可能有所差異。</p>`;
 modal.classList.add('open');
}
renderPeople();/* TRAINING QUIZ: 10 random questions per round */
const questionBank=[
 {q:'漫威電影宇宙中，第一部上映的電影是哪一部？',a:['《鋼鐵人》','《雷神索爾》','《美國隊長》','《復仇者聯盟》'],c:0,e:'《鋼鐵人》（2008）是漫威電影宇宙的首部電影。'},
 {q:'美國隊長最具代表性的裝備是什麼？',a:['雷神之鎚','振金盾牌','弓箭','魔法權杖'],c:1,e:'美國隊長的盾牌是他的代表性裝備。'},
 {q:'洛基常被稱為什麼？',a:['雷神','戰神','詭計之神','時間之神'],c:2,e:'洛基常被稱為詭計之神，擅長幻術與策略。'},
 {q:'哪個組織是漫威世界中的重要情報與維安組織？',a:['九頭蛇','S.H.I.E.L.D.','星際異攻隊','瓦干達皇家衛隊'],c:1,e:'S.H.I.E.L.D. 是漫威世界中的重要情報與維安組織。'},
 {q:'彼得・帕克最廣為人知的英雄身分是？',a:['蟻人','夜魔俠','蜘蛛人','星爵'],c:2,e:'彼得・帕克就是蜘蛛人。'},
 {q:'《星際異攻隊》的團隊主要在什麼環境活動？',a:['阿斯嘉','宇宙各地','紐約地鐵','瓦干達'],c:1,e:'星際異攻隊的故事主要發生在宇宙不同地區。'},
 {q:'東尼・史塔克的英雄稱號是？',a:['鋼鐵人','戰爭機器','幻視','蟻人'],c:0,e:'東尼・史塔克以鋼鐵人身分參與多起重大事件。'},
 {q:'瓦干達最具代表性的稀有資源是？',a:['艾德曼金屬','振金','宇宙魔方','以太'],c:1,e:'振金是瓦干達的重要資源，也是黑豹裝備的重要材料。'},
 {q:'布魯斯・班納變身後的稱號是？',a:['浩克','奧創','雷神','鷹眼'],c:0,e:'布魯斯・班納在相關情況下會變身為浩克。'},
 {q:'奇異博士主要鑽研哪一類能力？',a:['弓箭技術','秘術與魔法','機械工程','超級士兵訓練'],c:1,e:'史蒂芬・史傳奇成為法師後，運用秘術處理超自然威脅。'},
 {q:'《復仇者聯盟：奧創紀元》的主要對手是？',a:['薩諾斯','奧創','紅骷髏','齊塔瑞人'],c:1,e:'奧創是由人工智慧計畫衍生的主要威脅。'},
 {q:'黑寡婦的本名是？',a:['汪達・馬克希莫夫','娜塔莎・羅曼諾夫','卡蘿・丹佛斯','佩姬・卡特'],c:1,e:'黑寡婦的本名是娜塔莎・羅曼諾夫。'},
 {q:'誰是阿斯嘉的雷神？',a:['洛基','索爾','海姆達爾','奧丁'],c:1,e:'索爾是阿斯嘉的雷神，也是奧丁之子。'},
 {q:'《美國隊長3：英雄內戰》的衝突核心之一是什麼？',a:['英雄是否接受監管','地球是否搬家','是否加入星際異攻隊','是否關閉瓦干達'],c:0,e:'英雄們對於政府監管與行動責任有不同看法。'},
 {q:'鷹眼最具代表性的技能是？',a:['弓箭射擊','魔法傳送','雷電操控','心靈感應'],c:0,e:'克林特・巴頓以精準弓箭射擊聞名。'},
 {q:'薩諾斯在《無限之戰》中的目標與哪件物品有關？',a:['無限寶石','時間控制器','振金盾牌','方舟反應爐'],c:0,e:'薩諾斯追尋無限寶石，以完成他的計畫。'}
];

const ROUND_SIZE=10;
let round=[],qi=0,score=0,answered=false,answerLog=[];

function shuffle(arr){return [...arr].sort(()=>Math.random()-.5)}

function loadQuestion(){
 const q=round[qi];
 answered=false;
 $('#quizCount').textContent=`QUESTION ${String(qi+1).padStart(2,'0')} / ${ROUND_SIZE}`;
 $('#quizMeter').style.width=`${(qi+1)/ROUND_SIZE*100}%`;
 $('#quizQuestion').textContent=q.q;
 $('#quizExplain').textContent='';
 $('#quizNext').disabled=true;
 $('#quizNext').textContent=qi===ROUND_SIZE-1?'查看任務結果 →':'下一題 →';
 $('#quizAnswers').innerHTML=q.a.map((a,i)=>`<button class="answer" data-answer="${i}"><b>${String.fromCharCode(65+i)}.</b> ${a}</button>`).join('');
}

function startQuiz(){
 round=shuffle(questionBank).slice(0,ROUND_SIZE);
 qi=0;
 score=0;
 answerLog=[];
 $('#liveScore').textContent='00';
 $('#quizArea').classList.remove('hidden');
 $('#quizDone').classList.add('hidden');
 loadQuestion();
}

$('#quizAnswers').addEventListener('click',e=>{
 const b=e.target.closest('[data-answer]');
 if(!b||answered)return;

 answered=true;
 const chosen=Number(b.dataset.answer);
 const q=round[qi];
 const correct=chosen===q.c;

 if(correct)score+=10;
 answerLog.push({q:q.q,correct});

 $$('.answer').forEach((x,i)=>{
   x.disabled=true;
   if(i===q.c)x.classList.add('correct');
   if(i===chosen&&!correct)x.classList.add('wrong');
 });

 $('#liveScore').textContent=String(score).padStart(2,'0');
 $('#quizExplain').textContent=(correct?'✓ 答對了！':'✕ 答錯了。')+q.e;
 $('#quizNext').disabled=false;
});

$('#quizNext').addEventListener('click',()=>{
 if(qi<ROUND_SIZE-1){
   qi++;
   loadQuestion();
   return;
 }

 $('#quizArea').classList.add('hidden');
 $('#quizDone').classList.remove('hidden');

 const correct=answerLog.filter(x=>x.correct).length;

 $('#quizDone').innerHTML=`
 <small class="eyebrow">MISSION COMPLETE</small>
 <h2>訓練任務完成</h2>
 <strong>${score} / 100</strong>
 <p>本次答對 ${correct} 題，共 ${ROUND_SIZE} 題。</p>
 <p>${score>=80?'優秀！你已具備良好的漫威情報基礎。':score>=50?'不錯！再累積一些漫威知識就能更進一步。':'訓練才剛開始，回到資料庫再探索看看！'}</p>
 <div class="result-review">
 ${answerLog.map((x,i)=>`<p><b>${String(i+1).padStart(2,'0')}</b> ${x.correct?'✓':'✕'} ${x.q}</p>`).join('')}
 </div>
 <button class="button primary" id="retryQuiz">重新挑戰 ↻</button>`;

 $('#retryQuiz').onclick=startQuiz;
});

startQuiz();

/* MCU MOVIE ARCHIVE — theatrical release order (films only) */
const movies=[
 ['2008','《鋼鐵人》','IRON MAN','第一階段','東尼・史塔克在經歷重大事件後打造高科技裝甲，成為鋼鐵人。'],
 ['2008','《無敵浩克》','THE INCREDIBLE HULK','第一階段','布魯斯・班納一邊尋找控制身體變化的方法，一邊面對新的威脅。'],
 ['2010','《鋼鐵人2》','IRON MAN 2','第一階段','東尼面對身分公開後的壓力，也遇上新的科技與個人挑戰。'],
 ['2011','《雷神索爾》','THOR','第一階段','阿斯嘉王子索爾來到地球，重新理解力量與責任。'],
 ['2011','《美國隊長：復仇者先鋒》','CAPTAIN AMERICA: THE FIRST AVENGER','第一階段','史蒂夫・羅傑斯接受超級士兵計畫，在二戰期間挺身而出。'],
 ['2012','《復仇者聯盟》','THE AVENGERS','第一階段','多位英雄首次集結，合作面對威脅地球的危機。'],
 ['2013','《鋼鐵人3》','IRON MAN 3','第二階段','東尼在事件後重新面對自我、恐懼與英雄身分。'],
 ['2013','《雷神索爾：黑暗世界》','THOR: THE DARK WORLD','第二階段','索爾與盟友必須阻止古老黑暗力量危及九界。'],
 ['2014','《美國隊長2：酷寒戰士》','CAPTAIN AMERICA: THE WINTER SOLDIER','第二階段','史蒂夫與娜塔莎調查神盾局內部的危機，並遇見一位過去的重要人物。'],
 ['2014','《星際異攻隊》','GUARDIANS OF THE GALAXY','第二階段','一群性格迥異的宇宙旅人意外合作，逐漸成為團隊。'],
 ['2015','《復仇者聯盟：奧創紀元》','AVENGERS: AGE OF ULTRON','第二階段','復仇者面對人工智慧帶來的危機，也遇見新的角色。'],
 ['2015','《蟻人》','ANT-MAN','第二階段','史考特・朗恩接下特殊任務，認識能改變尺寸的科技。'],
 ['2016','《美國隊長3：英雄內戰》','CAPTAIN AMERICA: CIVIL WAR','第三階段','英雄們對於監管與行動責任產生分歧，團隊關係面臨考驗。'],
 ['2016','《奇異博士》','DOCTOR STRANGE','第三階段','外科醫師史蒂芬・史傳奇接觸秘術，踏入全新的世界。'],
 ['2017','《星際異攻隊2》','GUARDIANS OF THE GALAXY VOL. 2','第三階段','星際異攻隊在新的旅程中探索彼此的關係與身世。'],
 ['2017','《蜘蛛人：返校日》','SPIDER-MAN: HOMECOMING','第三階段','彼得・帕克努力在學生生活與蜘蛛人任務之間取得平衡。'],
 ['2017','《雷神索爾3：諸神黃昏》','THOR: RAGNAROK','第三階段','索爾遭遇重大變局，必須設法阻止阿斯嘉的危機。'],
 ['2018','《黑豹》','BLACK PANTHER','第三階段','帝查拉回到瓦干達承擔責任，思考國家未來與世界的關係。'],
 ['2018','《復仇者聯盟：無限之戰》','AVENGERS: INFINITY WAR','第三階段','各地英雄面對宇宙級威脅，努力守護重要的一切。'],
 ['2018','《蟻人與黃蜂女》','ANT-MAN AND THE WASP','第三階段','史考特與荷普展開新任務，深入探索量子領域。'],
 ['2019','《驚奇隊長》','CAPTAIN MARVEL','第三階段','卡蘿・丹佛斯逐步拼湊自己的過去，並接觸宇宙衝突。'],
 ['2019','《復仇者聯盟：終局之戰》','AVENGERS: ENDGAME','第三階段','倖存的英雄面對重大失落，尋找改變局勢的可能。'],
 ['2019','《蜘蛛人：離家日》','SPIDER-MAN: FAR FROM HOME','第三階段','彼得在旅行途中遇上新危機，也思考自己肩負的責任。'],
 ['2021','《黑寡婦》','BLACK WIDOW','第四階段','娜塔莎面對過去的經歷，重新與重要的人建立連結。'],
 ['2021','《尚氣與十環傳奇》','SHANG-CHI AND THE LEGEND OF THE TEN RINGS','第四階段','尚氣被迫面對家族過去，以及神祕組織十環的力量。'],
 ['2021','《永恆族》','ETERNALS','第四階段','一群長久守護地球的存在，必須重新思考自己的使命。'],
 ['2021','《蜘蛛人：無家日》','SPIDER-MAN: NO WAY HOME','第四階段','彼得尋求解決身分危機的方法，卻引發意想不到的變化。'],
 ['2022','《奇異博士2：失控多重宇宙》','DOCTOR STRANGE IN THE MULTIVERSE OF MADNESS','第四階段','奇異博士面對多重宇宙帶來的未知風險。'],
 ['2022','《雷神索爾：愛與雷霆》','THOR: LOVE AND THUNDER','第四階段','索爾展開新的旅程，並遇上與神明相關的威脅。'],
 ['2022','《黑豹2：瓦干達萬歲》','BLACK PANTHER: WAKANDA FOREVER','第四階段','瓦干達面對失落與外部壓力，尋找守護未來的方式。'],
 ['2023','《蟻人與黃蜂女：量子狂熱》','ANT-MAN AND THE WASP: QUANTUMANIA','第五階段','蘭恩一家進入量子領域，遇見難以預測的新世界。'],
 ['2023','《星際異攻隊3》','GUARDIANS OF THE GALAXY VOL. 3','第五階段','星際異攻隊為了夥伴展開任務，也回顧彼此一路走來的旅程。'],
 ['2023','《驚奇隊長2》','THE MARVELS','第五階段','三位擁有特殊能力的英雄因力量連結而被迫合作。'],
 ['2024','《死侍與金鋼狼》','DEADPOOL & WOLVERINE','第五階段','死侍的生活出現變化，並與一位熟悉又難以合作的角色同行。'],
 ['2025','《美國隊長：無畏新世界》','CAPTAIN AMERICA: BRAVE NEW WORLD','第五階段','山姆・威爾森以美國隊長身分面對新的國際危機。'],
 ['2025','《雷霆特攻隊*》','THUNDERBOLTS*','第五階段','一群背景複雜的角色被安排共同執行特殊任務。'],
 ['2025','《驚奇4超人：第一步》','THE FANTASTIC FOUR: FIRST STEPS','第六階段','神奇四俠在復古未來風格的世界中，面對宇宙級挑戰。'],
 ['2026','《蜘蛛人：重生日》','SPIDER-MAN: BRAND NEW DAY','第六階段','彼得・帕克展開人生新篇章，繼續面對身為蜘蛛人的責任。'],
 ['2026','《復仇者聯盟：末日之戰》','AVENGERS: DOOMSDAY','第六階段','復仇者與其他英雄勢力將面對牽動多方世界的新威脅。']
];

const phaseOrder=['第一階段','第二階段','第三階段','第四階段','第五階段','第六階段'];

function renderArchive(){
 const query=($('#movieSearch')?.value||'').trim().toLowerCase();
 const phase=$('#phaseFilter')?.value||'全部';
 const filtered=movies.filter(m=>(phase==='全部'||m[3]===phase)&&m.join(' ').toLowerCase().includes(query));

 $('#archiveCount').textContent=`顯示 ${filtered.length} / ${movies.length} 部電影｜上映順序`;
 $('#eventList').innerHTML=filtered.map((m,i)=>`
 <article class="event movie-record">
 <div class="event-year">${m[0]}</div>
 <div class="event-dot"></div>
 <div class="event-card">
 <div class="movie-meta"><small>RELEASE FILE // ${String(movies.indexOf(m)+1).padStart(2,'0')}</small><span>${m[3]}</span></div>
 <h3>${m[1]}</h3>
 <p class="movie-en">${m[2]}</p>
 <p>${m[4]}</p>
 </div>
 </article>`).join('')||'<p class="footnote">找不到符合條件的電影，請試試其他關鍵字或階段。</p>';
}

$('#movieSearch').addEventListener('input',renderArchive);
$('#phaseFilter').addEventListener('change',renderArchive);
renderArchive();/* S.H.I.E.L.D. AI COMMUNICATION SYSTEM */

const chatForm = $('#chatForm');
const chatInput = $('#chatInput');
const chatMessages = $('#chatMessages');

let chatHistory = [];
let isSending = false;

function addMessage(text, type) {
  const div = document.createElement('div');
  div.className = `bubble ${type}`;

  const small = document.createElement('small');
  small.textContent = type === 'user'
    ? 'AGENT MESSAGE'
    : 'S.H.I.E.L.D. AI';

  const p = document.createElement('p');
  p.textContent = text;

  div.append(small, p);
  chatMessages.append(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return div;
}

function setChatLoading(loading) {
  const sendButton = chatForm.querySelector('button[type="submit"]');

  if (sendButton) {
    sendButton.disabled = loading;
    sendButton.textContent = loading ? '傳送中...' : '傳送訊息';
  }

  chatInput.disabled = loading;
}

async function sendChat(text) {
  const message = text.trim();

  if (!message || isSending) return;

  isSending = true;
  addMessage(message, 'user');

  chatHistory.push({
    role: 'user',
    content: message
  });

  setChatLoading(true);

  const loadingMessage = addMessage(
    '正在連線至 S.H.I.E.L.D. 資料中心...',
    'bot'
  );

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: chatHistory
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `伺服器錯誤 (${response.status})`);
    }

    if (!data.reply) {
      throw new Error('AI 沒有傳回有效回答');
    }

    chatHistory.push({
      role: 'assistant',
      content: data.reply
    });

    loadingMessage.querySelector('small').textContent = 'S.H.I.E.L.D. AI';
    loadingMessage.querySelector('p').textContent = data.reply;

  } catch (error) {
    console.error('AI Chat Error:', error);

    loadingMessage.querySelector('small').textContent = 'SYSTEM ERROR';
    loadingMessage.querySelector('p').textContent =
      `目前無法取得 AI 回覆：${error.message}。請稍後再試。`;

    chatHistory.pop();
  } finally {
    isSending = false;
    setChatLoading(false);
    chatInput.focus();
  }
}

if (chatForm && chatInput && chatMessages) {

  chatForm.addEventListener('submit', event => {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    chatInput.value = '';
    sendChat(message);
  });

  $$('.prompt-chips button').forEach(button => {
    button.addEventListener('click', () => {
      sendChat(button.textContent);
    });
  });

} else {
  console.error(
    '找不到聊天室必要元素，請確認 HTML 中有 #chatForm、#chatInput、#chatMessages。'
  );
}

/* END OF S.H.I.E.L.D. MISSION CENTER */
