'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const nav = $('#nav'), menu = $('.toggle');
const viewer = $('#viewer'), film = $('#film'), illustration = $('#illustration');
const audio = $('#audio'), listen = $('#listen');
let lang = 'en';
try { if (localStorage.getItem('roborchestra.language') === 'zh') lang = 'zh' } catch {}
const t = (en,zh) => lang === 'zh' ? zh : en;

// Mount the concert in this document. Keep the research page light until the
// player is nearby, and isolate its styles, control IDs and keyboard shortcuts.
const host=$('#player'), stageBox=$('#concert'), demo=$('#demo');
const siteBase=document.currentScript?.dataset.site||'';
const pieces=new Set(['danube','radetzky','joy','world','canon','moonlight','greensleeves']);
let concert, pendingCue, loading=false;
function loadConcert(){
  if(concert||loading)return;
  loading=true;
  const status=$('#concert [role=status]'), failure=$('#concert-error');
  failure.hidden=true;
  status.hidden=false;
  const script=document.createElement('script');
  script.src=siteBase+'assets/concert.js';
  function failed(){
    loading=false;
    script.remove();
    host.hidden=true;
    status.hidden=true;
    failure.hidden=false;
    failure.querySelector('a').href=siteBase+'concert.html';
  }
  script.onerror=failed;
  script.onload=()=>{
    try{
      host.hidden=false;
      concert=script.mount({
        root:host.shadowRoot||host.attachShadow({mode:'open'}),
        base:siteBase, lang, initial:pendingCue,
        onPlay(){audio.pause();film.pause()},
        onPiece(key){history.replaceState(history.state,'','#'+key)},
        onFocus(){
          if(host.getBoundingClientRect().top<0)stageBox.scrollIntoView({block:'start'});
        }
      });
      loading=false;
      pendingCue=null;
      status.hidden=true;
      stageBox.classList.add('loaded');
      script.remove();
    }catch(error){console.error(error);failed()}
  };
  document.head.append(script);
}
function cue(piece,seat){
  audio.pause();
  if(concert)concert.cue(piece,seat);
  else {pendingCue={piece,seat};loadConcert()}
}
// The player resolves old bookmarks against the recordings in this build.
function followConcertLink(){
  const key=location.hash.slice(1);
  if(pieces.has(key)){
    cue(key);
    demo.scrollIntoView({block:'start'});
  }else if(key==='demo')loadConcert();
}
addEventListener('hashchange',followConcertLink);
$('#open-part').onclick=()=>cue('danube',part);
$('#retry').onclick=loadConcert;
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){
      observer.disconnect();
      loadConcert();
    }
  },{rootMargin:'80px 0px'});
  observer.observe(stageBox);
}else loadConcert();

// Cue each isolated recording just before its first attack on the 44 s concert clock.
const instruments = {
  violin: [2.1,
    'The left hand sets the vibrating length of the string. The bow must keep moving under pressure for the note to continue.',
    '左手按弦，决定琴弦的有效振动长度。右手运弓时需要保持弓弦之间的接触力，才能让声音延续。',
    '8.05 m of bow travel across 48 notes', '48 个音符，累计运弓 8.05 米'],
  piano: [2.1,
    'A note sounds when a fingertip pushes a key past its threshold. The key must rise again before the robot can repeat the note.',
    '指尖将琴键压过触发阈值时，音符响起。要重复弹奏同一个音，必须先让琴键回弹复位。',
    '84 left-hand and 86 right-hand presses', '左手触键 84 次，右手触键 86 次'],
  harp: [4.1,
    'The finger loads a string, pulls it aside and lets go. The release triggers a note. Touching the string alone leaves it silent.',
    '手指先压住琴弦，拉向一侧，再松开。只有释放琴弦时才会触发声音，简单触碰不会发声。',
    '32 strings · 58 plucks in this arrangement', '32 根琴弦，本曲记录了 58 次拨弦'],
  flute: [4.5,
    'The hands balance the flute while the fingers press a precise combination of keys. An extra key can invalidate the note.',
    '双手托稳长笛，同时手指按下正确的按键组合。误按额外的键，可能会让这个音符失效。',
    'Six simulated keys on a 420 g flute', '长笛重 420 克，模型含六个按键'],
  trombone: [3.7,
    'The right hand slides the outer tube to change pitch. The observer checks the slide position at the start of each note.',
    '右手移动外滑管来改变音高。系统在每个音符开始时检查滑管是否到达目标位置。',
    '3.07 m of slide travel across 23 notes', '23 个音符，滑管累计移动 3.07 米'],
  timpani: [3.7,
    'Each mallet can slip inside the hand. A learned grip policy uses contact feedback to adjust the fingers between strikes.',
    '鼓槌可能在手中滑动。机器人用学习得到的抓握策略，根据接触反馈在两次击打之间调整手指。',
    'Four kettles · Six verified strikes', '四面定音鼓，六次经过验证的击打']
};
let part='violin';
function playbackLabel() {
  const on = !audio.paused;
  listen.classList.toggle('playing',on);
  listen.querySelector('use').setAttribute('href',on?'#pause':'#play');
  listen.querySelector('span').textContent = on ? t('Pause','暂停') : t('Listen solo','单听声部');
}
function renderPart() {
  const [,en,zh,detail,detailZh] = instruments[part];
  const name = $('#parts [aria-pressed=true]').textContent;
  $('#instrument').textContent=name;
  $('#mechanism').textContent=t(en,zh);
  $('#reading').textContent=t(detail,detailZh);
  $('#still').alt=t('Robot musician · ','机器人乐手 · ')+name;
  $('#still').src='assets/'+part+'.webp';
  playbackLabel();
}
function choose(button) {
  for(const other of button.parentElement.children)
    other.setAttribute('aria-pressed', String(other === button));
}
for(const button of $$('#parts button')) button.onclick=()=>{
  if(part===button.dataset.id)return;
  audio.pause();
  $('#audio-error').hidden=true;
  part=button.dataset.id;
  choose(button);
  renderPart();
};
listen.onclick=async()=>{
  if(!audio.paused){audio.pause();return}
  concert?.pause();
  $('#audio-error').hidden=true;
  const key=part;
  if(audio.dataset.part!==part || audio.error || audio.ended){
    audio.src=siteBase+'data/danube-'+part+'.mp3';
    audio.dataset.part=part;
    audio.currentTime=instruments[part][0];
  }
  try{ await audio.play() }
  catch(error){if(key===part && error.name!=='AbortError')$('#audio-error').hidden=false}
};
audio.onplay=audio.onpause=audio.onended=playbackLabel;
for(const button of $$('#studies button')) button.onclick=()=>{
  choose(button);
  for(const el of $$('.study'))el.hidden=el.id!==button.dataset.study;
};

