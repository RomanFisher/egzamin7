(function(){
'use strict';
var D=window.DATA.subjects;
var I18={
pl:{app:'Egzamin · semestr 7',learn:'Nauka',test:'Test',cards:'Fiszki',exam:'Egzamin',mistakes:'Błędy',search:'Szukaj',
 questions:'pytań',start:'Start',next:'Dalej',prev:'Wstecz',check:'Sprawdź',finish:'Zakończ',again:'Jeszcze raz',
 count:'Liczba pytań',home:'Przedmioty',chooseSubj:'Wybierz przedmiot',chooseHint:'Od czego zaczynamy? Wybierz przedmiot – potem nauka, test, fiszki albo symulacja egzaminu.',mastered:'opanowane',peek:'Pokaż odpowiedź',peeked:'Podejrzano odpowiedź – pytanie trafia do „Błędów”.',time:'Czas',avgTime:'średnio na pytanie',allQ:'Wszystkie pytania z przedmiotu',startAll:'Start – wszystkie',examAllTime:'Czas dla wszystkich pytań',order:'Kolejność',random:'losowa',seq:'po kolei',source:'Źródło pytań',all:'wszystkie',examOnly:'tylko z egzaminu/kolokwium',trainOnly:'tylko treningowe',
 onlyNew:'tylko nieopanowane',correct:'Dobrze!',wrong:'Źle.',answer:'Odpowiedź',expl:'Wyjaśnienie',note:'Uwaga',refs:'Gdzie w wykładzie',web:'Źródła zewnętrzne',
 lecture:'z wykładu',external:'źródło zewn.',disputed:'sporne / niepewne',training:'pytanie treningowe (własne)',flash:'fiszka',openQ:'pytanie otwarte',wordHint:'Pytanie otwarte – wpisz jedno słowo (wielkość liter nie ma znaczenia)',wordPh:'wpisz odpowiedź…',yourAns:'Twoja odpowiedź',
 show:'Pokaż odpowiedź',knew:'Wiedziałem',didnt:'Nie wiedziałem',flip:'Kliknij, by odwrócić fiszkę',flipBack:'Kliknij, by wrócić do pytania',question:'Pytanie',answerLbl:'Odpowiedź',
 score:'Wynik',time:'Czas',left:'Pozostało',review:'Przegląd',mistakesEmpty:'Brak błędów do powtórki. 🎉',
 searchPh:'Szukaj w pytaniach i pigułkach…',noRes:'Brak wyników.',stats:'Postęp',answered:'opanowane',reset:'Wyzeruj postęp',
 resetQ:'Na pewno wyzerować postęp?',timeLimit:'Limit czasu (min)',multiHint:'Wielokrotny wybór – zaznacz wszystkie poprawne odpowiedzi (pola ☐)',singleHint:'Jedna poprawna odpowiedź (pola ○)',pills:'Pigułki wiedzy',
 legend:'Odnośniki: W# = wykład PWO, L# = wykład .NET, J# = slajd Java-2, S# = slajd KPWA, COM/ARCH = wykład 6/7 KWA (Salesforce). Pytania egzaminacyjne zostały przepisane jako tekst; skany ani wykłady nie są tu publikowane.',
 trainWarn:'Część pytań to pytania treningowe ułożone z wykładu (oznaczone „treningowe”). W „Źródle pytań” możesz wybrać tylko prawdziwe pytania z testów albo tylko treningowe.',empty:'Brak pytań dla tych ustawień.',of:'z',export:'Eksport postępu'},
uk:{app:'Іспит · 7 семестр',learn:'Навчання',test:'Тест',cards:'Картки',exam:'Іспит',mistakes:'Помилки',search:'Пошук',
 questions:'питань',start:'Старт',next:'Далі',prev:'Назад',check:'Перевірити',finish:'Завершити',again:'Ще раз',
 count:'Кількість питань',home:'Предмети',chooseSubj:'Оберіть предмет',chooseHint:'З чого почнемо? Оберіть предмет – далі навчання, тест, картки або симуляція іспиту.',mastered:'вивчено',peek:'Показати відповідь',peeked:'Відповідь підглянуто – питання потрапляє в «Помилки».',time:'Час',avgTime:'в середньому на питання',allQ:'Усі питання предмета',startAll:'Старт – усі',examAllTime:'Час на всі питання',order:'Порядок',random:'випадковий',seq:'по черзі',source:'Джерело питань',all:'усі',examOnly:'лише з іспиту/колоквіуму',trainOnly:'лише тренувальні',
 onlyNew:'лише невивчені',correct:'Правильно!',wrong:'Неправильно.',answer:'Відповідь',expl:'Пояснення',note:'Примітка',refs:'Де в лекції',web:'Зовнішні джерела',
 lecture:'з лекції',external:'зовн. джерело',disputed:'спірне / невпевнено',training:'тренувальне питання (власне)',flash:'картка',openQ:'відкрите питання',wordHint:'Відкрите питання – впиши одне слово (регістр не важливий)',wordPh:'впиши відповідь…',yourAns:'Твоя відповідь',
 show:'Показати відповідь',knew:'Знав',didnt:'Не знав',flip:'Натисни, щоб перевернути картку',flipBack:'Натисни, щоб повернутись до питання',question:'Питання',answerLbl:'Відповідь',
 score:'Результат',time:'Час',left:'Залишилось',review:'Огляд',mistakesEmpty:'Немає помилок для повторення. 🎉',
 searchPh:'Пошук у питаннях і пігулках…',noRes:'Нічого не знайдено.',stats:'Прогрес',answered:'засвоєно',reset:'Скинути прогрес',
 resetQ:'Точно скинути прогрес?',timeLimit:'Ліміт часу (хв)',multiHint:'Кілька відповідей – познач усі правильні (поля ☐)',singleHint:'Одна правильна відповідь (поля ○)',pills:'Пігулки знань',
 legend:'Посилання: W# = лекція PWO, L# = лекція .NET, J# = слайд Java-2, S# = слайд KPWA, COM/ARCH = лекція 6/7 KWA (Salesforce). Питання з іспиту переписано текстом; скани та лекції тут не публікуються.',
 trainWarn:'Частина питань – тренувальні, складені за лекцією (позначені «тренувальні»). У «Джерелі питань» можна вибрати лише справжні питання з тестів або лише тренувальні.',empty:'Немає питань для цих налаштувань.',of:'з',export:'Експорт прогресу'}
};
var KEY='exam7.v1';
var S={lang:'pl',theme:'',subj:D[0].id,mode:'learn',prog:{},cfg:{count:20,order:'random',src:'all',onlyNew:false,minutes:30},sess:null};
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in o)S[k]=o[k];}catch(e){}
 if(S.theme!=='light')S.theme='dark';
 var h=location.hash.replace('#','').split('/');if(h[0]&&D.some(function(s){return s.id===h[0]}))S.subj=h[0];if(h[1])S.mode=h[1];}
