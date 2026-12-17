document.currentScript.mount = function(project){
'use strict';
project.root.innerHTML="<style>.concert-body{\n  color-scheme:dark;\n  --ink:#e8edf6;--sub:#9baec5;--dim:#8295ad;--gold:#f1ce93;--fine:#829bb22e;\n  --deep:#08111e;--navy:#0d192a;--slab:#101e30;\n  --serif:\"Iowan Old Style\",\"Baskerville\",\"Times New Roman\",\"Songti SC\",\"Noto Serif CJK SC\",serif;\n  --ui:-apple-system,BlinkMacSystemFont,\"PingFang SC\",\"Microsoft YaHei\",\"Noto Sans CJK SC\",sans-serif;\n  --mono:\"SFMono-Regular\",Consolas,\"Liberation Mono\",monospace;\n  --corners:16px;--gap:16px;\n}\n*{box-sizing:border-box}\n.concert-body{margin:0;background:#07101c;color:var(--ink);font:14px/1.5 var(--ui);-webkit-font-smoothing:antialiased}\n.concert-body::before{content:\"\";position:fixed;inset:0;z-index:-1;background:radial-gradient(ellipse at 26% 0,#14283988,transparent 75%);pointer-events:none}\nmain{max-width:1550px;margin:0 auto;padding:0 clamp(28px,4.5cqw,82px) 32px}\nh1,h2,h3,p{margin:0}button,select,input{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}\nbutton{display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;white-space:nowrap;background:none;color:var(--sub);border:0;padding:0;transition:color .14s,background .14s,border-color .14s}\nbutton:hover{color:#fff}button[aria-pressed=true]{color:var(--gold)}\nbutton:focus-visible,a:focus-visible,select:focus-visible,canvas:focus-visible,input:focus-visible{outline:2px solid #9ad4ff;outline-offset:-2px;border-radius:5px}\n[hidden]{display:none!important}\nbutton:disabled{opacity:.45;cursor:default}\ni{display:inline-flex;align-items:center;justify-content:center;flex:none;pointer-events:none}\ni svg{width:18px;height:18px;display:block}\n.icon{width:34px;height:36px;border-radius:8px;flex:none}\n.icon:hover,.zoom button:hover{background:#97bcdf17}\n.mast,.title-row,.options,.brand,.work h1,.work p,.panel-head,.panel-head h2,.transport,.transport-buttons,.sound,.timeline,.stage-foot,.notation,.guide,#list-mode,.speed{display:flex;align-items:center}\n.mast,.title-row,.panel-head,.stage-foot{justify-content:space-between}\n.mast{height:70px;border-bottom:1px solid var(--fine)}\n.brand{text-decoration:none;font:500 27px/1 var(--serif);letter-spacing:-.7px;gap:11px;color:#f5f1eb}\n.brand svg{width:35px;height:35px;color:var(--gold)}\n.options{gap:24px;font-size:13px}\n#book{height:40px;color:#c6d2e2}\n#book:hover{color:var(--gold)}\n#book::after{content:\"\";height:16px;width:1px;background:var(--fine);margin-left:16px}\n.title-row{padding:26px 0 24px;gap:16px}\n.work h1{font:600 clamp(29px,2.65cqw,40px)/1.16 var(--serif);gap:20px;letter-spacing:2px}\n\n.work p{margin-top:10px;gap:12px;font-size:13px;letter-spacing:.4px;color:var(--sub)}\n.guide span{width:3px;height:3px;background:#657995;border-radius:50%}\n.work p b{font-weight:400;letter-spacing:.6px;margin-left:3px}\n.switch,.angles{display:flex;gap:2px;border:1px solid var(--fine);border-radius:11px;background:#0c1726;padding:4px}\n.switch button,.angles button{border-radius:7px;font-size:13px;font-weight:500;min-height:33px;padding:0 17px}\n.switch button[aria-pressed=true],.angles button[aria-pressed=true]{background:#28394e;color:#f1f6ff;box-shadow:inset 0 0 0 1px #bdd3f021,0 2px 4px #0002}\n.switch button:hover,.angles button:hover,#groups button:hover{background:#d4e7ff0d}\n.desk{display:grid;grid-template-columns:minmax(0,1fr) clamp(330px,28cqw,408px);grid-template-areas:\"view list\" \"player player\";gap:var(--gap);--height:clamp(490px,42cqw,730px)}\n.viewer,.seats,.transport{min-width:0;border-radius:var(--corners);background:var(--navy);border:1px solid var(--fine);overflow:hidden}\n.viewer{grid-area:view;display:flex;flex-direction:column}\n.stage{position:relative;isolation:isolate;flex:auto;min-height:0;overflow:hidden;background:radial-gradient(ellipse at 54% 45%,#294a6c 0%,#163352 32%,#0e223d 66%,#0a182b 97%)}\n.stage:before,.stage:after,.current,#robot{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.stage:before{content:\"\";background:conic-gradient(from 130deg at 41% -30%,transparent,#c2e3ff0b 29deg,transparent 40deg,#9bcaff0b 52deg,#a1c7e116 60deg,transparent 77deg),radial-gradient(ellipse at 42% 0,#709abd29,transparent 57%)}\n.stage:after{content:\"\";background:linear-gradient(0deg,#07111ff5 0%,#081422a3 9%,transparent 24%);z-index:1}\n#robot{touch-action:none;pointer-events:auto;cursor:grab;display:block}\n#robot:active{cursor:grabbing}\n.caption{position:absolute;top:24px;left:28px;pointer-events:none;text-shadow:0 2px 8px #06182d}\n#part-tag,.eyebrow{color:var(--gold);font:500 11px/1.3 var(--ui);letter-spacing:2.2px;text-transform:uppercase;display:flex;align-items:center;gap:10px}\n#part-tag:before{content:\"\";background:currentColor;width:22px;height:1px}\n#part{margin-top:7px;font:600 23px/1.3 var(--serif);letter-spacing:1.5px}\n.zoom,.angles,#solo{border:1px solid #a7c7e842;background:#091626c9;backdrop-filter:blur(12px);border-radius:10px}\n.zoom{position:absolute;top:22px;right:22px;padding:2px;display:grid}\n.zoom button{height:35px;width:35px;border-radius:7px;color:#cfdded}\n.zoom button:last-child{border-top:1px solid var(--fine);border-radius:0 0 7px 7px}\n#wait{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:13px;letter-spacing:2px;color:#cbdced;text-align:center}\n#wait.progress{top:16px;left:auto;right:66px;transform:none;padding:4px 9px;border-radius:14px;background:#071526d9;font-variant-numeric:tabular-nums;letter-spacing:0;pointer-events:none}\n#retry-stage{display:block;margin:8px auto 0;padding:5px 12px;border-radius:8px;color:var(--gold);background:#08111ed9;border:1px solid var(--fine)}\n.stage-foot{position:absolute;bottom:19px;left:24px;right:24px;z-index:2;pointer-events:none;gap:8px}\n.stage-foot>*{pointer-events:auto}\n#solo{height:38px;padding:0 14px;font-size:13px;letter-spacing:.4px;color:#e3ebf5}\n#solo i{color:var(--gold)}\n#solo:hover{border-color:var(--gold)}\n#solo[aria-pressed=true]{color:#132238;background:var(--gold);border-color:var(--gold)}\n#solo[aria-pressed=true] i{color:inherit}\n.angles{padding:3px}\n.angles button{font-size:12px;padding:0 14px;min-height:30px;color:#d0dfef}\n#wideHint{color:#c4d4e8;font-size:12px}\n.notation{height:83px;flex:none;gap:18px;padding:0 24px;border-top:1px solid var(--fine);background:#0b1727}\n.now{width:75px;flex:none}\n.now span{display:block;font-size:11px;letter-spacing:1px;color:var(--sub)}\n.now strong{display:block;margin-top:3px;font:500 15px/1.4 var(--ui);color:var(--gold);letter-spacing:.4px;overflow-wrap:anywhere}\n.now strong.chord{font:500 12px/1.2 var(--mono);letter-spacing:0}\n.scrub{position:relative;flex:1;min-width:0;height:48px}\n.scrub canvas,.scrub input{position:absolute;width:100%;height:100%;inset:0}\n.scrub input{opacity:0;cursor:pointer;margin:0;padding:0;touch-action:pan-y}\n.scrub:focus-within{outline:1px solid #92b5e7;outline-offset:2px}\n#enter{font-size:12px;gap:6px;height:38px}\n#enter i svg,.guide i svg{width:16px;height:16px}\n#enter:hover{color:var(--gold)}\n.seats{grid-area:list;display:flex;flex-direction:column;height:var(--height)}\n.panel-head{padding:19px 20px 14px;gap:12px}\n.panel-head h2{font-size:17px;font-weight:550;letter-spacing:.6px;gap:10px}\n.panel-head h2 span{font:12px var(--mono);background:#1c3045;border-radius:6px;color:#c7d5e5;padding:3px 7px;letter-spacing:0}\n#list-mode{gap:6px;color:var(--gold);font-size:12px}\n#groups{display:flex;margin:0 18px 9px;gap:2px;justify-content:space-between;border-bottom:1px solid var(--fine)}\n#groups button{position:relative;font-size:12px;letter-spacing:.2px;padding:3px 5px 10px;color:#a9b9cc}\n#groups button[aria-pressed=true]{color:var(--gold)}\n#groups button[aria-pressed=true]::after{position:absolute;bottom:-1px;left:4px;right:4px;background:var(--gold);height:2px;content:\"\";border-radius:2px}\n#parts{flex:1;overflow:auto;scrollbar-width:thin;scrollbar-color:#344861 transparent;overscroll-behavior:contain;padding:0 10px}\n.row{display:flex;align-items:stretch;position:relative;overflow:hidden;border:1px solid transparent;min-height:44px;border-radius:9px;margin:1px 0}\n.row:hover{background:#c4e1fb0a}\n.row.active{background:linear-gradient(108deg,#e3bd7d20,#e7c9920b);border-color:#efcb9038}\n.choose{display:flex;flex:1;min-width:0;align-items:center;gap:12px;color:#d5dfeb;justify-content:flex-start;padding:0 9px}\n.seatno{font:11px var(--mono);color:var(--dim);text-align:center;min-width:18px}\n.seatname{white-space:nowrap;width:81px;font-size:14px;letter-spacing:.3px;text-align:left}\n.row.active .seatno,.row.active .seatname,.row.active .listen{color:var(--gold)}\n.mini{position:relative;flex:1;min-width:0;height:24px;color:#617d9e}\n.mini svg{width:100%;height:100%;display:block;position:absolute;inset:0;overflow:visible}\n.row.active .mini{color:#e4be83}\n.mini:after{content:\"\";background:#f3f8ff;position:absolute;left:var(--playhead,0);top:0;bottom:0;opacity:var(--running,0);width:1px}\n.row.sounding .mini{color:#91ccff}\n.row.sounding.active .mini{color:#ffdc9d}\n.listen{flex:none;width:40px;color:#92a6bf}\n.listen:hover{color:var(--gold);background:#f6d39810}\n.listen i svg{width:17px;height:17px}\n.listen[aria-pressed=true]{color:var(--gold);background:#ffda9419}\n.guide{justify-content:center;gap:6px;font-size:11.5px;color:#93a9c1;padding:13px 4px;border-top:1px solid var(--fine)}\n.guide span{margin:0 6px}\n.transport{grid-area:player;gap:32px;padding:18px 26px;background:linear-gradient(112deg,#14233a 0%,#101d30 65%,#142237 100%)}\n.transport-buttons{gap:13px}\n#play{width:54px;height:54px;border-radius:50%;background:linear-gradient(145deg,#ffe9bd,#f0c486);color:var(--deep);box-shadow:0 3px 22px #e2b67d1c}\n#play:hover{filter:brightness(1.08)}\n#play i svg{width:23px;height:23px}\n.timeline{flex:1;gap:14px;min-width:0}\n.timeline time{font:13px var(--mono);color:#abbdd4}\n#elapsed{color:#f0f3f9}\n#wave{height:43px}\n.sound{gap:9px}\n.speed{position:relative;gap:5px;padding:8px 6px;color:#d3dfeb;font-size:14px;font-variant-numeric:tabular-nums}\n.speed i svg{width:13px;height:13px}\n.speed select{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer}\n.speed:focus-within{outline:1px solid #9ad4ff;border-radius:6px}\n#volume{appearance:none;cursor:pointer;width:88px;height:4px;margin:0 3px 0 0;background:linear-gradient(90deg,#dce7f3 var(--vol,85%),#41536c var(--vol,85%));border-radius:10px}\n#volume::-webkit-slider-thumb{appearance:none;background:#fff;width:11px;height:11px;border-radius:50%}\n#volume::-moz-range-thumb{background:#fff;width:11px;height:11px;border-radius:50%;border:0}\n#error{color:#ffc384;margin:12px 0}\ndialog{width:min(520px,91%);max-height:85%;overflow:auto;background:#102035;color:var(--ink);border-radius:20px;border:1px solid #afcbe03b;padding:36px;box-shadow:0 18px 70px #0008}\ndialog::backdrop{background:#010813b8;backdrop-filter:blur(5px)}\ndialog form{position:absolute;top:18px;right:18px}\ndialog h2{font:600 28px/1.4 var(--serif);margin:10px 0}\ndialog h3{font-size:15px;margin-top:24px}\ndialog p{line-height:1.85;margin-top:8px;color:#c3cfdf}\ndialog .credits{font-size:12px;color:var(--sub)}\ndialog a{color:var(--gold)}\n\n#floor{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n#tip{position:absolute;z-index:3;transform:translateX(-50%);padding:4px 10px;color:#ffe3b4;background:#05101ee8;border:1px solid #e5c2956b;border-radius:6px;font-size:12px;pointer-events:none;white-space:nowrap}\n/* The repertoire and the active work share a single heading line. */\n.languages,.work-selector{display:flex;align-items:center}\n.languages{gap:1px;padding:3px;background:#0b1829;border:1px solid var(--fine);border-radius:9px}\n.languages button{padding:0 10px;height:25px;font-size:12px;line-height:1.25;border-radius:6px;font-weight:550}\n.languages button[aria-pressed=true]{background:#293a50;color:#f0f4fc}\n.languages button:lang(zh){letter-spacing:.04em}\n.work-selector{gap:20px;flex-wrap:wrap}\n.work h1:lang(en){letter-spacing:-.65px;font-weight:500}\n#part:lang(en){letter-spacing:.05px;font-weight:500}\n#part-tag{max-width:95%;white-space:nowrap}\n#choose-piece{min-height:33px;padding:0 11px;gap:8px;border:1px solid #d7b27c52;border-radius:9px;background:#dfbc7c0b;color:var(--gold);font-size:13px;font-weight:500}\n#choose-piece:hover{background:#dfbc7c1c;border-color:#efc48699}\n#choose-piece i svg{width:16px;height:16px}\n#choose-piece i:last-child svg{width:14px;height:14px}\n.work p{flex-wrap:wrap;row-gap:3px}\n.work p:lang(en){letter-spacing:.14px}\n.work p>span{display:inline-flex;align-items:center}\n.work p .given{white-space:pre}\n.work p span+span:before{content:\"\";display:inline-block;width:3px;height:3px;border-radius:50%;background:#657995;margin-right:12px}\n#list-title-text{font-weight:inherit}\n.guide b{font-weight:400}\n#groups:lang(en){gap:0}\n#groups:lang(en) button{letter-spacing:0;padding-inline:4px}\n.seatname:lang(en){width:103px;letter-spacing:0;font-size:13.5px}\n#solo:lang(en){letter-spacing:.05px}\n.now span:lang(en){letter-spacing:.35px}\n.now strong:lang(en){font-variant-numeric:tabular-nums}\n#wait:lang(en){letter-spacing:.2px}\n.zoom button{background:transparent}\n.stage.recital .stage-foot{justify-content:flex-end}\n.recital #groups{justify-content:flex-start;gap:18px}\n.pluck{display:grid;width:100%;grid-template-columns:1fr .68fr 1.15fr .7fr;text-align:left;padding:0 11px;gap:8px;border:1px solid transparent;border-radius:8px;height:40px;color:#b9cbdc;font-size:13px}\n.pluck time{font:11px var(--mono);color:var(--sub)}\n.pluck strong{font:500 14px var(--mono);color:#d6e5f5}\n.pluck small{font-size:12px;text-align:right;color:var(--sub)}\n.pluck[aria-current]{color:var(--gold);background:#edc78a12;border-color:#efcb9038}\n.pluck[aria-current]>*{color:inherit}\n.pluck:hover{background:#c4e1fb10}\ndialog{scrollbar-width:thin;scrollbar-color:#41536c transparent;overscroll-behavior:contain}\n#library{width:min(544px,94%);padding:30px 30px 27px;max-height:92dvh}\n#library h2{margin:6px 0 12px;font-size:29px;font-weight:500}\n#library .eyebrow{font-size:10px}\n#repertoire h3{font:500 11px/1.4 var(--ui);color:#99b1ca;letter-spacing:1.55px;text-transform:uppercase;margin:16px 0 5px}\n#repertoire h3:lang(zh){font-size:12px}\n.piece{display:grid;grid-template-columns:27px 1fr auto;gap:10px;width:100%;min-height:60px;padding:8px 14px 8px 10px;text-align:left;border:1px solid transparent;border-radius:10px;color:var(--ink)}\n.piece:enabled:hover{background:#bce0ff0a}\n.piece:disabled{opacity:1;color:var(--sub);cursor:not-allowed}\n.piece .soon{font:500 13px/1.35 var(--ui);letter-spacing:.02em;color:inherit}\n.piece[aria-current]{color:var(--gold);border-color:#e7c58747;background:linear-gradient(112deg,#e3bd7d22,#e7c99208)}\n.piece .index{display:grid;place-items:center;color:var(--dim);font:11px var(--mono)}\n.piece .index svg{width:19px;height:19px;color:var(--gold)}\n.piece-name,.piece-meta{display:flex;flex-direction:column;gap:2px}\n.piece strong{font:500 19px/1.2 var(--serif);white-space:normal}\n.piece strong:lang(zh){font-size:17px}\n.piece small{font:12px/1.4 var(--ui);color:var(--sub);white-space:normal}\n.piece-meta{text-align:right;gap:4px}\n.piece-meta time{font:13px/1.4 var(--mono)}\n.piece-meta small{font-size:11px}\n#program a{text-underline-offset:3px}\n\n@media(min-width:1100px) and (max-height:780px){\n  .mast{height:58px}.title-row{padding:18px 0}.work h1{font-size:31px}\n  .desk{--height:clamp(418px,37cqw,492px)}\n  .transport{padding:12px 24px}#play{width:48px;height:48px}.notation{height:71px}\n}\n@container (max-width:1099px){\n  .concert-body{--gap:12px;--corners:13px}\n  main{padding:0 20px 20px}\n  .mast{height:60px}.brand{font-size:25px}.brand svg{width:30px;height:30px}\n  .work h1{gap:12px;font-size:28px}.work p{font-size:12px;gap:10px}\n  .title-row{padding:19px 0}.switch button{padding:0 12px;gap:6px}\n  .desk{grid-template-columns:minmax(0,1fr) 302px;--height:clamp(448px,52cqw,540px)}\n  .panel-head{padding:16px}.seatname{font-size:13px;width:74px}\n  .caption{left:19px;top:19px}#part{font-size:20px}\n  .zoom{right:15px;top:15px}.zoom button{width:31px;height:31px}\n  .stage-foot{left:16px;right:16px;bottom:15px}\n  .transport{padding:14px 18px;gap:18px}.sound{gap:6px}.timeline{gap:10px}\n  .notation{height:74px;gap:10px;padding:0 16px}.now{width:68px}\n}\n@container (min-width:681px) and (max-width:879px){\n  main{padding:0 14px 16px}\n  .title-row{gap:8px}.work h1{font-size:24px;gap:9px}.work p{gap:8px;font-size:11px}\n  .switch button{font-size:12px;min-height:29px;padding:0 9px}\n  .switch button i svg{width:15px;height:15px}\n  .desk{--height:415px;grid-template-columns:minmax(0,1fr) 255px}\n  .panel-head{padding:12px 14px 10px}.panel-head h2{font-size:15px}\n  #groups{margin:0 10px 7px;gap:0}#groups button{padding:4px 3px 9px;font-size:11px}\n  #parts{padding:0 6px}.choose{gap:7px;padding:0 6px}.seatno{min-width:15px}\n  .listen{width:32px}.row{min-height:40px}.guide{font-size:10px;padding:10px 2px;gap:4px}\n  .caption{left:14px;top:15px}#part{font-size:17px;letter-spacing:.7px;margin-top:5px}\n  #part-tag{font-size:9px;letter-spacing:1.3px;gap:7px}#part-tag:before{width:14px}\n  .stage-foot{left:12px;right:12px;bottom:12px}\n  .angles button{padding:0 10px;min-height:28px}#solo{font-size:12px;padding:0 11px;height:36px}\n  .notation{padding:0 12px;height:68px}.now{width:61px}\n  .transport{padding:12px 16px;gap:14px}.transport-buttons{gap:6px}#play{width:46px;height:46px}\n  #volume{width:61px}.scrub{height:40px}.timeline time{font-size:12px}\n  .sound{gap:4px}.speed{font-size:12px}\n}\n@container (max-width:680px){\n  .concert-body{--gap:10px}\n  main{padding:0 12px 18px}\n  .brand{font-size:23px;gap:8px}.brand svg{width:28px;height:28px}\n  .mast{height:56px}.options{font-size:12px;gap:8px}#book::after{display:none}\n  .title-row{align-items:stretch;padding:18px 1px 12px;flex-direction:column;gap:15px}\n  .work h1{font-size:clamp(21px,6cqw,26px);gap:13px;letter-spacing:1px}\n  .work p{font-size:11px;gap:9px;margin-top:8px;letter-spacing:.1px}\n  .switch button{flex:auto;font-size:12px;min-height:29px}\n  .switch i svg{width:16px;height:16px}\n  .desk{grid-template-columns:100%;grid-template-areas:\"view\" \"player\" \"list\"}\n  .stage{height:clamp(300px,82cqw,410px)}\n  .caption{top:13px;left:14px}#part{font-size:17px;letter-spacing:.7px;margin-top:4px}\n  #part-tag{font-size:9px;letter-spacing:1.3px;gap:7px}#part-tag:before{width:14px}\n  .zoom{right:10px;top:12px}.zoom button{width:30px;height:30px}\n  .stage-foot{left:10px;right:10px;bottom:10px}\n  .angles button{padding:0 10px;min-height:27px}\n  #solo{font-size:12px;padding:0 10px;height:35px;gap:6px}\n  #solo i svg{width:16px;height:16px}\n  .notation{padding:0 11px;height:60px;gap:6px}\n  #enter{flex-direction:column;font-size:10px;gap:2px;line-height:1.25;min-width:48px}\n  .now{width:55px}.now span{font-size:10px;letter-spacing:.5px}\n  .now strong{font-size:13px}.now strong.chord{font-size:10px}\n  .scrub{height:39px}.transport{display:grid;grid-template-columns:1fr auto 1fr;gap:6px 0;padding:7px 14px 12px}\n  .timeline{grid-row:1;grid-column:1/4;gap:11px}\n  .timeline time{font-size:11px}#wave{height:33px}\n  .transport-buttons{grid-row:2;grid-column:2;gap:10px}\n  .sound{display:contents}.speed{grid-row:2;grid-column:1;justify-self:start;font-size:13px;padding:6px 2px}\n  #mute{grid-row:2;grid-column:3;justify-self:end}\n  #play{height:45px;width:45px}#volume{display:none}\n  .seats{height:417px}.row{min-height:45px}.panel-head{padding:15px 17px 11px}\n  .panel-head h2{font-size:16px}.listen{width:44px}\n  dialog{padding:26px 22px}dialog form{right:10px;top:10px}\n}\n@container (max-width:369px){\n  .work h1{font-size:20px;gap:9px}.work p{font-size:10px;gap:7px}\n  #book span{display:none}.options{gap:15px}.brand{font-size:21px}\n  .angles button{padding:0 6px}.stage-foot{gap:4px}\n  #solo{padding:0 8px}.guide{font-size:10px}\n}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n\n@container (min-width:1100px){\n  .desk{--height:clamp(420px,min(42cqw,100svh - 316px),730px)}\n}\n@media(min-width:1100px) and (max-height:780px){\n  .desk{--height:clamp(400px,min(41cqw,100svh - 271px),492px)}\n}\n@container (max-width:1099px){\n  .work-selector{gap:14px}\n  .work p span+span:before{margin-right:9px}\n  .switch button{padding:0 11px}\n  #groups:lang(en){margin-inline:12px}\n  #groups:lang(en) button{font-size:11.5px;padding-inline:3px}\n  .seatname:lang(en){width:95px;font-size:13px}\n  .choose:lang(en){gap:8px;padding-inline:6px}\n  .angles button:lang(en){padding-inline:10px}\n  #solo:lang(en){padding-inline:10px}\n  .guide:lang(en){font-size:10.5px;gap:4px}\n  #choose-piece{font-size:12px;gap:6px;padding:0 9px}\n  .work p:lang(en){letter-spacing:.05px}\n}\n@container (min-width:681px) and (max-width:879px){\n  #groups:lang(en){margin-inline:7px}\n  #groups:lang(en) button{font-size:10.8px;padding-inline:2px}\n  .seatname:lang(en){font-size:12.5px;width:88px}\n  .switch button:lang(en){padding-inline:8px}\n  .work-selector{gap:10px}\n  #choose-piece{min-height:29px;font-size:11px;padding-inline:7px;gap:5px}\n  #choose-piece i:first-child{display:none}\n  .guide:lang(en){font-size:10px;gap:3px}\n  .guide:lang(en) span{margin:0 1px}\n  .guide:lang(en) svg{width:12px;height:12px}\n  .work p span+span:before{margin-right:6px}\n  .work p{gap:6px}\n  .angles button:lang(en){font-size:11px;padding-inline:8px}\n  .pluck{gap:4px;padding-inline:5px;font-size:12px}\n  .pluck small,.pluck time{font-size:10px}\n}\n@container (min-width:681px) and (max-width:965px){\n  .switch button:lang(en) i{display:none}\n}\n@container (max-width:680px){\n  .work-selector{justify-content:space-between;gap:6px}\n  .work h1:lang(en){font-size:clamp(22px,6.8cqw,30px);line-height:1.13}\n  .work p{gap:7px;row-gap:3px}\n  .work p span+span:before{margin-right:7px}\n  #choose-piece{min-height:31px;border-radius:8px;font-size:12px}\n  #choose-piece i:first-child{display:none}\n  .options{gap:9px}\n  #book{width:33px}\n  #book span{display:none}\n  .languages button{height:24px;padding-inline:8px;font-size:11px}\n  .switch button:lang(en){padding-inline:6px;gap:5px}\n  .angles button:lang(en){padding-inline:8px;font-size:11.5px}\n  #solo:lang(en){font-size:11.5px}\n  .seatname:lang(en){width:102px}\n  .guide:lang(en){font-size:11px;gap:5px}\n  #library{padding:24px 16px 17px}\n  #library h2{font-size:25px}\n  #repertoire h3{margin-top:12px}\n  .piece{grid-template-columns:21px 1fr auto;gap:7px;padding:8px 9px 8px 5px;min-height:56px}\n  .piece strong{font-size:17px}\n  .piece small{font-size:11px}\n  .piece-meta time{font-size:12px}\n}\n@container (max-width:400px){\n  .work p:lang(en){font-size:10.5px;gap:5px;row-gap:3px}\n  .work p span+span:before{margin-right:5px}\n  .work p b{letter-spacing:0}\n  .work h1:lang(en){font-size:23px}\n  .angles button:lang(en){padding-inline:6px;font-size:11px}\n  .options{gap:4px}\n  .languages button{padding-inline:6px}\n  .guide:lang(en){font-size:10.5px}\n}\n@container (max-width:365px){\n  .brand{gap:5px;font-size:20px}\n  .brand svg{width:23px}\n  .options{gap:3px}\n  #full,#book{width:27px}\n  .work h1:lang(en){font-size:21px}\n  #choose-piece{font-size:11px;padding-inline:6px;gap:3px}\n  .switch button:lang(en){padding-inline:4px;font-size:11.5px}\n  .angles button:lang(en){padding-inline:5px;font-size:10.5px}\n  #solo:lang(en){font-size:11px;padding-inline:7px}\n}\n@media(max-height:740px){\n  #library{padding-block:18px;max-height:94dvh}\n  #library h2{margin:2px 0 7px;font-size:24px}\n  #repertoire h3{margin:9px 0 4px}\n  .piece{min-height:50px;padding-block:5px}\n}\n@container (max-width:365px){\n  .work p .given{display:none}\n}\n@container (max-width:339px){\n  .work h1:lang(en){font-size:19px}\n  .angles button:lang(en){padding-inline:4px}\n  #solo:lang(en){gap:4px;padding-inline:5px}\n  #choose-piece:lang(en){font-size:10.5px;gap:2px;padding-inline:5px}\n}\n\n/* The project page supplies the masthead, language switch and outer margins. */\n.concert-body{\n  --paper:#fcfaf6;--text:#322b26;--secondary:#665e54;--copper:#99532b;\n  --rule:#e2d9cb;--tint:#f5ede1;--gap:12px;--corners:14px;\n  --serif:Newsreader,\"Songti SC\",\"Noto Serif CJK SC\",Georgia,serif;\n  --ui:\"DM Sans\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;\n  color-scheme:light;background:transparent;color:var(--text);\n}\n.concert-body::before,.concert-body .brand,.concert-body .languages{display:none}\n.concert-body main{\n  display:grid;grid-template-columns:minmax(0,1fr) auto auto;\n  align-items:center;gap:var(--gap);padding:2px 0 0;\n}\n.concert-body .title-row{display:contents}\n.concert-body .work{grid-area:1/1;padding-left:4px}\n.concert-body .switch{grid-area:1/2;background:#f4eee5;border-color:var(--rule)}\n.concert-body .mast{grid-area:1/3;height:auto;border:0;padding-right:4px}\n.concert-body .options{gap:8px}\n.concert-body .work-selector{gap:14px;flex-wrap:nowrap}\n.concert-body #work{font-size:clamp(25px,3.42cqw,42px);font-weight:495;line-height:1.15;text-wrap:balance}\n.concert-body #work:lang(en){letter-spacing:-.03em;padding-top:.15em}\n.concert-body .work p{color:var(--secondary);margin-top:4px}\n.concert-body .work p span+span:before,.concert-body .guide span{background:#ba9c7a}\n.concert-body #choose-piece,.concert-body #book,.concert-body #full{\n  border:1px solid var(--rule);background:#fffdf9;color:var(--text);border-radius:9px;flex:none;\n}\n.concert-body #choose-piece{min-height:36px;color:var(--copper);font-weight:600}\n.concert-body #book,.concert-body #full{height:39px;width:39px}\n.concert-body #book span,.concert-body #book::after{display:none}\n.concert-body .switch button{padding-inline:12px;color:var(--secondary)}\n.concert-body :is(#choose-piece,#book,#full,.switch button):hover{color:var(--copper);background:#f9f2e8}\n.concert-body .switch button[aria-pressed=true]{background:#fffdf9;box-shadow:0 1px 4px #78441a24;color:var(--copper)}\n.concert-body :is(.work,.mast,.switch,.seats,dialog) button:focus-visible{outline-color:var(--copper)}\n.concert-body #error{grid-column:1/-1;color:#933719;margin:0 0 8px}\n\n/* Fit the stage and controls within the available viewport. */\n.concert-body .desk{grid-column:1/-1;--height:min(clamp(405px,43cqw,590px),max(370px,100dvh - 339px))}\n.concert-body .viewer,.concert-body .transport{\n  color-scheme:light;color:var(--text);background:#fffdf9;border-color:var(--rule);\n  --gold:var(--copper);--sub:var(--secondary);--fine:var(--rule);\n}\n.concert-body .notation{height:65px}\n.concert-body .transport{padding:10px 20px}\n.concert-body #play{height:48px;width:48px}\n:host(:not(:fullscreen)) #robot{touch-action:pan-y}\n.concert-body .seats,.concert-body dialog{\n  --gold:var(--copper);--fine:var(--rule);--ink:var(--text);--dim:#806b58;--sub:var(--secondary);\n  background:#fffdf9;border-color:var(--rule);color:var(--text);\n}\n.concert-body .panel-head{padding:15px 16px 12px}\n.concert-body .panel-head h2 span{background:#f2ebe1;color:var(--secondary)}\n.concert-body #groups button,.concert-body .listen,.concert-body .guide,.concert-body .pluck{color:var(--secondary)}\n.concert-body :is(#groups button,.listen):is(:hover,[aria-pressed=true]),.concert-body .row.active .listen{color:var(--copper)}\n.concert-body #parts,.concert-body dialog{scrollbar-color:#c6b7a3 transparent;overscroll-behavior:auto}\n.concert-body .choose,.concert-body .pluck strong{color:var(--text)}\n.concert-body :is(.row,.pluck,.listen,.piece:enabled,#groups button):hover{background:#f7f2eb}\n.concert-body .piece:disabled,.concert-body .piece:disabled :is(.index,small){color:#786f65}\n.concert-body :is(.row.active,.pluck[aria-current],.piece[aria-current]){\n  color:var(--copper);border-color:#e8d3ba;background:var(--tint);\n}\n.concert-body .pluck[aria-current]>*{color:inherit}\n.concert-body .listen[aria-pressed=true]{background:#f1dfc9}\n.concert-body .mini{color:#afa192}\n.concert-body .mini::after{background:#271c11}\n.concert-body .row.sounding .mini{color:#936e4e}\n.concert-body .row.active .mini{color:#b97646}\n.concert-body .row.sounding.active .mini{color:var(--copper)}\n.concert-body .guide{padding-block:11px}\n.concert-body dialog::backdrop{background:#1c130e99}\n.concert-body dialog p,.concert-body #repertoire h3{color:var(--secondary)}\n.concert-body dialog .icon:hover{background:var(--tint);color:var(--copper)}\n\n@container (max-width:1099px){\n  .concert-body .switch button{padding-inline:9px}\n  .concert-body .work-selector{gap:10px}\n  .concert-body #book,.concert-body #full{width:35px;height:36px}\n  .concert-body .transport{padding:9px 15px}\n}\n@container (min-width:681px) and (max-width:880px){\n  .concert-body .switch button{padding-inline:7px}\n  .concert-body .switch button i{display:none}\n  .concert-body .panel-head{padding:11px}\n  .concert-body .work p{font-size:11px}\n}\n@container (max-width:680px){\n  .concert-body{--gap:8px;--corners:12px}\n  .concert-body main{grid-template-columns:1fr auto}\n  .concert-body .work{grid-area:1/1/2/-1;padding-inline:4px}\n  .concert-body .switch{grid-area:2/1;margin-left:4px;padding:3px}\n  .concert-body .mast{grid-area:2/2}\n  .concert-body main:has(.switch[hidden]) .work{grid-column:1;padding-right:0}\n  .concert-body main:has(.switch[hidden]) .mast{grid-row:1;align-self:start}\n  .concert-body .options{gap:5px}\n  .concert-body #work{font-size:clamp(21px,6.8cqw,32px)}\n  .concert-body #choose-piece{min-height:34px}\n  .concert-body .switch button{padding-inline:5px;min-height:30px}\n  .concert-body .stage{height:clamp(248px,72cqw,355px);--shade-width:198px;--shade-height:115px}\n  .concert-body .notation{height:53px}\n  .concert-body .transport{padding:4px 12px 8px;gap:3px}\n  .concert-body #play{width:42px;height:42px}\n  .concert-body .seats{height:252px}\n  .concert-body .panel-head{padding:9px 14px 7px}\n  .concert-body #groups{margin-bottom:4px}\n  .concert-body #groups button{padding-block:3px 6px}\n  .concert-body .row{min-height:42px}\n  .concert-body .guide{display:none}\n}\n@container (max-width:480px){\n  .concert-body .switch button i{display:none}\n  .concert-body .switch button{padding-inline:3px;font-size:11.5px}\n  .concert-body .work p>span:last-child{display:none}\n}\n@container (max-width:349px){\n  .concert-body #work{font-size:19px}\n  .concert-body .switch button{font-size:11px}\n  .concert-body .angles button:lang(en){padding-inline:4px}\n}\n:host(:fullscreen){background:var(--paper);overflow:auto}\n:host(:fullscreen) main{padding:16px}\n@container (min-width:681px){\n  :host(:fullscreen) .desk{--height:clamp(310px,100dvh - 200px,920px)}\n}\n@container (max-width:680px){\n  :host(:fullscreen) main{padding:8px}\n  :host(:fullscreen) .stage{height:clamp(255px,100dvh - 535px,530px)}\n}\n\n/* The backdrop reuses the teaser image already loaded by the project page. */\n.concert-body .stage{\n  --gold:#f4ce93;--ink:#fff9ef;--fine:#ffecd530;\n  --glass:#211b17bf;--lit:#fff8ea;\n  background:radial-gradient(ellipse at 53% 28%,#705438,#211c19 76%);\n  color:var(--ink);color-scheme:dark;\n}\n.concert-body .stage:before{\n  inset:-5%;width:auto;height:auto;transform:scale(1.23);transform-origin:center top;\n  background:url(assets/orchestra.webp) center top/cover no-repeat;\n  filter:blur(4.6px) saturate(.78);opacity:.54;\n}\n.concert-body .current{\n  background:radial-gradient(ellipse at 51% 26%,#ffc86710,transparent 32%,#16131497 80%,#130f0ec9 100%),\n             linear-gradient(0deg,#161313ed,transparent 74%);\n}\n.concert-body .stage:after{\n  background:radial-gradient(ellipse var(--shade-width,340px) var(--shade-height,170px) at left top,#170f0be8,#18110db5 35%,transparent 100%),\n             linear-gradient(0deg,#161311f5,#18141180 10%,transparent 25%);\n}\n.concert-body :is(.caption,.zoom,#wait){z-index:2}\n.concert-body .caption{color:var(--lit);text-shadow:0 1px 5px #180f09cc}\n.concert-body #part{font-weight:475;font-size:clamp(17px,2.34cqw,29px);letter-spacing:0}\n.concert-body #part-tag{font-weight:600;letter-spacing:.15em}\n.concert-body :is(.zoom,.angles,#solo,#retry-stage,#tip,#wait.progress){\n  background:var(--glass);border-color:var(--fine);color:var(--lit);\n}\n.concert-body :is(.angles,.zoom) button,.concert-body #wideHint,.concert-body #wait{color:#f4ecdf}\n.concert-body :is(.angles,.zoom) button:hover{color:white;background:#fff8ea1c}\n.concert-body .angles button[aria-pressed=true]{\n  background:#fff2db29;color:#fffaf3;box-shadow:inset 0 0 0 1px #fff0d123;\n}\n.concert-body #solo[aria-pressed=true]{background:var(--gold);color:#2e2016;border-color:var(--gold)}\n.concert-body #solo:hover{border-color:var(--gold)}\n.concert-body .stage :focus-visible{outline-color:#ffe3b4}\n.concert-body .stage #tip{background:#251e18ee}\n.concert-body #wait:not(.progress){background:#251d18cc;padding:10px 14px;border-radius:9px}\n.concert-body .notation{background:#fffdf9;border-color:var(--rule)}\n.concert-body .now strong{font-weight:650}\n.concert-body .transport{box-shadow:0 3px 5px #51361304}\n.concert-body .transport :is(.icon,.speed),.concert-body #enter{color:#54493f}\n.concert-body .transport .icon:hover,.concert-body .transport .icon[aria-pressed=true]{\n  background:var(--tint);color:var(--copper);\n}\n.concert-body .transport #play{background:var(--copper);color:#fffdf9;box-shadow:0 2px 5px #64280a21}\n.concert-body #play:hover{background:#7f4020;filter:none}\n.concert-body #enter:hover{color:var(--copper)}\n.concert-body :is(.speed,.scrub):focus-within,.concert-body :is(.transport,.notation) :focus-visible{outline-color:var(--copper)}\n.concert-body .timeline time{color:var(--secondary)}\n.concert-body .timeline #elapsed{color:var(--text)}\n.concert-body #volume{background:linear-gradient(90deg,var(--copper) var(--vol,85%),var(--rule) var(--vol,85%))}\n.concert-body #volume::-webkit-slider-thumb{background:var(--copper)}\n.concert-body #volume::-moz-range-thumb{background:var(--copper)}\n</style><div class=\"concert-body\">\n<main class=\"app\" id=\"app\">\n<header class=\"mast\">\n  <div class=\"brand\">\n    <svg viewBox=\"0 0 42 42\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.3\" stroke-linecap=\"round\" aria-hidden=\"true\">\n      <path d=\"M4 13v7a17 17 0 0 0 34 0v-7M10 9v11a11 11 0 0 0 22 0V9M16 6v14a5 5 0 0 0 10 0V6M21 3v34M13 38h16\"/>\n      <circle cx=\"4\" cy=\"10\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"38\" cy=\"10\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"/>\n    </svg>Roborchestra\n  </div>\n  <div class=\"options\">\n    <div class=\"languages\" role=\"group\" data-label=\"language\">\n      <button data-lang=\"en\" lang=\"en\" aria-label=\"English\" aria-pressed=\"true\">EN</button>\n      <button data-lang=\"zh\" lang=\"zh-CN\" aria-label=\"中文\" aria-pressed=\"false\">中文</button>\n    </div>\n    <button id=\"book\" aria-haspopup=\"dialog\" data-label=\"program\"><i data-icon=\"book\"></i><span data-text=\"program\">Program notes</span></button>\n    <button id=\"full\" class=\"icon\"><i data-icon=\"full\"></i></button>\n  </div>\n</header>\n<section class=\"title-row\" aria-labelledby=\"work\">\n  <div class=\"work\">\n    <div class=\"work-selector\">\n      <h1 id=\"work\" aria-live=\"polite\">The Blue Danube</h1>\n      <button id=\"choose-piece\" aria-haspopup=\"dialog\" aria-controls=\"library\">\n        <i data-icon=\"music\"></i><span data-text=\"choose\">Choose piece</span><i data-icon=\"down\"></i>\n      </button>\n    </div>\n    <p id=\"byline\"></p>\n  </div>\n  <nav class=\"switch\" data-label=\"views\">\n    <button data-view=\"part\" aria-pressed=\"true\"><i data-icon=\"person\"></i><span data-text=\"player\">Player</span></button>\n    <button data-view=\"all\" aria-pressed=\"false\"><i data-icon=\"group\"></i><span data-text=\"orchestra\">Orchestra</span></button>\n    <button data-view=\"conductor\" aria-pressed=\"false\"><i data-icon=\"baton\"></i><span data-text=\"conductor\">Conductor</span></button>\n  </nav>\n</section>\n<div class=\"desk\">\n  <section class=\"viewer\" data-label=\"replay\">\n    <div class=\"stage\" id=\"stage\">\n      <svg class=\"current\" viewBox=\"0 0 1000 560\" preserveAspectRatio=\"none\" aria-hidden=\"true\" id=\"river\"></svg>\n      <canvas id=\"floor\" hidden aria-hidden=\"true\"></canvas>\n      <canvas id=\"robot\" tabindex=\"0\"></canvas>\n      <span id=\"tip\" hidden></span>\n      <div class=\"caption\">\n        <div id=\"part-tag\"></div>\n        <h2 id=\"part\" aria-live=\"polite\"></h2>\n      </div>\n      <div class=\"zoom\">\n        <button id=\"plus\" data-label=\"zoomIn\"><i data-icon=\"plus\"></i></button>\n        <button id=\"minus\" data-label=\"zoomOut\"><i data-icon=\"minus\"></i></button>\n        <button id=\"reset\" data-label=\"reset\"><i data-icon=\"reset\"></i></button>\n      </div>\n      <div id=\"wait\" role=\"status\"><span id=\"wait-text\">Loading stage…</span>\n        <button id=\"retry-stage\" data-text=\"retryStage\" hidden>Retry</button>\n      </div>\n      <div class=\"stage-foot\">\n        <button id=\"solo\" aria-pressed=\"false\"><i data-icon=\"phones\"></i><span>Solo</span></button>\n        <div class=\"angles\" data-label=\"angles\" role=\"group\">\n          <button data-cam=\"portrait\" aria-pressed=\"true\" data-text=\"portrait\">Full view</button>\n          <button data-cam=\"left\" aria-pressed=\"false\" data-text=\"left\">Left hand</button>\n          <button data-cam=\"right\" aria-pressed=\"false\" data-text=\"right\">Right hand</button>\n        </div>\n        <span id=\"wideHint\" hidden data-text=\"wideHint\">Select a player · Drag to rotate</span>\n      </div>\n    </div>\n    <div class=\"notation\">\n      <div class=\"now\"><span id=\"roll-label\">Note</span><strong id=\"pitch\">Ready</strong></div>\n      <div class=\"score scrub\"><canvas id=\"notes\"></canvas>\n        <input type=\"range\" min=\"0\" step=\".01\" value=\"0\" data-label=\"seekNotes\">\n      </div>\n      <button id=\"enter\" data-label=\"jumpHint\"><i data-icon=\"cue\"></i><span data-text=\"jump\">First note</span></button>\n    </div>\n  </section>\n  <aside class=\"seats\" aria-labelledby=\"list-title\">\n    <div class=\"panel-head\">\n      <h2 id=\"list-title\"><b id=\"list-title-text\"></b><span id=\"count\"></span></h2>\n      <span id=\"list-mode\"><i data-icon=\"wave\"></i><span></span></span>\n    </div>\n    <nav id=\"groups\"></nav>\n    <div id=\"parts\" role=\"list\"></div>\n    <div class=\"guide\"><i data-icon=\"phones\"></i><b id=\"guide-text\"></b><span></span><i data-icon=\"rotate\"></i><b data-text=\"rotate\">Drag to rotate</b></div>\n  </aside>\n  <section class=\"transport\" data-label=\"transport\">\n    <div class=\"transport-buttons\">\n      <button id=\"restart\" class=\"icon\" data-label=\"restart\"><i data-icon=\"restart\"></i></button>\n      <button id=\"play\" aria-label=\"Play\" title=\"Play\"><i data-icon=\"play\"></i></button>\n      <button id=\"loop\" class=\"icon\" data-label=\"loop\" aria-pressed=\"false\"><i data-icon=\"loop\"></i></button>\n    </div>\n    <div class=\"timeline\"><time id=\"elapsed\">00:00</time>\n      <div class=\"scrub\" id=\"wave\"><canvas id=\"progress\"></canvas>\n        <input type=\"range\" min=\"0\" step=\".01\" value=\"0\" data-label=\"seek\">\n      </div>\n      <time id=\"length\"></time>\n    </div>\n    <div class=\"sound\">\n      <label class=\"speed\"><span id=\"rate\">1×</span><i data-icon=\"down\"></i>\n        <select data-label=\"speed\" id=\"speed\">\n          <option value=\".5\">0.5×</option><option value=\".75\">0.75×</option><option selected value=\"1\">1×</option><option value=\"1.25\">1.25×</option>\n        </select>\n      </label>\n      <button id=\"mute\" class=\"icon\" aria-label=\"Mute\"><i data-icon=\"sound\"></i></button>\n      <input id=\"volume\" data-label=\"volume\" type=\"range\" min=\"0\" max=\"1\" step=\".01\" value=\".85\">\n    </div>\n  </section>\n</div>\n<p role=\"alert\" id=\"error\" hidden></p>\n<noscript>Enable JavaScript in a browser with WebGL 2 to explore Roborchestra. 请在支持 WebGL 2 的浏览器中启用 JavaScript。</noscript>\n</main>\n<dialog id=\"library\" aria-labelledby=\"library-title\">\n  <form method=\"dialog\"><button class=\"icon\" data-label=\"close\"><i data-icon=\"close\"></i></button></form>\n  <div class=\"eyebrow\">Roborchestra</div>\n  <h2 id=\"library-title\" data-text=\"library\">Choose a piece</h2>\n  <div id=\"repertoire\"></div>\n</dialog>\n<dialog id=\"program\" aria-labelledby=\"about-title\">\n  <form method=\"dialog\"><button class=\"icon\" data-label=\"close\"><i data-icon=\"close\"></i></button></form>\n  <div class=\"eyebrow\" id=\"program-code\"></div>\n  <h2 id=\"about-title\"></h2>\n  <div id=\"about\"></div>\n</dialog>\n</div>";
const concert={"fps":30,"frames":1320,"players":{"violin":{"file":"data/motion-danube-violin.js","meshes":["data/mesh-shared.js","data/mesh-violin.js"]},"violin_2":{"file":"data/motion-danube-violin_2.js","meshes":["data/mesh-shared.js","data/mesh-violin.js"]},"viola":{"file":"data/motion-danube-viola.js","meshes":["data/mesh-shared.js","data/mesh-viola.js"]},"cello":{"file":"data/motion-danube-cello.js","meshes":["data/mesh-cello.js","data/mesh-shared.js"]},"bass":{"file":"data/motion-danube-bass.js","meshes":["data/mesh-bass.js","data/mesh-shared.js"]},"harp":{"file":"data/motion-danube-harp.js","meshes":["data/mesh-harp.js","data/mesh-shared.js"]},"flute":{"file":"data/motion-danube-flute.js","meshes":["data/mesh-flute.js","data/mesh-shared.js"]},"oboe":{"file":"data/motion-danube-oboe.js","meshes":["data/mesh-oboe.js","data/mesh-shared.js"]},"clarinet":{"file":"data/motion-danube-clarinet.js","meshes":["data/mesh-clarinet.js","data/mesh-shared.js"]},"bassoon":{"file":"data/motion-danube-bassoon.js","meshes":["data/mesh-bassoon.js","data/mesh-shared.js"]},"horn":{"file":"data/motion-danube-horn.js","meshes":["data/mesh-horn.js","data/mesh-shared.js"]},"trumpet":{"file":"data/motion-danube-trumpet.js","meshes":["data/mesh-shared.js","data/mesh-trumpet.js"]},"trombone":{"file":"data/motion-danube-trombone.js","meshes":["data/mesh-shared.js","data/mesh-trombone.js"]},"tuba":{"file":"data/motion-danube-tuba.js","meshes":["data/mesh-shared.js","data/mesh-tuba.js"]},"timpani":{"file":"data/motion-danube-timpani.js","meshes":["data/mesh-shared.js","data/mesh-timpani.js"]},"bass_drum":{"file":"data/motion-danube-bass_drum.js","meshes":["data/mesh-bass_drum.js","data/mesh-shared.js"]},"piatti":{"file":"data/motion-danube-piatti.js","meshes":["data/mesh-piatti.js","data/mesh-shared.js"]},"piano":{"file":"data/motion-danube-piano.js","meshes":["data/mesh-piano.js"]},"conductor":{"file":"data/motion-danube-conductor.js","meshes":["data/mesh-shared.js"]}},"meshCount":711};
const overview="data/mesh-overview.js";
const danubeAudio={"violin":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,46,51,73,68,71,54,75,84,76,74,74,79,82,82,75,80,66,80,76,84,77,72,84,19,83,81,83,77,82,85,88,77,76,78,80,79,74,84,90,82,83,76,71,87,93,82,80,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,46,51,73,68,71,54,75,84,74,74,74,79,82,82,75,80,0,49,78,76,84,80,77,47,83,81,83,77,82,85,88,77,76,78,80,79,74,84,90,82,83,76,71,87,93,82,80,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,47,49,74,66,75,54,66,83,83,75,73,76,80,82,80,57,43,80,80,89,92,72,81,61,49,82,99,94,82,85,87,94,74,79,86,71,73,87,93,80,82,79,87,94,94,83,81,72,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,47,49,74,66,75,54,66,83,83,75,73,76,80,83,81,63,0,67,81,75,85,79,79,72,45,80,98,96,82,85,86,95,75,78,87,73,72,86,94,81,82,80,86,93,95,83,80,71,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,46,51,73,68,71,54,75,84,76,74,74,79,82,82,75,80,68,80,77,82,76,70,83,64,83,81,83,77,82,85,87,76,70,92,91,80,82,94,82,79,86,69,79,93,80,81,80,71,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,46,51,73,68,71,54,75,84,76,74,74,79,82,82,75,80,58,80,74,84,77,71,77,55,83,81,83,77,81,83,85,70,62,79,88,88,74,86,85,76,70,79,98,85,84,74,79,59,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,53,64,78,84,65,77,98,79,76,78,83,87,84,80,87,53,71,82,81,82,77,73,91,19,45,79,97,95,82,84,85,94,77,79,87,73,72,86,94,81,82,81,88,96,99,88,86,96,82,77,98,87,88,76,89,87,88,73,65,97,93,83,66,22,77,79,87,74,80,77,88,57,81,80,84,75,82,83,88,70,58,81,72,70,98,99,75,92,70,88,97,97,77,84,79,74,94,79,90,85,80,77,75,92,83,78,76,78,76,83,78,45,72,95,94,83,84,94,80,45,56,81,77,87,81,76,81,96,81,72,77,88,83,80,82,85,86,73,77,90,87,80,78,51,45,76,82,81,86,80,77,80,43,78,96,95,81,84,87,98,80,80,89,75,72,84,93,55,83,81,83,76,81,84,86,66,76,84,86,91,93,73,84,88,100,78,67,0,67,79,89,80,71,83,81,70,70,78,92,81,78,72,78,80,84,78,74,59,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[2.4,0.4,62],[2.8,0.4,62],[3.2033,0.3483,66],[3.6,0.4,69],[4.0,0.8,69],[7.2,0.4,62],[7.6017,0.3983,62],[8.075,0.2917,66],[8.4,0.4,69],[8.8,0.8,69],[12.0,0.4,61],[12.4,0.375,61],[12.8333,0.34,64],[13.225,0.375,71],[13.6,0.8,71],[16.8,0.4,61],[17.2,0.3833,61],[17.65,0.3467,64],[18.03,0.37,71],[18.4,0.8,71],[21.6,0.4,62],[22.0,0.4,62],[22.4,0.3683,66],[22.8,0.4,69],[23.2,0.8,74],[26.4,0.4,62],[26.8,0.4,62],[27.2133,0.3517,66],[27.6,0.395,69],[28.01,0.79,74],[31.2,0.4,64],[31.6,0.365,64],[32.0,0.3517,67],[32.43,0.37,71],[32.8,1.5533,71],[34.41,0.36,68],[34.8033,0.39,69],[35.2267,1.5317,78],[36.8,0.3667,74],[37.2183,0.3817,66],[37.6,0.7667,66],[38.4317,0.3683,64],[38.8317,0.735,71],[39.6,0.3883,69],[40.0,0.545,62],[40.6017,0.1967,74],[40.8033,0.3967,74],[41.2,0.4,74]],"url":"data/danube-violin.mp3"},"cello":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,6,0,0,0,0,0,0,0,0,0,0,0,4,0,0,0,0,0,0,0,0,0,0,0,0,5,2,0,0,0,0,5,8,11,14,42,49,4,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,2,0,5,8,11,14,42,48,2,0,0,0,0,0,0,0,0,0,0,0,0,0,2,7,1,0,5,8,11,13,41,49,1,0,0,0,0,0,0,0,0,0,0,0,7,13,0,0,0,0,5,8,11,16,46,49,5,0,0,0,0,0,0,0,0,0,0,0,10,16,0,0,0,0,4,8,11,15,45,49,5,0,0,0,0,0,0,0,0,0,0,1,14,16,0,0,0,0,5,8,11,16,46,49,5,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,5,8,11,16,46,49,5,0,0,0,0,0,0,0,0,0,0,0,0,0,1,13,2,0,4,8,11,15,45,49,5,0,0,0,0,0,0,0,0,0,2,16,22,17,0,0,0,0,5,8,11,16,46,49,5,0,0,0,0,0,0,0,0,0,0,0,13,16,0,0,0,0,4,8,11,15,45,49,5,0,0,0,0,0,0,0,0,0,0,0,10,16,0,0,0,0,5,8,11,16,46,49,5,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,2,0,5,8,11,14,42,48,2,0,0,0,0,0,0,0,0,0,0,0,0,0,2,7,1,0,5,8,11,14,42,49,4,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,2,0,5,8,11,14,42,48,2,0,0,0,0,0,0,0,0,0,0,0,0,0,1,7,2,0,5,8,11,13,41,49,3,0,0,0,0,0,0,0,0,0,12,22,24,36,46,50,46,0,12,22,24,36,46,50,46,0,0,0,0,0,0,0,0,0,12,22,24,36,46,50,46,0,12,22,24,36,46,50,46,0,0,0,0,0,0,0,0,0,12,22,24,36,46,50,46,0,12,22,24,36,46,50,46,0,0,0,0,0,0,0,0,0,12,22,24,36,46,50,46,0,12,22,24,36,46,50,46,0,0,0,0,0,0,0,0,0,2,10,12,0,0,0,0,0,4,12,26,34,38,34,1,0,0,0,0,0,0,0,0,0,2,10,12,0,0,0,0,0,2,11,23,34,38,34,1,0,3,13,27,36,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,14,2,0,4,8,11,15,45,49,5,0,0,0,0,0,0,0,0,0,0,0,0,0,2,13,2,0,4,8,11,13,42,50,5,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,1,0,4,8,11,12,39,48,1,0,0,0,0,0,0,0,0,0,9,21,23,35,45,49,46,0,12,22,24,36,46,50,46,0,24,65,71,82,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,23,25,39,50,55,67,83,91,91,84,85,87,80,78,86,89,85,92,99,100,95,81,67,0,0,0,0,0,0,7,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,18,12,5,9,12,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.425,0.07,54],[5.0617,0.04,54],[5.71,0.05,54],[6.0067,0.2967,54],[7.04,0.0683,54],[7.2067,0.295,54],[8.2267,0.08,54],[8.4083,0.2933,54],[9.31,0.0717,55],[9.6117,0.2933,55],[10.5017,0.085,55],[10.8133,0.2917,55],[11.6883,0.0967,55],[12.0117,0.2933,55],[12.83,0.0183,55],[13.2117,0.2933,55],[14.2367,0.0683,55],[14.4133,0.2917,55],[15.23,0.155,55],[15.6117,0.2933,55],[16.4933,0.0933,55],[16.8133,0.2917,55],[17.7,0.0867,55],[18.0117,0.2933,55],[19.0417,0.0667,54],[19.2067,0.295,54],[20.2283,0.0783,54],[20.4067,0.2967,54],[21.44,0.0683,54],[21.6067,0.295,54],[22.635,0.0717,54],[22.8083,0.295,54],[23.6,0.34,57],[24.0,0.34,57],[24.8,0.34,57],[25.2,0.34,57],[26.0,0.34,57],[26.4,0.34,57],[27.2,0.34,57],[27.6,0.34,57],[28.425,0.11,59],[28.8117,0.29,59],[29.625,0.1117,59],[30.0183,0.2833,59],[30.415,0.1933,59],[33.4317,0.0733,55],[33.6133,0.2917,55],[34.635,0.07,55],[34.8183,0.2867,55],[35.8417,0.065,54],[36.0133,0.2883,54],[36.8067,0.3333,57],[37.2,0.34,57],[37.6167,0.1867,59],[38.8,1.2,57],[40.295,0.095,54],[41.1183,0.0417,54],[41.21,0.1633,54]],"url":"data/danube-cello.mp3"},"bass":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,25,87,83,57,64,63,50,39,16,10,3,2,1,0,0,0,0,0,0,0,0,0,0,0,15,81,87,58,63,64,48,43,17,11,4,2,1,0,0,0,0,0,0,0,0,0,0,0,25,87,83,57,64,63,50,39,16,10,3,2,1,0,0,0,0,0,0,0,0,0,0,0,15,81,87,58,63,64,48,43,17,11,4,2,1,0,0,0,0,0,0,0,0,0,0,0,9,58,62,55,51,54,43,42,13,8,4,2,1,1,0,0,0,0,0,0,0,0,0,0,5,47,54,43,42,41,37,36,12,6,4,2,1,1,0,0,0,0,0,0,0,0,0,0,9,59,62,55,51,54,43,42,13,8,4,2,1,1,0,0,0,0,0,0,0,0,0,0,5,47,54,43,42,41,37,36,12,6,4,2,1,1,0,0,0,0,0,0,0,0,0,0,9,59,62,55,51,54,43,42,13,8,4,2,1,1,0,0,0,0,0,0,0,0,0,0,5,47,54,43,42,41,37,36,12,6,4,2,1,1,0,0,0,0,0,0,0,0,0,0,9,58,62,55,51,54,43,42,13,8,4,2,1,1,0,0,0,0,0,0,0,0,0,0,5,47,54,43,42,41,37,36,12,6,4,2,1,1,0,0,0,0,0,0,0,0,0,0,25,87,83,57,64,63,50,39,16,10,3,2,1,0,0,0,0,0,0,0,0,0,0,0,18,82,86,58,64,63,48,43,17,11,3,2,1,0,0,0,0,0,0,0,0,0,0,0,25,87,83,57,64,63,50,39,16,10,3,2,1,0,0,0,0,0,0,0,0,0,0,0,18,82,86,58,64,63,48,43,17,11,3,2,1,0,0,0,0,0,0,0,0,0,0,0,14,41,58,44,30,37,35,31,12,4,2,1,1,0,0,0,0,0,0,0,0,0,0,0,7,62,84,66,48,54,44,32,13,5,2,2,1,1,0,0,0,0,0,0,0,0,0,0,17,42,58,45,28,37,37,29,12,4,2,1,1,0,0,0,0,0,0,0,0,0,0,0,7,62,84,66,48,54,44,33,17,7,3,2,1,1,0,0,0,0,0,0,0,0,0,0,3,60,90,97,76,44,27,28,17,7,3,2,1,0,0,0,0,0,0,0,0,0,0,0,8,44,86,94,80,49,28,29,17,7,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,32,81,99,90,58,33,24,31,30,35,38,38,36,30,24,20,18,17,17,12,14,12,8,10,10,37,37,46,41,44,38,55,96,100,80,50,28,30,33,24,44,54,51,44,45,41,38,36,58,64,55,49,50,47,33,16,7,4,2,1,1,0,0,0,0,0,0,0,0,0,0,8,54,74,60,46,34,41,37,16,9,4,2,1,1,0,0,0,0,0,0,0,0,0,0,25,87,83,57,64,63,50,39,16,10,3,2,1,0,0,0,0,0,0,0,0,0,0,0,7,62,84,66,48,54,44,33,17,7,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,31,80,97,90,58,32,24,29,30,35,37,38,37,30,23,20,18,17,17,13,13,12,8,10,43,52,51,43,44,40,38,35,33,33,27,26,28,19,22,21,15,17,16,11,14,9,10,9,74,92,64,63,69,50,53,45,44,42,39,37,34,33,30,29,58,95,73,60,68,49,57,48,89,86,59,65,65,51,51,40,22,13,6,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.12,0.34,38],[5.3217,0.34,38],[6.52,0.34,38],[7.7217,0.34,38],[8.9283,0.34,40],[10.1317,0.34,40],[11.3283,0.34,40],[12.5317,0.34,40],[13.7283,0.34,40],[14.9317,0.34,40],[16.1283,0.34,40],[17.3317,0.34,40],[18.52,0.34,38],[19.72,0.34,38],[20.92,0.34,38],[22.12,0.34,38],[23.33,0.34,42],[24.5317,0.34,42],[25.7283,0.34,42],[26.9317,0.34,42],[28.145,0.34,43],[29.3433,0.34,43],[30.5683,1.2,43],[31.7383,0.4,47],[32.0983,0.4,43],[32.5433,0.4,40],[32.9117,0.34,40],[34.13,0.34,37],[35.32,0.34,38],[36.5317,0.34,42],[37.77,1.2,43],[38.945,1.2,40],[40.1367,0.8,38],[40.9383,0.4,38],[41.3217,0.4,38]],"url":"data/danube-bass.mp3"},"flute":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,79,76,80,83,80,71,66,24,72,70,75,79,77,67,70,77,77,77,73,79,71,32,0,0,4,44,71,75,77,81,73,8,48,69,80,80,78,78,75,77,71,80,75,65,68,71,64,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,79,76,80,83,80,71,66,24,72,70,75,79,77,67,70,77,77,77,74,79,71,52,0,3,43,82,76,80,83,83,68,17,69,71,73,77,81,74,67,70,77,76,80,70,79,74,67,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,65,80,81,82,87,88,77,7,59,74,76,78,83,84,80,83,97,91,78,80,77,0,0,0,20,77,78,78,82,85,71,17,69,71,73,77,81,74,67,70,77,76,80,70,79,74,67,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,65,80,81,82,87,88,77,7,59,74,76,78,83,84,80,83,97,91,78,80,77,0,0,0,4,44,71,75,77,81,73,8,48,69,80,80,78,78,75,77,71,80,75,65,68,71,64,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,75,79,81,86,88,83,84,34,74,74,75,78,77,73,67,66,71,77,78,64,60,29,0,0,3,51,81,77,81,84,71,24,72,70,74,79,76,67,70,78,78,78,75,81,72,68,67,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,72,88,88,82,65,44,60,12,68,73,76,82,84,80,91,99,83,83,88,83,74,38,0,0,1,23,78,79,80,84,80,7,59,74,75,77,83,84,80,84,99,93,81,83,86,85,72,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,26,62,72,74,79,81,75,78,73,78,76,72,75,68,0,0,0,0,11,51,70,73,54,0,0,7,62,78,79,81,87,88,83,86,100,93,81,84,38,0,0,26,77,74,78,59,0,0,0,0,42,73,70,59,64,69,71,69,58,0,5,77,90,42,38,79,78,78,80,79,75,63,8,70,86,85,80,63,42,59,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.8,0.4,81],[5.2,0.7167,81],[6.0833,0.3167,78],[6.4,0.8,78],[9.6,0.4,81],[10.0,0.7333,81],[10.8333,0.3667,79],[11.2,0.8,79],[14.4,0.4,83],[14.8,0.7,83],[15.65,0.35,79],[16.0,0.8,79],[19.2,0.4,83],[19.6,0.7,83],[20.4833,0.3167,78],[20.8,0.8,78],[24.0,0.4,86],[24.4,0.7167,86],[25.2833,0.3167,81],[25.6,0.8,81],[28.8,0.4,86],[29.2,0.7167,86],[30.0833,0.3167,83],[30.4,0.8,83],[37.6,0.7,78],[38.5167,0.2167,76],[38.85,0.6667,83],[39.65,0.2333,81],[40.1,0.4333,74],[40.6333,0.1667,86],[40.8,0.4,86],[41.2,0.4,86]],"url":"data/danube-flute.mp3"},"clarinet":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,5,7,14,33,45,0,0,5,4,6,13,31,48,52,53,54,55,54,56,58,58,54,0,12,43,65,72,74,68,0,0,19,47,62,68,70,71,73,74,74,75,74,73,73,72,71,64,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,5,8,16,39,47,0,0,4,5,7,15,37,50,53,53,55,54,55,57,58,44,0,0,3,30,58,70,73,68,0,0,18,45,61,67,70,71,72,74,74,74,74,73,72,71,71,64,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,5,8,16,39,47,0,0,4,5,7,15,37,50,53,53,55,54,55,57,58,44,0,0,3,30,58,70,73,68,0,0,18,45,61,67,70,71,72,74,74,74,74,73,72,71,71,64,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,5,7,14,33,45,0,0,5,4,6,13,31,48,52,53,54,55,54,56,58,58,54,0,0,22,53,69,73,68,0,0,19,47,62,68,70,71,73,74,74,75,74,73,73,72,71,64,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,37,80,79,76,69,0,0,5,34,73,74,72,72,73,67,60,57,56,55,56,41,0,0,5,5,6,11,25,41,0,0,5,4,6,13,30,48,52,53,55,56,55,57,59,59,60,55,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,52,80,79,75,70,0,0,5,47,73,73,71,73,68,61,58,58,58,58,55,55,41,0,0,4,5,6,12,24,0,0,4,5,7,15,36,49,53,53,56,55,56,59,60,60,60,57,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,4,19,66,81,85,88,89,89,89,88,88,90,90,89,39,0,3,8,39,76,82,61,0,0,3,10,24,59,91,97,98,99,100,99,98,97,96,94,93,84,8,16,35,70,93,95,43,0,0,7,37,68,73,74,73,72,53,0,0,0,24,68,0,0,22,53,70,74,75,69,0,0,22,53,70,74,75,76,78,72,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.8,0.3,78],[5.2,0.75,78],[6.0167,0.2833,74],[6.4,0.8,74],[9.6,0.3,79],[10.0,0.6833,79],[10.8333,0.2667,73],[11.2,0.8,73],[14.4,0.3,79],[14.8,0.6833,79],[15.6333,0.2667,73],[16.0,0.8,73],[19.2,0.3,78],[19.6,0.75,78],[20.45,0.25,74],[20.8,0.8,74],[24.0,0.3,81],[24.4,0.6833,81],[25.2167,0.2833,78],[25.6,0.8,78],[28.8,0.3,83],[29.2,0.7333,83],[30.0667,0.2333,79],[30.4,0.8,79],[37.6,0.7167,66],[38.4167,0.2667,64],[38.8333,0.7667,71],[39.6,0.3167,69],[40.05,0.3833,62],[40.6,0.1,74],[40.8,0.3,74],[41.2,0.4,74]],"url":"data/danube-clarinet.mp3"},"horn":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,75,87,82,79,76,77,70,38,80,93,87,84,81,82,74,37,78,87,83,78,76,55,0,0,0,42,80,91,93,95,86,39,75,88,91,95,94,89,89,91,92,90,87,84,81,79,72,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,75,87,82,79,76,77,70,38,80,93,87,84,81,82,74,37,78,87,83,78,76,55,0,0,24,71,89,92,95,96,83,39,75,88,91,95,94,89,89,91,92,90,87,84,81,79,72,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,72,88,84,79,76,77,70,35,77,93,89,84,81,36,0,4,49,81,87,84,79,77,67,15,51,80,88,86,85,87,80,14,48,77,86,85,85,87,89,87,85,82,78,78,78,79,74,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,72,88,84,79,76,77,70,35,77,93,89,84,81,36,0,4,49,81,87,84,79,77,67,15,51,80,88,86,85,87,80,14,48,77,86,85,85,87,89,87,85,82,78,78,78,79,74,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,75,87,82,79,76,77,70,38,80,93,87,84,81,82,74,37,78,87,83,78,76,55,0,0,41,89,86,62,17,0,0,3,29,70,84,85,85,88,88,85,83,80,79,81,81,80,74,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,75,87,82,79,76,77,70,38,80,93,87,84,81,82,74,37,78,87,83,78,76,55,0,0,43,81,82,58,19,0,0,3,29,70,84,85,85,88,88,85,83,80,79,81,81,80,74,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,76,88,87,81,79,77,67,35,76,88,87,81,60,0,0,0,21,67,85,91,67,0,0,0,8,37,72,85,87,84,77,14,47,76,85,84,83,86,88,87,86,84,82,83,85,87,89,90,90,92,92,92,92,92,89,87,85,82,81,83,83,83,77,40,77,89,92,94,95,67,0,0,41,79,90,92,41,0,0,0,24,69,84,82,85,86,84,81,82,86,88,90,92,94,94,94,90,88,87,89,88,88,85,84,82,80,78,78,78,78,71,20,61,83,87,84,86,87,78,38,80,88,84,80,77,75,65,36,78,87,85,81,79,77,74,71,69,68,65,61,58,43,0,0,23,65,85,88,83,81,71,14,48,78,88,87,86,88,89,87,85,82,77,77,78,59,0,0,41,79,90,92,41,0,0,0,37,81,96,92,88,85,85,84,82,83,76,65,100,87,43,20,61,83,87,84,86,87,78,20,61,83,87,84,86,87,78,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[2.4,0.4,50],[2.8,0.4,50],[3.2,0.3333,54],[3.7,0.3,57],[4.0,0.8,57],[7.2,0.4,50],[7.6,0.4,50],[8.0,0.3333,54],[8.4667,0.3333,57],[8.8,0.8,57],[12.0,0.4,49],[12.4,0.3167,49],[12.8333,0.3667,52],[13.2,0.4,59],[13.6,0.8,59],[16.8,0.4,49],[17.2,0.3167,49],[17.6333,0.3667,52],[18.0,0.4,59],[18.4,0.8,59],[21.6,0.4,50],[22.0,0.4,50],[22.4,0.3333,54],[22.8667,0.2,57],[23.2333,0.7667,62],[26.4,0.4,50],[26.8,0.4,50],[27.2,0.3333,54],[27.6667,0.2,57],[28.0333,0.7667,62],[31.2,0.4,52],[31.6,0.2833,52],[32.0667,0.2167,55],[32.4667,0.3333,59],[32.8,1.6,59],[34.4,0.3333,56],[34.85,0.2167,57],[35.25,1.55,66],[36.8,0.4,62],[37.2,0.4,54],[37.6,0.7333,54],[38.4667,0.3333,52],[38.8,0.7333,59],[39.65,0.2167,57],[40.05,0.55,50],[40.6,0.2,62],[40.8,0.4,62],[41.2,0.4,62]],"url":"data/danube-horn.mp3"},"trumpet":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,60,67,67,65,61,61,57,36,64,70,71,68,65,30,0,7,43,68,74,79,73,0,0,0,29,68,70,69,72,68,57,46,65,67,68,71,67,61,60,59,60,64,60,59,55,51,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,25,56,65,71,74,75,76,66,27,59,69,76,78,79,36,0,8,57,84,87,85,80,35,0,6,60,69,70,70,72,30,0,18,74,76,64,70,70,66,64,62,63,61,60,60,59,58,52,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,25,56,65,71,74,75,76,66,27,59,69,76,78,79,36,0,8,57,84,87,85,80,35,0,0,47,69,70,69,72,30,0,18,74,76,64,70,70,66,64,62,63,61,60,60,59,58,52,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,72,85,81,87,94,81,77,77,83,84,83,87,85,81,83,78,77,86,88,89,82,78,75,78,73,70,70,69,30,0,0,0,66,85,70,70,71,62,0,0,8,60,88,90,89,83,83,79,42,79,90,90,86,85,88,91,90,90,91,92,92,92,41,0,7,45,71,77,82,75,0,0,7,60,68,70,73,72,66,62,61,59,62,63,59,58,25,0,0,6,61,70,70,64,0,0,0,33,50,52,60,64,66,69,30,0,0,0,79,100,99,83,75,91,93,91,97,98,95,84,75,91,93,91,97,98,95,84,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[16.8,0.4,61],[17.2,0.3167,61],[17.6333,0.2667,64],[18.0667,0.3333,71],[18.4,0.8,71],[21.6,0.4,62],[22.0,0.3167,62],[22.4333,0.2833,66],[22.8333,0.2833,69],[23.2333,0.7667,74],[26.4,0.4,62],[26.8,0.3167,62],[27.2333,0.2833,66],[27.65,0.2667,69],[28.0333,0.7667,74],[35.2,1.4167,78],[36.8,0.3,74],[37.2333,0.3667,66],[37.6,0.7167,66],[38.4333,0.2667,64],[38.8333,0.6833,71],[39.6833,0.2167,69],[40.0667,0.35,62],[40.6,0.2,74],[40.8,0.4,74],[41.2,0.4,74]],"url":"data/danube-trumpet.mp3"},"harp":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,75,97,100,96,87,78,69,49,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,71,98,99,97,87,78,69,49,87,85,82,70,60,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,89,85,81,69,60,55,48,43,39,40,40,39,40,41,42,35,75,97,100,96,87,78,69,50,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,71,98,99,97,87,78,69,49,87,85,82,70,60,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,71,98,99,97,87,78,69,49,87,85,82,70,60,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,89,85,81,69,60,55,48,43,39,40,40,39,40,41,42,35,75,97,100,96,87,78,69,50,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,71,98,99,97,87,78,69,49,87,85,82,70,60,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,35,75,97,100,96,88,78,69,49,86,86,83,70,61,55,48,43,40,40,40,39,40,41,42,42,85,88,71,58,55,54,48,45,86,87,66,55,49,47,44,41,38,32,30,28,25,24,22,18,82,85,63,50,46,44,41,35,83,86,64,50,46,45,41,40,37,31,29,26,25,24,22,18,82,85,63,49,45,43,40,32,83,86,64,49,45,43,40,39,35,30,28,26,23,22,21,16,82,84,63,49,45,43,40,33,83,86,63,50,45,43,40,39,35,30,27,25,23,22,21,18,81,99,78,75,72,70,67,57,76,94,75,73,70,69,66,65,62,59,55,51,47,43,38,30,78,97,76,74,71,69,66,57,76,94,75,73,71,69,66,57,76,95,75,73,71,69,66,65,62,59,55,51,46,42,37,33,29,25,21,19,18,18,18,18,19,19,19,18,18,17,16,14,14,12,11,9,8,6,5,5,5,6,6,7,7,8,8,8,9,9,8,8,8,7,6,6,75,97,100,96,87,78,69,50,85,86,83,71,61,55,48,43,40,40,39,39,39,41,42,35,76,97,100,96,87,78,69,50,85,85,83,71,61,55,48,43,40,40,40,39,39,41,42,35,76,97,100,96,87,78,69,50,85,85,83,71,61,55,48,43,40,40,40,39,39,41,42,42,86,88,68,60,55,52,51,43,85,88,67,53,50,48,43,36,84,86,64,50,45,44,40,39,35,31,29,27,26,25,25,23,21,20,20,21,22,24,23,22,83,85,53,46,43,38,36,35,32,28,25,24,22,22,21,19,16,15,13,13,15,17,18,17,74,97,100,96,87,78,69,57,47,41,37,37,39,42,46,39,85,86,82,71,61,55,48,38,75,97,100,96,87,78,69,57,47,41,37,37,39,42,46,46,47,45,45,42,37,31,26,21,17,20,23,25,26,29,29,30,29,28,27,27,26,25,24,24,26,24,22,20,20,21,19,19,16,17,17,15,13,10,9,7],"notes":[[4.4146,0.2,57],[4.8146,0.2,57],[5.6146,0.2,57],[6.0146,0.2,57],[6.8146,0.2,57],[7.2146,0.2,57],[8.0167,0.2,57],[8.4146,0.2,57],[9.2146,0.2,57],[9.6125,0.2,57],[10.4146,0.2,57],[10.8146,0.2,57],[11.6167,0.2,57],[12.0146,0.2,57],[12.8146,0.2,57],[13.2146,0.2,57],[14.0146,0.2,57],[14.4146,0.2,57],[15.2167,0.2,57],[15.6146,0.2,57],[16.4146,0.2,57],[16.8125,0.2,57],[17.6146,0.2,57],[18.0146,0.2,57],[18.8167,0.2,57],[19.2146,0.2,57],[20.0146,0.2,57],[20.4146,0.2,57],[21.2146,0.2,57],[21.6146,0.2,57],[22.4146,0.2,57],[22.8146,0.2,57],[23.6146,0.2,62],[24.0146,0.2,62],[24.8146,0.2,62],[25.2146,0.2,62],[26.0146,0.2,62],[26.4146,0.2,62],[27.2146,0.2,62],[27.6146,0.2,62],[28.4146,0.2,64],[28.8146,0.2,64],[29.6146,0.2,64],[30.0146,0.2,64],[30.4146,0.2,64],[33.2146,0.2,57],[33.6167,0.2,57],[34.4146,0.2,57],[34.8167,0.2,57],[35.6146,0.2,57],[36.0167,0.2,57],[36.8146,0.2,62],[37.2146,0.2,62],[37.6146,0.2,62],[38.8146,0.2,61],[40.0146,0.2,57],[40.8167,0.2,57],[41.2146,0.2,57]],"url":"data/danube-harp.mp3"},"timpani":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,50,84,52,59,45,43,39,34,36,32,24,25,21,19,17,15,14,14,12,12,10,9,9,8,7,7,6,6,6,6,6,5,5,5,4,4,4,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,46,88,58,63,49,47,41,36,37,33,26,27,23,21,20,18,18,17,15,15,13,12,11,11,10,9,9,9,9,9,8,8,7,7,7,6,5,5,5,5,5,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,22,91,57,61,52,44,41,37,36,35,27,25,23,19,18,17,15,14,13,12,11,10,9,9,8,7,7,7,7,6,6,6,5,5,5,4,4,4,3,3,3,3,3,3,3,3,2,2,2,2,2,2,2,2,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,95,61,66,57,49,45,40,38,37,29,28,26,22,22,20,19,18,17,15,15,13,13,12,10,10,9,9,10,9,9,8,8,8,7,7,6,5,5,5,5,5,4,4,4,5,4,4,3,3,3,3,3,3,3,4,3,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,95,61,65,56,46,45,39,38,38,28,28,24,20,20,18,16,15,14,13,12,10,10,9,11,100,68,72,61,52,49,42,41,39,30,31,27,24,23,21,20,19,17,16,14,14,13,12,11,10,9,10,10,10,9,8,8,8,8,7,6,6,6,6,5,5,5,5,5,5,5,4,4,4,4,3,3,4,4,4,3],"notes":[[3.9833,0.2,50],[18.385,0.2,50],[23.1917,0.2,50],[35.1933,0.2,50],[39.995,0.2,50],[41.1967,0.2,50]],"url":"data/danube-timpani.mp3"},"viola":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,19,34,39,38,58,70,79,82,86,84,84,63,0,0,0,0,0,0,0,0,11,25,27,34,41,49,61,69,75,83,88,92,92,88,90,68,0,0,0,0,0,0,0,0,0,16,24,25,30,35,44,55,58,60,61,62,62,67,70,51,0,0,0,0,0,2,19,23,26,31,39,42,45,51,56,60,65,64,60,64,66,63,63,55,0,0,0,0,0,0,0,12,30,37,43,52,58,73,79,67,0,0,0,0,0,0,0,0,11,23,23,31,37,40,51,48,0,0,0,0,1,23,33,38,42,45,52,57,64,68,71,72,72,72,71,71,68,70,70,52,0,0,0,0,0,0,0,0,0,0,19,25,28,30,35,43,50,55,59,65,69,66,68,48,0,0,0,0,0,0,0,19,29,34,34,31,43,50,55,49,0,0,0,0,0,0,17,24,27,28,33,39,43,45,50,46,0,0,0,0,0,0,0,0,0,14,17,22,32,45,51,43,0,0,0,0,0,6,24,29,35,41,44,52,57,63,68,70,71,71,71,70,70,67,69,52,0,0,0,0,0,0,0,0,0,0,0,13,25,29,29,23,0,0,0,0,0,0,9,18,26,30,42,49,59,66,73,82,87,90,91,88,88,88,88,64,0,0,0,0,0,0,0,18,31,37,41,45,50,59,65,51,0,0,0,0,0,0,0,0,12,26,23,27,31,34,48,41,0,0,0,0,0,0,17,25,14,27,40,45,48,54,59,64,68,70,64,67,70,68,68,54,0,0,0,0,0,0,0,10,21,24,27,30,36,49,56,43,0,0,0,0,14,21,26,29,37,42,44,50,55,60,64,67,61,64,68,66,64,63,63,34,0,0,0,0,0,0,5,28,36,33,32,40,45,54,56,55,0,0,0,0,0,0,0,0,0,12,19,23,35,46,52,44,0,0,0,0,0,4,21,25,28,34,42,45,49,55,60,64,69,68,63,68,70,67,67,48,0,0,0,0,0,0,18,25,24,31,37,47,58,61,64,65,67,67,74,75,75,74,73,53,0,0,0,0,0,21,31,32,45,55,59,64,68,70,67,61,0,0,0,0,0,0,0,0,15,22,15,21,30,40,52,39,0,0,0,0,0,0,18,19,28,26,34,38,49,49,58,53,0,0,0,0,0,0,0,0,0,16,22,29,31,35,43,51,57,60,66,72,70,70,72,54,0,0,0,0,0,0,0,0,17,25,27,32,38,49,58,62,61,62,65,70,74,73,74,51,0,0,0,0,0,0,0,0,0,19,27,39,43,53,62,49,0,0,0,0,0,0,0,10,18,12,17,21,26,32,36,38,0,0,0,0,0,0,0,0,12,24,29,34,47,54,59,47,0,0,0,0,0,0,0,0,17,30,36,42,43,48,53,58,62,64,66,68,70,69,69,50,0,0,0,0,0,20,27,30,34,48,57,69,75,83,92,96,100,98,97,98,97,95,95,70,0,0,0,0,0,8,24,27,31,37,44,48,53,58,64,69,73,71,68,72,73,71,70,52,0,0,0,0,0,0,17,24,22,31,36,45,57,60,63,64,66,66,73,74,74,73,73,54,0,0,0,0,0,4,21,25,28,34,41,45,49,54,60,65,69,68,64,68,70,68,67,49,0,0,0,0,0,0,0,21,32,38,40,36,50,58,64,69,72,73,72,73,72,71,70,52,0,0,0,0,0,9,24,19,27,37,43,46,50,55,59,57,0,0,0,0,0,0,13,27,12,0,0,0,0,19,26,20,22,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[2.8,0.585,54],[3.8317,0.7517,57],[5.07,0.7133,66],[6.095,0.9033,62],[7.385,0.405,54],[8.2333,0.35,57],[8.84,0.9433,61],[10.315,0.665,64],[11.3567,0.435,61],[12.1017,0.4817,52],[13.065,0.3183,57],[13.6917,0.8917,61],[15.1817,0.2017,64],[15.7283,0.855,57],[16.9617,0.4217,52],[17.8317,0.3517,57],[18.505,0.885,62],[19.77,0.4133,66],[20.4083,0.98,62],[21.7433,0.44,54],[22.67,0.3133,57],[23.2917,0.8917,62],[24.5133,0.87,66],[25.6583,0.5417,69],[26.625,0.3583,66],[27.3083,0.475,57],[28.2733,0.71,64],[29.4167,0.7633,67],[30.6717,0.3117,71],[31.3867,0.405,67],[32.2333,0.35,59],[33.01,0.7733,61],[34.06,0.9233,57],[35.2867,0.8967,62],[36.5183,0.865,66],[37.6933,0.89,62],[38.955,0.8283,61],[40.085,0.515,62],[40.93,0.0867,57],[41.2633,0.2367,62]],"url":"data/danube-viola.mp3"},"oboe":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,19,39,37,0,31,50,46,39,44,52,50,37,47,47,40,40,48,51,42,37,0,0,0,0,0,0,0,0,21,43,56,66,64,51,47,52,63,58,46,50,61,61,49,44,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,26,39,39,49,49,45,39,39,48,47,41,39,46,52,47,35,0,0,0,0,0,0,0,0,21,43,56,66,64,51,47,52,63,58,46,50,61,61,49,44,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,26,39,39,49,49,45,39,39,48,47,41,39,46,52,47,35,0,0,0,0,0,0,0,0,21,43,56,66,64,51,47,52,63,58,46,50,61,61,49,44,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,39,39,50,49,42,40,42,47,47,40,40,48,51,42,37,0,0,0,0,0,0,0,0,21,43,56,66,64,51,47,52,63,58,46,50,61,61,49,44,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,36,39,40,43,38,31,33,39,41,36,30,40,48,36,26,0,0,0,0,0,0,0,0,25,70,68,63,72,67,66,60,64,68,66,62,72,72,60,57,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,36,39,40,43,38,31,33,39,41,36,30,40,48,36,26,0,0,0,0,0,0,0,0,33,72,63,68,69,68,66,71,65,67,66,64,75,62,63,59,0,0,0,0,0,0,0,0,48,68,69,69,66,70,67,61,65,67,70,66,70,70,48,0,64,69,68,68,70,62,44,0,0,68,70,63,0,0,0,0,34,76,68,74,76,75,74,86,73,73,79,90,77,68,82,80,67,73,80,75,67,64,69,63,53,61,65,59,54,43,0,0,43,87,80,59,36,29,16,0,66,86,73,44,32,18,0,0,5,76,83,80,86,78,72,77,91,84,69,69,96,97,73,64,93,87,64,72,93,81,59,64,82,70,59,54,81,67,52,0,12,69,100,88,81,79,53,0,8,52,75,69,59,35,16,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,60,82,84,81,87,79,72,79,87,91,74,69,75,97,95,71,60,82,89,66,59,77,80,0,36,47,43,35,40,54,46,30,0,0,0,0,23,39,43,40,44,47,41,34,46,54,40,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.6,0.1333,69],[4.8333,0.3667,74],[5.2,0.4,74],[6.0,0.4,69],[6.4,0.4,69],[9.6,0.4,73],[10.0,0.4,73],[10.8,0.4,69],[11.2,0.4,69],[14.4,0.4,73],[14.8,0.4,73],[15.6,0.4,69],[16.0,0.4,69],[19.2,0.4,74],[19.6,0.4,74],[20.4,0.4,69],[20.8,0.4,69],[24.0,0.4,74],[24.4,0.4,74],[25.2,0.4,69],[25.6,0.4,69],[28.8,0.4,74],[29.2,0.4,74],[30.0,0.4,71],[30.4,0.4,71],[31.2,0.4,64],[31.6,0.3333,64],[32.0,0.3333,67],[32.45,0.15,71],[32.8,1.4833,71],[34.4167,0.3167,68],[34.8,0.2833,69],[35.2333,1.5167,78],[36.8167,0.3167,74],[37.2333,0.3667,66],[38.8,1.15,76],[40.0167,0.3833,74],[40.6,0.2,74],[40.8,0.4,74]],"url":"data/danube-oboe.mp3"},"violin_2":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,31,31,43,50,55,50,63,71,76,65,62,74,68,71,70,53,58,76,82,66,60,58,57,58,81,78,71,69,77,84,83,79,83,83,79,78,82,77,75,73,0,38,58,56,63,71,68,58,59,72,74,63,61,58,62,51,0,0,0,0,0,0,0,0,2,39,55,64,71,66,66,61,58,58,60,70,66,63,65,37,66,71,82,80,67,60,68,83,84,82,75,71,80,82,82,73,56,68,80,77,64,59,74,83,82,76,70,79,81,80,72,48,57,56,78,70,72,65,63,72,82,75,68,71,66,74,73,70,73,84,87,72,70,72,80,55,52,62,73,69,57,53,67,75,74,68,63,72,73,71,65,57,0,0,0,0,0,0,0,0,12,47,58,68,72,67,67,61,59,59,65,71,65,66,65,35,55,75,86,77,64,63,60,60,70,86,79,71,72,79,86,67,37,61,65,86,72,78,67,71,80,88,77,72,74,71,79,55,55,65,76,72,60,56,70,79,77,72,67,77,78,77,71,78,73,69,66,67,74,80,76,44,43,63,78,76,60,58,56,57,58,79,75,68,65,71,78,64,0,0,0,0,0,0,0,0,1,39,56,65,73,67,67,62,59,60,61,72,67,65,68,52,10,61,80,88,74,63,63,33,49,68,80,83,68,61,73,56,61,59,81,78,75,73,66,73,83,85,76,71,73,70,78,52,57,76,83,68,60,59,58,58,81,79,72,70,77,85,84,80,83,84,80,78,83,78,75,73,0,41,57,56,63,71,67,58,59,73,74,63,60,57,62,50,0,0,0,0,0,0,0,0,2,40,57,66,74,68,68,62,59,60,61,72,68,65,67,40,66,72,83,82,69,62,68,84,86,83,77,72,81,83,83,60,54,60,73,84,72,77,66,71,80,88,78,72,76,71,79,79,75,78,83,95,84,72,80,51,69,57,60,53,77,81,56,62,58,83,89,66,49,51,77,61,44,53,61,75,63,68,59,61,69,76,70,63,65,61,67,57,0,0,0,0,0,0,0,0,12,46,57,67,71,66,65,59,58,57,63,70,64,64,64,9,60,80,86,71,63,61,61,62,85,81,74,72,79,87,86,81,60,59,83,74,76,69,67,76,86,79,72,75,70,78,77,75,78,89,92,76,74,77,85,61,54,66,77,74,61,57,71,80,79,72,67,76,78,76,69,63,36,57,74,78,69,58,59,56,57,56,75,76,71,66,68,60,0,0,0,0,0,0,0,0,8,34,47,51,31,35,42,49,59,49,57,71,78,75,60,52,49,68,80,82,68,60,71,85,84,80,72,79,83,83,74,52,57,62,81,83,78,76,69,78,89,87,78,78,75,80,82,78,82,88,99,85,76,80,88,64,57,69,80,77,63,59,74,84,82,76,71,81,83,82,76,82,78,73,70,71,78,84,81,35,65,89,88,83,88,88,94,81,98,97,93,81,92,89,88,61,78,64,57,100,94,74,69,92,79,73,67,99,79,65,86,78,49,62,71,89,74,80,68,43,67,72,83,81,67,61,69,84,85,83,77,73,83,85,86,78,82,84,78,74,72,73,79,86,0,59,74,85,79,63,61,33,48,70,81,85,70,62,72,87,87,82,74,80,86,84,77,50,47,69,85,82,65,63,62,51,59,65,68,76,84,75,67,70,87,77,68,0,49,57,68,78,70,76,65,69,77,85,76,67,83,78,87,87,83,86,88,81,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.0,0.78,66],[4.8,1.2,62],[6.085,0.715,57],[7.2467,0.7183,57],[8.0,0.8,62],[8.8167,0.7483,64],[9.6,1.17,67],[10.8133,0.7867,64],[12.0333,0.73,57],[12.8083,0.7683,61],[13.6367,0.7333,67],[14.4133,1.15,64],[15.6233,0.7767,61],[16.8483,0.735,57],[17.6483,0.3117,61],[18.0267,0.34,64],[18.4,0.7667,66],[19.2033,1.1967,62],[20.4817,0.7183,57],[21.6467,0.72,57],[22.4017,0.775,62],[23.215,1.1517,66],[24.4,0.7833,69],[25.2217,0.7783,66],[26.4333,0.7183,57],[27.2017,0.7983,62],[28.0,1.1733,67],[29.215,0.7683,64],[30.0333,0.7667,59],[31.24,0.74,59],[32.0283,0.74,64],[32.8133,1.1583,67],[34.015,1.1417,64],[35.225,0.7467,74],[36.0,0.785,69],[36.8233,0.3433,66],[37.2,1.2,62],[38.45,0.3117,59],[38.83,0.7367,64],[39.6217,0.355,61],[40.0183,0.5317,57],[40.6183,0.1817,66],[40.8,0.4,66],[41.2,0.4,66]],"url":"data/danube-violin_2.mp3"},"bassoon":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,86,91,89,86,81,78,78,76,74,75,32,0,0,0,0,53,83,86,85,37,0,0,0,49,72,71,73,72,69,68,67,66,65,63,58,0,0,0,0,63,85,86,85,38,0,0,0,54,86,91,89,86,81,78,78,76,74,75,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,70,74,73,75,75,71,68,66,65,63,27,0,0,0,0,54,86,88,86,37,0,0,0,49,72,72,74,73,70,69,69,68,67,64,64,48,0,0,0,51,80,74,67,57,21,0,0,54,86,93,91,87,83,80,78,78,75,75,33,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,87,94,92,89,85,82,80,80,78,76,69,0,0,0,0,58,79,70,62,47,0,0,0,48,73,74,74,75,73,71,70,68,67,66,65,47,0,0,0,52,82,75,68,53,0,0,0,52,72,75,79,80,81,76,76,72,73,69,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,57,89,95,92,89,85,82,81,80,77,78,33,0,0,0,0,56,86,90,89,39,0,0,0,51,75,74,76,75,72,71,70,69,68,65,60,0,0,0,0,66,89,90,89,39,0,0,0,57,89,95,92,89,85,82,81,80,77,78,33,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,74,76,76,78,76,72,70,70,68,67,61,0,0,0,0,56,98,100,93,39,0,0,0,31,71,80,87,92,94,92,90,87,84,82,60,0,0,0,0,75,99,90,83,71,0,0,0,48,75,76,77,78,76,72,70,70,67,67,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,50,76,78,77,78,76,73,72,70,69,68,61,0,0,0,0,29,82,95,100,43,0,0,0,37,75,82,91,94,95,93,90,88,85,82,73,0,0,0,0,55,90,93,93,77,0,0,0,50,76,78,77,78,76,73,71,69,68,68,30,0,0,0,0,0,0,0,0,0,0,0,0,55,81,90,90,83,33,0,0,53,80,83,80,74,49,0,0,42,76,86,89,66,0,0,0,46,74,78,77,79,79,76,75,75,76,74,74,75,73,71,71,70,70,70,30,0,0,0,0,57,90,98,96,92,89,87,86,88,87,88,87,85,86,85,84,84,84,60,0,0,0,0,0,59,92,97,94,91,88,86,87,88,87,89,87,86,88,86,85,85,81,80,36,0,0,0,0,49,76,77,77,79,77,75,74,76,75,75,75,74,73,72,72,71,70,69,52,0,0,0,0,50,76,77,77,78,77,75,75,74,75,75,74,74,73,72,72,71,69,70,31,0,0,0,0,46,74,78,77,79,79,76,75,75,76,74,74,75,73,71,71,70,70,70,30,0,0,0,0,59,93,99,96,93,89,86,86,84,81,82,59,0,0,0,0,58,79,83,71,0,0,0,0,62,95,99,95,91,87,77,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.0,0.5667,50],[4.8,0.2167,54],[5.2,0.6,57],[6.0,0.2167,54],[6.4,0.5667,50],[8.8,0.5667,52],[9.6,0.2167,55],[10.0,0.6333,57],[10.8,0.2667,52],[11.2,0.5667,49],[13.6,0.6,49],[14.4,0.25,52],[14.8,0.6333,55],[15.6,0.25,52],[16.0,0.5667,45],[18.4,0.5667,50],[19.2,0.2167,54],[19.6,0.6,57],[20.4,0.2167,54],[20.8,0.5667,50],[23.2,0.6,54],[24.0,0.2167,57],[24.4,0.5833,62],[25.2,0.25,57],[25.6,0.5667,54],[28.0,0.6,55],[28.8,0.2167,59],[29.2,0.6,64],[30.0,0.25,59],[30.4,0.5667,55],[31.6,0.2667,47],[32.0,0.2833,43],[32.4,0.2333,40],[32.8,0.9667,52],[34.0,0.9333,49],[35.2,0.9667,50],[36.4,0.9833,54],[37.6,0.9667,55],[38.8,0.9667,52],[40.0,0.5833,50],[40.8,0.2,45],[41.2,0.35,50]],"url":"data/danube-bassoon.mp3"},"trombone":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,15,44,44,47,59,66,69,72,71,70,70,71,72,75,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,56,58,61,64,67,70,72,73,72,72,75,80,80,36,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,18,35,38,44,49,48,43,40,41,42,45,49,50,50,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,11,39,60,69,77,80,84,87,87,87,85,83,82,84,39,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,43,44,46,56,65,68,70,71,70,70,69,71,73,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,33,56,58,62,65,69,70,73,74,73,74,79,81,79,34,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,15,44,44,47,59,66,69,72,71,70,70,71,72,75,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,11,39,60,69,77,80,84,87,87,87,85,83,82,84,39,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,64,67,70,74,77,80,82,84,83,82,86,91,92,41,0,0,0,0,0,0,0,0,0,17,50,51,54,68,76,79,83,81,81,81,81,82,85,35,0,0,0,0,0,0,0,0,0,13,44,69,79,88,92,95,99,99,99,97,95,93,96,44,0,0,0,0,0,0,0,0,0,34,64,67,70,74,77,80,82,84,83,82,86,91,92,41,0,0,0,0,0,0,0,0,0,38,64,66,71,74,79,80,83,84,83,85,91,93,91,39,0,0,0,0,0,0,0,0,0,30,63,67,69,72,75,79,79,82,82,82,79,81,88,40,0,0,0,0,0,0,0,0,0,15,51,71,83,91,93,100,100,100,99,97,96,98,98,43,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,35,56,64,72,73,72,74,75,75,78,81,80,70,48,0,0,0,0,0,0,0,0,0,0,13,44,69,79,88,92,95,99,99,99,97,95,93,96,44,0,0,0,0,0,0,0,0,0,17,50,51,54,68,76,79,83,81,81,81,81,82,85,35,0,0,0,0,0,0,0,0,0,34,64,67,70,74,77,80,82,84,83,82,86,91,92,41,0,0,0,0,0,0,0,0,0,38,64,66,71,74,79,80,83,84,83,85,91,93,91,39,0,0,0,0,0,0,0,0,0,15,49,51,53,65,74,78,81,81,80,80,79,81,83,37,0,0,0,0,0,0,0,0,0,17,50,51,54,68,76,79,83,81,81,81,81,82,85,35,0,0,0,0,0,0,0,0,0,18,52,51,54,67,74,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.0,0.7167,50],[6.4,0.7167,54],[8.8,0.7167,40],[11.2,0.7167,57],[13.6,0.7167,49],[16.0,0.7167,55],[18.4,0.7167,50],[20.8,0.7167,57],[23.2,0.7167,54],[24.4,0.7167,50],[25.6,0.7167,57],[26.8,0.7167,54],[28.0,0.7167,55],[29.2,0.7167,52],[30.4,0.7167,59],[32.8,0.6833,40],[34.0,0.7167,57],[35.2,0.7167,50],[36.4,0.7167,54],[37.6,0.7167,55],[38.8,0.7167,49],[40.0,0.7167,50],[41.2,0.35,50]],"url":"data/danube-trombone.mp3"},"tuba":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,49,60,82,90,88,68,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,49,60,82,90,88,68,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,29,53,68,84,91,89,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,51,68,81,80,80,60,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,29,53,68,84,91,89,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,51,68,81,80,80,60,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,49,60,82,90,88,68,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,49,60,82,90,88,68,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,60,79,88,84,89,62,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,60,79,88,84,89,62,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,60,79,88,84,89,62,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,60,79,88,84,89,62,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,33,59,82,87,87,87,59,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,33,59,82,87,87,87,59,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,31,57,81,88,88,89,82,77,79,78,75,74,73,73,53,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,57,74,91,99,96,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,53,65,82,96,98,71,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,31,53,65,88,97,95,73,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,60,79,88,84,89,62,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,31,57,81,88,88,89,82,77,79,78,75,74,73,73,53,0,0,0,0,0,0,0,0,0,25,53,72,88,88,89,89,83,77,77,78,75,71,71,53,0,0,0,0,0,0,0,0,0,29,52,64,89,99,97,100,96,91,91,87,84,85,83,61,0,31,53,65,88,97,95,98,86,31,53,65,88,97,95,98,86,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.0,0.3333,38],[6.4,0.3333,38],[8.8,0.3333,40],[11.2,0.3333,40],[13.6,0.3333,40],[16.0,0.3333,40],[18.4,0.3333,38],[20.8,0.3333,38],[23.2,0.3333,42],[24.4,0.3333,42],[25.6,0.3333,42],[26.8,0.3333,42],[28.0,0.3333,43],[29.2,0.3333,43],[30.4,0.7333,43],[32.8,0.3333,40],[34.0,0.3333,37],[35.2,0.3333,38],[36.4,0.3333,42],[37.6,0.7333,43],[38.8,0.7333,40],[40.0,0.7333,38],[40.8,0.4,38],[41.2,0.4,38]],"url":"data/danube-tuba.mp3"},"piano":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,61,65,61,53,44,30,17,9,77,86,81,72,63,47,33,25,82,76,62,55,51,47,38,31,59,48,33,24,17,16,14,11,82,83,69,62,55,44,37,32,58,58,57,53,50,40,32,25,74,69,54,46,43,37,31,25,77,85,80,71,62,46,33,25,73,82,80,74,66,54,42,32,61,64,60,52,43,28,16,9,78,79,70,63,60,49,43,36,63,62,58,55,51,43,34,27,69,74,69,62,54,42,32,25,75,84,79,70,61,46,33,25,80,75,61,55,51,46,38,31,57,47,32,23,16,15,14,10,80,76,63,55,49,39,32,27,59,61,54,52,48,40,31,25,77,78,68,64,57,51,40,34,75,72,61,53,47,39,30,25,69,68,65,61,58,54,44,36,69,60,48,38,28,16,11,9,72,78,77,68,63,53,45,38,61,61,53,51,47,40,31,25,77,78,72,70,63,52,40,36,77,72,61,54,48,40,31,26,82,77,69,64,58,53,43,35,62,59,40,22,21,19,16,12,79,76,58,51,52,47,45,39,60,61,54,51,48,40,31,25,79,86,75,68,60,51,40,34,76,72,61,53,47,38,30,25,71,70,66,65,61,53,44,36,70,60,49,38,28,16,11,9,74,72,67,60,55,46,41,35,60,60,53,51,47,40,31,25,78,80,71,67,60,52,41,35,77,73,66,58,51,42,32,26,81,78,69,63,57,52,43,35,64,61,40,22,21,20,16,12,87,94,74,60,60,55,52,44,62,59,56,54,51,41,33,26,75,70,55,46,43,37,30,25,80,88,81,72,63,47,33,25,72,81,82,73,68,54,43,32,61,64,60,52,43,28,16,9,78,80,71,64,60,49,43,36,62,60,56,54,50,41,33,26,72,78,72,64,56,43,32,25,79,88,82,73,64,48,34,25,83,78,62,55,51,47,38,31,61,50,34,24,18,17,15,15,86,80,71,67,58,46,37,29,61,65,63,59,53,44,33,26,78,77,66,59,54,43,36,29,82,83,68,60,53,43,33,25,71,76,73,68,61,54,44,34,69,59,36,22,16,15,12,14,83,86,80,75,67,53,43,33,63,65,63,59,53,43,33,25,73,79,74,66,57,44,32,26,82,91,86,76,67,50,35,27,81,78,65,58,55,53,44,35,64,52,35,25,18,17,15,12,80,77,65,58,51,41,33,26,59,57,56,51,48,39,32,25,75,78,65,59,55,46,38,30,90,90,82,72,65,54,43,34,86,84,77,69,62,52,42,33,68,73,60,43,32,19,12,9,70,74,68,65,62,53,44,38,59,57,56,51,48,40,32,25,82,80,72,64,57,45,36,29,94,93,86,77,68,55,43,34,77,72,58,50,45,37,29,24,83,85,66,57,58,50,41,33,77,80,72,59,52,46,43,38,62,62,55,55,47,41,31,24,82,89,79,66,57,44,33,25,96,93,80,70,60,45,34,27,90,85,66,59,52,39,32,24,76,73,64,59,55,46,36,28,84,86,72,61,53,42,36,33,63,62,58,56,52,42,33,26,79,73,65,60,53,44,34,26,91,83,67,61,56,46,36,29,76,85,81,74,66,50,38,29,80,79,64,56,48,38,29,23,94,92,83,75,63,52,43,36,59,66,64,61,55,46,37,30,84,84,72,63,54,41,31,25,83,81,72,67,62,53,44,37,83,83,75,65,58,44,36,29,73,85,79,72,66,50,35,26,93,100,93,81,73,63,55,50,46,41,33,26,21,16,13,10,85,95,90,80,70,52,37,28,94,100,93,83,73,64,56,51,47,45,43,42,40,32,25,19,15,12,9,7,6,5,4,3,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[2.4033,0.2317,74],[2.8033,0.2284,50],[2.805,0.2267,74],[3.2017,0.1983,78],[3.2033,0.27,54],[3.6033,0.2184,81],[4.0033,0.225,45],[4.005,0.6167,81],[4.4067,0.215,54],[4.8,0.23,45],[4.8017,0.2283,78],[5.2033,0.2234,74],[5.2033,0.2267,50],[5.6033,0.2734,54],[5.605,0.2133,69],[6.0033,0.2234,74],[6.4033,0.22,45],[6.4033,0.4134,69],[6.8017,0.225,54],[7.2,0.23,45],[7.2033,0.2284,74],[7.6033,0.2267,50],[7.605,0.2233,74],[8.0017,0.205,78],[8.0033,0.2717,54],[8.4033,0.2167,81],[8.8033,0.2217,52],[8.805,0.62,81],[9.2033,0.2267,55],[9.6017,0.2283,45],[9.6033,0.2267,79],[10.0033,0.2284,45],[10.0033,0.2284,76],[10.4,0.205,73],[10.4033,0.2784,55],[10.8017,0.22,76],[11.2033,0.22,52],[11.2033,0.4184,69],[11.6033,0.2284,55],[11.9983,0.2267,73],[12.0017,0.2266,45],[12.3983,0.2267,73],[12.4033,0.2284,45],[12.8017,0.225,76],[12.8033,0.2767,55],[13.205,0.2167,83],[13.6033,0.2184,52],[13.605,0.62,83],[14.0033,0.2284,55],[14.4017,0.2316,45],[14.4033,0.2267,79],[14.8033,0.2234,76],[14.8033,0.225,45],[15.2033,0.2084,73],[15.2033,0.2717,55],[15.6017,0.22,76],[16.0033,0.2184,52],[16.0033,0.4134,69],[16.4033,0.23,55],[16.8,0.2267,73],[16.8017,0.23,45],[17.1983,0.2234,73],[17.2033,0.225,45],[17.6033,0.2167,76],[17.605,0.2767,55],[18.005,0.2167,83],[18.4033,0.2134,45],[18.4067,0.615,83],[18.805,0.22,54],[19.2,0.2267,45],[19.2017,0.225,78],[19.6017,0.23,74],[19.6033,0.2267,50],[20.0033,0.22,69],[20.0033,0.2717,54],[20.4033,0.2217,74],[20.8033,0.2217,45],[20.8033,0.42,69],[21.205,0.22,54],[21.6,0.23,45],[21.6033,0.2267,74],[22.0033,0.23,50],[22.005,0.2267,74],[22.4017,0.1966,78],[22.4033,0.27,54],[22.8033,0.2167,81],[23.1983,0.2084,54],[23.2067,0.6183,86],[23.6033,0.23,57],[24.0033,0.2267,45],[24.0033,0.2267,81],[24.4033,0.22,50],[24.4033,0.22,78],[24.8017,0.2183,74],[24.8067,0.2716,57],[25.2017,0.21,78],[25.5983,0.22,54],[25.6033,0.4117,74],[26.0017,0.2283,57],[26.4033,0.225,74],[26.4033,0.2267,45],[26.8033,0.2267,50],[26.805,0.2217,74],[27.2017,0.21,78],[27.2067,0.2766,57],[27.6033,0.2184,81],[28.005,0.215,43],[28.0067,0.6183,86],[28.4033,0.2267,52],[28.8033,0.2267,83],[28.8033,0.23,47],[29.205,0.2267,47],[29.205,0.23,79],[29.6033,0.2167,76],[29.6033,0.28,52],[30.005,0.22,79],[30.4033,0.2234,43],[30.405,0.4183,71],[30.8033,0.2284,52],[31.2033,0.2267,47],[31.2033,0.2284,76],[31.605,0.2267,47],[31.605,0.23,76],[32.0033,0.2234,43],[32.005,0.2233,79],[32.4033,0.2167,40],[32.405,0.215,83],[32.805,0.2233,52],[32.8067,0.59,83],[33.2033,0.23,55],[33.6033,0.2284,57],[33.605,0.2233,79],[34.0017,0.22,49],[34.005,0.2183,76],[34.4017,0.22,52],[34.4033,0.2084,80],[34.8033,0.2217,57],[34.8033,0.2234,81],[35.2033,0.62,78],[35.205,0.2167,50],[35.6017,0.22,54],[36.0017,0.23,57],[36.0017,0.23,81],[36.4017,0.215,78],[36.4017,0.2166,54],[36.8017,0.22,57],[36.8033,0.2184,74],[37.2033,0.2,78],[37.2033,0.2167,50],[37.6033,0.5484,71],[37.605,0.2133,43],[37.605,0.545,74],[38.0033,0.23,47],[38.4033,0.2284,50],[38.405,0.225,76],[38.8017,0.2166,73],[38.805,0.2267,40],[39.2033,0.215,45],[39.2033,0.2217,76],[39.605,0.2117,49],[39.605,0.2167,69],[40.0017,0.4716,50],[40.005,0.4367,69],[40.0083,0.425,74],[40.8033,0.225,69],[40.8033,0.2284,45],[40.805,0.215,74],[41.205,0.6417,50],[41.2067,0.6083,74],[41.2067,0.615,69]],"url":"data/danube-piano.mp3"},"bass_drum":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,57,31,11,14,12,13,8,8,7,5,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,60,31,12,15,12,12,8,8,7,5,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,61,32,12,15,12,13,9,8,7,5,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,70,36,21,18,14,12,9,9,6,6,5,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,60,31,12,15,12,12,8,8,4,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,77,39,25,20,15,14,10,10,8,8,7,4,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,34,18,18,13,13,9,9,7,3,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,76,38,24,19,15,14,10,10,7,7,6,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,68,36,20,17,13,12,8,9,6,6,6,6,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,76,38,24,20,15,14,10,10,8,8,7,6,3,1,1,1,0,0,0,0,0,0,0,0,64,33,18,17,13,12,9,9,7,3,1,1,1,0,0,0,0,0,0,0,0,0,0,0,84,42,22,20,15,15,12,14,9,9,7,9,7,4,2,1,1,0,0,0,0,0,0,0,67,35,20,17,13,12,8,8,5,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,74,37,23,19,14,13,9,10,7,7,6,6,4,1,1,1,0,0,0,0,0,0,0,0,82,43,23,19,15,15,13,14,9,9,7,5,2,1,1,0,0,0,0,0,0,0,0,0,80,40,25,21,16,15,10,11,7,4,2,1,1,0,0,0,58,30,16,15,12,11,8,8,100,56,31,26,20,20,16,17,9,6,4,3,2,2,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[4.0,0.46,null],[8.8,0.45,null],[13.6,0.44,null],[18.4,0.51,null],[20.8,0.38,null],[23.2,0.55,null],[25.6,0.42,null],[28.0,0.52,null],[30.4,0.64,null],[32.8,0.58,null],[34.0,0.42,null],[35.2,0.66,null],[36.4,0.4,null],[37.6,0.59,null],[38.8,0.54,null],[40.0,0.42,null],[40.8,0.2,null],[41.2,0.41,null]],"url":"data/danube-bass_drum.mp3"},"piatti":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,64,46,31,28,24,20,18,18,13,14,12,11,10,9,9,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,81,52,40,36,33,29,26,24,21,20,18,17,15,15,14,13,12,12,11,10,10,9,8,8,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,84,55,44,38,34,30,26,25,22,20,17,16,14,14,13,12,11,11,8,4,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,69,52,34,30,30,21,18,18,16,14,13,12,11,9,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,79,89,70,66,63,54,47,38,34,30,26,24,21,19,17,15,14,13,11,9,10,10,9,8,8,7,7,7,4,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,90,59,44,40,37,33,29,27,24,22,20,19,15,9,5,3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,100,97,95,84,81,68,64,65,49,36,22,13,7,4,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"notes":[[18.4,0.73,null],[23.2,1.18,null],[28.0,0.89,null],[32.8,0.66,null],[35.2,1.38,null],[38.8,0.61,null],[41.2,0.48,null]],"url":"data/danube-piatti.mp3"},"master":{"levels":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,41,65,62,50,56,54,46,48,43,49,51,49,51,55,55,50,50,53,58,61,60,49,29,18,29,44,50,65,51,50,46,41,55,64,68,77,72,65,60,61,66,58,58,59,47,43,37,45,46,57,53,51,49,51,46,39,47,58,54,62,67,64,53,56,62,67,64,62,55,51,43,32,42,49,55,62,59,54,48,50,55,63,59,67,76,66,58,56,55,54,53,49,43,45,43,38,41,49,47,48,64,58,51,53,47,54,56,60,62,54,54,40,45,47,44,62,53,40,33,29,42,37,47,55,66,55,51,40,54,59,62,68,66,61,54,54,65,61,57,61,52,47,43,45,46,56,56,55,54,51,43,43,48,53,49,53,55,57,51,51,57,55,53,56,55,47,39,33,41,48,59,61,61,57,49,50,58,60,62,64,70,68,58,58,59,61,60,59,52,51,46,43,43,48,48,48,45,41,61,60,50,70,70,58,61,49,28,26,43,42,42,54,62,55,33,27,37,37,36,45,54,54,41,33,54,59,60,68,66,70,67,59,56,61,60,57,55,57,54,39,52,60,58,58,58,58,52,47,49,53,55,51,53,57,51,50,56,59,58,55,56,45,29,23,43,49,58,61,60,54,48,49,58,63,66,68,77,75,68,64,64,65,65,61,52,50,44,43,39,43,41,47,67,62,51,44,50,74,71,65,64,52,28,26,42,42,56,63,64,53,35,30,39,39,41,65,73,64,53,47,64,65,66,77,75,71,66,57,54,57,58,55,54,57,56,38,50,55,54,53,52,51,45,42,50,56,55,60,63,62,52,53,59,69,67,60,56,53,43,31,41,48,53,61,55,50,47,49,64,66,61,70,77,68,63,61,58,57,59,52,45,48,44,38,43,50,49,45,51,67,56,49,49,52,51,60,66,59,56,47,46,49,50,62,65,54,40,33,45,57,58,65,52,53,43,36,68,57,57,55,57,58,61,55,68,67,61,62,64,60,52,42,53,60,60,58,57,50,42,45,49,59,60,63,62,61,58,55,60,58,62,58,53,53,40,35,52,63,58,59,63,54,55,50,67,68,66,68,74,67,63,60,60,61,59,59,50,50,41,36,40,46,45,49,65,63,56,53,49,52,54,61,67,68,58,48,50,54,58,63,67,53,36,29,41,45,59,65,51,49,44,36,61,53,61,63,64,71,64,55,50,55,60,51,51,58,59,52,51,62,66,64,62,54,35,38,50,63,61,61,71,74,61,59,71,69,62,61,57,50,41,33,48,63,59,62,56,50,56,53,63,62,63,64,69,67,68,66,57,58,57,55,56,55,51,42,47,57,57,58,61,63,64,57,64,71,71,70,72,61,42,27,55,58,58,73,78,63,44,34,46,57,57,60,60,62,58,49,61,70,70,73,71,71,72,67,60,71,79,78,69,72,80,75,70,74,78,65,58,56,60,54,75,74,71,69,75,66,54,51,64,83,78,71,65,61,50,48,68,79,76,71,61,46,24,21,69,68,69,85,90,80,87,87,91,83,84,87,85,71,68,71,74,76,76,77,84,74,66,72,78,82,72,64,70,69,54,47,55,71,77,73,80,85,53,44,46,56,58,54,54,54,59,54,60,68,76,86,86,82,78,72,69,71,73,74,74,72,49,40,50,55,60,63,68,60,39,25,69,72,70,75,82,79,79,89,100,100,86,90,89,90,81,65,60,78,96,89,82,76,70,43,67,65,63,71,74,83,63,64,74,69,61,52,45,55,72,55,64,66,64,70,69,60,71,69,77,78,82,91,91,80,76,56,36,33,28,25,22,19,17,17,15,12,11,12,11,9,7,6,6,7,8,7,7,8,8,8,7,7,7,8,7,6,6,7,8,6,5,5,6,5,5,5,4,4,4,4,3,3,2,1],"notes":[],"url":"data/danube-master.mp3"}};
// The hall archive is Z-up. In an isolated seat +X faces the audience.
// Each preset holds the centre (metres), vertical and horizontal spans, yaw and elevation.
const framing = {
  violin:    [.23,.096,1.40,.92,1.12,-.20,.27],
  violin_2:  [.23,.096,1.43,1.0,1.14,-.20,.27],
  viola:     [.23,.10,1.41,1.01,1.19,-.18,.27],
  cello:     [.26,.00,1.12,1.59,1.36,-.35,.19],
  bass:      [.26,.00,1.01,2.13,1.48,-.46,.18],
  harp:      [.37,.00,.98,2.17,1.38,-.98,.32],
  flute:     [.22,-.13,1.41,.87,1.20,.36,.22],
  oboe:      [.28,0,1.32,1.01,1.12,.93,.24],
  clarinet:  [.28,0,1.31,1.04,1.14,.87,.25],
  bassoon:   [.31,0,1.27,1.74,1.21,-.81,.25],
  horn:      [.29,0,1.32,1.1,1.21,-.63,.29],
  trumpet:   [.34,0,1.41,.96,1.28,-.94,.28],
  trombone:  [.62,0,1.40,1.07,1.93,-1.12,.21],
  tuba:      [.31,0,1.31,1.49,1.43,-.66,.25],
  timpani:   [.45,0,1.07,1.74,2.42,.34,.47],
  snare:     [.36,.05,1.18,1.46,1.66,.39,.40],
  bass_drum: [.49,0,1.10,2.00,2.05,-1.14,.31],
  piatti:    [.38,0,1.26,1.27,1.65,.42,.28],
  piano:     [.78,0,1.12,1.93,2.5,2.09,.74],
  conductor: [.32,0,1.33,1.42,1.57,-.26,.29],
  all:       [-2.70,0,1.10,8.85,14.55,0,.55]
};
const rawBytes = s => {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s);
  const chars = atob(s), bytes = new Uint8Array(chars.length);
  for (let i=0; i<bytes.length; i++) bytes[i] = chars.charCodeAt(i);
  return bytes;
};
function unpack(s) {
  const stream = new Blob([rawBytes(s)]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).arrayBuffer();
}