function changeLanguage(next){
  lang=next;
  concert?.setLanguage(lang);
  document.documentElement.lang=t('en','zh-CN');
  for(const button of $$('[data-lang]'))button.setAttribute('aria-pressed',String(button.dataset.lang===lang));
  for(const key of ['','-label','-alt','-title']){
    const attr={'':'','-label':'aria-label','-alt':'alt','-title':'data-title'}[key];
    for(const el of $$('[data-zh'+key+']')){
      if(!el.hasAttribute('data-en'+key))el.setAttribute('data-en'+key,attr?el.getAttribute(attr):el.innerHTML);
      const value=el.getAttribute('data-'+lang+key);
      if(attr)el.setAttribute(attr,value);
      else el.innerHTML=value;
    }
  }
  renderPart();
}
for(const button of $$('[data-lang]'))button.onclick=()=>{
  changeLanguage(button.dataset.lang);
  try{localStorage.setItem('roborchestra.language',lang)}catch{}
};
changeLanguage(lang);
followConcertLink();

function toggleNav(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
menu.onclick=()=>toggleNav(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggleNav(false);menu.focus()}
});
const links=$$('nav a');
const sections=links.map(link=>$(link.hash));
function currentSection(){
  const bottom=innerHeight+scrollY>=document.documentElement.scrollHeight-3;
  const current=bottom?sections.at(-1):sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.3+40).at(-1)||sections[0];
  if(nav.querySelector('[aria-current]')?.hash==='#'+current.id)return;
  for(const link of links){
    if(link.hash==='#'+current.id)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll',currentSection,{passive:true});
addEventListener('resize',currentSection);
currentSection();

function show(panel,title){
  audio.pause();
  for(const el of [film,illustration,$('#licenses')])el.hidden=el!==panel;
  $('#viewer-title').textContent=title;
  viewer.showModal();
  viewer.scrollTop=0;
}
for(const link of $$('.film-link'))link.onclick=e=>{
  e.preventDefault();
  concert?.pause();
  if(!film.src) film.src=link.href;
  show(film,t('The Blue Danube','蓝色多瑙河'));
  film.play().catch(()=>{ /* Native controls allow manual playback. */ });
};
for(const link of $$('.zoom'))link.onclick=e=>{
  e.preventDefault();
  const img=illustration.querySelector('img');
  img.src=link.href;
  img.alt=link.querySelector('img')?.alt||link.dataset.title;
  illustration.querySelector('button').setAttribute('aria-pressed','false');
  show(illustration,link.dataset.title);
  illustration.scrollTo(0,0);
};
illustration.querySelector('button').onclick=event=>{
  const btn=event.currentTarget, box=btn.getBoundingClientRect();
  const x=event.detail?(event.clientX-box.left)/box.width:.5;
  const y=event.detail?(event.clientY-box.top)/box.height:.5;
  const zoom=btn.getAttribute('aria-pressed')==='false';
  btn.setAttribute('aria-pressed',String(zoom));
  illustration.scrollTo(zoom?btn.clientWidth*x-illustration.clientWidth/2:0,
                        zoom?btn.clientHeight*y-illustration.clientHeight/2:0);
};
$('#credits').onclick=()=>show($('#licenses'),$('#credits').textContent);
viewer.addEventListener('close',()=>film.pause());
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
addEventListener('pagehide',()=>{film.pause();audio.pause();concert?.pause()});

let copyTimer;
$('#copy').onclick=async()=>{
  const text=$('#bib').textContent, label=$('#copy span');
  let copied=false;
  try{await navigator.clipboard.writeText(text);copied=true}
  catch{
    const selection=getSelection();
    selection.selectAllChildren($('#bib'));
    try{copied=document.execCommand('copy')}catch{}
    if(copied)selection.removeAllRanges();
  }
  label.textContent=copied?t('Copied','已复制'):t('Text selected','已选中文本');
  clearTimeout(copyTimer);
  copyTimer=setTimeout(()=>{label.textContent=t('Copy BibTeX','复制 BibTeX')},1800);
};