function save(){try{localStorage.setItem(KEY,JSON.stringify({lang:S.lang,theme:S.theme,subj:S.subj,mode:S.mode,prog:S.prog,cfg:S.cfg}));}catch(e){}}
function t(k){return I18[S.lang][k]||k}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function $(id){return document.getElementById(id)}
function subj(){return D.filter(function(s){return s.id===S.subj})[0]}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a}
function prep(q){if(!q.gen||!q.opts||!q.opts.length)return q;var perm=shuffle(q.opts.map(function(_,i){return i}));var c={};for(var k in q)c[k]=q[k];c.opts=perm.map(function(i){return q.opts[i]});c.ans=q.ans.map(function(a){return perm.indexOf(a)});return c}
function isFlash(q){return (!q.opts||!q.opts.length)&&!q.word}
function normW(x){return String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'')}
function wordOk(q,x){var n=normW(x);return !!n&&(q.accept||[q.ans_text]).some(function(a){return normW(a)===n})}
function P(id){return S.prog[id]||(S.prog[id]={ok:0,bad:0,last:''})}
function mark(id,ok){var p=P(id);if(ok)p.ok++;else p.bad++;p.last=ok?'ok':'bad';save()}
function mastered(id){var p=S.prog[id];return p&&p.last==='ok'}
function sameSet(a,b){if(a.length!==b.length)return false;var s={};a.forEach(function(x){s[x]=1});return b.every(function(x){return s[x]})}
function letter(i){return String.fromCharCode(65+i)}