async function geometry(data) {
  const bytes=await unpack(data.mesh);
  let offset=0;
  const meshes=data.spec.map(([base,unit,v,f,col])=>{
    const p=new Float32Array(3*v), normal=new Float32Array(3*v);
    const q=new Int16Array(bytes,offset,v*3);
    offset+=6*v;
    const ix=new Uint16Array(bytes,offset,f*3);
    offset+=6*f;
    for(let i=0;i<p.length;i++)p[i]=q[i]*unit+base[i%3];
    for(let i=0;i<ix.length;i+=3) {
      const a=3*ix[i], b=3*ix[i+1], c=3*ix[i+2];
      const u=p[b]-p[a], h=p[b+1]-p[a+1], w=p[b+2]-p[a+2];
      const l=p[c]-p[a], m=p[c+1]-p[a+1], r=p[c+2]-p[a+2];
      const x=h*r-w*m, y=w*l-u*r, z=u*m-h*l;
      const weight=1/(Math.sqrt(x*x+y*y+z*z)||1);
      for(let j=i;j<i+3;j++) {
        const o=ix[j]*3;
        normal[o]+=x*weight;normal[o+1]+=y*weight;normal[o+2]+=z*weight;
      }
    }
    for(let i=0;i<normal.length;i+=3){
      const d=Math.sqrt(normal[i]**2+normal[i+1]**2+normal[i+2]**2)||1;
      normal[i]/=d;normal[i+1]/=d;normal[i+2]/=d;
    }
    return {p,normal,ix,v,col:col.map(x=>x/255)};
  });
  if(offset!==bytes.byteLength)throw Error('Mesh length mismatch');
  return meshes;
}