/* ---------- shell ---------- */
function shell(){
 document.documentElement.setAttribute('data-theme',S.theme);$('theme').textContent=S.theme==='dark'?'☀':'☾';$('theme').title=S.theme==='dark'?(S.lang==='pl'?'Jasny motyw':'Світла тема'):(S.lang==='pl'?'Ciemny motyw':'Темна тема');var mt=document.querySelector('meta[name=theme-color]');if(mt)mt.content=S.theme==='dark'?'#12151b':'#f6f7f9';document.documentElement.lang=S.lang==='uk'?'uk':'pl';
 $('title').textContent=t('app');document.title=t('app');
 $('lang').textContent=S.lang==='pl'?'PL':'UA';
 var sel=$('subject');sel.innerHTML=D.map(function(s){return '<option value="'+s.id+'"'+(s.id===S.subj?' selected':'')+'>'+esc(s[S.lang])+'</option>'}).join('');
 var home=S.mode==='home';document.body.classList.toggle('is-home',home);
 var modes=['learn','test','cards','exam','mistakes','search'];
 $('tabs').innerHTML=home?'':'<button data-m="home" class="homeb">⌂ '+t('home')+'</button>'+modes.map(function(m){return '<button data-m="'+m+'" class="'+(S.mode===m?'on':'')+'">'+t(m)+(m==='mistakes'?' ('+mistakeList().length+')':'')+'</button>'}).join('');
 $('foot').textContent=t('legend');
 try{history.replaceState(null,'','#'+S.subj+'/'+S.mode)}catch(e){}
}
function mistakeList(){return subj().questions.filter(function(q){var p=S.prog[q.id];return p&&p.last==='bad'})}
function render(){shell();var v=$('view');({home:homeView,learn:learn,test:setup,exam:setup,cards:setup,mistakes:mistakesView,search:searchView})[S.mode](v)}

/* ---------- home ---------- */
var ICON={pwo:'⎇',dotnet:'◆',java:'☕',salesforce:'☁'};
function homeView(v){
 var h='<div class="hero"><img class="hero-logo" src="favicon.svg?v=1" alt=""><div><h2>'+t('chooseSubj')+'</h2><p class="mute">'+t('chooseHint')+'</p></div></div><div class="subjects">';
 D.forEach(function(s){var qs=s.questions,m=qs.filter(function(q){return mastered(q.id)}).length,bad=qs.filter(function(q){var p=S.prog[q.id];return p&&p.last==='bad'}).length,pct=qs.length?Math.round(100*m/qs.length):0;
  h+='<div class="subj" data-s="'+s.id+'"><div class="subj-top"><span class="ico">'+(ICON[s.id]||'•')+'</span><div><div class="subj-name">'+esc(s[S.lang])+'</div><div class="mute small">'+qs.length+' '+t('questions')+' · '+s.pills.length+' '+t('pills').toLowerCase()+'</div></div></div>'+
   '<div class="prog"><i style="width:'+pct+'%"></i></div><div class="mute small">'+m+' / '+qs.length+' '+t('mastered')+' ('+pct+'%)'+(bad?' · '+t('mistakes')+': '+bad:'')+'</div>'+
   '<div class="row subj-act"><button class="primary" data-go="learn">'+t('learn')+'</button><button data-go="test">'+t('test')+'</button><button data-go="cards">'+t('cards')+'</button><button data-go="exam">'+t('exam')+'</button></div></div>'});
 v.innerHTML=h+'</div>';
 Array.prototype.forEach.call(v.querySelectorAll('.subj'),function(c){c.onclick=function(e){var b=e.target.closest('button');S.subj=c.dataset.s;S.mode=b?b.dataset.go:'learn';S.sess=null;save();render();try{window.scrollTo(0,0)}catch(x){}}});
}
function fmt(ms){var s=Math.max(0,Math.floor(ms/1000));var h=Math.floor(s/3600),m=Math.floor(s/60)%60,x=s%60;return (h?h+':'+('0'+m).slice(-2):m)+':'+('0'+x).slice(-2)}

/* ---------- learn ---------- */
function learn(v){
 var s=subj(),qs=s.questions;var m=qs.filter(function(q){return mastered(q.id)}).length;
 var h='<div class="card"><div class="row"><div><div class="stat">'+m+' / '+qs.length+'</div><div class="mute small">'+t('answered')+' · '+qs.length+' '+t('questions')+'</div></div><div class="sp"></div><button id="reset">'+t('reset')+'</button></div><div class="prog" style="margin-top:10px"><i style="width:'+(qs.length?100*m/qs.length:0)+'%"></i></div>';
 if(qs.some(function(q){return q.gen}))h+='<p class="small mute">⚠ '+t('trainWarn')+'</p>';
 h+='</div><h2 style="font-size:1.1rem">'+t('pills')+'</h2><div class="pills">';
 s.pills.forEach(function(p,i){
  h+='<details class="sec"'+(i===0?' open':'')+'><summary>'+esc(p[S.lang])+'</summary><ul>'+p.items.map(function(it){return '<li>'+esc(it[S.lang])+(it.ref?' <span class="refs"><span class="r">'+esc(it.ref)+'</span></span>':'')+'</li>'}).join('')+'</ul></details>';
 });
 h+='</div>';v.innerHTML=h;
 $('reset').onclick=function(){if(confirm(t('resetQ'))){S.prog={};save();render()}};

}

/* ---------- setup (test / exam / cards) ---------- */
function pool(){
 var qs=subj().questions.slice();
 if(S.cfg.src==='exam')qs=qs.filter(function(q){return !q.gen});
 if(S.cfg.src==='train')qs=qs.filter(function(q){return q.gen});
 if(S.cfg.onlyNew)qs=qs.filter(function(q){return !mastered(q.id)});
 if(S.mode==='exam')qs=qs.filter(function(q){return !isFlash(q)});
 if(S.mode==='cards')qs=qs.filter(function(q){return true});
 return qs;
}
function setup(v){
 S.sess=null;var n=pool().length;
 var hasGen=subj().questions.some(function(q){return q.gen});
 var h='<div class="card"><div class="row"><label>'+t('count')+' <input type="number" id="cnt" min="1" max="200" value="'+S.cfg.count+'" style="width:80px"></label>'+
 '<label>'+t('order')+' <select id="ord"><option value="random"'+(S.cfg.order==='random'?' selected':'')+'>'+t('random')+'</option><option value="seq"'+(S.cfg.order==='seq'?' selected':'')+'>'+t('seq')+'</option></select></label>'+
 '<label>'+t('source')+' <select id="src"><option value="all">'+t('all')+'</option><option value="exam"'+(S.cfg.src==='exam'?' selected':'')+'>'+t('examOnly')+'</option>'+(hasGen?'<option value="train"'+(S.cfg.src==='train'?' selected':'')+'>'+t('trainOnly')+'</option>':'')+'</select></label>'+
 (S.mode==='exam'?'<label>'+t('timeLimit')+' <input type="number" id="min" min="1" max="180" value="'+S.cfg.minutes+'" style="width:70px"></label>':'')+
 '<label class="ck"><input type="checkbox" id="onlyNew"'+(S.cfg.onlyNew?' checked':'')+'> '+t('onlyNew')+'</label></div>'+
 '<p class="mute small">'+n+' '+t('questions')+'</p>'+(hasGen?'<p class="small mute">⚠ '+t('trainWarn')+'</p>':'')+
 '<div class="row"><button class="primary" id="go"'+(n?'':' disabled')+'>'+t('start')+'</button><button id="goAll"'+(n?'':' disabled')+'>'+t('startAll')+' ('+n+')</button></div></div>';
 v.innerHTML=h;
 function rd(){S.cfg.count=Math.max(1,parseInt($('cnt').value)||20);S.cfg.order=$('ord').value;S.cfg.src=$('src').value;S.cfg.onlyNew=$('onlyNew').checked;if($('min'))S.cfg.minutes=Math.max(1,parseInt($('min').value)||30);save()}
 ['cnt','ord','src','onlyNew','min'].forEach(function(id){var e=$(id);if(e)e.onchange=function(){rd();setup(v)}});
 function startSess(all){rd();var l=pool();if(S.cfg.order==='random')l=shuffle(l);if(!all)l=l.slice(0,S.cfg.count);l=l.map(prep);if(!l.length){return}
  var mins=S.cfg.minutes;if(all&&S.mode==='exam')mins=Math.max(mins,Math.ceil(l.length*1.5));
  S.sess={t0:Date.now(),kind:S.mode,list:l,i:0,sel:[],checked:false,res:[],revealed:false,end:S.mode==='exam'?Date.now()+mins*60000:0};
  S.sess.kind==='cards'?cardView(v):quizView(v);}
 $('go').onclick=function(){startSess(false)};$('goAll').onclick=function(){startSess(true)};
}