async function motion(player,frames) {
  const data=new Int16Array(await unpack(player.track));
  if(data.length!==player.bones*7*frames)throw Error('Motion length mismatch');
  for(let start=0;start<data.length;start+=frames) {
    for(let i=start+1;i<start+frames;i++)data[i]+=data[i-1];
  }
  return {data,pose:new Float32Array(8*player.bones)};
}

function sample({data,pose},frame,frames) {
  const a=Math.min(frames-1,Math.floor(frame)), b=Math.min(frames-1,a+1);
  const s=frame-a;
  let start=0;
  for(let i=0;i<pose.length;i+=8) {
    for(let j=0;j<7;j++,start+=frames) {
      const x=data[start+a];
      pose[i+j]=(x+s*(data[start+b]-x))*(j<3?.0001:1/32760);
    }
    const w=1/Math.hypot(pose[i+3],pose[i+4],pose[i+5],pose[i+6]);
    for(let j=7;j>3;j--)pose[i+j]=pose[i+j-1]*w;
    pose[i+3]=0;
  }
  return pose;
}

function marker([id,x,y,z],pose) {
  const k=id*8, a=pose[k+4], b=pose[k+5], c=pose[k+6], d=pose[k+7];
  const u=b*z-c*y+d*x, v=c*x-a*z+d*y, w=a*y-b*x+d*z;
  return [x+pose[k]+2*(b*w-c*v),y+pose[k+1]+2*(c*u-a*w),z+pose[k+2]+2*(a*v-b*u)];
}