/* ---------- question rendering ---------- */
function badges(q){
 var b='<span class="badge">'+esc(q.src)+'</span>';
 if(q.gen)b+='<span class="badge Q">'+t('training')+'</span>';
 else if(q.conf==='L')b+='<span class="badge L">'+t('lecture')+'</span>';
 else if(q.conf==='W')b+='<span class="badge W">'+t('external')+'</span>';
 else b+='<span class="badge Q">'+t('disputed')+'</span>';
 if(isFlash(q))b+='<span class="badge">'+t('flash')+'</span>';
 if(q.word)b+='<span class="badge W">✎ '+t('openQ')+'</span>';
 return b;
}
function refsHtml(q){
 var h='';
 if(q.ref&&q.ref.length)h+='<div class="refs small"><b>'+t('refs')+':</b> '+q.ref.map(function(r){return '<span class="r">'+esc(r)+'</span>'}).join('')+'</div>';
 if(q.web&&q.web.length)h+='<div class="refs small"><b>'+t('web')+':</b> '+q.web.map(function(u){var url=typeof u==='string'?u:u.url;var lab=typeof u==='string'?u.replace(/^https?:\/\//,'').split('/')[0]:u.title;return '<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(lab)+'</a>'}).join('')+'</div>';
 return h;
}
function explHtml(q){
 var h='<div class="expl'+(q.conf==='?'?' warn':'')+'">';
 if(q.ans_text)h+='<div><b>'+t('answer')+':</b> '+esc(q.ans_text)+'</div>';
 var wy=(S.lang==='pl'&&q.why_pl)?q.why_pl:q.why;if(wy)h+='<div><b>'+t('expl')+':</b> '+esc(wy)+'</div>';
 if(q.note)h+='<div style="margin-top:6px"><b>'+t('note')+':</b> '+esc(q.note)+'</div>';
 h+=refsHtml(q)+'</div>';return h;
}
function qCard(q,st,opts){
 var mu=!!(q.multi||(q.ans&&q.ans.length>1));
 var h='<div>'+badges(q)+'</div><div class="q">'+esc(q.q)+'</div>';
 if(q.code)h+='<pre><code>'+esc(q.code)+'</code></pre>';
 if(q.opts&&q.opts.length)h+=mu?'<div class="hint multi">☑ '+t('multiHint')+'</div>':'<div class="hint single">◉ '+t('singleHint')+'</div>';
 (q.opts||[]).forEach(function(o,i){
  var c='opt';var picked=st.sel.indexOf(i)>=0,right=q.ans.indexOf(i)>=0;
  if(st.reveal){if(right&&picked)c+=' ok';else if(right)c+=' miss';else if(picked)c+=' bad'}
  else if(picked)c+=' sel';
  var mark=st.reveal?(right&&picked?'✓':right?'✓':picked?'✕':''):(picked?'✓':'');
  h+='<button class="'+c+'" data-i="'+i+'" role="'+(mu?'checkbox':'radio')+'" aria-checked="'+(picked?'true':'false')+'"><span class="mk '+(q.multi?'box':'dot')+'">'+mark+'</span><span class="k">'+letter(i)+'</span><span>'+esc(o)+'</span></button>';
 });
 return h;
}

/* ---------- quiz (test / exam) ---------- */
function quizView(v){
 var s=S.sess;if(s.i>=s.list.length)return resultView(v);
 var q=s.list[s.i];var flash=isFlash(q);var exam=s.kind==='exam';
 var h='<div class="card"><div class="row small mute"><span>'+(s.i+1)+' '+t('of')+' '+s.list.length+'</span><div class="sp"></div><span class="clock" id="clock">⏱ '+fmt(Date.now()-s.t0)+'</span>'+(exam?'<span id="timer" class="left"></span>':'')+'</div><div class="prog" style="margin:6px 0"><i style="width:'+(100*s.i/s.list.length)+'%"></i></div>';
 if(flash){
  h+='<div>'+badges(q)+'</div><div class="q">'+esc(q.q)+'</div>'+(q.code?'<pre><code>'+esc(q.code)+'</code></pre>':'');
  if(!s.revealed)h+='<button class="primary" id="show">'+t('show')+'</button>';
  else h+=explHtml(q)+'<div class="row" style="margin-top:12px"><button id="knew" class="primary">'+t('knew')+'</button><button id="didnt">'+t('didnt')+'</button></div>';
 }else if(q.word){
  h+='<div>'+badges(q)+'</div><div class="q">'+esc(q.q)+'</div><div class="hint single">✎ '+t('wordHint')+'</div>';
  h+='<input type="text" id="wd" class="wd'+(s.checked&&!exam?(s.peeked?'':s.lastOk?' ok':' bad'):'')+'" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+esc(t('wordPh'))+'" value="'+esc(s.typed||'')+'"'+(s.checked&&!exam?' disabled':'')+'>';
  h+='<div class="row" style="margin-top:12px">';
  if(!s.checked)h+='<button class="primary" id="chkw">'+(exam?t('next'):t('check'))+'</button>'+(exam?'':'<button id="peekw" class="ghost">👁 '+t('peek')+'</button>');
  else h+='<span class="res '+(s.peeked?'peek':s.lastOk?'ok':'bad')+'"><b>'+(s.peeked?t('peeked'):s.lastOk?t('correct'):t('wrong'))+'</b></span><div class="sp"></div><button class="primary" id="nxw">'+t('next')+'</button>';
  h+='</div>';
  if(s.checked&&!exam)h+=explHtml(q);
 }else{
  h+=qCard(q,{sel:s.sel,reveal:s.checked&&!exam});
  h+='<div class="row" style="margin-top:12px">';
  if(!s.checked)h+='<button class="primary" id="chk"'+(s.sel.length?'':' disabled')+'>'+(exam?t('next'):t('check'))+'</button>'+(exam?'':'<button id="peek" class="ghost">👁 '+t('peek')+'</button>');
  else{var ok=sameSet(s.sel,q.ans);h+='<span class="res '+(s.peeked?'peek':ok?'ok':'bad')+'"><b>'+(s.peeked?t('peeked'):ok?t('correct'):t('wrong'))+'</b></span><div class="sp"></div><button class="primary" id="nx">'+t('next')+'</button>'}
  h+='</div>';
  if(s.checked&&!exam)h+=explHtml(q);
 }
 h+='</div>';v.innerHTML=h;
 tick(v);
 if(flash){
  if($('show'))$('show').onclick=function(){s.revealed=true;quizView(v)};
  if($('knew'))$('knew').onclick=function(){advance(v,true)};
  if($('didnt'))$('didnt').onclick=function(){advance(v,false)};
  return;
 }
 if(q.word){
  var inp=$('wd');
  function nxt(){s.i++;s.typed='';s.checked=false;s.peeked=false;quizView(v)}
  function chk(){s.typed=inp.value;var ok=wordOk(q,s.typed);mark(q.id,ok);s.res.push({q:q,ok:ok,sel:[],typed:s.typed});if(exam){nxt()}else{s.checked=true;s.lastOk=ok;quizView(v)}}
  if(!inp.disabled){try{inp.focus()}catch(e){}inp.oninput=function(){s.typed=inp.value};inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();chk()}}}
  if($('chkw'))$('chkw').onclick=chk;
  if($('peekw'))$('peekw').onclick=function(){s.checked=true;s.peeked=true;s.lastOk=false;mark(q.id,false);s.res.push({q:q,ok:false,sel:[],typed:'',peek:true});quizView(v)};
  if($('nxw'))$('nxw').onclick=nxt;
  return;
 }
 Array.prototype.forEach.call(v.querySelectorAll('.opt'),function(b){b.onclick=function(){
  if(s.checked&&!exam)return;var i=+b.dataset.i;
  if(q.multi||q.ans.length>1){var k=s.sel.indexOf(i);if(k>=0)s.sel.splice(k,1);else s.sel.push(i)}else s.sel=[i];
  quizView(v)}});
 if($('chk'))$('chk').onclick=function(){var ok=sameSet(s.sel,q.ans);if(exam){advance(v,ok)}else{s.checked=true;s.lastOk=ok;mark(q.id,ok);s.res.push({q:q,ok:ok,sel:s.sel.slice()});quizView(v)}};
 if($('peek'))$('peek').onclick=function(){s.checked=true;s.peeked=true;s.sel=[];mark(q.id,false);s.res.push({q:q,ok:false,sel:[],peek:true});quizView(v)};
 if($('nx'))$('nx').onclick=function(){s.i++;s.sel=[];s.checked=false;s.peeked=false;s.revealed=false;quizView(v)};
}
function advance(v,ok){var s=S.sess,q=s.list[s.i];
 if(isFlash(q)||s.kind==='exam'){mark(q.id,ok);s.res.push({q:q,ok:ok,sel:s.sel.slice()})}
 s.i++;s.sel=[];s.checked=false;s.revealed=false;quizView(v)}
var timerH=null;
function tick(v){clearInterval(timerH);var s=S.sess;function u(){var c=$('clock');if(!c){clearInterval(timerH);return}c.textContent='⏱ '+fmt(Date.now()-s.t0);var e=$('timer');if(!e||!s.end)return;var l=Math.max(0,s.end-Date.now());e.textContent=t('left')+': '+Math.floor(l/60000)+':'+('0'+Math.floor(l/1000)%60).slice(-2);if(l<=0){clearInterval(timerH);finishExam(v)}}u();timerH=setInterval(u,1000)}
function finishExam(v){var s=S.sess;for(var k=s.i;k<s.list.length;k++){var q=s.list[k];mark(q.id,false);s.res.push({q:q,ok:false,sel:k===s.i?s.sel.slice():[]})}s.i=s.list.length;resultView(v)}
function resultView(v){
 clearInterval(timerH);var s=S.sess;if(!s.t1)s.t1=Date.now();var ok=s.res.filter(function(r){return r.ok}).length;var tot=s.list.length;var el=s.t1-s.t0;
 var h='<div class="card"><div class="stat">'+t('score')+': '+ok+' / '+tot+' ('+Math.round(100*ok/Math.max(1,tot))+'%)</div><div class="mute">⏱ '+t('time')+': <b>'+fmt(el)+'</b> · '+fmt(el/Math.max(1,tot))+' '+t('avgTime')+'</div><div class="row" style="margin-top:10px"><button class="primary" id="again">'+t('again')+'</button></div></div>';
 var bad=s.res.filter(function(r){return !r.ok||s.kind!=='exam'});if(bad.length)h+='<h2 style="font-size:1.1rem">'+t('review')+'</h2>';
 s.res.forEach(function(r,i){if(r.ok&&s.kind==='exam')return;
  h+='<div class="card">'+(isFlash(r.q)?'<div>'+badges(r.q)+'</div><div class="q">'+esc(r.q.q)+'</div>':qCard(r.q,{sel:r.sel,reveal:true}))+(r.q.word?'<div class="small" style="margin:6px 0">'+t('yourAns')+': <b>'+esc(r.typed||'—')+'</b></div>':'')+'<div class="res '+(r.ok?'ok':r.peek?'peek':'bad')+'"><b>'+(r.ok?t('correct'):r.peek?t('peek'):t('wrong'))+'</b></div>'+explHtml(r.q)+'</div>'});
 v.innerHTML=h;$('again').onclick=function(){setup(v)};render0();
}
function render0(){$('tabs').querySelector('.on')&&0}

/* ---------- flashcards ---------- */
function cardView(v){
 var s=S.sess;if(s.i>=s.list.length){s.res=s.res||[];return resultCards(v)}
 var q=s.list[s.i];
 var ans=isFlash(q)?'':q.ans.map(function(i){return letter(i)+'. '+q.opts[i]}).join('\n');
 var h='<div class="card"><div class="row small mute"><span>'+(s.i+1)+' '+t('of')+' '+s.list.length+'</span><div class="sp"></div><span class="clock" id="clock">⏱ '+fmt(Date.now()-s.t0)+'</span></div><div class="prog" style="margin:6px 0 14px"><i style="width:'+(100*s.i/s.list.length)+'%"></i></div>';
 h+='<div class="fc'+(s.revealed?' flipped':'')+'" id="flip" tabindex="0" role="button" aria-label="'+esc(t('flip'))+'"><div class="fc-in">'+
  '<div class="fc-f"><div class="fc-tag">'+t('question')+'</div><div>'+badges(q)+'</div><div class="q">'+esc(q.q)+'</div>'+(q.code?'<pre><code>'+esc(q.code)+'</code></pre>':'')+'<div class="fc-hint">↻ '+t('flip')+'</div></div>'+
  '<div class="fc-b"><div class="fc-tag">'+t('answerLbl')+'</div><div class="small mute" style="margin-bottom:8px">'+esc(q.q)+'</div>'+(ans?'<div class="res ok" style="white-space:pre-wrap"><b>'+esc(ans)+'</b></div>':'')+explHtml(q)+'<div class="fc-hint">↻ '+t('flipBack')+'</div></div>'+
  '</div></div>';
 h+='<div class="row fc-act" style="margin-top:14px"><button id="knew" class="primary"'+(s.revealed?'':' disabled')+'>'+t('knew')+'</button><button id="didnt"'+(s.revealed?'':' disabled')+'>'+t('didnt')+'</button></div>';
 h+='</div>';v.innerHTML=h;
 tick(v);
 var fc=$('flip');
 function flip(){s.revealed=!s.revealed;fc.classList.toggle('flipped',s.revealed);$('knew').disabled=$('didnt').disabled=!s.revealed}
 fc.onclick=function(e){if(e.target.tagName==='A')return;flip()};
 fc.onkeydown=function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();flip()}};
 function nx(ok){mark(q.id,ok);s.res.push({q:q,ok:ok});s.i++;s.revealed=false;cardView(v)}
 $('knew').onclick=function(){nx(true)};$('didnt').onclick=function(){nx(false)};
}
function resultCards(v){clearInterval(timerH);var s=S.sess;if(!s.t1)s.t1=Date.now();var ok=s.res.filter(function(r){return r.ok}).length;
 v.innerHTML='<div class="card"><div class="stat">'+t('score')+': '+ok+' / '+s.list.length+'</div><div class="mute">⏱ '+t('time')+': <b>'+fmt(s.t1-s.t0)+'</b></div><div class="row" style="margin-top:10px"><button class="primary" id="again">'+t('again')+'</button></div></div>';$('again').onclick=function(){setup(v)}}

/* ---------- mistakes ---------- */
function mistakesView(v){
 var l=mistakeList();
 if(!l.length){v.innerHTML='<div class="card">'+t('mistakesEmpty')+'</div>';return}
 var h='<div class="card"><button class="primary" id="go">'+t('start')+' ('+l.length+')</button></div>';
 l.forEach(function(q){h+='<div class="card">'+(isFlash(q)?'<div>'+badges(q)+'</div><div class="q">'+esc(q.q)+'</div>':qCard(q,{sel:q.ans,reveal:true}))+explHtml(q)+'</div>'});
 v.innerHTML=h;
 $('go').onclick=function(){S.sess={kind:'test',list:shuffle(l).map(prep),i:0,sel:[],checked:false,res:[],revealed:false,end:0};quizView(v)};
}

/* ---------- search ---------- */
function hl(text,re){return re?esc(text).replace(re,function(m){return '<mark class="hl">'+m+'</mark>'}):esc(text)}
function searchView(v){
 v.innerHTML='<div class="card"><input type="search" id="qs" placeholder="'+esc(t('searchPh'))+'" style="width:100%"></div><div id="res"></div>';
 var inp=$('qs');inp.focus();
 function run(){
  var q=inp.value.trim();var out=$('res');if(q.length<2){out.innerHTML='';return}
  var re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/&/g,'&amp;').replace(/</g,'&lt;'),'gi');
  var low=q.toLowerCase();var h='';var n=0;
  subj().pills.forEach(function(p){p.items.forEach(function(it){
   if((it.pl+' '+it.uk).toLowerCase().indexOf(low)>=0){n++;h+='<div class="card"><div class="small mute">'+t('pills')+' · '+esc(p[S.lang])+'</div>'+hl(it[S.lang],re)+(it.ref?' <span class="refs"><span class="r">'+esc(it.ref)+'</span></span>':'')+'</div>'}})});
  subj().questions.forEach(function(x){
   var hay=(x.q+' '+(x.opts||[]).join(' ')+' '+(x.why||'')+' '+(x.note||'')+' '+(x.code||'')+' '+(x.ans_text||'')).toLowerCase();
   if(hay.indexOf(low)>=0){n++;h+='<div class="card">'+badges(x)+'<div class="q">'+hl(x.q,re)+'</div>'+(x.code?'<pre><code>'+hl(x.code,re)+'</code></pre>':'')+(isFlash(x)?'':x.opts.map(function(o,i){return '<div class="small'+(x.ans.indexOf(i)>=0?' res ok':'')+'">'+letter(i)+'. '+hl(o,re)+'</div>'}).join(''))+explHtml(x)+'</div>'}});
  out.innerHTML=n?h:'<div class="card mute">'+t('noRes')+'</div>';
 }
 var tm;inp.oninput=function(){clearTimeout(tm);tm=setTimeout(run,150)};
}

/* ---------- events ---------- */
function init(){
 load();
 $('subject').onchange=function(e){S.subj=e.target.value;S.sess=null;if(S.mode==='home')S.mode='learn';save();render()};
 function rerender(){if(S.sess&&S.sess.kind===S.mode&&S.sess.i<S.sess.list.length){shell();var v=$('view');(S.mode==='cards'?cardView:quizView)(v)}else render()}
 $('lang').onclick=function(){S.lang=S.lang==='pl'?'uk':'pl';save();rerender()};
 $('theme').onclick=function(){S.theme=S.theme==='dark'?'light':'dark';save();rerender()};
 $('tabs').onclick=function(e){var b=e.target.closest('button');if(!b)return;S.mode=b.dataset.m;S.sess=null;clearInterval(timerH);save();render()};
 S.mode='home';S.sess=null;
 $('title').style.cursor='pointer';$('title').onclick=$('logo').onclick=function(){S.mode='home';S.sess=null;clearInterval(timerH);render()};
 render();
}
init();
})();