// Bake each part's bind transform once. All links of one robot use one draw call.
function batch(gl,parts,meshes) {
  let count=0,verts=0;
  for(const [id] of parts){const m=meshes[id];count+=m.ix.length;verts+=m.v}
  const attributes=new Float32Array(verts*11), indices=new Uint32Array(count);
  let pos=0,base=0,cur=0;
  for(const [id,bone,a,b,c,dx,d,e,f,dy,g,h,l,dz] of parts) {
    const {p,normal:n,ix,v,col}=meshes[id];
    for(let i=0;i<p.length;i+=3) {
      const x=p[i],y=p[i+1],z=p[i+2],u=n[i],s=n[i+1],w=n[i+2];
      attributes[pos++]=a*x+b*y+c*z+dx;
      attributes[pos++]=d*x+e*y+f*z+dy;
      attributes[pos++]=g*x+h*y+l*z+dz;
      attributes[pos++]=a*u+b*s+c*w;
      attributes[pos++]=d*u+e*s+f*w;
      attributes[pos++]=g*u+h*s+l*w;
      for(let j=0;j<4;j++)attributes[pos++]=col[j];
      attributes[pos++]=bone;
    }
    for(let i=0;i<ix.length;i++)indices[cur++]=base+ix[i];
    base+=v;
  }
  const vao=gl.createVertexArray(), vb=gl.createBuffer(), ib=gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,attributes,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  for(const [loc,size,offset] of [[0,3,0],[1,3,12],[2,4,24],[3,1,40]]) {
    gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,44,offset);
  }
  gl.bindVertexArray(null);
  return {vao,count,dispose(){gl.deleteVertexArray(vao);gl.deleteBuffer(vb);gl.deleteBuffer(ib)}};
}

function renderer(gl){
  const program=gl.createProgram();
  function attach(type,src) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,'#version 300 es\n'+src);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER,`precision highp float;
    layout(location=0) in vec3 vertex;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec4 color;
    layout(location=3) in float joint;
    uniform vec4 bones[200];
    uniform mat3 view;
    uniform vec3 center, origin, scale;
    uniform vec2 axis;
    out vec3 pt, n;
    out vec4 tint;
    vec3 rotate(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
    vec3 stage(vec3 v){return vec3(axis.x*v.x-axis.y*v.y,axis.y*v.x+axis.x*v.y,v.z);}
    void main(){
      int i=int(joint)*2;
      vec4 q=bones[i+1];
      pt=(stage(rotate(q,vertex)+bones[i].xyz)+origin-center)*view;
      n=stage(rotate(q,normal))*view;
      tint=color;
      gl_Position=vec4(pt*scale,1.);
    }`);
  attach(gl.FRAGMENT_SHADER,`precision highp float;
    // A neutral fill keeps the robot white under the hall's warm rim light.
    const float hall=${project ? '1.' : '0.'};
    in vec3 pt, n;
    in vec4 tint;
    out vec4 frag;
    void main(){
      vec3 face=normalize(cross(dFdx(pt),dFdy(pt)));
      vec3 N=length(n)>.0001?normalize(n):face;
      if(N.z<0.) N=-N;
      N=normalize(mix(N,face,smoothstep(.20,.70,1.-dot(face,N))));
      vec3 sun=normalize(vec3(-.54,.81,.56));
      vec3 back=normalize(vec3(.66,.48,-.55));
      float key=max(0.,dot(N,sun)), rim=max(0.,dot(back,N));
      float edge=pow(max(0.,1.-N.z),3.);
      vec3 base=tint.rgb;
      float m=tint.a;
      vec3 fill=mix(vec3(.26,.33,.47),vec3(.74,.82,.93),.5+.5*N.y);
      fill=mix(fill,mix(vec3(.32,.305,.31),vec3(.83,.83,.84),.5+.5*N.y),hall);
      vec3 col=base*(fill+mix(vec3(.65,.56,.45),vec3(.60,.575,.55),hall)*key);
      col+=mix(vec3(.34,.46,.59),vec3(.64,.48,.30),hall)*rim*rim;
      col+=mix(vec3(.09,.15,.22),vec3(.22,.19,.15),hall)*edge;
      vec3 reflection=reflect(vec3(0.,0.,-1.),N);
      float box=smoothstep(.76,.87,abs(reflection.x))+.8*smoothstep(.8,.9,reflection.y);
      col+=m*(box*.65-.12)*base;
      col+=(.22+.45*m)*pow(max(0.,dot(N,normalize(sun+vec3(0,0,1)))),39.);
      col+=mix(vec3(.18,.24,.34),vec3(.25,.24,.23),hall)*pow(max(0.,dot(N,normalize(vec3(.84,.20,.52)))),25.);
      // Smooth shoulder on silver and brass highlights.
      vec3 excess=max(col-.69,0.);
      col=min(col,vec3(.69))+.31*(1.-exp(-excess*3.1));
      frag=vec4(col,1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  return Object.fromEntries(['view','center','origin','scale','axis','bones'].map(key=>[key,gl.getUniformLocation(program,key)]));
}

// Project the stepped risers with the same orthographic camera as the robot batches.
function platform(canvas,listen,choose) {
  const floor=$('floor'),tip=$('tip'),ctx=floor.getContext('2d');
  const deck=project ? {
    boards:['#382d27','#78624d','#3d312a'], front:'#2a221e', side:'#362923', edge:'#886d55', sideEdge:'#886d55',
    trim:'#d2b48099', shadow:'#2115106b', idle:'#c0a68066'
  } : {
    boards:['#192536','#293e53','#101f35'], front:'#0c192a', side:'#0d2033', edge:'#445364', sideEdge:'#42566a',
    trim:'#728499', shadow:'rgba(3,12,22,.56)', idle:'#617693'
  };
  let seats=[],down=null,hover;
  function hide(){
    floor.hidden=true;tip.hidden=true;down=null;hover=null;
    canvas.style.removeProperty('cursor');
  }
  function hit(e){
    const {left,top}=canvas.getBoundingClientRect();
    const x=e.clientX-left,y=e.clientY-top;
    let nearest=null,best=1;
    for(const s of seats){
      const dist=((x-s.x)/s.rx)**2+((y-s.y)/s.ry)**2;
      if(dist<best){nearest=s;best=dist}
    }
    return nearest;
  }
  listen('pointerdown',e=>{
    if(!floor.hidden)down=e.isPrimary?[e.clientX,e.clientY]:null;
    tip.hidden=true;
  });
  listen('pointerup',e=>{
    if(floor.hidden||!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;
    const seat=hit(e);
    if(seat)choose(seat.id);
    down=null;
  });
  listen('pointermove',e=>{
    if(floor.hidden)return;
    hover=e.buttons?null:hit(e);
    tip.hidden=!hover;
    canvas.style.cursor=hover?'pointer':e.buttons?'grabbing':'grab';
    if(!hover)return;
    tip.textContent=partName(hover.id);
    const edge=tip.offsetWidth/2+4;
    tip.style.left=Math.min(canvas.clientWidth-edge,Math.max(edge,hover.x))+'px';
    tip.style.top=Math.max(7,hover.y-hover.ry-30)+'px';
  });
  listen('pointerleave',()=>{tip.hidden=true;hover=null});
  function draw(actors,center,height,sy,cy,st,ct,t) {
    if(floor.hidden){floor.hidden=false;dimensions(floor)}
    const w=canvas.clientWidth,h=canvas.clientHeight,k=h/height;
    if(!w||!h)return;
    const xy=(x,y,z)=>[
      w*.5+k*(-sy*(x-center[0])+cy*(y-center[1])),
      h*.5+k*(st*(cy*(x-center[0])+sy*(y-center[1]))-ct*(z-center[2]))
    ];
    ctx.setTransform(floor.width/w,0,0,floor.height/h,0,0);ctx.clearRect(0,0,w,h);
    const tiers=[[2.9,-2.25,6.52,-.008],[-2.25,-4.5,6.15,.232],[-4.5,-6.51,5.75,.472],[-6.51,-8.75,4.14,.712]];
    function poly(points,fill,line) {
      ctx.beginPath();
      points.forEach((p,i)=>i?ctx.lineTo(...xy(...p)):ctx.moveTo(...xy(...p)));
      ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=line;ctx.lineWidth=.8;ctx.stroke();
    }
    const first=cy>0?tiers:tiers.slice().reverse();
    const g=ctx.createLinearGradient(0,0,w,project?h*.15:h);
    g.addColorStop(0,deck.boards[0]);g.addColorStop(.52,deck.boards[1]);g.addColorStop(1,deck.boards[2]);
    for(const [a,b,y,z] of first) {
      const end=cy>0?a:b;
      poly([[end,-y,z],[end,y,z],[end,y,-.24],[end,-y,-.24]],deck.front,deck.edge);
      const side=sy>0?y:-y;
      poly([[a,side,z],[b,side,z],[b,side,-.24],[a,side,-.24]],deck.side,deck.sideEdge);
      poly([[a,-y,z],[a,y,z],[b,y,z],[b,-y,z]],g,deck.trim);
    }
    seats=[];
    const index=Math.floor(t*20);
    for(const [id,seat] of Object.entries(actors)){
      const [x,y,z]=seat.origin,[sx,base]=xy(x,y,z);
      const level=music[id]?.levels[index]||0;
      const on=level>4;
      const ratio=Math.max(.08,st);
      const r=k*(id==='piano'?.91:.62);
      ctx.beginPath();ctx.ellipse(sx,base,r,r*ratio,0,0,Math.PI*2);
      ctx.fillStyle=on?'rgba(234,181,100,'+(.15+.0025*level)+')':deck.shadow;
      ctx.fill();ctx.lineWidth=on?1.6:.7;
      ctx.strokeStyle=on?'#ffd690':deck.idle;ctx.stroke();
      const [mx,my]=xy(x+.17*Math.cos(seat.yaw),y+.17*Math.sin(seat.yaw),z+1.02);
      seats.push({id,x:mx,y:my,rx:Math.max(k*.75,14),ry:Math.max(k*(1.06*ct+.52*st),18)});
    }
  }
  return {hide,draw};
}


// Map 156 performed bars back to the 83 written bars recorded on each first desk.
function performedFrame(stage,seat,id,time){
  if(seat.stroke!==undefined){
    // Score-only percussion uses a short approach and rebound for each strike.
    const at=seat.attacks;
    let a=0,b=at.length;
    while(a<b){const mid=(a+b)>>1;if(at[mid]<time)a=mid+1;else b=mid}
    const distance=Math.min((at[a]??Infinity)-time,time-(at[a-1]??-Infinity));
    const reach=id==='snare'?7/60:.24;
    const u=Math.min(1,distance/reach);
    return Math.max(0,(seat.stroke-reach*(2*u-u*u))*seat.fps);
  }
  const frame=time*stage.fps;
  if(!stage.bars||frame<6)return frame;
  const bar=Math.floor((frame-6)/32);
  if(bar>=stage.bars.length)return 6+stage.bars.at(-1)*32-1;
  return frame+32*(stage.bars[bar]-1-bar);
}

// The optional static package loads classic scripts so it also opens locally via file://.
const bundles=new Map();
class StageDataError extends Error {}
function bundle(url){
  if(!bundles.has(url))bundles.set(url,new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src=(project?.base||'')+url;
    script.onerror=()=>{
      script.remove();bundles.delete(url);
      reject(new StageDataError('Unavailable stage data: '+url));
    };
    script.onload=()=>{
      if(!script.payload)return script.onerror();
      script.remove();
      resolve(script.payload);
    };
    document.head.append(script);
  }));
  return bundles.get(url);
}

// Share the large mesh library and WebGL context across pieces. Only decompress the
// current piece's motion, and keep at most two full-resolution seats on the GPU.
async function createStage(canvas,concert,overview,changed,onSeat) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
  if(!gl)throw Error('WebGL 2 unavailable');
  const uniforms=renderer(gl);
  // Full-resolution groups share the original mesh indices. The overview has
  // its own smaller geometry and is only needed for the whole orchestra.
  const main=new Array(concert.meshCount||concert.spec.length), light=[];
  const decoded=new Map();
  function loadMeshes(source,target){
    if(!decoded.has(source))decoded.set(source,(async()=>{
      const data=typeof source==='string'?await bundle(source):source;
      const group=await geometry(data);
      group.forEach((mesh,i)=>target[data.indices?.[i]??i]=mesh);
    })().catch(error=>{decoded.delete(source);throw error}));
    return decoded.get(source);
  }
  const events=new AbortController();
  const listen=(event,handler,options={})=>canvas.addEventListener(event,handler,{...options,signal:events.signal});
  const risers=platform(canvas,listen,onSeat);
  const single=new Map(), troupe=new Map();
  let stage,meshes,small,seats,current,mode,home,yaw,tilt,zoom,loading=0;
  function clear(){
    ++loading;
    current=null;stage=null;risers.hide();
    for(const cache of [single,troupe]){
      for(const entry of cache.values())entry.dispose();
      cache.clear();
    }
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  }
  function mount(data,audio){
    clear();
    seats=Object.keys(data.players);
    stage={...data,audio,source:data.players,players:{},anim:{},tracks:new Map()};
  }
  async function loadSeat(work,id){
    const entry=work.source[id];
    const original=entry.file?await bundle(entry.file):entry;
    const borrowed=original.borrow;
    const seat={...(borrowed?concert.players[borrowed]:{}),...original};
    seat.frames??=concert.frames;seat.fps??=work.fps;
    seat.model??=borrowed||id;
    if(seat.stroke!==undefined){
      seat.attacks=work.audio[id].notes.flatMap(([t,d])=>{
        const n=id==='snare'&&d>.15?Math.max(1,Math.round(d*13.5)):1;
        return Array.from({length:n},(_,j)=>t+j*d/n);
      });
    }
    work.anim[id]=await motion(seat,seat.frames);
    work.players[id]=seat;
  }
  function track(work,id){
    if(!work.tracks.has(id))work.tracks.set(id,loadSeat(work,id).catch(error=>{
      work.tracks.delete(id);throw error;
    }));
    return work.tracks.get(id);
  }
  async function focus(id,camera,progress){
    const token=++loading,work=stage,wide=id==='all';
    if(current===id&&!wide){position(id,camera);return true}
    current=null;
    risers.hide();
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const sources=wide?[overview]:work.source[id].meshes||[concert];
    const models=Promise.all([
      work.extra?(work.extras??=geometry(work.extra)):[],
      ...sources.map(source=>loadMeshes(source,wide?light:main))
    ]);
    if(!wide){
      const [[extra]]=await Promise.all([models,track(work,id)]);
      if(token!==loading)return false;
      meshes=extra.length?main.concat(extra):main;
      position(id,camera);
      return true;
    }
    // Show the orchestra as seats arrive. Limit parallel downloads so changing
    // views can interrupt a long piece without queuing the entire orchestra.
    const pending=seats.filter(role=>!work.players[role]);
    let ready=seats.length-pending.length;
    function show(){
      if(token!==loading||!ready)return;
      if(current!==id)position(id,camera);
      else changed();
      progress?.(ready,seats.length);
    }
    const overviewReady=models.then(([extra])=>{
      if(token!==loading)return;
      small=extra.length?light.concat(extra):light;
      show();
    });
    async function loadNext(){
      while(token===loading&&pending.length){
        const role=pending.shift();
        await Promise.all([overviewReady,track(work,role)]);
        ++ready;
        show();
      }
    }
    try{
      await Promise.all([overviewReady,...Array.from({length:4},loadNext)]);
    }catch(error){
      if(token===loading)++loading;
      throw error;
    }
    return token===loading;
  }
  function get(id,wide) {
    const cache=wide?troupe:single;
    if(!cache.has(id)) {
      if(!wide&&cache.size>=2) {
        const key=cache.keys().next().value;
        cache.get(key).dispose();cache.delete(key);
      }
      cache.set(id,batch(gl,stage.players[id].parts,wide?small:meshes));
    }
    return cache.get(id);
  }

  function position(id,camera) {
    risers.hide();
    current=id; mode=id==='all'?'portrait':camera;
    if(id!=='all')id=stage.players[id].model;
    home=framing[id];
    yaw=home[5];tilt=home[6];zoom=1;
    if (mode!=='portrait') {
      const side=mode==='left'?1:-1;
      yaw=side*.48;tilt=.48;
      if(id==='piano'){yaw=3.14+side*.25;tilt=1.14}
      if(id==='bass_drum'){yaw=side*1.71;tilt=.64}
      if(id==='timpani'){yaw=side*.73;tilt=.69}
      if(id==='harp'){yaw=-side*.96;tilt=.33}
      if(id==='trombone'||id==='trumpet'){yaw=side*1.0;tilt=.42}
    }
    changed();
  }
  function draw(time,rect) {
    if(!current)return;
    const w=rect?rect[2]:canvas.width,h=rect?rect[3]:canvas.height;
    if(!w||!h)return;
    const wide=current==='all';
    if(wide)tilt=Math.max(.09,tilt);
    const sy=Math.sin(yaw),cy=Math.cos(yaw),st=Math.sin(tilt),ct=Math.cos(tilt);
    if(rect)gl.viewport(...rect);
    else {gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
    gl.uniformMatrix3fv(uniforms.view,false,[-sy,cy,0,-cy*st,-sy*st,ct,cy*ct,sy*ct,st]);
    if(wide)risers.draw(stage.players,home,Math.max(home[3],home[4]*h/w)/zoom,sy,cy,st,ct,time);
    for (const id of wide?seats:[current]) {
      if(!stage.players[id])continue;
      const seat=stage.players[id], pose=sample(stage.anim[id],performedFrame(stage,seat,id,time),seat.frames);
      const {vao,count}=get(id,wide);
      let center=home.slice(0,3);
      let height=Math.max(home[3],home[4]*h/w);
      if(mode!=='portrait') {
        const key=mode==='left'?'l':'r';
        const finger=marker(seat.markers[key+'f'],pose),palm=marker(seat.markers[key+'h'],pose);
        center=finger.map((v,i)=>.76*v+.24*palm[i]);
        height=Math.max(.39,.45*h/w);
      }
      height/=zoom;
      const angle=wide?seat.yaw:0;
      gl.uniform3fv(uniforms.origin,wide?seat.origin:[0,0,0]);
      gl.uniform2f(uniforms.axis,Math.cos(angle),Math.sin(angle));
      gl.uniform3fv(uniforms.center,center);
      gl.uniform3f(uniforms.scale,2*h/(height*w),2/height,wide?-.075:-.26);
      gl.uniform4fv(uniforms.bones,pose);
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,0);
    }
    gl.bindVertexArray(null);
  }
  const pointers=new Map();
  const distance=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  function magnify(factor){zoom=Math.max(.46,Math.min(4.8,zoom*factor));changed()}
  listen('pointerdown',e=>{
    if(!current)return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  });
  listen('pointermove',e=>{
    const p=pointers.get(e.pointerId);
    if(!p||!current)return;
    const prev=pointers.size===2?distance():0;
    if(pointers.size===1) {
      yaw-=(e.clientX-p.x)*.009;
      tilt=Math.max(-1.5,Math.min(1.5,tilt+(e.clientY-p.y)*.008));
      changed();
    }
    p.x=e.clientX;p.y=e.clientY;
    if(prev>0)magnify(distance()/prev);
  });
  listen('lostpointercapture',e=>pointers.delete(e.pointerId));
  listen('dblclick',()=>{if(current)position(current,mode)});
  listen('wheel',e=>{
    if(embedded&&!document.fullscreenElement&&!e.ctrlKey)return;
    e.preventDefault();magnify(Math.exp(-e.deltaY*.0018));
  },{passive:false});
  listen('keydown',e=>{
    if(!current||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','0'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();
    if(e.key==='0')position(current,mode);
    else if(e.key==='-'||e.key==='+'||e.key==='=')magnify(e.key==='-'?.8:1.25);
    else {
      yaw+=e.key==='ArrowLeft'?.18:e.key==='ArrowRight'?-.18:0;
      tilt=Math.min(1.5,Math.max(-1.5,tilt+(e.key==='ArrowUp'?.13:e.key==='ArrowDown'?-.13:0)));
      changed();
    }
  });
  return {mount,focus,draw,magnify,reset:()=>current&&position(current,mode),destroy:()=>{events.abort();clear()}};
}

const icons={
  music:'M3 5h12M3 10h8M3 15h5M17 17.5V8l5-1v3l-5 1m0 6.5a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  full:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
  exit:'M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5',
  person:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v2',
  group:'M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM6 20v-1a6 6 0 0 1 12 0v1M5 5a3 3 0 0 0 0 6m14-6a3 3 0 0 1 0 6M1 19a5 5 0 0 1 4-5m18 5a5 5 0 0 0-4-5',
  baton:'M4 20 19 5m-9 12-3-3-4 4 3 3ZM15 2v3M9 4l2 2m7 5h3',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  reset:'M4 12a8 8 0 1 0 3-6l-3 3m0-6v6h6',
  phones:'M3 17v-5a9 9 0 0 1 18 0v5M3 14q0-2 2-2h3v8H5q-2 0-2-2zm18 0q0-2-2-2h-3v8h3q2 0 2-2z',
  cue:'M4 5v14M9 6l10 6-10 6Z',
  wave:'M2 11v2m4-6v10m4-14v18m4-12v6m4-9v12m4-8v4',
  rotate:'M2 12c0-6 20-6 20 0s-20 6-20 0m14-1-4 5 4 4',
  restart:'M5 5v14M19 5 9 12l10 7Z',
  loop:'M3 11V9q0-3 3-3h14l-3-3m4 10v2q0 3-3 3H4l3 3M17 9l3-3M7 15l-3 3',
  play:'M6 4.5Q6 3 7.4 3.7L20 11.2Q21 12 20 12.8L7.4 20.3Q6 21 6 19.5Z',
  pause:'M6 4h4v16H6zM14 4h4v16h-4z',
  sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
  muted:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',
  down:'M5 9l7 7 7-7',close:'M5 5l14 14M5 19 19 5'
};
function symbol(name) {
  const solid=['play','pause','restart'].includes(name);
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(solid?'currentColor':'none')+
    '" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
}
function river(){
  if(project)return;
  let svg='<defs><linearGradient id="wash"><stop stop-color="#77c7fa"/><stop offset=".27" stop-color="#77bff5" stop-opacity=".4"/><stop offset=".62" stop-color="#83c9ff" stop-opacity=".25"/><stop offset="1" stop-color="#82c7ff"/></linearGradient></defs>';
  for(let i=0;i<41;i++){
    const y=i*4.3;
    svg+='<path fill="none" stroke="url(#wash)" stroke-width=".8" opacity="'+(.11+.16*(i%5===0))+'" d="M-25 '+(223+y)+' C265 '+(493-y*.8)+' 308 '+(84+y*1.8)+' 560 '+(308+y*.45)+' S885 '+(453-y*1.8)+' 1060 '+(156+y*.85)+'"/>';
  }
  let n=421;
  const random=()=>{n=(n*16807)%2147483647;return n/2147483647};
  for(let i=0;i<165;i++){
    svg+='<circle cx="'+random()*1000+'" cy="'+random()*550+'" r="'+(.4+random())+'" fill="'+(i%5?'#d4ebff':'#f3dcb7')+'" opacity="'+(.08+.44*random())+'"/>';
  }
  $('river').innerHTML=svg;
}

// The names below refer to independent audio parts. A part can contain more than one player.
const instruments={
  violin:['Violin I','第一小提琴','strings'],violin_2:['Violin II','第二小提琴','strings'],
  viola:['Viola','中提琴','strings'],cello:['Cello','大提琴','strings'],bass:['Double bass','低音提琴','strings'],
  harp:['Harp','竖琴','strings'],flute:['Flute','长笛','winds'],piccolo:['Piccolo','短笛','winds'],
  oboe:['Oboe','双簧管','winds'],clarinet:['Clarinet','单簧管','winds'],bassoon:['Bassoon','大管','winds'],
  horn:['French horn','圆号','brass'],horns_12:['Horns I–II','圆号 I–II','brass'],
  horns_34:['Horns III–IV','圆号 III–IV','brass'],trumpet:['Trumpet','小号','brass'],
  trombone:['Trombone','长号','brass'],trombones_12:['Trombones I–II','长号 I–II','brass'],
  trombone_3:['Trombone III','长号 III','brass'],tuba:['Tuba','大号','brass'],
  timpani:['Timpani','定音鼓','percussion'],snare:['Snare drum','小鼓','percussion'],
  bass_drum:['Bass drum','大鼓','percussion'],piatti:['Cymbals','对镲','percussion'],piano:['Piano','钢琴','keys']
};
instruments.violin_1=instruments.violin;
instruments.cymbals=instruments.piatti;

const works={
  danube:{
    title:['The Blue Danube','蓝色多瑙河'], composer:['Johann Strauss II','小约翰·施特劳斯'],
    opus:'Op. 314', key:['D major','D 大调'], meter:'3/4', edition:['Main theme','主旋律选段'],
    lead:1.65,bar:1.2, instrument:'violin',
    intro:['Watch the conductor give the upbeat. The first violins, horn and piano enter together in this D major arrangement of the waltz, played at 150 quarter notes per minute.',
      '先看指挥给出预备拍，再听第一小提琴、圆号和钢琴一起进入。这段圆舞曲主旋律改编为 D 大调，四分音符每分钟 150 拍。'],
    record:['The Golden Hall recording features 18 RevoTron players and a conductor. A 1.65-second count-in precedes 42.35 seconds of music. The stage replays the recorded simulation and choreography at 30 frames per second. Short marks indicate harp plucks and percussion attacks.',
      '金色大厅版有 18 位 RevoTron 乐手和一位指挥。演奏选段长 42.35 秒，另有 1.65 秒预备。舞台以每秒 30 帧回放原工程的仿真动作与编排。竖琴和打击乐的短标记表示起音。'],
    credits:['N. Kouremenos, <a href="https://www.mutopiaproject.org/ftp/StraussJJ/O314/blue_danube/">Mutopia-2014/03/24-519</a>. Theme transposed and reorchestrated under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Oboe I from Breitkopf und Härtel, Orch.B. 3281, IMSLP 17761, p. 1, bars 1–32. Samples include VSCO 2 CE, VCSL Steinway B (CC0) and Manuel Tabora’s viola (University of Iowa MIS).',
      '原谱由 N. Kouremenos 制作，见 <a href="https://www.mutopiaproject.org/ftp/StraussJJ/O314/blue_danube/">Mutopia-2014/03/24-519</a>。主旋律移调并重新配器，原谱及改编按 <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> 授权。双簧管谱取自 Breitkopf und Härtel，Orch.B. 3281，IMSLP 17761，第 1 页，第 1–32 小节。采样包括 VSCO 2 CE、VCSL Steinway B（CC0）及 Manuel Tabora 的中提琴录音（University of Iowa MIS）。']
  },
  radetzky:{
    title:['Radetzky March','拉德斯基进行曲'], composer:['Johann Strauss I','老约翰·施特劳斯'],
    opus:'Op. 228', key:['D major','D 大调'],meter:'2/2',edition:['Full march','全曲'],lead:.2,bar:16/15,instrument:'violin_1',
    intro:['Listen for the two groups of three opening accents. The violin theme slips in quietly at 0:04. The trio moves to A major around 0:56, and the opening returns at 1:51.',
      '开头先听两组三连击。约 0:04，小提琴轻声带入主题。约 0:56，三声中部转入 A 大调，1:51 回到开头。'],
    record:['This 19-track Astra recording follows Weninger’s orchestration, including repeats. The 16 wind and string parts combine independently simulated lines and two rounds of overdubs. Each 3D view follows the first desk of its part, with the rests and repeats restored. The note display and solo audio cover the whole part. Piccolo uses the flute model. The snare, bass drum and cymbals follow the score, with recorded gestures retimed to each attack.',
      'Astra 的 19 轨录音采用 Weninger 编配，包含反复段。16 个管弦乐声部由独立仿真轨迹及两轮补录合成。三维镜头展示各声部第一席的动作，已还原休止与反复。音符条和单听音轨覆盖整个声部。短笛沿用长笛模型。小鼓、大鼓和对镲由乐谱触发，按起音时间重排已有的击打动作。'],
    credits:['Johann Strauss I, arranged by Leopold Weninger. Score typeset by Predrag Vasić, 2019, <a href="https://imslp.org/wiki/Radetzky-Marsch%2C_Op.228_%28Strauss_Sr.%2C_Johann%29">IMSLP #593660</a>. Transcription, adaptation and sampled performance by Roborchestra. <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a> applies to these parts and audio. Samples from VSCO 2 CE, Virtuosity Drums, Karoryfer × Bigcat and University of Iowa MIS (Manuel Tabora).',
      '老约翰·施特劳斯作曲，Leopold Weninger 编配，Predrag Vasić 制谱（2019），见 <a href="https://imslp.org/wiki/Radetzky-Marsch%2C_Op.228_%28Strauss_Sr.%2C_Johann%29">IMSLP #593660</a>。Roborchestra 转写、改编并制作采样演奏，分谱和音频按 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a> 授权，限非商业用途。采样来自 VSCO 2 CE、Virtuosity Drums、Karoryfer × Bigcat 及 University of Iowa MIS（Manuel Tabora）。']
  },
  joy:{
    title:['Ode to Joy','欢乐颂'], composer:['Ludwig van Beethoven','路德维希·范·贝多芬'],
    opus:'Op. 125',key:['D major','D 大调'],meter:'4/4',edition:['Theme excerpt','主题选段'],
    lead:.75,bar:240/114,instrument:'violin',
    intro:['The finale of Beethoven’s Ninth Symphony opens up here into a nine-part arrangement. Follow the violin melody, then switch to the harp to hear the broken chords underneath it.',
      '这段九声部改编选自贝多芬第九交响曲终乐章。先跟随小提琴听主题，再切到竖琴，听旋律下方流动的分解和弦。']
  },
  world:{
    title:['From the New World','自新世界交响曲'],composer:['Antonín Dvořák','安东宁·德沃夏克'],
    opus:'Op. 95', key:['E minor','E 小调'], meter:'4/4',edition:['Theme adaptation','主题改编'],
    lead:.75,bar:240/104,instrument:'violin',
    intro:['This short arrangement draws on the Largo melody from Dvořák’s Ninth Symphony. Listen to the flute answer the strings, then follow the bass line beneath the melody.',
      '这段改编取材于德沃夏克第九交响曲第二乐章的广板旋律。可以先听长笛和弦乐的呼应，再单独听旋律下方的低音线。']
  },
  canon:{
    title:['Canon in D','D 大调卡农'],composer:['Johann Pachelbel','约翰·帕赫贝尔'],
    key:['D major','D 大调'],meter:'4/4',bar:240/76,
    intro:['Follow the left hand through the repeating eight-chord progression. Above it, the right hand fills in the melody with runs and rolled chords.',
      '跟着左手听反复出现的八和弦进行，再看右手怎样用跑动的音阶和琶音铺开旋律。']
  },
  moonlight:{
    title:['Clair de lune','月光'],composer:['Claude Debussy','克洛德·德彪西'],
    key:['D♭ major','降 D 大调'],meter:'9/8',bar:540/62,flats:true,
    intro:['Debussy’s opening phrase is arranged for concert harp. Watch how the fingers release successive strings just a little apart to give a chord its shimmer.',
      '德彪西《月光》的开头改编为音乐会竖琴独奏。观察手指怎样依次放开琴弦，让和弦里的音错开一点响起。']
  },
  greensleeves:{
    title:['Greensleeves','绿袖子'],composer:['Traditional English melody','英格兰传统民歌'],
    key:['A minor','A 小调'],meter:'6/8',bar:360/104,
    intro:['Listen for the pickup in the right hand. The left hand breaks the accompaniment into a gently rocking pattern beneath this traditional melody.',
      '留意右手奏出的弱起。左手把和弦拆开，轻轻摇摆的伴奏衬托着这首传统民歌的旋律。']
  }
};
for(const key of ['joy','world'])Object.assign(works[key],{
  record:['These nine parts come from a recorded RevoTron ensemble. The mix, individual recordings and attacks follow the original performance. The harp gestures are reconstructed from its part using inverse kinematics. The other players follow their recorded joint trajectories.',
    '九个声部取自 RevoTron 乐团的录音。合奏、分轨和起音均沿用原版记录。竖琴机位按原分谱用逆运动学重建，其他乐手回放录制的关节轨迹。'],
  credits:['Theme arranged by Roborchestra. Instrument samples include VSCO 2 CE and the Versilian Community Sample Library (CC0).',
    '主题由 Roborchestra 改编。乐器采样包括 VSCO 2 CE 和 Versilian Community Sample Library（CC0）。']
});
for(const key of ['canon','moonlight','greensleeves'])Object.assign(works[key],{
  instrument:'harp',lead:.75,recital:true,edition:['Harp solo','竖琴独奏'],
  record:['This RevoTron performance on a 32-string concert harp uses recorded hand movements and string releases. The pluck list includes every detected release, including brushes against adjacent strings. A short note mark indicates the release, even as the string continues to resonate.',
    '这一版使用 RevoTron 在 32 弦音乐会竖琴上的手部动作和琴弦释放记录。拨弦列表包含实际记录到的每次释放，也包括手指擦过邻弦的声音。短音符标记表示拨弦瞬间，琴弦随后仍有余音。'],
  credits:['Concert harp arrangement by Roborchestra. Versilian Community Sample Library, concert harp (CC0). Vienna Musikvereinsaal impulse response from Voxengo.',
    'Roborchestra 竖琴改编。音乐会竖琴采样来自 Versilian Community Sample Library（CC0）。维也纳金色大厅空间响应来自 Voxengo。']
});

const messages={
  language:['Language','语言'], program:['Program notes','演出手册'], close:['Close','关闭'],
  full:['Full screen','全屏'],exit:['Exit full screen','退出全屏'],choose:['Choose piece','选曲'],
  library:['Choose a piece','选择曲目'],orchestral:['Orchestra','管弦乐合奏'],harpSolos:['Harp solos','竖琴独奏'],
  views:['Stage views','舞台视角'],player:['Player','乐手'],orchestra:['Orchestra','全团'],
  conductor:['Conductor','指挥'], ensemble:['Full orchestra','全体乐手'], violin:['Violin','小提琴'],
  replay:['Performance replay','演奏回放'],angles:['Camera angles','特写机位'],portrait:['Full view','全貌'],
  left:['Left hand','左手'],right:['Right hand','右手'],index:['Index','食指'],thumb:['Thumb','拇指'],
  middle:['Middle','中指'],ring:['Ring','无名指'],zoomIn:['Zoom in','放大'],zoomOut:['Zoom out','缩小'],
  reset:['Reset view','恢复视角'],wideHint:['Select a player · Drag to rotate','点选乐手 · 拖动旋转'],
  rotate:['Drag to rotate','拖动旋转乐手'],soloHint:['Tap headphones to solo','点耳机单听'],
  pluckHint:['Select a note to replay','点音符回听'],note:['Note','当前音符'],active:['Playing','发声声部'],
  ready:['Ready','预备'],rest:['Rest','休止'],strike:['Strike','击打'],jump:['First note','跳至入场'],
  jumpHint:['Play from just before the first note','从第一音前半秒开始播放'],seekNotes:['Seek in the score','在声部音符中定位'],
  play:['Play','播放'],pause:['Pause','暂停'],restart:['Back to start','回到开头'],loop:['Loop','循环播放'],
  transport:['Playback controls','播放控制'],seek:['Playback position','播放进度'],speed:['Playback speed','播放速度'],
  mute:['Mute','静音'],unmute:['Unmute','取消静音'],volume:['Volume','音量'],all:['All','全部'],
  parts:['Parts','乐团声部'],plucks:['Harp plucks','竖琴拨弦'],filter:['Filter by family','按乐器组筛选'],
  filterHands:['Filter by hand','按手筛选'],fullMix:['Full mix','合奏'],solo:['Solo','单听'],
  restore:['Full mix','恢复合奏'],listen:['Solo part','只听此声部'],strings:['Strings','弦乐'],
  winds:['Winds','木管'],brass:['Brass','铜管'],percussion:['Perc.','打击'],keys:['Keys','键盘'],
  percussionLong:['Percussion','打击乐'],windsLong:['Woodwinds','木管'],oneHarp:['Solo harp','竖琴独奏'],
  stageLabels:['Stage','舞台'],scoreLed:['Score cues','按谱触发'],desk:['Desk 1','第一席'],
  gesture:['Score gestures','按谱重建'], loading:['Loading stage…','正在载入舞台…'],
  restoring:['Restoring stage…','正在恢复舞台…'],
  stageDownload:['Couldn’t load this view. Audio and notes are still available.','此镜头加载失败，仍可听分轨和查看音符。'],
  retryStage:['Retry','重试'],
  stageError:['3D needs WebGL 2 and gzip support. Audio and notes are still available.','三维舞台需要支持 WebGL 2 和解压缩功能的新版浏览器。仍可听分轨和查看音符。'],
  fullscreenError:['Full screen is unavailable in this window.','当前窗口无法全屏，请在浏览器中打开网站。'],
  decodeError:['This track needs a browser that can play MP3 audio.','这条音轨无法解码，请用支持 MP3 的浏览器打开。'],
  playError:['Playback could not start. Press Play to retry.','浏览器未能播放音频，请再次点播放。'],
  rotateKeys:['Drag to rotate, scroll or pinch to zoom, double-click to reset. Use arrow keys, plus, minus or 0.','拖动旋转、滚轮或双指缩放、双击复位。也可使用方向键、加减键或数字 0。'],
  follow:['Follow a player','跟着一个乐手听'],followHarp:['Follow the hands','跟着双手听'],
  recording:['Performance','演奏记录'],credit:['Score and samples','乐谱与采样'],
  help:['Select a part to change the camera. Select its headphones to listen alone, or again to restore the mix. In Orchestra view, gold rings show which parts are sounding. Select a robot for a close-up.',
    '点击声部名切换镜头，点耳机单听，再点一次恢复合奏。全团视角下，金色光圈表示此刻有声音的声部。点击机器人切换至特写。'],
  harpHelp:['Filter the plucks by hand. Each row shows the time, pitch and finger. Select a row to hear the lead-in, or choose a hand camera to follow the gesture.',
    '可以按左右手筛选拨弦记录，每行显示时间、音高和使用的手指。点选一行从该音稍前开始听，或切换到手部特写观察动作。'],
  controls:['Drag to rotate, pinch or scroll to zoom, and double-click to reset. Space toggles playback. Left and right skip two seconds. With the stage focused, the arrow keys rotate the view.',
    '拖动模型可旋转，滚轮或双指缩放，双击复位。空格播放或暂停，左右方向键前后移动两秒。聚焦三维画面后，方向键用于旋转。'],
  mixInfo:['The mix is stereo. Solo tracks are level-adjusted mono recordings. Each waveform is scaled to its own track.','合奏使用立体声混音，单听使用调整过音量的单声道分轨。波形按每轨自身的响度范围归一化。'],
  description:['Explore The Blue Danube in 3D with Roborchestra. Follow the robot musicians, listen to individual parts and explore each note.','在三维舞台上欣赏 Roborchestra 演奏的《蓝色多瑙河》，单听声部，查看每个音符。']
};
let language='en';
try{if(localStorage.getItem('roborchestra.language')==='zh')language='zh'}catch{}
const local=pair=>pair[language==='en'?0:1];
const tr=key=>local(messages[key]);
function partName(id){
  if(id==='all')return tr('ensemble');
  if(id==='conductor')return tr('conductor');
  if(id==='violin'&&piece!=='danube')return tr('violin');
  return local(instruments[id]);
}
function caption(){
  if(view!=='part')return tr('stageLabels')+'  ·  '+ids.length;
  if(work.recital)return tr('oneHarp');
  const family=instruments[selected][2];
  const group=tr(family==='percussion'||family==='winds'?family+'Long':family);
  if(piece==='radetzky')return group+'  ·  '+tr(family==='percussion'?'scoreLed':'desk');
  if(piece!=='danube'&&selected==='harp')return tr('gesture');
  return group+'  ·  '+String(ids.indexOf(selected)+1).padStart(2,'0');
}
function label(el,text){
  el.title=text;el.setAttribute('aria-label',text);
}
function showTitle(){
  const chinese=language==='zh', title=local(work.title);
  if(!embedded){
    document.documentElement.lang=chinese?'zh-CN':'en';
    document.title=title+' · Roborchestra';
    document.querySelector('meta[name="description"]').content=tr('description');
  }
  $('work').textContent=title;
  const composer=local(work.composer);
  const name=chinese||!work.opus?composer:
    composer.replace(/^(Ludwig van |Antonín )/,'<span class="given">$1</span>');
  const byline=[name+(work.opus?' <b>'+work.opus+'</b>':''),local(work.key),
    work.meter+(chinese?' 拍':''),local(work.edition)];
  $('byline').innerHTML=byline.map(x=>'<span>'+x+'</span>').join('');
  $('about-title').textContent=title;
  $('program-code').textContent='Roborchestra  /  '+(work.opus||local(work.composer));
  $('about').innerHTML='<p>'+local(work.intro)+'</p><h3>'+tr(work.recital?'followHarp':'follow')+
    '</h3><p>'+tr(work.recital?'harpHelp':'help')+'</p><p>'+tr('controls')+'</p><h3>'+tr('recording')+
    '</h3><p>'+local(work.record)+'</p>'+(work.recital?'':'<p>'+tr('mixInfo')+'</p>')+
    '<h3>'+tr('credit')+'</h3><p class="credits">'+local(work.credits)+'</p>';
  $$('#about a').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
  $$('[data-text]').forEach(el=>el.textContent=tr(el.dataset.text));
  $$('[data-label]').forEach(el=>label(el,tr(el.dataset.label)));
  $$('[data-lang]').forEach(el=>action(el,el.dataset.lang===language));
}
function library(){
  const box=$('repertoire');
  box.replaceChildren();
  let heading;
  Object.entries(works).forEach(([key,w],i)=>{
    const section=w.recital?'harpSolos':'orchestral';
    if(section!==heading){
      const h=document.createElement('h3');
      h.textContent=tr(section);
      box.append(h);heading=section;
    }
    const b=document.createElement('button');
    b.dataset.piece=key;b.className='piece';
    if(key===piece)b.setAttribute('aria-current','true');
    const item=recordings[key];
    const title=local(w.title),subtitle=local(w.composer);
    b.innerHTML='<span class="index">'+(key===piece?symbol('wave'):String(i+1).padStart(2,'0'))+
      '</span><span class="piece-name"><strong>'+title+'</strong><small>'+subtitle+
      '</small></span>';
    box.append(b);
    if(!item){
      b.disabled=true;
      b.insertAdjacentHTML('beforeend','<span class="soon">(soon)</span>');
      return;
    }
    const count=Object.keys(item.stage.players).length-Number(!!item.stage.players.conductor);
    const kind=w.recital?tr('oneHarp'):language==='en'?count+' parts':count+' 个声部';
    b.insertAdjacentHTML('beforeend','<span class="piece-meta"><time>'+clock(item.duration)+'</time><small>'+kind+'</small></span>');
    b.onclick=()=>{
      $('library').close();
      if(key!==piece)changePiece(key);
    };
  });
}

// One native media clock drives the score, motion and waveforms. Solo changes the
// media source at the same time, so a second clock can never drift against it.
function playback(redraw,report){
  const sounds=new Map();
  let media,role,sources,length,playing=false,loop=false,rate=1,gain=.85,muted=false;
  let request=0;
  const limit=x=>Math.min(length,Math.max(0,x));
  const time=()=>media?limit(media.currentTime):0;
  function volume(){
    media.volume=gain;
    media.muted=muted||gain===0;
  }
  function prepare(id) {
    if(sounds.has(id))return sounds.get(id);
    const m=new Audio();
    m.preload='metadata';
    m.preservesPitch=true;
    m.src=sources[id].url?(project?.base||'')+sources[id].url:URL.createObjectURL(new Blob([rawBytes(sources[id].sound)],{type:'audio/mpeg'}));
    m.onended=()=>{if(media===m&&!loop){playing=false;redraw()}};
    m.onerror=()=>{if(media===m){playing=false;report('decodeError');redraw()}};
    m.onseeked=m.onloadedmetadata=()=>{if(media===m)redraw()};
    sounds.set(id,m);
    return m;
  }
  function start(){
    project?.onPlay();
    if(time()>=length-.005)media.currentTime=0;
    const serial=++request;
    playing=true;
    report('');
    media.play().catch(e=>{
      if(request!==serial)return;
      playing=false;report('playError');redraw();
      console.warn(e.name);
    });
    redraw();
  }
  function pause(){request++;playing=false;media.pause();redraw()}
  function choose(id) {
    if(id===role)return;
    const t=time();
    ++request;
    media?.pause();
    role=id;
    media=prepare(id);
    media.loop=loop;media.defaultPlaybackRate=media.playbackRate=rate;
    media.currentTime=t;
    volume();
    if(playing)start();
    redraw();
  }
  function load(recording){
    ++request;
    media=null;role=null;
    for(const m of sounds.values()){
      m.pause();
      m.onerror=m.onended=m.onloadedmetadata=m.onseeked=null;
      if(m.src.startsWith('blob:'))URL.revokeObjectURL(m.src);
      m.removeAttribute('src');m.load();
    }
    sounds.clear();
    sources=recording.music;length=recording.duration;
    report('');
    choose(sources.master?'master':'harp');
  }
  return {
    load,choose,prepare,time,start,pause,
    get playing(){return playing},
    get id(){return role},
    get quiet(){return muted||gain===0},
    seek(t){media.currentTime=limit(t);redraw()},
    speed(value){rate=value;media.defaultPlaybackRate=media.playbackRate=rate},
    repeat(value){loop=value;media.loop=loop},
    level(value){gain=value;muted=false;volume()},
    mute(value){muted=value;volume()}
  };
}

// The embedded score sits on paper. The standalone score sits on a dark panel.
const scoreInk=project ? {
  cursor:'#9b4521', played:'#a05b31', upcoming:'#a29281', grid:'#80572821',
  live:'#923d13', liveChord:'#8d3a11', playedNote:'#b77742', note:'#908071', ensemble:'#a39381', past:'#b77946'
} : {
  cursor:'#f7d495', played:'#f1ce93', upcoming:'#7794b7', grid:'#91b7d51c',
  live:'#ffe5ae', liveChord:'#ffe7ad', playedNote:'#e2ba7c', note:'#8cafcd', ensemble:'#7498b9', past:'#b99b6c'
};
const stripCache=new WeakMap();
function dimensions(el){
  const ratio=Math.min(2,window.devicePixelRatio||1);
  const width=el.clientWidth,height=el.clientHeight;
  if(!width||!height)return;
  const w=Math.round(width*ratio),h=Math.round(height*ratio);
  if(el.width!==w||el.height!==h){el.width=w;el.height=h;stripCache.delete(el)}
}

function stripe(levels){
  let path='';
  const bars=44, step=levels.length/bars;
  for(let i=0;i<bars;i++){
    const height=Math.max(1,Math.round(Math.max(...levels.slice(Math.floor(i*step),Math.ceil((i+1)*step)))*.215));
    path+='M'+(i*2+1)+' '+(12-height/2)+'v'+height;
  }
  return '<svg viewBox="0 0 88 24" preserveAspectRatio="none" aria-hidden="true"><path d="'+path+'" stroke="currentColor" stroke-width="1.32"/></svg>';
}
// Reuse the canvas pixels outside the old/new playheads and any crossing notes.
// Clip at whole backing pixels so consecutive frames leave no antialiased seams.
function strip(canvas,t,source,prepare,draw){
  const ctx=canvas.getContext('2d');
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const pw=canvas.width,ph=canvas.height,s=pw/w,position=w*t/duration;
  let state=stripCache.get(canvas),left=0,right=pw;
  if(!state||state.source!==source||state.w!==w||state.h!==h||
     state.pw!==pw||state.ph!==ph||state.duration!==duration){
    state={source,w,h,pw,ph,duration,...prepare(w,h)};
    stripCache.set(canvas,state);
  }else{
    const pad=Math.max(6,state.span+1);
    left=Math.max(0,Math.floor((Math.min(state.position,position)-pad)*s));
    right=Math.min(pw,Math.ceil((Math.max(state.position,position)+pad)*s));
  }
  ctx.save();
  ctx.resetTransform();
  ctx.beginPath();ctx.rect(left,0,right-left,ph);ctx.clip();
  ctx.clearRect(left,0,right-left,ph);
  ctx.setTransform(s,0,0,ph/h,0,0);
  const from=(left/s-state.span-1)*duration/w,to=(right/s+1)*duration/w;
  draw(ctx,w,h,state,from,to);
  const x=Math.max(1,Math.min(w-1,position));
  ctx.fillStyle=scoreInk.cursor;
  ctx.fillRect(x-1,0,2,h);
  ctx.beginPath();ctx.moveTo(x-4,0);ctx.lineTo(x+4,0);ctx.lineTo(x,5);ctx.fill();
  ctx.restore();
  state.position=position;
}
function wave(canvas,levels,time){
  strip(canvas,time,levels,(w,h)=>{
    const n=Math.max(1,Math.min(440,Math.floor(w/3.2)));
    const bars=[];
    for(let i=0;i<n;i++){
      let v=0;
      for(let j=Math.floor(i*levels.length/n);j<Math.ceil((i+1)*levels.length/n);j++)v=Math.max(v,levels[j]);
      bars.push(Math.max(2,v*.009*h));
    }
    return {bars,span:Math.max(w/n,2)};
  },(ctx,w,h,{bars},from,to)=>{
    const n=bars.length;
    for(let i=Math.max(0,Math.floor(from*n/duration));i<n&&i/n<=to/duration;i++){
      const len=bars[i];
      ctx.fillStyle=i/n<time/duration?scoreInk.played:scoreInk.upcoming;
      ctx.fillRect(i*w/n+1,(h-len)/2,Math.max(1,w/n-1.5),len);
    }
  });
}
// The recordings are sorted by onset. Include notes extending into the clip.
function firstNote(notes,from){
  let lo=0,hi=notes.length;
  while(lo<hi){
    const mid=(lo+hi)>>1;
    if(notes[mid][0]<from)lo=mid+1;else hi=mid;
  }
  return lo;
}
function noteSpan(notes,w){
  return Math.max(3,w*notes.reduce((longest,n)=>Math.max(longest,n[1]),0)/duration);
}
function pitchName(n){
  if(n===null)return tr('strike');
  if(work.flats)return ['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'][n%12]+(Math.floor(n/12)-1);
  return ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'][n%12]+(Math.floor(n/12)-1);
}
function roll(canvas,notes,time){
  const live=[];
  strip(canvas,time,notes,w=>{
    const keys=notes.map(e=>e[2]??0);
    return {span:noteSpan(notes,w),bottom:Math.min(...keys),top:Math.max(...keys)};
  },(ctx,w,h,{bottom,top},from,to)=>{
    ctx.fillStyle=scoreInk.grid;
    for(let j=0;j<5;j++)ctx.fillRect(0,Math.round((h-6)*j/4)+3,w,1);
    const stride=work.bar*Math.max(1,Math.ceil(duration/(14*work.bar)));
    for(let t=work.lead;t<=duration;t+=stride)ctx.fillRect(Math.round(w*t/duration),0,1,h);
    for(let i=firstNote(notes,from);i<notes.length&&notes[i][0]<=to;i++){
      const [t,d,n]=notes[i];
      const y=top===bottom?h/2:5+(h-10)*(top-(n??0))/(top-bottom);
      const active=t<=time&&time<t+d;
      if(active)live.push(pitchName(n));
      const width=Math.max(active?3:1.3,w*d/duration-.7);
      ctx.fillStyle=active?scoreInk.live:time>=t?scoreInk.playedNote:scoreInk.note;
      ctx.beginPath();ctx.roundRect(w*t/duration,y-(active?3:2),width,active?6:4,2);ctx.fill();
    }
  });
  return live.length?[...new Set(live)].join(' '):time<notes[0][0]?tr('ready'):tr('rest');
}

// In wide views, give each seat one lane rather than duplicating the mix waveform.
function ensemble(canvas,music,ids,t){
  strip(canvas,t,ids,w=>{
    const lanes=ids.map(id=>music[id].notes);
    return {lanes,span:Math.max(...lanes.map(notes=>noteSpan(notes,w)))};
  },(ctx,w,h,{lanes},from,to)=>{
    const dy=h/lanes.length;
    for(let i=0;i<lanes.length;i++){
      const notes=lanes[i];
      for(let j=firstNote(notes,from);j<notes.length&&notes[j][0]<=to;j++){
        const [time,d]=notes[j];
        ctx.fillStyle=time<=t?(time+d>t?scoreInk.liveChord:scoreInk.past):scoreInk.ensemble;
        ctx.fillRect(w*time/duration,i*dy,Math.max(w*d/duration-.5,1.5),dy*.77);
      }
    }
  });
}

const panel=project?.root||document;
const embedded=!!project;
const $=id=>panel.getElementById(id);
const $$=s=>Array.from(panel.querySelectorAll(s));
const recordings={
  danube:{stage:concert,music:danubeAudio,duration:concert.frames/concert.fps},
  
};
const pad=n=>String(n).padStart(2,'0');
const clock=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
const action=(el,value)=>el.setAttribute('aria-pressed',String(value));
const timeline=$$('.scrub input');
const focusId=()=>view==='part'?selected:view;
let piece,work,music,duration,ids,selected,rows,group,plucks;
let view='part',camera='portrait',solo=false;
let stage,engine,player,queued=false,dirty=true,previous=-1,wasPlaying=false;
let waiting='loading',error='',manualScroll=0,lastPluck=-1;
let visible=true,lastFrame=-1;

function iconButton(el,style,key){
  el.firstElementChild.innerHTML=symbol(style);
  label(el,tr(key));
}
function alertUser(key){
  error=key;
  $('error').textContent=key?tr(key):'';
  $('error').hidden=!key;
}
function status(key,progress=''){
  waiting=key;
  $('wait').hidden=!key;
  $('wait').classList.toggle('progress',!!progress);
  $('wait-text').textContent=progress||(key?tr(key):'');
  $('retry-stage').hidden=key!=='stageDownload';
}
function schedule(){
  if(!queued){queued=true;requestAnimationFrame(update)}
}
function refresh(){dirty=true;schedule()}
function playbackLabel(){
  const key=player.playing?'pause':'play';
  iconButton($('play'),key,key);
}
function update(timestamp){
  queued=false;
  const t=player.time(),running=player.playing;
  // The full ensemble has 30 motion samples/sec. Use real frame time for
  // throttling, so scrubbing, camera input and slow playback stay responsive.
  const frame=Math.floor(timestamp*(view==='all'?30:60)/1000);
  if(dirty||running!==wasPlaying||(frame!==lastFrame&&t!==previous)){
    lastFrame=frame;
    if(running!==wasPlaying){playbackLabel();wasPlaying=running}
    stage?.draw(t);
    const index=Math.floor(t*20);
    const elapsed=clock(t);
    if($('elapsed').textContent!==elapsed)$('elapsed').textContent=elapsed;
    $('parts').style.setProperty('--playhead',t/duration*100+'%');
    if(dirty||index!==Math.floor(previous*20)){
      $('parts').style.setProperty('--running',t>0?'.82':'0');
      if(!work.recital)for(const id of ids)rows[id].classList.toggle('sounding',music[id].levels[index]>4);
    }
    if(work.recital)followPlucks(t);
    for(const el of timeline){
      el.value=t;
      if(el.getAttribute('aria-valuetext')!==elapsed)el.setAttribute('aria-valuetext',elapsed);
    }
    wave($('progress'),music[player.id].levels,t);
    if(view==='part'){
      const text=roll($('notes'),music[selected].notes,t);
      $('pitch').textContent=text;
      $('pitch').classList.toggle('chord',text.length>5);
    }else{
      ensemble($('notes'),music,ids,t);
      $('pitch').textContent=ids.filter(id=>music[id].levels[index]>4).length+' / '+ids.length;
      $('pitch').classList.remove('chord');
    }
    previous=t;dirty=false;
  }
  if(running&&visible)schedule();
}
function resize(){
  for(const canvas of [$('robot'),$('floor'),$('notes'),$('progress')])dimensions(canvas);
  refresh();
}
function updateFocus(reset=true){
  const part=view==='part';
  if(!part||work.recital)solo=false;
  const name=partName(focusId());
  $('part').textContent=name;$('part-tag').textContent=caption();
  $('robot').setAttribute('aria-label',name+'. '+tr('rotateKeys'));
  $('roll-label').textContent=tr(part?'note':'active');
  $('wideHint').hidden=view!=='all';
  panel.querySelector('.angles').hidden=view==='all';
  $('solo').hidden=!part||work.recital;
  $('enter').hidden=!part;
  $('stage').classList.toggle('recital',!!work.recital);
  action($('solo'),solo);
  $('solo').lastElementChild.textContent=tr(solo?'restore':'listen');
  $('list-mode').firstElementChild.innerHTML=symbol(solo?'phones':'wave');
  $('list-mode').lastElementChild.textContent=tr(work.recital?'oneHarp':solo?'solo':'fullMix');
  $$('[data-view]').forEach(el=>action(el,el.dataset.view===view));
  $$('[data-cam]').forEach(el=>action(el,el.dataset.cam===camera));
  if(!work.recital)for(const id of ids){
    const active=id===selected&&part;
    rows[id].classList.toggle('active',active);
    action(rows[id].firstElementChild,active);
    const ear=rows[id].lastElementChild;
    action(ear,active&&solo);
    label(ear,active&&solo?tr('restore'):tr('solo')+' '+partName(id));
  }
  if(reset&&stage)focusStage();
  player.choose(work.recital?'harp':solo?selected:'master');
  resize();
}
function scrollStage(){
  if(embedded && !document.fullscreenElement){
    if(panel.host.clientWidth<=680)project.onFocus();
    return;
  }
  if(matchMedia('(max-width:680px)').matches&&$('stage').getBoundingClientRect().top< -60){
    $('stage').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
}
function moveTo(id,listen){
  if(listen)solo=!(view==='part'&&selected===id&&solo);
  view='part';selected=id;
  updateFocus();scrollStage();
}
function inList(row){
  const list=$('parts'),box=list.getBoundingClientRect(),item=row.getBoundingClientRect();
  if(item.bottom>box.bottom||item.top<box.top)list.scrollTop+=item.top-box.top-.35*box.height;
}
function chooseSeat(id){
  if(id==='conductor'){panel.querySelector('[data-view="conductor"]').click();return}
  if(rows[id].hidden)filter('all');
  moveTo(id,false);inList(rows[id]);
}
function jump(t){
  player.seek(Math.max(0,t));if(!player.playing)player.start();
}
function followPlucks(t){
  let latest=-1;
  for(let i=0;i<plucks.length&&plucks[i].at<=t;i++)if(!plucks[i].row.hidden)latest=i;
  if(latest===lastPluck)return;
  if(lastPluck>=0)plucks[lastPluck].button.removeAttribute('aria-current');
  lastPluck=latest;
  if(latest>=0){
    const {button,row}=plucks[latest];
    button.setAttribute('aria-current','true');
    if(performance.now()>manualScroll&&!$('parts').matches(':focus-within'))inList(row);
  }else if(!t)$('parts').scrollTop=0;
}
function pluckList(){
  plucks=music.harp.notes.map(([at,,midi,hand,finger])=>{
    const row=document.createElement('div'),button=document.createElement('button');
    row.setAttribute('role','listitem');
    button.className='pluck';button.dataset.hand=hand;
    const stamp=clock(at)+'.'+pad(Math.floor(at*100)%100);
    button.innerHTML='<time>'+stamp+'</time><strong>'+pitchName(midi)+'</strong><span>'+
      tr(hand)+'</span><small>'+tr(finger)+'</small>';
    button.onclick=()=>{jump(at-.25);scrollStage()};
    row.append(button);$('parts').append(row);
    return {at,hand,row,button};
  });
}
function seatList(){
  rows={};
  ids.forEach((id,index)=>{
    const row=document.createElement('div');
    row.className='row';row.setAttribute('role','listitem');row.dataset.id=id;
    row.innerHTML='<button class="choose"><span class="seatno">'+pad(index+1)+
      '</span><span class="seatname">'+partName(id)+'</span><span class="mini">'+stripe(music[id].levels)+
      '</span></button><button class="listen"><i>'+symbol('phones')+'</i></button>';
    label(row.firstElementChild,partName(id));
    row.firstElementChild.onclick=()=>moveTo(id,false);
    row.lastElementChild.onclick=()=>moveTo(id,true);
    row.lastElementChild.onpointerenter=()=>player.prepare(id);
    $('parts').append(row);rows[id]=row;
  });
}
function filter(name){
  group=name;
  $$('#groups button').forEach(el=>action(el,el.dataset.group===group));
  if(work.recital){
    for(const {row,hand} of plucks)row.hidden=group!=='all'&&hand!==group;
    $('count').textContent=plucks.filter(x=>!x.row.hidden).length;
  }else{
    for(const id of ids)rows[id].hidden=group!=='all'&&instruments[id][2]!==group;
    $('count').textContent=ids.length;
  }
  $('parts').scrollTop=0;refresh();
}
function populate(){
  $('groups').replaceChildren();$('parts').replaceChildren();lastPluck=-1;
  const filters=work.recital?['left','right']:[...new Set(ids.map(id=>instruments[id][2]))];
  for(const name of ['all',...filters]){
    const b=document.createElement('button');
    b.dataset.group=name;b.textContent=tr(name);
    if(name==='percussion'||name==='winds')label(b,tr(name+'Long'));
    b.onclick=()=>filter(name);
    $('groups').append(b);
  }
  $('groups').setAttribute('aria-label',tr(work.recital?'filterHands':'filter'));
  $('list-title-text').textContent=tr(work.recital?'plucks':'parts');
  $('guide-text').textContent=tr(work.recital?'pluckHint':'soloHint');
  panel.querySelector('.guide i').innerHTML=symbol(work.recital?'cue':'phones');
  panel.querySelector('.switch').hidden=!!work.recital;
  panel.querySelector('[data-view="conductor"]').hidden=!recordings[piece].stage.players.conductor;
  panel.querySelector('.seats').classList.toggle('recital',!!work.recital);
  if(work.recital)pluckList();else seatList();
  filter(group);
}
function volume(){
  const quiet=player.quiet;
  iconButton($('mute'),quiet?'muted':'sound',quiet?'unmute':'mute');
  $('volume').style.setProperty('--vol',(quiet?0:$('volume').value*100)+'%');
}
function fullscreen(){
  const on=document.fullscreenElement;
  iconButton($('full'),on?'exit':'full',on?'exit':'full');
}
function translate(){
  const pos=$('parts').scrollTop;
  showTitle();library();populate();
  playbackLabel();volume();fullscreen();
  if(!$('wait').classList.contains('progress'))status(waiting);
  alertUser(error);
  updateFocus(false);
  $('parts').scrollTop=pos;
}
function changePiece(key,fromURL=false,seat){
  if(!Object.hasOwn(recordings,key))return;
  if(!fromURL){
    if(embedded)project.onPiece(key);
    else if(location.hash!=='#'+key)location.hash=key;
  }
  const data=recordings[key];
  piece=key;work=works[key];music=data.music;duration=data.duration;
  ids=Object.keys(data.stage.players).filter(id=>id!=='conductor');
  selected=work.instrument;view='part';camera='portrait';solo=false;group='all';
  manualScroll=0;previous=-1;
  $('parts').scrollTop=0;$('length').textContent=clock(duration);
  for(const el of timeline)el.max=duration;
  stage=null;
  player.load(data);
  translate();
  if(seat)focusPart(seat);
  if(engine)loadStage();
}
function wireDialogs(){
  $('choose-piece').onclick=()=>{
    $('library').showModal();
    panel.querySelector('.piece[aria-current]').focus();
  };
  $('book').onclick=()=>{$('program').showModal();$('program').scrollTop=0};
  for(const dialog of $$('dialog')){
    dialog.onclick=e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
    };
  }
  $('repertoire').onkeydown=e=>{
    const choices=$$('.piece:enabled'),i=choices.indexOf(e.target);
    if(i===-1)return;
    const to={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:choices.length-1}[e.key];
    if(to!==undefined){e.preventDefault();choices[(to+choices.length)%choices.length].focus()}
  };
}
function focusPart(id){
  if(piece!=='danube'||!ids.includes(id))return;
  camera='portrait';
  solo=false;
  chooseSeat(id);
  player.seek(Math.max(0,music[id].notes[0][0]-.3));
}
function availablePiece(key){
  if(Object.hasOwn(recordings,key))return key;
  if(Object.hasOwn(works,key)&&location.hash==='#'+key){
    history.replaceState(history.state,'','#danube');
  }
  return 'danube';
}
function cuePiece(requested,id){
  const key=availablePiece(requested);
  for(const dialog of $$('dialog[open]'))dialog.close();
  if(piece!==key)changePiece(key,true,id);
  else if(id)focusPart(id);
}
function setLanguage(lang){
  if(language===lang)return;
  language=lang;
  translate();
}
function setup(){
  if(embedded)language=project.lang;
  $$('[data-icon]').forEach(el=>el.innerHTML=symbol(el.dataset.icon));
  river();wireDialogs();
  player=playback(refresh,alertUser);
  $$('[data-lang]').forEach(b=>b.onclick=()=>{
    if(language===b.dataset.lang)return;
    language=b.dataset.lang;
    try{localStorage.setItem('roborchestra.language',language)}catch{}
    translate();
  });
  $$('[data-view]').forEach(el=>el.onclick=()=>{
    view=el.dataset.view;camera='portrait';updateFocus();
  });
  $$('[data-cam]').forEach(el=>el.onclick=()=>{
    camera=el.dataset.cam;updateFocus();
  });
  for(const event of ['wheel','touchstart','pointerdown']){
    $('parts').addEventListener(event,()=>{manualScroll=performance.now()+3500},{passive:true});
  }
  $('solo').onclick=()=>moveTo(selected,true);
  $('plus').onclick=()=>stage?.magnify(1.22);
  $('minus').onclick=()=>stage?.magnify(1/1.22);
  $('reset').onclick=()=>stage?.reset();
  $('retry-stage').onclick=()=>focusStage();
  $('play').onclick=()=>player.playing?player.pause():player.start();
  $('restart').onclick=()=>player.seek(0);
  $('enter').onclick=()=>jump(music[selected].notes[0][0]-.5);
  $('loop').onclick=()=>{
    const enabled=$('loop').getAttribute('aria-pressed')!=='true';
    action($('loop'),enabled);player.repeat(enabled);
  };
  $('speed').onchange=e=>{
    const speed=Number(e.target.value);player.speed(speed);
    $('rate').textContent=speed+'×';
  };
  $('volume').oninput=e=>{player.level(+e.target.value);volume()};
  $('mute').onclick=()=>{
    if(+$('volume').value===0){$('volume').value=.85;player.level(.85)}
    else player.mute(!player.quiet);
    volume();
  };
  for(const el of timeline)el.oninput=e=>player.seek(+e.target.value);
  $('full').hidden=!document.fullscreenEnabled;
  $('full').onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else await (panel.host||document.documentElement).requestFullscreen();
    }catch{alertUser('fullscreenError')}
  };
  document.addEventListener('fullscreenchange',fullscreen);
  panel.addEventListener('keydown',e=>{
    if(e.target.matches('input,select,button,a')||panel.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.code==='Space'){e.preventDefault();$('play').click()}
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();player.seek(player.time()+(e.key==='ArrowLeft'?-2:2))}
  });
  const observer=new ResizeObserver(resize);
  for(const id of ['stage','wave','notes'])observer.observe($(id));
  if(embedded&&'IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if(visible)refresh();
    }).observe(panel.host);
  }
  $('robot').addEventListener('webglcontextlost',e=>{
    e.preventDefault();stage=null;engine?.destroy();engine=null;status('restoring');
  });
  $('robot').addEventListener('webglcontextrestored',initStage);
  function readPiece(){
    const key=location.hash.slice(1);
    const next=availablePiece(key);
    if(next!==piece)changePiece(next,true);
  }
  if(embedded){
    cuePiece(project.initial?.piece||'danube',project.initial?.seat);
  }else{
    window.addEventListener('hashchange',readPiece);
    readPiece();
    focusPart(new URLSearchParams(location.search).get('part'));
  }
  initStage();
}
async function initStage(){
  try{
    engine=await createStage($('robot'),concert,overview,refresh,chooseSeat);
    await loadStage();
  }catch(e){
    console.error(e);status('stageError');
  }
}
function loadStage(){
  const data=recordings[piece];
  stage=engine;
  stage.mount(data.stage,data.music);
  return focusStage();
}
let focusRequest=0;
async function focusStage(){
  const active=stage,request=++focusRequest;
  status('loading');
  try{
    const loaded=await active.focus(focusId(),camera,(count,total)=>{
      if(count<total)status('loading',count+' / '+total);
    });
    if(!loaded||request!==focusRequest||active!==engine)return;
    resize();
    active.draw(player.time());
    status('');
  }catch(e){
    if(active!==engine||request!==focusRequest)return;
    console.error(e);status(e instanceof StageDataError?'stageDownload':'stageError');
  }
}
setup();

return {cue:cuePiece, setLanguage, pause:player.pause};
};
