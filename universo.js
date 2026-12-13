/* Ivan Millán — the ecosystem, for Framer. Built by eco/build_framer.py: do not edit by hand. */
(function(){
if(window.__IMP_UNI)return;window.__IMP_UNI=1;
const st=document.createElement('style');st.id='imp-universo-css';st.textContent="@view-transition{navigation:auto}\n:root{color-scheme:light;--bg:#fafaf9;--ink:#141414;--tag:#e4e4e1;--hot:#ff0000;--mute:#a6a5a0}\nhtml,body{margin:0;height:100%;overflow:hidden;background:var(--bg);color:var(--ink);font:13px/1.25 \"Helvetica Neue\",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}\n#c{position:fixed;inset:0;display:block;width:100vw;height:100vh;cursor:grab;touch-action:none}\n#c:active{cursor:grabbing}\n.ui{position:fixed;z-index:2;pointer-events:none}\n.name{top:44px;left:6vw;margin:0;font-weight:500;font-size:clamp(34px,3.6vw,58px);line-height:.92;letter-spacing:-.035em}\n.tags{display:flex;flex-direction:column;gap:5px}\n.tags span{align-self:flex-start;background:var(--tag);padding:2px 4px 1px}\n.tr{top:46px;right:6vw}.tr span{align-self:flex-end}\n.ml{left:6vw;top:50%}\n.mr{right:6vw;top:50%}.mr span{align-self:flex-end}\n.bl{left:6vw;bottom:40px}\n.bc{left:50%;bottom:40px;transform:translateX(-50%);font-size:9px;letter-spacing:.06em;text-transform:uppercase}\n.bc span{background:var(--tag);padding:2px 4px 1px}\n.gap{height:14px}\n#label{display:none}\n.lab{position:fixed;left:0;top:0;z-index:2;pointer-events:none;white-space:nowrap;font:italic 11px/1 Georgia,'Times New Roman',serif;letter-spacing:.01em;color:#8d8c87}\n.lab::before{content:'';display:inline-block;width:10px;height:1px;background:#b9b8b2;vertical-align:middle;margin-right:5px}\n.lab.l::before{display:none}.lab.l::after{content:'';display:inline-block;width:10px;height:1px;background:#b9b8b2;vertical-align:middle;margin-left:5px}\n#wait{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:var(--mute);z-index:3;pointer-events:none;font-size:12px;line-height:1}\n/* the first thing on screen: what is happening and how far along it is (the dots run on their own; the line fills as the creatures come) */\n#load{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;box-sizing:border-box;padding:0 24px;z-index:7;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;color:#a6a5a0;font:400 12px/1.35 'Helvetica Neue',Helvetica,Arial,sans-serif;transition:opacity .45s ease}#load>*{animation:lin .5s cubic-bezier(.22,1,.36,1) backwards;transition:transform .45s ease}#load .lb{animation-delay:.06s}#load .lp{animation-delay:.12s}@keyframes lin{from{opacity:0;transform:translateY(5px)}}#load.out{opacity:0}#load.out>*{transform:translateY(-5px)}#load .lt{margin:0;max-width:340px}#load .dots{display:inline-block;width:0;white-space:nowrap;text-align:left}#load i.d{font-style:normal;opacity:0;will-change:opacity;animation:wdot 1.6s linear infinite}#load i.d:nth-child(2){animation-name:wdot2}#load i.d:nth-child(3){animation-name:wdot3}#load .lb{width:140px;height:1px;margin:12px auto 8px;background:rgba(20,20,19,.09);overflow:hidden}#load .lb i{display:block;height:100%;background:#a6a5a0;transform:scaleX(0);transform-origin:0 50%}#load .lp{margin:0;font-size:10px;color:#c4c3be;font-variant-numeric:tabular-nums}@media (max-width:760px){#load{font-size:13px}}\n#wait .w{position:relative;white-space:nowrap}#wait .dots{position:absolute;left:100%;top:0}\n#wait i{font-style:normal;opacity:0;will-change:opacity;animation:wdot 1.6s linear infinite}#wait i:nth-child(2){animation-name:wdot2}#wait i:nth-child(3){animation-name:wdot3}\n/* (sharp steps drawn as keyframes with a linear curve: the browser can run them on its own, so the dots keep going even while the page is busy building creatures) */@keyframes wdot{0%,24.9%{opacity:0}25%,100%{opacity:1}}@keyframes wdot2{0%,49.9%{opacity:0}50%,100%{opacity:1}}@keyframes wdot3{0%,74.9%{opacity:0}75%,100%{opacity:1}}\n#bub{position:fixed;left:0;top:0;width:0;height:0;z-index:1;pointer-events:none;will-change:transform}\n/* a thought: three little bubbles rise from its head, one after another, then the cloud \u2014 and the project's still lives\n   inside the cloud, cut to its silhouette and fading to white at its sides. its latin name in red under it, and a click hint */\n/* the bubble, as in the first sketch: the still above, the creature's latin name under it (small, grey), and the open\n   brace with its little notch pointing down at the creature \u2014 drawn as a very fine grey line */\n#bub .card{position:absolute;left:0;bottom:6px;width:clamp(240px,19vw,310px);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center}\n#bub .pic{position:relative;width:100%;aspect-ratio:5/3;overflow:hidden;background:var(--tag);opacity:0;transform:translate3d(0,10px,0);will-change:opacity,transform;\n transition:opacity .22s ease,transform .3s cubic-bezier(.55,0,.75,.06)}\n#bub.on.rdy .pic{opacity:1;transform:translate3d(0,0,0);transition:opacity .55s cubic-bezier(.33,1,.68,1) .18s,transform .9s cubic-bezier(.16,1,.3,1) .18s}\n#bub .sl{position:absolute;inset:0;background-size:cover;background-position:center;will-change:transform;transform:scale3d(1.06,1.06,1);transition:transform .3s ease}\n#bub.on.rdy .sl{transform:scale3d(1,1,1);transition:transform 1.4s cubic-bezier(.16,1,.3,1) .18s}\n#bub .sl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}\n#bub .tag{display:none;margin-top:15px;font-size:10px;line-height:1.2;color:var(--mute);font-style:italic;white-space:nowrap;opacity:0;transition:opacity .2s ease}\n#bub.on .tag{opacity:1;transition:opacity .5s ease .5s}\n#bub .btns{display:flex;width:100%;justify-content:space-between;overflow:hidden;max-height:0;margin-top:0;opacity:0;transform:translate3d(0,-3px,0);\n transition:max-height .35s cubic-bezier(.65,0,.35,1),margin-top .35s cubic-bezier(.65,0,.35,1),opacity .2s ease,transform .3s ease}\n#bub.cv.on .btns{max-height:20px;margin-top:7px;opacity:1;transform:translate3d(0,0,0);\n transition:max-height .45s cubic-bezier(.22,1,.36,1) .3s,margin-top .45s cubic-bezier(.22,1,.36,1) .3s,opacity .45s ease .42s,transform .55s cubic-bezier(.22,1,.36,1) .42s}\n#bub.cv.on .card{pointer-events:auto}\n#bub .btns button{all:unset;cursor:pointer;font-size:11px;line-height:1.2;color:var(--ink);transition:color .15s}#bub .btns button+button{color:var(--mute)}#bub .btns button:hover{color:var(--hot)}#bub .btns i{font-style:normal;display:inline-block;transition:transform .25s cubic-bezier(.22,1,.36,1)}#bub .btns button:hover i{transform:translate(2px,-2px)}\n#bub .card>svg{display:block;width:100%;height:auto;margin-top:3px;overflow:visible}\n#bub .card>svg path{fill:none;stroke:#d2d1cc;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:miter;stroke-dasharray:1 1;stroke-dashoffset:1;transition:stroke-dashoffset .26s cubic-bezier(.5,0,.75,0)}\n#bub.on .card>svg path{stroke-dashoffset:0;transition:stroke-dashoffset .6s cubic-bezier(.33,1,.68,1) .05s}\n/* the page, sober and small: the signature, the project list (left), the filters (right, mid-height); whatever the pointer\n   is on turns pure red */\n.sig{position:fixed;top:14px;left:26px;width:74px;z-index:5;cursor:pointer;user-select:none;opacity:0;transition:opacity .7s ease}body.ui-in .sig{opacity:1}\n/* the corners, as in the reference: small black words on a pale grey ground */\n.foot a{position:fixed;bottom:15px;z-index:2;font-size:12px;line-height:1.2;color:var(--ink);text-decoration:none;opacity:0;translate:0 6px;transition:opacity .4s ease calc(var(--i)*70ms + 260ms),translate .6s cubic-bezier(.22,1,.36,1) calc(var(--i)*70ms + 260ms),color .15s}\n.foot a:hover{color:var(--hot)}.foot .fm{left:50%;transform:translateX(-50%)}\n/* in a creature, [back to the ecosystem] joins [discover a creature]: the two sit side by side, centred together */\n.foot .fb{left:auto;right:calc(50% + var(--fmw,170px)/2 - var(--fbw,170px)/2 + 13px)}\nbody.fl .foot .fm{transform:translateX(calc(-50% + (var(--fbw,170px) + 26px)/2))}\nbody:not(.fl) .foot .fb{opacity:0!important;pointer-events:none}\nbody.fx .foot .fm,body.fx .foot .fb{opacity:0!important;pointer-events:none;transition:opacity .25s ease!important}   /* (going into or out of a creature: both fade, change place and words unseen, and come back) */\n.foot .fb .mo{display:none}\n/* the top bar: the signature (left), the links (centre), the language (right) \u2014 plain words, no grounds */\n.top{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:5;display:flex;gap:15px;font-size:12px;line-height:1.2}\n.top a,.lang a{color:var(--ink);text-decoration:none;transition:color .15s}.top a:hover,.lang a:hover{color:var(--hot)}.top i,#sheet .pj i{font-style:normal;display:inline-block;font-size:.72em;vertical-align:.12em;transition:transform .25s cubic-bezier(.22,1,.36,1)}.top a:hover i,#sheet .pj:hover i{transform:translate(1.5px,-1.5px)}\n/* links that leave for somewhere else: a line draws itself under them */\na.ul>span{background:linear-gradient(currentColor,currentColor) right bottom/0 1px no-repeat;padding-bottom:1px;transition:background-size .35s cubic-bezier(.65,0,.35,1)}a.ul:hover>span{background-position:left bottom;background-size:100% 1px}   /* (in from the left; out towards the right; under the words only) */\n.lang{position:fixed;top:16px;right:26px;z-index:5;font-size:12px;line-height:1.2;color:var(--mute)}\n/* the sound switch: left of the languages, in [BRACKETS] like the rest of the bar */.snd{position:fixed;top:16px;right:84px;z-index:5;font-size:12px;line-height:1.2;color:var(--ink);text-transform:uppercase;letter-spacing:.02em;opacity:0;translate:0 -5px;transition:opacity .4s ease calc(var(--i)*60ms + 120ms),translate .6s cubic-bezier(.22,1,.36,1) calc(var(--i)*60ms + 120ms),color .15s}.snd:before{content:'['}.snd:after{content:']'}.snd:hover{color:var(--hot,#ff0000)}body.ui-in .snd{opacity:1;translate:0 0}body.lx .snd span{opacity:0!important;transition:opacity .25s ease!important}\n/* the brackets go with their words while the language changes (no [ ] left alone, no jump seen) */\n.foot .fb span,.snd:before,.snd:after,.foot a:before,.foot a:after,.filt a:before,.filt a:after{display:inline-block;transition:opacity .4s ease}\nbody.lx .foot .fb span,body.lx .snd:before,body.lx .snd:after,body.lx .foot a:before,body.lx .foot a:after,body.lx .filt a:before,body.lx .filt a:after{opacity:0!important;transition:opacity .25s ease!important}\n@media (max-width:760px){.snd{right:auto;left:50%;transform:translateX(-50%);top:20px;font-size:13px;line-height:1.2}}   /* (on a phone: on the same line as [MENU]) */.lang a{color:var(--mute)}.lang a.on{color:var(--ink)}\n.top a,.lang{opacity:0;translate:0 -5px;transition:opacity .4s ease calc(var(--i)*60ms + 120ms),translate .6s cubic-bezier(.22,1,.36,1) calc(var(--i)*60ms + 120ms),color .15s}\nbody.ui-in .top a,body.ui-in .lang{opacity:1;translate:0 0}\n/* the creature's sheet: on the left, quiet, with air round it; the creature stands on the right in full colour */\n#sheet{position:fixed;left:9vw;top:50%;transform:translateY(-50%);z-index:3;width:min(330px,30vw);pointer-events:none}\n#sheet.on{pointer-events:auto}\n#sheet>*{opacity:0;translate:0 8px;transition:opacity .3s ease,translate .3s ease}\n#sheet.on>*{opacity:1;translate:0 0;transition:opacity .6s ease,translate .8s cubic-bezier(.22,1,.36,1)}\n#sheet.on>:nth-child(2){transition-delay:.06s}#sheet.on>:nth-child(3){transition-delay:.14s}#sheet.on>:nth-child(4){transition-delay:.22s}#sheet.on>:nth-child(5){transition-delay:.3s}#sheet.on>:nth-child(6){transition-delay:.36s}#sheet.on>:nth-child(7){transition-delay:.44s}\n#sheet .k{margin:0 0 14px;font-size:12px;color:var(--mute)}\n#sheet h2{margin:0 0 12px;font-weight:400;font-size:clamp(17px,1.55vw,24px);line-height:1.02;letter-spacing:-.02em;text-transform:lowercase}   /* (creature names always in lower case, whatever the CMS says) */\n#sheet .me{margin:0 0 18px;font-size:12px;color:var(--mute)}#sheet .me b{font-weight:400;color:var(--ink)}#sheet .sep{display:inline-block;width:1px;height:10px;background:#cfcec9;margin:0 10px;vertical-align:-1px}\n#sheet .ds{margin:0 0 18px;font-size:12px;line-height:1.22;color:#6f6e6a}\n#sheet hr{border:0;border-top:1px solid #dcdbd6;margin:0 0 12px}\n#sheet .pr{margin:0 0 28px;font-size:12px;color:var(--mute)}#sheet .pr .pj{color:var(--ink);text-decoration:none;margin-left:6px}#sheet .pr .pj:hover{color:var(--hot)}\n#sheet .back{font-size:12px;color:var(--ink);text-decoration:none}#sheet.on .back{transition:opacity .6s ease .44s,translate .8s cubic-bezier(.22,1,.36,1) .44s,color .12s ease 0s}#sheet .back:hover{color:var(--hot)}\n/* while a sheet is open the list, the filters and the bubble step aside */\n.proj,.filt,.foot{transition:opacity .5s ease}body.foc .proj,body.foc .filt{opacity:0;pointer-events:none}\n/* changing language: whole lines fade (never single words: what stays would be seen jumping), change while unseen, and come back */\n.top{transition:opacity .4s ease}.filt [data-i18n],.foot .fm span,#about .al{transition:opacity .4s ease}\n.burger b,#menu .mm .ml{transition:opacity .4s ease}\nbody.lx .top,body.lx .filt [data-i18n],body.lx .foot .fm span,body.lx #bub .btns,body.lx #sheet>*:not(.lt),body.lx #about .al,body.lx .burger b,body.lx #menu .mm>a,body.lx #hint,body.lx #plist .pl,body.lx #contact .cc{opacity:0!important;transition:opacity .25s ease!important}\n/* behind the sheet the world washes softly towards the page, so the words always read (reeds, rims, water\u2026) */\nbody::after{content:'';position:fixed;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,rgba(250,250,249,.92) 0,rgba(250,250,249,.8) 24%,rgba(250,250,249,0) 46%);opacity:0;transition:opacity .9s ease}body.foc::after{opacity:1}body.foc #bub{opacity:0}\n/* about me: over the home \u2014 the world stays behind, blurred and washed pale; the photo (or video) at the top, the words\n   on the left, the ways to reach me at the bottom */\n.lay{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;background:rgba(250,250,249,.58);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);transition:opacity .55s ease}\nbody.ab #about,body.ct #contact,body.pl #plist,body.mn #menu{opacity:1;pointer-events:auto}\nbody.mn .foot,body.mn #bub,body.mn #sheet{opacity:0!important;pointer-events:none!important}\nbody.pl .proj,body.pl .filt,body.pl .fm,body.pl #bub,body.pl #sheet,body.ab .proj,body.ab .filt,body.ab .foot,body.ab #bub,body.ab #sheet,body.ct .proj,body.ct .filt,body.ct .foot,body.ct #bub,body.ct #sheet{opacity:0!important;pointer-events:none!important}\n#about .al a{color:inherit;text-decoration:none;transition:color .15s}#about .al a:hover{color:var(--hot)}\n#contact .cc{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;font-size:clamp(17px,1.55vw,24px);line-height:1.2;letter-spacing:-.01em}\n#contact .cc a{display:block;color:var(--ink);text-decoration:none;transition:color .15s}#contact .cc a:hover{color:var(--hot)}\n#contact .cc a{opacity:0;translate:0 10px;transition:opacity .3s ease,translate .3s ease,color .15s}body.ct #contact .cc a{opacity:1;translate:0 0;transition:opacity .7s ease calc(var(--d,0)*1ms),translate .9s cubic-bezier(.22,1,.36,1) calc(var(--d,0)*1ms),color .15s}\n.top a.on{color:var(--hot)}\n#about .am{position:absolute;left:50%;top:12vh;width:min(420px,30vw);aspect-ratio:4/3;margin-left:calc(min(420px,30vw)/-2);background:#e4e4e1;overflow:hidden}\n#about .am img,#about .am video{display:block;width:100%;height:100%;object-fit:cover}\n#about .am span{position:absolute;inset:0;display:grid;place-items:center;font-size:11px;color:var(--mute)}\n#about .al{position:absolute;left:14vw;top:calc(12vh + min(420px,30vw)*.75 + 7vh);font-size:clamp(17px,1.55vw,24px);line-height:1.2;letter-spacing:-.01em}\n#about .al p{margin:0}\n#about .ac{position:absolute;left:26px;bottom:8vh;font-size:clamp(15px,1.3vw,20px);line-height:1.25}\n#about .ac p{margin:0 0 1.2em}#about .cl a{display:table;color:var(--ink);text-decoration:none;transition:color .15s}#about .cl a:hover{color:var(--hot)}\n#about .am,#about .al p,#about .ac>*{opacity:0;translate:0 10px;transition:opacity .3s ease,translate .3s ease}\nbody.ab #about .am,body.ab #about .al p,body.ab #about .ac>*{opacity:1;translate:0 0;transition:opacity .7s ease calc(var(--d,0)*1ms),translate .9s cubic-bezier(.22,1,.36,1) calc(var(--d,0)*1ms),color .15s}\nbody.ui-in .foot a{opacity:1;translate:0 0}\n.filt{position:fixed;right:26px;top:50%;transform:translateY(-50%);z-index:2;display:flex;flex-direction:column;align-items:flex-end;font-size:13px;line-height:1.25}\n.filt a{color:var(--mute);text-decoration:none;will-change:transform;transition:color .15s,transform .45s cubic-bezier(.16,1,.3,1)}.filt a.on{color:var(--ink)}.filt a:hover{color:var(--hot)}\n.proj{position:fixed;left:26px;top:50%;transform:translateY(-50%);z-index:2;list-style:none;margin:0;padding:0;max-width:250px}\n.proj li{cursor:pointer;padding:0 0 3px;overflow:hidden;max-height:64px;will-change:transform;transition:opacity .35s cubic-bezier(.16,1,.3,1),transform .45s cubic-bezier(.16,1,.3,1),max-height .4s cubic-bezier(.16,1,.3,1),padding .4s}\n.proj b{display:block;font-weight:400;font-size:13px;line-height:1.12;color:var(--ink);transition:color .15s}\n.proj span{display:block;font-size:10px;line-height:1.12;color:var(--mute)}\n.proj li.hot b{color:var(--hot)}\n.proj li.off{display:none}\nbody.ui-in .proj.swap li>*{opacity:0;translate:0 3px;transition:opacity .2s ease,translate .2s ease}\n.foot .fp{display:none}.burger,.mr{display:none}\n#hint{display:none;position:fixed;left:24px;right:24px;top:50%;transform:translateY(-50%);z-index:3;text-align:center;font-size:15px;line-height:1.4;color:var(--ink);pointer-events:none;opacity:0;translate:0 8px;transition:opacity .7s ease,translate .9s cubic-bezier(.22,1,.36,1)}#hint p{margin:0}body.hint #hint{opacity:1;translate:0 0}   /* (once loaded, how to move round the world: on any screen) */\nsvg.ar{display:inline-block;width:.72em;height:.72em;vertical-align:.02em;overflow:visible}svg.bk{display:inline-block;width:.95em;height:.8em;vertical-align:-.02em;margin-right:.25em;overflow:visible}\n.top i svg.ar,#sheet .pj i svg.ar,#bub .btns i svg.ar{width:1em;height:1em}\n/* phones: the world fills the screen and is dragged sideways; the list lives behind \"projects\"; the sheet is a panel at the bottom */\n@media(max-width:760px){\n .proj,.filt{display:none}\n .sig{width:60px;top:18px;left:18px}.top,.lang,.foot .fp{display:none!important}\n .foot .fm,.foot .fb{bottom:calc(22px + env(safe-area-inset-bottom,0px));font-size:13px;white-space:nowrap}.foot .fm{left:50%}.foot .fb .d{display:none}.foot .fb .mo{display:inline}   /* (lower on a phone, near the edge, like any app's own bar) */   /* (up within the thumb's reach) */\n .burger{display:block;position:fixed;top:20px;right:18px;z-index:6;background:none;border:0;padding:0;cursor:pointer;font:inherit;font-size:13px;line-height:1.2;color:var(--ink);text-transform:uppercase;letter-spacing:.02em;opacity:0;transition:opacity .5s ease .2s}\n .burger{display:none!important}   /* (trial: no menu on phones \u2014 its contents sit on the right instead) */\n .mr{display:flex;flex-direction:column;align-items:flex-end;gap:6px;position:fixed;top:20px;right:18px;z-index:6;font-size:13px;line-height:1.2;text-transform:uppercase;letter-spacing:.02em;text-align:right;opacity:0;transition:opacity .5s ease .2s}body.ui-in .mr{opacity:1}.mr a{color:var(--ink);text-decoration:none}.mr>a:before{content:'['}.mr>a:after{content:']'}.mr>a.on span{text-decoration:underline;text-underline-offset:2px}.mr .ml{margin:0}.mr .ml a{color:var(--mute)}.mr .ml a.on{color:var(--ink)}body.lx .mr>a{opacity:0!important;transition:opacity .25s ease!important}.mr>a{transition:opacity .35s ease}   /* (the whole word fades, brackets too, and changes while unseen) */body.ui-in .burger{opacity:1}\n .burger b{font-weight:400}.burger b:before{content:'['}.burger b:after{content:']'}.burger b+b,body.mn .burger b:first-child,body.lay-on .burger b:first-child{display:none}body.mn .burger b+b,body.lay-on .burger b+b{display:inline}\n #menu .mm{position:absolute;left:24px;top:110px;display:flex;flex-direction:column;gap:8px;font-size:17px;line-height:1.2;letter-spacing:-.01em}\n #menu .mm a{color:var(--ink);text-decoration:none}#menu .mm>*{opacity:0;translate:0 10px;transition:opacity .3s ease,translate .3s ease}\n body.mn #menu .mm>*{opacity:1;translate:0 0;transition:opacity .6s ease calc(var(--d,0)*1ms),translate .8s cubic-bezier(.22,1,.36,1) calc(var(--d,0)*1ms)}\n #menu .ml{margin:22px 0 0;font-size:18px;color:var(--mute)}#menu .ml a{color:var(--mute)}#menu .ml a.on{color:var(--ink)}\n #hint{display:block;position:fixed;left:24px;right:24px;top:calc(140px + env(safe-area-inset-top));z-index:3;text-align:center;font-size:13px;line-height:1.5;color:var(--ink);pointer-events:none;opacity:0;translate:0 8px;transition:opacity .7s ease,translate .9s cubic-bezier(.22,1,.36,1)}#hint p{margin:0}\n body.hint #hint{opacity:1;translate:0 0}\n #hint .h3{margin-top:18px;font-size:13px;line-height:1.35;color:var(--mute);padding:0 14px}#hint .h3 .w{position:relative}#hint .h3 .dots{position:absolute;white-space:nowrap}\n #hint i{font-style:normal;opacity:0;will-change:opacity;animation:wdot 1.6s linear infinite}#hint i:nth-child(2){animation-name:wdot2}#hint i:nth-child(3){animation-name:wdot3}\n #wait{display:none}   /* (on a phone the hint itself says it is loading) */\n #sheet .k,#sheet .me,#sheet .pr,#sheet .back{font-size:14px}#sheet .ds{font-size:14px}\n #about .am{width:64vw;margin-left:-32vw;top:124px}#about .al{left:24px;right:24px;top:calc(124px + 48vw + 28px)}\n #sheet{left:20px;right:20px;width:auto;top:auto;bottom:calc(58px + env(safe-area-inset-bottom,0px));transform:none}#sheet h2{font-size:20px;margin-bottom:8px}#sheet .k{margin-bottom:10px}#sheet .me{margin-bottom:12px}#sheet .ds{margin-bottom:12px}#sheet .pr{margin-bottom:16px}\n body.foc::after{background:linear-gradient(0deg,rgba(250,250,249,.98) 0,rgba(250,250,249,.97) 42%,rgba(250,250,249,.5) 49%,rgba(250,250,249,0) 55%)}   /* (higher on phones: the shore of the sea, below a creature, stays under it) */\n #plist .pl{position:absolute;left:24px;right:24px;top:96px;padding:28px 0 36px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 40px,#000 calc(100% - 48px),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 40px,#000 calc(100% - 48px),transparent 100%);bottom:70px;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}#plist .pl::-webkit-scrollbar{display:none}\n #plist .pl a{display:block;padding:0 0 9px;color:var(--ink);text-decoration:none;opacity:0;translate:0 8px;transition:opacity .3s ease,translate .3s ease}\n body.pl #plist .pl a{opacity:1;translate:0 0;transition:opacity .6s ease calc(var(--d,0)*1ms),translate .8s cubic-bezier(.22,1,.36,1) calc(var(--d,0)*1ms)}\n #plist .pl b{display:block;font-weight:400;font-size:17px;line-height:1.15}#plist .pl a:hover b{color:var(--hot)}#plist .pl b{transition:color .15s}body.pl #plist .pl a{will-change:transform}#plist .pl a{transform:translateX(0)}body.pl #plist .pl a{transition:opacity .6s ease calc(var(--d,0)*1ms),translate .8s cubic-bezier(.22,1,.36,1) calc(var(--d,0)*1ms),transform .45s cubic-bezier(.16,1,.3,1)}#plist .pl span{display:block;font-size:11px;color:var(--mute)}\n body.pl .foot .fp{color:var(--hot)}body.pl .foot{position:relative;z-index:5}.foot .fp{z-index:5}\n}\n#replay{all:unset;position:fixed;top:34px;right:4.2vw;z-index:3;cursor:pointer;font-size:12px;color:var(--mute)}#replay:hover{color:var(--hot)}\n/* the page's words come in last, quickly, one after another */\n.proj li>*,.filt a{opacity:0;translate:0 6px;transition:opacity .4s ease calc(var(--i,0)*35ms),translate .6s cubic-bezier(.22,1,.36,1) calc(var(--i,0)*35ms)}\n.filt a{transition:opacity .4s ease calc(var(--i,0)*60ms + 120ms),translate .6s cubic-bezier(.22,1,.36,1) calc(var(--i,0)*60ms + 120ms),color .15s,transform .45s cubic-bezier(.16,1,.3,1)}\nbody.ui-in .proj li>*,body.ui-in .filt a{opacity:1;translate:0 0}\n/* a project still to come: its creature and its picture are there, but nothing leads anywhere yet \u2014 \"soon\" in their place */\n.sn{display:none}#bub.soon .btns button:first-child [data-i18n=view],#bub.soon .btns button:first-child i{display:none}#bub.soon .sn{display:inline}\n#bub.soon .btns button:first-child{cursor:default;color:var(--mute)}#bub.soon .btns button:first-child:hover{color:var(--mute)}\n#sheet .pr .sn{margin-left:6px}#sheet.soon .pr .sn{display:inline}#sheet.soon .pj{pointer-events:none;color:var(--ink)}#sheet.soon .pj i{display:none}\n.proj li.soon{cursor:default}\n@media (prefers-reduced-motion:reduce){#bub *{transition:none!important;animation:none!important}}\n/* nav in [UPPERCASE]: top bar, filters, explore, mobile menu */.top a,.lang,.filt a,.foot a,.mm a,.mm .ml{text-transform:uppercase;letter-spacing:.02em}.top a:before,.filt a:before,.foot a:before,.mm>a:before{content:'['}.top a:after,.filt a:after,.foot a:after,.mm>a:after{content:']'}\n\n";document.head.appendChild(st);
document.body.insertAdjacentHTML('beforeend',"<canvas id=\"c\" aria-label=\"A white maquette of a small world: terraces, a pond, a beach and a tree, with twelve creatures, one for each project\"></canvas>\n<div id=\"label\"></div>\n<div id=\"load\" aria-live=\"polite\"><p class=\"lt\"><span class=\"tx\">loading portfolio</span><span class=\"dots\"><i class=\"d\">.</i><i class=\"d\">.</i><i class=\"d\">.</i></span></p><div class=\"lb\"><i></i></div><p class=\"lp\">0%</p></div>\n\n<a class=\"sigl\" href=\"#\" aria-label=\"Ivan Mill\u00e1n \u2014 back to the ecosystem\"><img class=\"sig\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAnYAAAE8CAYAAABNf/xuAAAzU0lEQVR42u3dd7gdVdmw8ft8lER6IHRDD72IBFFAKQJKE5QmRWkKCghKUQQFpApK8UWKiBRBLIEXUJpSpIMCIr0aSgAD8tJCCaDs74+ZY05OTtl7z5qZNTP377rOlXL2nrJm7Zlnr/KsntGjRxORscACwC39/n8cMAa4FEmSJA1oxsiO5/E2XnMX8DEvnSRJ0rT+X0TH8qk2X7e6l02SJKncwG4X4EFgzwF+NxG4ycshSZJUjcBuA2A24Alglj7/fyLwYS+FJElSNj0FT574JPBx4F1gTWC7LrYxL/Cyl06SJIlSJ0+MAE7I8P7LDOokSZLKDewWBI4lGWfXrbmA171kkiRJ5QZ2z2bY1+3AWl4qSZIkSp880coQ1H3BoE6SJIkoJk+0sh6fl0iSJInSW+wmWLySJEnVD+xGAYtbvJIkSdUP7F6xaCVJkqof2M0ZcFsreYkkSZLKC+xeC7itB7xEkiRJ5QR21wbc1hFeHkmSJEpLULxIgG0cBhzlpZEkSaLUPHatEMfkZZEkSaLUrtiLAmxjvJdEkiSp/MBu+wDb+JuXRJIkqdzA7oxA27nUSyJJklRuYPd4gG28ATzmJZEkSSKKyROTgPm7eN86wEvAbMBE4EUvjSRJEqXmsVsAWK/D9+wCPAysDuwBXAWs66WRJEmi1BY7ukh98h4wGZiHaWfHbuvlkSRJorQExX1tB2ye5qUbA8yU/v+LwF3A34F5gY3Tv78CvAosA1zvpZEkSSKaFjtJkiRR3TF2kiRJMrCTJEmSgZ0kSZIM7CRJkgzsJEmSZGAnSZIkAztJkiQZ2EmSJBnYSZIkycBOUuSWBUZaDJKEa8VKqrR3gZmH+H2PRSRJ2GInKXpnDRPUAbSAJSwqScIWO0nRehpYtM3X/gN4EVjAYpMkbLGTFJVWB0Fdr/nT9/3Q4pOkuPWMHj3aUpCaFdhlMQ64x2KUJGyxk1SqIwNs427gIItSkgzsJJVri0DbOQG4weKUJJw8EYFV0oD2TeAJq4AaYmz6E8p6FqkkGdgR8SxAc3apzm4DPmQxSJKBHQ0ZLN4yuFONzWsRSBKOsWvYDMCWVUI19ZpFIEkGdk1M6/Cw1UI1NJdFIEkGdk3M1bWc1UI1c6pFIEmYoLihCVidSCE/E35OJAlb7Mo3e6DtLGPVEPVJc5KH5yxaSaKSs2IfI8n31pP+ORMwATgxwvOZHGg7E60aqonHc9ru2xatJFGJrtgtgNOBKcASFeyKCdHttGQavI5My0HCLthpvJt+PiRJkQd2rYqPswk5xm5O4PUIr9vCwKbAqsDXhnjdM8BiVvNGehBYIe/7h8UsSUQ9xq6boOiSGpfP+xEe0/HAHcBpwwR1kKy2sY3VvHG+WEBQJ0ki7ha7Vk2+vYdosTsZ2D/C63U/sFKH73kGOAgYb3WvlSVIhgswyPi3IpYPs8VOkgzsyLuLMtRsvYWAfxJX6+GMPoQb7QqSLnj6rCYxqt9rdgHOLer+4SWRJGqb7uR/IjifkCkYXgB+F8l1eizAur4ul1ZtR/cL6iBZTeLNPv/eo8CgTpIUeWD3h4zb+kbJ53JQDtvcBji45POaACxN/LMklY9Z0ut26CC/nzX9fQv4WcXObXng98CkPufwOy+5JBFsVuypwD4ZtvdR4F7ql9qhp0YpK+w+q45ngTGRHts3gJ9meP/ebbx/ZeABq4Ek0XVXbNZWt7+VdB4757z9FUs6ry1y2OY4q32pRpIk9x7ZL2/iJsCP+rRctSIO6u7JGNRNbvP991tdJIlMLXbzk3SLZLEhcB31aa0rs6XrTZKutpB+Dexg1S/NK0w/4aFy940M7z0b2N1WZkmikBa7u4izlWkopxW0n40LPq/P5BDUAWwPzGDVp+hWutPSLyBVD+qypgHavYv3XGAVkqTuArsQXT8fodiuyr0K2tdVBV+ba3Lc9k5WfYqc0fxOgfU0b6tTfMv6TriCiiQVnu6k1xMFHv9kL6GBXaT+kQYyS9fsvLbv8n13Ztzv3VYpSeossFsRuD3ANg8r8PhvqOl1eT7n7Y+16ndtJqZOfJgJ2Ar4YxrEvU+SS24HkpUh6uqlLt6zRsZ9zmO6HklqP7AbRTKO5fsZtnUMySDn5yxWQqx6kadFLWI6nRU9ss/qJr9Og4z3gIuBjdLfzUgyu3X/mpfHvMAiHbz+wYD7/rzVUZKGD+xeIUkWunCX2zkJ+GsJx39iwftbifpN0lB7gckUpq4AsSVDj/tcrQFlskCbr/sSsELA/TqjW5KGCew2Sf8+M3BOl9tZtYMbPRHN0OtUEeOlZrdaRmsUsKPFAB18kftl4P1unQbXkqRBAru50r8fSjJm6MtdbGc9kvx1RSqjZWt96jMhZAOrP4N1u/YmCL6OpBV7BuAKkpZtJcvctWN8Tvs/1EsgSbSVoJiMaQn2As6gPkmJy0iWuj5wfQHncSWwmR8B19PN4TMwE8n4wzwdChzrpZAkck93UoTf1/iaFDXTd1WrP33Hxd1rUNeWc4mjNfgYL4Uk5R/Y/aaAY94G2LzEMvtB+ueUNBA4qKLXfg6rPwDvApdRbGLtKtutjddcDdxK/SZPSVLjArsi8qNdVHKZHZYGdSPSf89mNaKqXa4tkklDas+eHbx2X+o3eUqSGhfYvUT+A/5njKDceoO6fwOHB972ggWdw7cbVtevI0kg3BvQqXNnRTjMY34viyTld/NdJPD2ZiCZJfoqcBtwbURl9x7JIPHQDizg2B+luEkuZTsgDeQ+HcmXgqqaRLFLiOV1XJLUuMBuzoi+Pc9B0tX5OvCnyMpuBNXtXlq2xnV6YZK0JL0tcz8u6Tg2qllX4fMdBtNFBtFreSuXJHJJd0IaiL1F/VNR9FT8HJ8BFsP0JCE9ybTjTD8HXF6Te8VSwD8ivSYbknS1SxK22IW3S6Tn+pHAwdiEil/7Ran+rMLLIjue/pOH6hLUHddBUFeGr3srlyRya7GbmWSQOhG1zvyaqWtMHgt8N+KWu1bNEi7n5ePAHSUfw/XAY8CNaRD3Xk0THXdSR54FxpRwjNtTTLolSWpcYLcR+U1yaAV6MLUM7P7rA5JJKlVyJ7BGxMFO3WbdLgT8s43XrQL8vaRj/BRwi7d0SdgVG9x9NWuBGM73alAHplTkWGdKg6Y1qP46qlWxZJtBHSUGdf82qJOk/AK7MQ0rw6MCb+92ypnh+zAwS8Tl/EfyX3+01x1p8P/dYVrlxpGst3sF8Ej6f4vXqG4/WZFAtc5LDEpS6YHdzjkd6zIZ3jt3zuUYMqnwV0uqC8sBJxNfwtcl04Bpo5y2v3YaxM2T/tkDrJn+bp5h3nsX8AdgU+qZQubLHbz2phKP8wvAHt7OJSmfwO4bOR3rj8g2sLq/1wIe2wsBt/VwifVhhxwDKLqYhPMySatRXs4jSXwNSe67vk6jmGTRMbu9wzFuZZoTSVJuy/7k8e158wzvHTfA/51EffOpdWsW4ALiyE33LsO3mJFDap5N0v3v5e3hv9fi48O85osRHOdDXioJl+bToIHdCWTP/h864CBwK9hRkV6TY2sY6LcbQBS9juv9/f59IXClt4XpHM3w6YTKdq2XSerKFsDuwGiLot6B3Xcybnf9wMe5Ssb331tAWY4PtJ3vllwntm3Q6hFPkiS3/R7JJIEdvSUM6CsVOMb3vUzSsEYB55Pkm7wFeBD4BfA1kpVyZFfsoEIv77N3TscTMj3DYQG2sXEEdeK3wD41CereIJl80Tsp4s9MP+j+dJLW28W9HTBUbsqhvu1Lit8ngYtIJkWNIZk4tgLJkJcxwM8sImqdoDjrA3cu4PWIHv6D5a37EvDLiHLjdZt493Fg6QqtSLEBcAbJ+qN5uYdpx1aeAuznR762yZiXJVkFRNL099vzSRKND+eaSBoYRHwtdiGDuhlynHRxQWTXo9vEu4fntALGJSTjG0f1+93IDNt9hGQ8VJ5B3V59grqN03MxqKv3knMre6kk+meSaKX324XazODwWWBFi87AjkFyj4VyW8b3XzHM708lzAD82Uu8jufl9BD+AvAWSSqQvpMb3un37yeG2Mb5/V5bRL63MSRJa1vAVX7Mc0s2vkSAOktkY1ylqjsnvfcdOMjygEOZBOwGzGox2hXb33MBV6BoFdDi0Mq4/Y2Bdck+6aSVIdXDihF0j/XUfM1UW+um9TLdpaQZR9JV3vsgmb9BLYtSng4Bjsnw/pPSz9K8wAHASxYpttilPlyxcriGbOlJxgHfJhmzV4a/DvCQe49yZ7ce68er8s4a5vfzZJiZR8Ccl//2UkmQMaiDZILF2cC+wIk4U9YWu4gmE/R6iva7i0K1Ls1G0n1ZZIvddsDvBvj/0zDRrvL5HH+R7vPX7Qf8D1OHbTwZaCm+s71carAnCDN2+RGSHrfZbA03sMsjsJvcp3LR5RixS2m/1Wv1EgecjyWZ3Rp6fxcAO1nVFbhutQJu8xGyj738O7Cql0sNtSdwZsMnUKkigV3RxxCq1e56kinmnbiFJK9QpyYw/GSVuox1G0+yOsTtwGbAuX6ESwnsZqH7VunBttnyASRFmQ/UzxWOsWOAcTRV8WKg7Xy6i/esTferJwynqjND7wCOANYBZiZZFeP3JIP2TW/BgPkMe5MxP5LjfrLMev8b+SU63oXpB5JPZvoxqJJBnQzsuvCJjO9fqYTyWCDgtqZQ/qoAvb5ZsXp5XBqcrAn8ALiZZMmorUiWwmkB36rIuRyYBqdFOKjP3/9CmO6d0EHY60MMRSBgepYd03p/XoXqimRQp1wDuydzTAxMFwu0d6rsVqoRHbz2h+Q/qLZsJ6TB2kYkU+r3TAO3ngF+Dhng/fsCFwdMo1OUm9LgtO/5Ldrn75cH3Ne6TO0qXYf8ZsXuSbbJRQwwEePHAY73SJIUDeNIxsvOB3yD7LkwpRi9aRGIDsfYncv0XRsUuLRYmWP8WgEf6usWsL9d20z4uhvJgs9VWsHgm8DJDVi5IUSdO5kkl+ISwKM5Hfv6JGNIu3UrSUoF+rVujwhY5mcCN2DSYmFrnWPssMWujwcDbP8z5LNaRFW002ryqYz7mNTBA+yc9EN6agllsW4Hr/1Yn5UqqhrUPdPhDTHEzfNaki7rx4BXczinfTIGdTBwOoarAx/nWIM6GdQFcaFFXa/A7qwA21+hy/dtWnK5rBlwWz9so1WPDOPrFqTzGYr7poHEcQWW6Z+BVWhvnNhfKv65ugZYrMtvxuM7TMp7PbA1SWqfvgHSXQHOYzXCD28YaBzr54F/EXbRc6muli9wX1+yuOsV2E3O4cFQlG+QfTZmKEMtM3YA2VtoyLj8TFHN7P8HfDDE71dNv4WeUPHP1JdJlpjr1rYMPu7uXOAoYHtgpvTabQBcwvT5Gu8JcC5bDJBaJy/zeTuWaHcJySK8YFFX04zD/P4tsi0GvERJ5/XTANv4IOCs4X+StKzRr1t010jqwdJ0nhx5AsmawBNJUpFsw8CtdOsPs52tSCZF0IC1Vdu1B0mr8bx9guJfpnWm3SESIZL13hywbI5Mr/MDwzxIFgqwr6OB73l7Vw0dX+C+drG46zd5ApIWoSzdGnelLRBPU9z4gZWHeXi0axPgSsJ2z/Vtybky3UcsA1o3S4OJh0jGZ01MA9KXO9jGqsC9bbzuFJJlper0DXpF6jcGpyfQRJaeEsYOOeBbOLbOzxC22E1nTrIv8/N2wef0QKDthE6X8tn0g9Jqs+yL/sBdQfZJK8MFdSOBd2r0+RmffnFpiiImsvw742ej7wPQB5Pq5ESLQARIULx6xu7QhYAdCjyfHQNv70ry+7bVtPELk2oW1M1d86DuoUCz4yZ1+PqZAp7DJkj1sb9FoLJXnvgVcBHwRoFNzRcRvnsyLzc2INv4xn3SlsxPvca5vBrx8e0bYBv9V2tYnO5b7cvyUW/xwta6btxukRvYMcig+Iuofj6pkC1rn2PaZMF1dUMazF1Vw3O7FTg48mP8SYBtvNvv32t1uZ2ZShxqcBTZVsmQaGhr3VoWuYEdg6yRCTAH7SczbkUyg6+vhQNuqzeNxSJkT0xMxIN716vpuf2J6VdNqKs7SFqsP5XxW/ynKW9me++XqQ291avC3i7hsy/qOyt2A7LnSpsfeCnyJcSq2P3Z44LUhXmVZExdU2bO9eQ8u5YOJvRsmmFt4u94i1fFlZEOyklH1LvF7jrgvYz72Iah89w9H+DhcQ3FtNaIIcfS1dHKFQvqQiq7VbnbMa4zG9SpJooO6p6zyKl9i13erWlj6TwxbpnfMJ4GFrXFbhovMTWRbp0sSb4rLRBxi91DJGNjj4ikrrZ7Pn8BPu5tXTXxLDDG1joR0Rg72lh39hTiyzc3lMWAYyK4bvtFMkurVdOgrqfCQR2B1ng+IrLr8WobQz4M6lQXE0oI6v5msdtiR4frhI4uKDt+UUHN/g1urWvV+DOxNnBbxc8hplbUeels9ZJu6t0mwNXezlUTG1LO0B9b67DFrhPzAJ9n+uWJsjq9pHI7gHIT/ZZllZoHddQgqAO4L6KWtpcDb2+gH4M6UbPZ90X7qsVuYEeASRQhlifau4GtZguWtN87KTfZbBHOrcl5/DKCY3jU26tEN63tZTjbom9WYDdzoH0twLSzYanJWKy6W4uklW6NBpzrbjVaw7ZsP/T2KtHN0AWfY8o9sHsvUAvAEoG7u2KpjJ+oad2YE5hMstJCE+xVo3OZ4q1Nommz2buxucVOYydPAJwK7BMoGGvV7FtG3h/Ix0ny/a0FjHCShN9aGT5Vy5OWp2Rgx9DrOK9qsdPoMXb3Baq4rYpPIKCESRz7kKxZOzOwjNUWx9YRdTLtD6xSUkduL2GfBnUGdoyN6Lgvi6wc9845qLsW2ImkFeQxqy2OraPtYQ9lmMEqJRHzkJ4jLHIDOyg+WeJQfkszuvJOAE6zmqpDZ9LsiRsSdsEO6QaL3cAO4lph4EbqP05rf1zvsm4pf4ry4xL3fZ5VSop+HLOrTPhQA+JZHDj2Qdkhjm8dwuT5E8O2bLUshqCuojrjKr32KlOZuePesvgN7CAZ52VQ1/5x/qLPv29NH3jPMHw3Vg9wc0TnMU9N6/57wNdrem6HlrTfXSpQNtukAd0uDZz5rXicBuxe0r4Ptvgx3QlxpL/oqeFg2dVIFlwfA9wPHBLx8V4BbGp6E+zeqXaZtgZpvdsNyc+oDOwKswDwopcrCi+TvRXvcWBi+vc3gaWBWUiW05kdWNabW+UeGucBu1agbN4HZvSBpxLdA3zUoE5NDuzeSR/6isd8wARgVrrr/m+1sRzVtwi3nF3Tbm53UvwScFUp1+8BR/nQU4O+eN0DjLPYcYzdIM4q4RgN6ohyoerZ0ofhlsC7DJwk99PAUsCi6Wt72rypHUyywsbaJC1BbxrUdeSQmiXoDulo4KZ+/3elH2nVNKh70qAOW+wiq5gbEcekDcVpMZIWmL6DkF9N/xzVRUuhDxAaNVRi1vSLx31+lFSAsSTDUGxJV2MDuwOBE71Eyhj4Pd3Qcx9sLFke1gTusLpJQ3qXfIaXGNiJrMlZ1yvo2AzqlNXTDT73HQrc1+5WNWlYM1sEirXFDvJvtVsD+KuXR6IK3bFjiCeBueTYOlvssMUuPgZ1Unb3U0w+RoM6UcGZ/csWtK9TSzzPdb3UBnbtOs5vGFL0tqeY1CpS7HYhaTXr/XkReCT9+2Y573ufEs97DS89dsVSftOygZ1EJbqATgIOsIgVoZHAsST5MMt87pxDuYm7fZ5ii10nts3heP7gJZGC+n6O2zaoU6xfZt7pIKiDZO3WPOzq5VCVWuzyaA24CccESFVotbsV+KRFqxrV9dCtW8+STCyytU5UpcVubA7Hc6iXRAruyBy2aVCn2Nwb2fGM8ZKoaoHdF3I4ntu8JFJwz1gEaoCPYHqTXqtbHQzsunE8sKlFKEVvfODtfcgiVWRmCbRSTQgbRFAed1slDOy6dRXh+vEdDyDlYzJhFwKfYpEqMm8F2MZBwOgA2yl7ffMZrQ4GdgZlUv3dk35OP8i4nW9YlKqpvYC9M25jiQjO4z9eSgM7Igju7NqRijFD+lndr4v3vgb81CIU9Z31vVPG9/+j5LKwkUXBlxTrpkVgO+zakYr2P108BEZZbKq5hSt87E95+QT59MXPwPD5e+4AzgAu8BJI0XzD7yHpilqKZC3NOYCPkywbtplFpQhdHXh7L2d47/kll8USVgeFSFA8lE1IZs0+C1wOPGpxS5KIN63Io8ByFUxxMm/GoFTYYkebM2avsoglSRXJFXc43a8JW5YnDepEjmPsJEmigqupXAf8juqtCTvW6iAK6oqVJImKtNZ1O6P0K8DPSyqHf5GMh5UM7CRJBnUB0oS0TG8i7IqVJKljD+ewzQmUM4vWoE4GdpKkxppC9zNWh7Jkl+/7KzBPwWUwAfiEQZ1wTTlJUoU9AoyI6HhGAqsXvM8tSVKHSTjGTpJUVS+R5GmLqUuzZdersCtWkqSO3J1zUPeTLt5zSgnl0Hcc4AZWC9liJ0nCGbCVba37E/BjYAXg1jTglXCMnSRJiUMrlNpko/THLlnZYidJwha76rbWOdZOOMZOkmRQF9YtXhIZ2EmS1LklIjymtbG1TgZ2kiR17LGctz+xw9efFkGZzGG1kIGdJAkn9k3n/g5fv14EZTLZaiEDO0kSjq2bztUdvn457IKVgZ0kSR1Zt6D9nF6hMjGok4GdJKmS/kx8rYJlJgN+1Coh89hJkqpoNPCvCFvBWrbWCVvsJEnqyFMRHtP7Je77y1YJ2WInSaqiRYBnImwJs7VO2GInSVJnjsGVL/ra1iohW+wkSZjiJEhr2CbAlbbWCVvsJEnqyD4F7+/fbbymzKDuQ1YJGdhJkqpqg4L3d/Qwvx9XcnlMsUoIu2IlSdgNG6Kbs8yxdbcCn7RKCFvsJEkVdHDB+/tWxGXxkEGdDOwkSVW1FnBcgfs7AjhlmNecUlJZ/ApY0SohAztJUlVtXuC+TgJ+0Mbr9iuhHA4FdrI6CMfYSZIqbAowIqL0Ia8DcxRcBnsBZ1gVhC12kqSKGxFZTriig7r9DepkYCdJUvv+t83XlZG37mQvjwzsJEl1UNQkha3afN0mBZ//kVYB4Rg7SRLmrgvdBbs8SaoRlwwTttiFs6yXQpIa4ULiWDaMPvnjJAO7wB71UkhSI+xYwD5mivj8t7QKyDF2kqQ6uIm4xq89WEIZXG41EI6xkyTh2LrhXANsHPE6tR8GnrcaCFvsJEkV9/sC9tFJULdJCWVgUCcDO0kSLiE2vAM7fH3Ruev2sQoIu2IlSdgFGzqFyIkkKz+Y4kTYYidJUvvmLGAfu9D5cl5FmsdqIAM7SVIdvFbAPs7v4LW3F3Te76R/7ge8YjWotetIWqVbBdavQc3o9ZAk5eSbBexjyQ5f/4kCjul44GAvP3UaSnAzcDewILAysMIQ9atFiV3vjrGTJOVlArB4RGPXbgTWcTydChof+iFgCnbFSpJqIu+g7oEOX7+Ol0QFTvp5B8fYSVJljLUIhvS5AvaxcgevPaSg837BS29Q18cUu2IlqTo+DKwEfIwk+ew6wJ3AxcDrbdzUWzXuwmtF1t3ZMq1JLcwHrAqsRzK+cmGSLv89gbcirb+/Bb5oYCdJ1fAuMPMQv58I/BrYHjgd+GH6/wcDx/V77c016S7cGLgqogDqNGAvgzq6TVfzeon7fwxYus3XvgXMFumXkjeB2Q3sJCl+9wIfafO11wMbpK0OL7b5nkeB5bC1LvbWujoGdTeQtIwN5Ejg8Jz3/z7dZe9YFHg2wvrb4xg7SYrfg22+7r00qNu7g6COCgZ1ezewDmxSo3M5gKl52dYb4nWHke/6vzdlSMn2TKRfSs7HFjtJok6tU2/SflfRl4ELHFsXfWvdU8ASNanLV3YZpO4I7AxsNMDvzgN27XB744GtM5zHc8CYmtRfAztJKtAnScbFhTaJJBFq1fwO2KZBgd2rwNwVrr8j0+t1Hvn34O0JnNXG684AvlZSANUqaMLV8wZ2kkSjWqhCDQJvemtd3sdUlXF165OM7yzb1sAlBV6vTq7P/OkXKqo+HtMxdpIUn1kreMwPR3hMn69p/dg2DYAm9lmjdKif6yM57ouBLxUYhO9LZ63ktWBgJ1HKQOu3gZfTG9nLwDmY8LaqnrMImI/8J3l008rxvzkez1GESQtzNcnYy5dIZpoO53CSvGiQdOtVzS8L3NdP2nzdRQWXwWJ2xUr1cSmwZRvfarexqCpjZ5IxSk1On5F3F+yFDN3SU/QxfRv4UY7l1lNigmVK7IpslfQ5akVUBthiJ1XHvm0EdZCMQ2mRZFdX/J5v+PlfW8A+vtTF7M68PJQxqBtP0u3XGibQ+A9JKp2raxbUDWaRnLa7TYRBHcAOtthJ1TYTSR6zTvzd4K4yVgH+ytArUNS1xS7vB+MaadkyzEzDWUlW7fgZ8bW0fCX9WcOPCi8CCwzw/ysCD9SghbBdjwDL57HhGa1jEkUl/ezU8RZbZdwHjEj/fg6d5+2iwisT5Om3bQR1MHWcY2xfhN73OctAs0+b8IWENhKPzw5Mxq5YiaakxPizxVZJu6UtBF8F7mLaloonaW88WVVa69bLefudLpz+m5yP59AOP/MGde1f1zyTPPdfXmxyJOXwRh4Bpl2xUjGeAJZy7cnGWxK4kWlnM44HziUZS1Ul/2TgLrVQxtDdjONY8ta1rO6Deg0Y1e//tgAuy3GfHxBvY1aPXbFS9SxlEQj4B0kOsq2B0SQTal6v6LnkGdT9PMI0Mn7RCmcuBl5LmQamd7scx9hJ1KHbYTgTLbbauiP9qbK8g9E9DOqi8QDJ+NGlc97P4w0t31scYydVz68N7FQzcxBny0oe3Z+3d/m+lSp+jb+aBrQrA8ukf9+d/FLYLNTQz9JNBnZSMyxiETTCgrgebF9/inBs2lpdvu9B4MAKXt+N0iDu7AF+dw7hcgSe0+/f6zb0HnC3gZ1ULZt1+b4PV/R8P0EyjqxFssyUGHYCgqb6TIb33pbD8dyf8f0nAl+ItKz/AuySBnF9f4ZLOH1MoP2/RPXXRybQur84K1aiMa0bv6W7MXoxnNNCBi61cz7wZeIcx9aKfGzdKcB+5J/09k7gGWAWYArJOrT/l/777vT3WcyabjN0+RZRPjRhVqyBnVSNbqtfkGSur9KDfSmS1jtZn/N+sE0kfCv38cDBgbe5Wg5db8cBhxRYB2Ynyb8W+rrfRzKer4kuAz5vYCfFb06SfE11mpnXyYN9f+BkqwF1Srz8C/LJLzZDzVvr6JfyJkQy3heAhUuoB3sCZ+ZQxk3P+9djuhOJSiThDGkkSddKVVprlrYK1MovctruuhGe6/7km6R6sM/SdSStj38CngaWJVndo38r+bzAyyWVzaaEXUN7DPBNP16Yx05qoCkV64L7upesNg7KabsvkD2P1+E5HNfJBbTOPA0smv57a+CSAV53J3AesDNxrX8bysEkOR3f8SOGs2KlyD1dk/M42i4SASfktN2FA7T2HRH4mDYsqEwX6zMT9ZIK1YWQs3wvIWmlfNOPmJMnJBo4yLynQufxY/Jr5VGxziZsYtqQ9bnlKhOVvbcdSdLaOjPJZIwRjrHDFjspUiOpTovJUH5IttQOqofdI36I/SrwcX3Wyz2kFQNu6/A+a8SOsGixK1aKWB7jRb5Twnlk2efzVoNaOCvyFrFXAh/bH73kDLdubAgXM21Sc9kVK0XrQWCFGnQPLQY8ZXdWo80MvEv4lUnuDLSd2+2CpcheiHcC1633TXNiV6xUBXkEdbNRzqQJMo6f6bUPsJVVg6avYfmnQEHdijkEdRrclwIHdRf2Cer+Y/H+1/K22Elxep5kKa2qtyScA+wacHu30/1i6qIWE4B6nJhEFcfUPRB4m/cA6+BM2NzqoS12UlihF75fvaTzCJ3RfjOrRqX8kDgDp0e8NIXK48vYahUO6n6R8/avNrCT4vM2cXeHtWuewNt71apRKd+JNO/ZEzmc65e93IM60yKg75CSrwBr5LiPz9oVK2H3VUXOY1tgvNWjcXX4AcIu7G43LJWfCEYNuklfAUaR31KUo2yxk+KwqkUwqI9ZBI38YhJ7ULeLl5zBBvIb1CUmDRD855lXdC5b7CRXm7DlsTxzA9sBo4GHSTLoTyFZRH5lkgXfqVBX06mRXvNW7CkmvJfRtAkNrVgnUczoNZOU8w3r5w0up4cJmMYgZ6GCujuANSsQZGzkR92gLkOA9QCwUk77fR+YCbtipVKdkcM2Ly7hPE7MYZt7NPjht1xFzudbhFv/c82KBBnXetsyqBvCC8P8/qoc9z2jXbGS3bCeR7xl9BSwRAPq77eBH1UkyOi78oEM6rq9b0XZHWuLnZTdROozSFjhb+SLkyzJFKvFAm0nZFD38ZwfmAZ15Jq3sOp+2ebrrozx4A3spOw+XJOAZX4vJcOtT9qND4BbiTutRVbbBz6mO5wsUZhTCJu3sA52pvzE6wfYFSvVq/viOmDDgs7h9gxBS5Mepq2alkWrITNgIWnMsMvRLtihHAccEkn59dhiJxUrz1QWRQV1++Yc1OEajlE/RLcinokXABfkfL4LWJUN6oZxSIevPzDHYxltYCcV68mKH/9pwE+8jLTbnRryYbpjJOd1caCuvFBfMnbK8Vy/D/zTqmxQN4Sz6C6TwFNENP7VwE6i1JxfA1mqoKBuLy9joZML+rqwJmXzUKDt7FjAl4yjrcpAMuDfoG5ge3b5voNzOp7XMUGxRJFZ+vPyj5yP/QLybRmpWwDzVE3r8LkBtnF2ReqJkyamBgpzWAyEnBwF8Nucjmk14AlssZOochfGwTkf+xUFBnUAXyLM7LBJablfTXO7fIhwndRTKtAluLu3rP+Ws0Hd4O6kvHGqgzmfLloRDewkCk8NMZTjybeFZtMCy+rMAMFPC/gxU1OxfBbYu8BzWIu4unyo2YSSIroEz2n4PesCu15ztQr5JtI+E/ie6U6kfIwCXqlol9HngMsr8uB/CZg3kq61ui4+/2760OjWosCzFQjsQh1nVb0KzOWtO9fP5M7AeQUc3/bAb7DFTiKGpnoiSEB6eQWOc0L6oJ83kuN5PqftvhbBuc2c8f3PVqS1rslB3YUGdW1bLuOXpCL8ut3PjIGd1L6lI765DGW/yMv12PSGtXhEQcFawEI5bbvqD9tNTLVRCTtaBG17NMN7FwbeodixkosY2EnVeBA92sByvQz4bpfvnZzTMS1C3EuAZfWZjO+/uiJB3Urer0QxM41PAg4rcJ/PkEyEM7CTIrZXAxOBtoAtMmxjNmDFQMczErgXmJjeNHHB9wEdVqGA40EM6qrioyRrbr9TwWM/m6R1/8iC97vpYC13BnYSbaUIydsZ5DtQvgyDBV0nAV8NtI8HAmzjkvSB8pH04ZK3NwJua3mmzhhu10cy7O+oDO+9n+rMyDaoo9BJC/eSjGmdBVem6cT+zoqV4r1Z5jFLcgfgi8Dmkc0ya+XQ2nlGhR6Gx3WxHmVf3xsiwHqRoddDHQ9s3eV+bwLWrUg593ifqoQ5mH5IxdvAhyqWuqeIjAltH7stdlL9bpbfA64lSW65OfHl1ArtdJq1HN1QrWbDtd5tnWG/h1bkc/Rqje49F7TZIt+q6PCTyQXn8mSQ2fgh6ty3S6wnG9hiJ8X1QPo/YHTAZKw7ABcBu5ZYbs8BYwouz54MZbZrRVoHWhm33yrhuFslpK54tAapSnbsM9zgUuDv6Z99TaSY4QOh3c/QiX2LrDNvkYzXJdCEnfspueXOwE4q/+ZyKEnKj6w2Bq4i3mSfeZfnOOCeLt73SeDmCgR2rYzbvwFYr+DjbpWQtmI5qr9m6TXUZ/mvicDRwJPAEum//xhRvfk3MFPA7RWVsNjATor4odQTMBnrmEgDu68AP4+0HC+guPVzP0zniY9nSVsVyh7b2FOBYQw9NQjqdgc2iuizTIbuybnJb/WZUI4EDq/BEJ4ex9hJQ3uioP08EHBb80ValhsWENRlsU1B+9m+i6Bu9g6DOnLKPbdUBR5s71J9G5AMpahqUDeJZJLN4hmCuiLvZdfkENSV/gVjRp/fEgPl+VqqoH29RLjlr0bQ3Ekn3YyRGw3cDfyLYsYp/YbOHmz3BDyuVTO+/x8dvPbGkurcyIrfd+YE1qb4GaEEmoDwJ5JhJa9U5JgfJxm+UgcPGdhJQz/Alihwf1PMMh/EebS3FNbGJGv+/gf4OkkS200LOsbxJK0xnwBWB+Zh+rQnJzJIbiqyT2aZn2JaH9Yp4fp/v+L1d1XgtgoGdS+kdfjJ9PirZBny7xqdTLiJGUNZIX0O7A+85Rg7qdwA6S/Axw3qKGosTxPKq2eQHHSf6mJbnyaZdNHJvj9wbN2QZiVZceX/gLtIWrh+A2xXsc/cPiSz76t4P+4puAdoXPpZKubDYGAnlf7Q7zGoy+R6+uVxGsIjwLINDOy6mVgzCVjQCRNdWQVYg2SWem9r6e8GCK4vSwPhL0Rep3rXQn2L6t+P5yJZ37UMlxRwrd+0K1Yq1+0WAUUOmq97UPeJQf6/m8H4x/hFg26X0ruKZP3Q4WwZ+bkMt5JJ1Xy6xKAOYKv0z3/mWK5/dlasVK61bK3L7G3an51bd3eG/OZfgfp4XERlPyothwfaDOqINDFyT5+fOgV1x9DZsII8LQh8NvA2t0iv2efsipXKezj1OLaOUAOHH7bMguewOxfYLfJy7XEoB1lXgPguScvcPdT7fhzrOMyRwDshz80WO6kcl2V4730W3zQetghysXLkwcwRJe33N+l59/+p4peAVUi6je+xupdmSoag81sDvdfATirnAbV+l++7sc0HblP02MKZm59EXqY/KHBfx/cJ4Lar8DWdtU83q+LSaZqjK4FTBvqFgZ1Ujv90GXyuY9F1bHmDXH5K54PML2hIoPwwsCcDr73cG8x9u+LnOC6tH297O4jWySTj7q4nWeasNwCfm2TVmuv6vX5H051Ig3uZJFlskZ4Exnbw+qeBRb1UXbXYtSwLPgncTPvJjMdUoDx7As0i7p2Z/lHgXmAR4Jka1Yu5SfLO0fBelLJaKecnmYRS2BAaW+yk4oM66GzJspZBXdd2bsh5Drfm8B6BngutGnd/9bZq1iWoezMNZl6t8PGHNDPlpYwpdFy0gZ2abu8Gj/0bk974t6TZS41R84kOswM70VkS1SYEdRcAW/f595o1Oceb0s/17BU/j9DHf2JTHmoGdmq6n9KcoO4PaQDwVZLs68+l/3859UvI24Qu2CuBOdroYnqji8CgCWW5U83O588k3a7rUq/hBYcG2taHwMBOqrvdIj62HQNv73LgcyRddmdTbvb1kBYYIACpavqJwbzXL2ls789mJIuMD+UAsi+OfjZhuz57j/89b0FBAp/en/WpbrfrUI5Nz+9MOl9q8KY+3etfaUylcPKEMMVJjIO/ix443KrBhIG6ttC9ACxcYB3/CfDN9O+fAa4JdB6HAUcx7Zind03wTZ5rIzfxvn0PySzgxnKtWHlziM8eXp62A546PKh/RdIt/p1Bfr8QsCrJjM1OPN/l8YwGdiFZeSKko5i+JdLPfnteA74I/NGP/X8D+mVI0j9t0qc+7UWS5aDZBWSLnQzqSvMNBh7j18oh0ew3TQsSpe2A3/X592AB1fzASxUOXnpyOM6ehgR1JhMWjrGTBjeZbGNZtgh4LKcW9OC5yctOkSka1u5TX8YNEdQf3C+og2QWb/+ZyldVPKj7d07bfd6gTrLFTthSF+DmehpJk38oXwDeJ5m1GtrjTD8YfjBbARdbTYa0LTCeqYlfX2HaJMC3MPjqF18BrgBuaHNf6wKzpe+hhq11IY61x6BOMrATjV1oeUTAG2xVHhTLAY82ZFC5D9r4ruGLTD9zua9nGXqViyauPHIqsK8fN2FXrDSkERkGtg/kqoqc96PYShDCERU5zs9FdjwLDvP7RQi/wgD9JoJUxa/Tz59BnQzspGF8hvBJTKdQ3xamU60y07gd+EFFjvXvER3Lj2mvteyIHFcT+EwFrtmF6Wd1Bz9qsitWotCxdX19HTg9wnN9i2R91EsamBKCEroS7Yqlrdm+gzkIOIF8uy5bEbcC/8CPmAzspM7MD0zKqbXrTmCNSM5zS8IuDXYZYWcAU9EZrrObzodueoI6OYZDgGMiTamShwnAkt6aZVes1LmRXQZ1K7T5un9GdK6X5xAovhBoW68CGwH/qlDdOb3Ci6iXNU7y4nTfrS6WjFqy5omHj+uTAsegTrjyhNSdrbp4z8+Bh9t87cLU+0G+cKCH5dzpn/NVpIt3Q+A6qj8ucM0K1cEJwHokC9lnDe56BvhiMarEa/F94Ghvx8IWOymzmTp8/TN0tpzXNRZx7WbZbl+DoA5grYL287WA1/hGkpyOWew4xBeLMhxlUCcDOymcTte6XIzOFzUv22EFpInZlGSpq791+N7FK1ZfNgV+U6P6v3vO9a4H+Fng7V4KnJnhS8RFEX3BOCGSe4ScPCFV3hPAUh2+52Dg+C5bGdZpWIvYLCSLka9N5zP+Yppw0oT8fa0cgpXvFHDctwxTv7q9dq8Qplt2PMlqIv3H475LsirNOd6GZWAnlfcge4tk6aZuhZrV14m/AatFUuaTSGYf93oSGDvE678FnGRQV6nAbhLDJxsO7QaScXcMsRTfpRS7Cs1EkqTKEnbFSvlaJMND7GMZ931sGhyMLzAQWS2isl+Aqd1nLwwT1AGcTDI2y6Auf++SfVLDCiUEdQDrk0zw25AkUfgRwHf7zC69lO5ny1+Y/v0NklyFDJHy5naSNZe3NagTtthJxN4ycRXJ2Koq5BF7A5iTZneZh7IRcG1DPhtXApt0+J4XiGfWtyRssVNzZE3JsSn5tAL1BBzT1Lu9OWt27cZSXivdtQ36jGwKHNjG664jGS/aY1AnYYudRPXGEPVEenw3kXRVPuo1DGpz4IoGf1YeAZZlahftnSRdnM95G5EwQbFUslHA/RUYW9VDMlZo+TSwWIVkJu2DwFPArCSZ6NdJP4/jGpzrbn5gaWAZYHU6yynY9LF07VjOIpBssZNilWXxcB/yVGIyzDNka53qDWRmBd62SCXhGDspWid0uai7QV01PMv0s4zHpNev74ofd/UZg9j3Z/k+fzeok4QtdlK8FqS7BeoN6qrneWChAa5fy2sqSdhip8pbt4Og7g2DOuow67mH6RPV9nhNJQlb7ERTZlBOIkmcC/BR4F6LTpKELXZSJdNi9AZ121YoqFuFZFKIJEmY7kR1tmcHr32GZFbkxhU7x/vS45YkycBOtbUBU9ciHc54kla6qnrPyy1JwjF2qqk5gdec+SpJEo6xU6Ut1mFQd7JFJknCFjuJOqwhOjPwvsUmScIWOykqW3TxnvksNkmSgZ0Un6/R3SoFkiQZ2EmRubLD1//WIpMkGdhJcep04fYvWmSSJAM7KU4zWQSSJBnYqdo2BG6j/YTEAItabJIkGdgpPhOAsUP8/pH0Nb12B5612CRJMo+dqFwOu3WAvwKzAS9bTJIkYYudordn+uebwJbpUmE9wM3AFIM6SZKm9/8Bs7LHytiP5pcAAAAASUVORK5CYII=\" alt=\"Ivan Mill\u00e1n\"></a>\n<nav class=\"top\"><a href=\"#\" data-k=\"about\" style=\"--i:0\"><span data-i18n=\"about\">about me</span></a><a href=\"https://instagram.com/\" target=\"_blank\" rel=\"noopener\" class=\"ul\" style=\"--i:1\"><span>instagram</span> <i><svg class=\"ar\" viewBox=\"0 0 10 10\" aria-hidden=\"true\"><path d=\"M2.2 7.8 7.6 2.4M3.6 2.2h4.2v4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".9\"/></svg></i></a><a href=\"#\" data-k=\"contact\" style=\"--i:2\"><span data-i18n=\"contact\">contact</span></a></nav>\n<section id=\"about\" class=\"lay\" aria-hidden=\"true\"><div class=\"am\"></div><div class=\"al\"></div></section>\n<section id=\"contact\" class=\"lay\" aria-hidden=\"true\"><div class=\"cc\"></div></section>\n<button class=\"burger\" type=\"button\" aria-label=\"menu\"><b data-i18n=\"menu\">menu</b><b data-i18n=\"close\">close</b></button>\n<nav class=\"mr\"><a href=\"#\" data-go=\"plist\"><span data-i18n=\"projects\">projects</span></a><a href=\"#\" data-go=\"about\"><span data-i18n=\"about\">about me</span></a><a href=\"#\" data-go=\"contact\"><span data-i18n=\"contact\">contact</span></a><p class=\"ml\"><a href=\"#\" data-l=\"en\" class=\"on\">en</a> / <a href=\"#\" data-l=\"es\">es</a></p></nav>\n<section id=\"menu\" class=\"lay\" aria-hidden=\"true\"><nav class=\"mm\"><a href=\"#\" data-go=\"plist\" style=\"--d:60\"><span data-i18n=\"projects\">projects</span></a><a href=\"#\" data-go=\"about\" style=\"--d:110\"><span data-i18n=\"about\">about me</span></a><a href=\"#\" data-go=\"contact\" style=\"--d:160\"><span data-i18n=\"contact\">contact</span></a><p class=\"ml\" style=\"--d:220\"><a href=\"#\" data-l=\"en\">en</a> / <a href=\"#\" data-l=\"es\">es</a></p></nav></section>\n<div id=\"hint\" aria-live=\"polite\"><p data-i18n=\"hint1\">drag to explore the ecosystem</p><p data-i18n=\"hint2\">tap the animals to discover each project</p></div>\n<a href=\"#\" class=\"snd\" style=\"--i:3\" aria-pressed=\"false\"><span data-i18n=\"soff\">sound off</span></a>\n<nav class=\"lang\" style=\"--i:3\"><a href=\"#\" data-l=\"en\" class=\"on\">en</a> / <a href=\"#\" data-l=\"es\">es</a></nav>\n<nav class=\"foot\"><a href=\"#\" class=\"fp\" style=\"--i:0\"><span data-i18n=\"projects\">projects</span></a><a href=\"#\" class=\"fm\" style=\"--i:1\"><span data-i18n=\"explore\">discover a creature</span></a><a href=\"#\" class=\"fb\" style=\"--i:2\"><span class=\"d\" data-i18n=\"back\">back to the ecosystem</span><span class=\"mo\" data-i18n=\"backS\">back</span></a></nav>\n<section id=\"plist\" class=\"lay\" aria-hidden=\"true\"><div class=\"pl\"></div></section>\n<aside id=\"sheet\" aria-live=\"polite\"><p class=\"k\" data-i18n=\"info\">creature information</p><h2 class=\"lt\"></h2><p class=\"me\"><span data-i18n=\"weight\">weight</span> <b class=\"wt\"></b><span class=\"sep\"></span><span data-i18n=\"height\">height</span> <b class=\"ht\"></b></p><p class=\"ds\"></p><hr><p class=\"pr\"><span data-i18n=\"project\">project</span> <a href=\"#\" class=\"pj ul\"><span></span> <i><svg class=\"ar\" viewBox=\"0 0 10 10\" aria-hidden=\"true\"><path d=\"M2.2 7.8 7.6 2.4M3.6 2.2h4.2v4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".9\"/></svg></i></a><span class=\"sn\" data-i18n=\"soon\">soon</span></p><a href=\"#\" class=\"back\"><svg class=\"bk\" viewBox=\"0 0 12 10\" aria-hidden=\"true\"><path d=\"M11 5H1.6M5 1.6 1.6 5 5 8.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".9\"/></svg> <span data-i18n=\"back\">back to the ecosystem</span></a></aside>\n<nav class=\"filt\"><a href=\"#\" data-f=\"all\" class=\"on\" style=\"--i:0\"><span data-i18n=\"all\">all</span></a><a href=\"#\" data-f=\"commercial\" style=\"--i:1\"><span data-i18n=\"commercial\">commercial</span></a><a href=\"#\" data-f=\"creative\" style=\"--i:2\"><span data-i18n=\"creative\">creative</span></a></nav>\n<ul class=\"proj\"></ul>\n<div id=\"bub\" aria-hidden=\"true\"><div class=\"card\"><div class=\"pic\" role=\"img\"></div><div class=\"tag\"><span></span></div><div class=\"btns\"><button type=\"button\"><span data-i18n=\"view\">view project</span><span class=\"sn\" data-i18n=\"soon\">soon</span> <i><svg class=\"ar\" viewBox=\"0 0 10 10\" aria-hidden=\"true\"><path d=\"M2.2 7.8 7.6 2.4M3.6 2.2h4.2v4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".9\"/></svg></i></button><button type=\"button\"><span data-i18n=\"info\">creature information</span> <i><svg class=\"ar\" viewBox=\"0 0 10 10\" aria-hidden=\"true\"><path d=\"M2.2 7.8 7.6 2.4M3.6 2.2h4.2v4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\".9\"/></svg></i></button></div><svg viewBox=\"0 0 300 16\"><path pathLength=\"1\" d=\"M150,14 L142,4 L4,4\"/><path pathLength=\"1\" d=\"M150,14 L158,4 L296,4\"/></svg></div></div>");
/* the Framer component already shows the loader from the first moment: keep that one (if it is an older component without it, this one runs) */
{const dl=document.querySelectorAll('#load');for(let k=1;k<dl.length;k++)dl[k].remove();if(!window.__LOAD){window.__LOADN=15;(function(){if(window.__LOAD)return;var el=document.getElementById('load');if(!el)return;var fill=el.querySelector('.lb i'),pc=el.querySelector('.lp');
var tx=el.querySelector('.lt .tx'),lg='en';try{lg=localStorage.getItem('lang')||''}catch(x){}if(lg!=='es'&&lg!=='en')lg=/^(es|ca|gl|eu)/i.test(navigator.language||'')?'es':'en';
var PH=lg==='es'?['cargando portfolio','preparando los proyectos','casi listo']:['loading portfolio','getting the projects ready','almost there'],pi=0,pt=performance.now(),sw=0;
var ln=tx&&tx.parentNode;if(tx){tx.textContent=PH[0];ln.style.transition='opacity .25s ease'}
var swap=function(k){sw=1;ln.style.opacity='0';setTimeout(function(){tx.textContent=PH[k];ln.style.opacity='1';pi=k;pt=performance.now();sw=0},260)};   /* (the whole line fades, dots and all) */
var L=window.__LOAD={res:0,build:0,done:false,shown:0,expect:window.__LOADN||17,seen:{},n:0};
var re=/universo\.js|three(\.min)?\.js|\/bake3?\/[a-z]+\.(bin|b64\.txt)/;
var add=function(e){if(re.test(e.name)&&!L.seen[e.name]){L.seen[e.name]=1;L.n++;L.res=Math.min(1,L.n/L.expect)}};
try{performance.getEntriesByType('resource').forEach(add);new PerformanceObserver(function(l){l.getEntries().forEach(add)}).observe({type:'resource',buffered:true})}catch(x){}
var t0=performance.now(),tl=t0;
var tick=function(){if(!el.isConnected)return;var nw=performance.now(),dt=Math.min(.5,(nw-tl)/1000);tl=nw;var tgt=L.done?1:Math.min(.97,.6*L.res+.4*L.build),t=(performance.now()-t0)/1000,creep=L.done?0:Math.min(.1,t*.008);
 var goal=L.done?1:Math.max(L.shown,Math.min(.97,tgt+creep*(1-tgt)));L.shown+=(goal-L.shown)*(1-Math.exp(-dt*(L.done?9:4)));   
 if(tx&&!sw&&!L.done){if(pi===0&&L.shown>=.5&&nw-pt>900)swap(1);else if(pi===1&&L.shown>=.85&&nw-pt>900)swap(2)}   fill.style.transform='scaleX('+L.shown.toFixed(3)+')';pc.textContent=Math.floor(L.shown*100)+'%';
 if(L.done&&L.shown>.995){fill.style.transform='scaleX(1)';pc.textContent='100%';setTimeout(function(){el.classList.add('out');setTimeout(function(){el.style.display='none';if(L.cb)L.cb()},520)},250);return}requestAnimationFrame(tick)};requestAnimationFrame(tick);
window.__LOADDONE=function(cb){L.cb=cb;L.done=true}})();}}
const BAKE_EXT='.bin';const BAKE_DIR=window.__IMP_BAKES||'https://cdn.jsdelivr.net/gh/ivanpmillan/universo@main/bake3';
const LIGHT=true;
{
// This file is part of meshoptimizer library and is distributed under the terms of MIT License.
// Copyright (C) 2016-2024, by Arseny Kapoulkine (arseny.kapoulkine@gmail.com)
var MeshoptDecoder = (function () {
	'use strict';
	// Built with clang version 18.1.2
	// Built from meshoptimizer 0.22
	var wasm_base =
		'b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb'; // embed! base
	var wasm_simd =
		'b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb'; // embed! simd

	var detector = new Uint8Array([
		0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 3, 2, 0, 0, 5, 3, 1, 0, 1, 12, 1, 0, 10, 22, 2, 12, 0, 65, 0, 65, 0, 65, 0, 252, 10, 0, 0,
		11, 7, 0, 65, 0, 253, 15, 26, 11,
	]);
	var wasmpack = new Uint8Array([
		32, 0, 65, 2, 1, 106, 34, 33, 3, 128, 11, 4, 13, 64, 6, 253, 10, 7, 15, 116, 127, 5, 8, 12, 40, 16, 19, 54, 20, 9, 27, 255, 113, 17, 42, 67,
		24, 23, 146, 148, 18, 14, 22, 45, 70, 69, 56, 114, 101, 21, 25, 63, 75, 136, 108, 28, 118, 29, 73, 115,
	]);

	if (typeof WebAssembly !== 'object') {
		return {
			supported: false,
		};
	}

	var wasm = WebAssembly.validate(detector) ? unpack(wasm_simd) : unpack(wasm_base);

	var instance;

	var ready = WebAssembly.instantiate(wasm, {}).then(function (result) {
		instance = result.instance;
		instance.exports.__wasm_call_ctors();
	});

	function unpack(data) {
		var result = new Uint8Array(data.length);
		for (var i = 0; i < data.length; ++i) {
			var ch = data.charCodeAt(i);
			result[i] = ch > 96 ? ch - 97 : ch > 64 ? ch - 39 : ch + 4;
		}
		var write = 0;
		for (var i = 0; i < data.length; ++i) {
			result[write++] = result[i] < 60 ? wasmpack[result[i]] : (result[i] - 60) * 64 + result[++i];
		}
		return result.buffer.slice(0, write);
	}

	function decode(instance, fun, target, count, size, source, filter) {
		var sbrk = instance.exports.sbrk;
		var count4 = (count + 3) & ~3;
		var tp = sbrk(count4 * size);
		var sp = sbrk(source.length);
		var heap = new Uint8Array(instance.exports.memory.buffer);
		heap.set(source, sp);
		var res = fun(tp, count, size, sp, source.length);
		if (res == 0 && filter) {
			filter(tp, count4, size);
		}
		target.set(heap.subarray(tp, tp + count * size));
		sbrk(tp - sbrk(0));
		if (res != 0) {
			throw new Error('Malformed buffer data: ' + res);
		}
	}

	var filters = {
		NONE: '',
		OCTAHEDRAL: 'meshopt_decodeFilterOct',
		QUATERNION: 'meshopt_decodeFilterQuat',
		EXPONENTIAL: 'meshopt_decodeFilterExp',
	};

	var decoders = {
		ATTRIBUTES: 'meshopt_decodeVertexBuffer',
		TRIANGLES: 'meshopt_decodeIndexBuffer',
		INDICES: 'meshopt_decodeIndexSequence',
	};

	var workers = [];
	var requestId = 0;

	function createWorker(url) {
		var worker = {
			object: new Worker(url),
			pending: 0,
			requests: {},
		};

		worker.object.onmessage = function (event) {
			var data = event.data;

			worker.pending -= data.count;
			worker.requests[data.id][data.action](data.value);
			delete worker.requests[data.id];
		};

		return worker;
	}

	function initWorkers(count) {
		var source =
			'self.ready = WebAssembly.instantiate(new Uint8Array([' +
			new Uint8Array(wasm) +
			']), {})' +
			'.then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });' +
			'self.onmessage = ' +
			workerProcess.name +
			';' +
			decode.toString() +
			workerProcess.toString();

		var blob = new Blob([source], { type: 'text/javascript' });
		var url = URL.createObjectURL(blob);

		for (var i = workers.length; i < count; ++i) {
			workers[i] = createWorker(url);
		}

		for (var i = count; i < workers.length; ++i) {
			workers[i].object.postMessage({});
		}

		workers.length = count;

		URL.revokeObjectURL(url);
	}

	function decodeWorker(count, size, source, mode, filter) {
		var worker = workers[0];

		for (var i = 1; i < workers.length; ++i) {
			if (workers[i].pending < worker.pending) {
				worker = workers[i];
			}
		}

		return new Promise(function (resolve, reject) {
			var data = new Uint8Array(source);
			var id = ++requestId;

			worker.pending += count;
			worker.requests[id] = { resolve: resolve, reject: reject };
			worker.object.postMessage({ id: id, count: count, size: size, source: data, mode: mode, filter: filter }, [data.buffer]);
		});
	}

	function workerProcess(event) {
		var data = event.data;
		if (!data.id) {
			return self.close();
		}
		self.ready.then(function (instance) {
			try {
				var target = new Uint8Array(data.count * data.size);
				decode(instance, instance.exports[data.mode], target, data.count, data.size, data.source, instance.exports[data.filter]);
				self.postMessage({ id: data.id, count: data.count, action: 'resolve', value: target }, [target.buffer]);
			} catch (error) {
				self.postMessage({ id: data.id, count: data.count, action: 'reject', value: error });
			}
		});
	}

	return {
		ready: ready,
		supported: true,
		useWorkers: function (count) {
			initWorkers(count);
		},
		decodeVertexBuffer: function (target, count, size, source, filter) {
			decode(instance, instance.exports.meshopt_decodeVertexBuffer, target, count, size, source, instance.exports[filters[filter]]);
		},
		decodeIndexBuffer: function (target, count, size, source) {
			decode(instance, instance.exports.meshopt_decodeIndexBuffer, target, count, size, source);
		},
		decodeIndexSequence: function (target, count, size, source) {
			decode(instance, instance.exports.meshopt_decodeIndexSequence, target, count, size, source);
		},
		decodeGltfBuffer: function (target, count, size, source, mode, filter) {
			decode(instance, instance.exports[decoders[mode]], target, count, size, source, instance.exports[filters[filter]]);
		},
		decodeGltfBufferAsync: function (count, size, source, mode, filter) {
			if (workers.length > 0) {
				return decodeWorker(count, size, source, decoders[mode], filters[filter]);
			}

			return ready.then(function () {
				var target = new Uint8Array(count * size);
				decode(instance, instance.exports[decoders[mode]], target, count, size, source, instance.exports[filters[filter]]);
				return target;
			});
		},
	};
})();

// export! MeshoptDecoder
if (typeof exports === 'object' && typeof module === 'object') module.exports = MeshoptDecoder;
else if (typeof define === 'function' && define['amd'])
	define([], function () {
		return MeshoptDecoder;
	});
else if (typeof exports === 'object') exports['MeshoptDecoder'] = MeshoptDecoder;
else (typeof self !== 'undefined' ? self : this).MeshoptDecoder = MeshoptDecoder;

/* ===== creature kit: the shared template (renderer, lights, the frog skin, organic tubes, neon, camera) ===== */
const K=(()=>{
const cv=document.getElementById('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<=760?1.75:2.5));   /* (phones: a little less resolution, a lot less work) */R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const TH=typeof LOOK!=='undefined'&&LOOK==='thermal';if(TH){R.toneMapping=THREE.NoToneMapping;R.outputEncoding=THREE.LinearEncoding}
const scene=new THREE.Scene();scene.background=new THREE.Color(0x030405);scene.fog=new THREE.FogExp2(0x030405,.07);
const cam=new THREE.PerspectiveCamera(32,1,.05,100);
const C=h=>new THREE.Color(h).convertSRGBToLinear();
const V=(x,y,z)=>new THREE.Vector3(x,y,z);

/* reflections: a dark studio with a few soft light panels */
const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.background=new THREE.Color(0x020303);
[[0,6,0,10,3,0xffffff],[-6,1,3,2,7,0xdfe8ff],[6,2,-3,2,7,0xffe2f2],[0,1,-7,9,1.5,0xffffff]].forEach(([x,y,z,w,h,c])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));p.position.set(x,y,z);p.lookAt(0,0,0);es.add(p)});
scene.environment=pm.fromScene(es,.03).texture;
scene.add(new THREE.HemisphereLight(0xdfe9ff,0x050607,.12));
const key=new THREE.DirectionalLight(0xffffff,.9);key.position.set(3,6,4);scene.add(key);

/* ---- the skin: a milky, wet, translucent jelly (the frog's). Thin parts glow with light from behind,
   thick parts go milky; fine relief, faint veins, speckles, a wet sheen. Colours are per creature. ---- */
const SU={uT:{value:0},uL:{value:new THREE.Vector3()},uB:{value:new THREE.Vector3()},uAlpha:{value:1}};
function skinMat(deep,milk,rim,o={}){
 const T=o.tint;
 const uniforms={uT:SU.uT,uL:SU.uL,uB:SU.uB,uAlpha:SU.uAlpha,cDeep:{value:C(deep)},cMilk:{value:C(milk)},cRim:{value:C(rim)},uOp:{value:o.opacity??1},
  cDeep2:{value:C(T?T[0]:deep)},cMilk2:{value:C(T?T[1]:milk)},cRim2:{value:C(T?T[2]:rim)},...(o.uniforms||{})};
 const decl=Object.keys(o.uniforms||{}).map(k=>`uniform ${o.uniforms[k].type||'float'} ${k};`).join('')+(o.attrs||'');
 const vs=`uniform float uT;${decl}${T?'attribute float aTint;':''}varying vec3 vN;varying vec3 vP;varying vec3 vO;varying float vTint;
vec3 bend(vec3 p){${o.bend||''}return p;}
vec2 rot2(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
void main(){vO=position*${(o.scale??1).toFixed(3)};vTint=${T?'aTint':'0.'};vec3 P=bend(position);vec3 Nn=normal;
 ${o.deform||''}
 vec4 m=modelViewMatrix*vec4(P,1.);vP=m.xyz;vN=normalize(normalMatrix*Nn);gl_Position=projectionMatrix*m;}`;
 const fs=`
uniform vec3 uL;uniform vec3 uB;uniform vec3 cDeep;uniform vec3 cMilk;uniform vec3 cRim;uniform vec3 cDeep2;uniform vec3 cMilk2;uniform vec3 cRim2;uniform float uAlpha;uniform float uOp;
varying vec3 vN;varying vec3 vP;varying vec3 vO;varying float vTint;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}
float dots(vec3 p){vec3 i=floor(p),f=fract(p);vec3 c=vec3(h(i),h(i+11.3),h(i+27.1));float on=step(.62,h(i+5.7));return on*(1.-smoothstep(.06,.12,length(f-c)));}
void main(){
 vec3 D=mix(cDeep,cDeep2,vTint),M=mix(cMilk,cMilk2,vTint),Rm=mix(cRim,cRim2,vTint);
 vec3 q=vO*9.;float n=fbm(q);
 vec3 e=vec3(.06,0,0);vec3 g=vec3(fbm(q+e.xyy)-n,fbm(q+e.yxy)-n,fbm(q+e.yyx)-n);
 vec3 N=normalize((gl_FrontFacing?vN:-vN)+g*RELIEF);vec3 V=normalize(-vP);
 float ndv=clamp(dot(N,V),0.,1.),fres=pow(1.-ndv,2.2),thick=smoothstep(.05,.95,ndv);
 float wrap=clamp((dot(N,uL)+.6)/1.6,0.,1.);
 float through=pow(clamp(dot(V,-normalize(uB+N*.4)),0.,1.),2.5)*(1.-thick*.6);
 vec3 col=mix(D*.7,M,thick*.3+n*.15)*(.3+.7*wrap);
 col+=D*through*1.9;
 col+=D*(.32+.25*n)*(1.-thick*.35);                       /* the jelly glows from inside: neon within the translucency */
 float vein=1.-smoothstep(0.,.018,abs(fbm(vO*4.5)-.5));col+=mix(M,D*1.7,.55)*vein*.4;
 float sp=dots(vO*38.)+dots(vO*61.+3.)*.6;col+=vec3(1.,.96,.82)*sp*.9;
 vec3 H=normalize(uL+V);float sh=pow(max(dot(N,H),0.),90.)*1.1+pow(max(dot(N,H),0.),14.)*.1;col+=vec3(sh);
col+=mix(Rm,D*2.2+M*.3,.6)*fres*1.5;                    /* glowing, coloured edges instead of grey ones */
 float a=mix(.16,.5,thick*.85+n*.15)+fres*.5+sh*.6+sp*.4+vTint*.2;
 col=col/(1.+max(max(col.r,col.g),col.b)*.35);              /* soft roll-off that keeps the hue (no grey) */
 gl_FragColor=vec4(col,clamp(a,0.,1.)*uAlpha*uOp);
 #include <encodings_fragment>
}`.replace('RELIEF',(o.relief??.7).toFixed(2));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthFunc:THREE.LessEqualDepth,side:o.side??THREE.FrontSide,uniforms,vertexShader:vs,fragmentShader:fs});
 m.userData.depth=new THREE.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:'void main(){gl_FragColor=vec4(0.);}',colorWrite:false,side:o.side??THREE.FrontSide});
 return m}
function neonDeform(col,o={}){
 const decl=Object.keys(o.uniforms||{}).map(k=>`uniform ${o.uniforms[k].type||'float'} ${k};`).join('')+(o.attrs||'');
 return new THREE.ShaderMaterial({uniforms:{uT:SU.uT,uCol:{value:C(col)},uI:{value:o.intensity??1.4},...(o.uniforms||{})},
  vertexShader:`uniform float uT;${decl}varying vec3 vN;varying vec3 vV;
vec2 rot2(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
void main(){vec3 P=position;vec3 Nn=normal;${o.deform||''}vec4 m=modelViewMatrix*vec4(P,1.);vN=normalize(normalMatrix*Nn);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform vec3 uCol;uniform float uI;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-abs(dot(vN,vV)),2.);gl_FragColor=vec4(uCol*uI*(1.+f*.6),1.);}`})}
/* ==== THE THERMAL LOOK: matte, opaque, sharp. A cool body lit from inside by warm spots of heat.
   Each creature has its own palette: three cool tones (deep, light, highlight) and four heat tones. ==== */
const KEY=new THREE.Vector3(.4,.8,.45).normalize();
function thermalMat(pal,o={}){
 const NS=o.spots||12,spots=[...Array(NS)].map(()=>new THREE.Vector4(0,-99,0,.1)),heat=new Array(NS).fill(0);
 const c=h=>{const k=new THREE.Color(h);return new THREE.Vector3(k.r,k.g,k.b)};
 const uniforms={uT:SU.uT,uS:{value:spots},uI:{value:heat},uKey:{value:KEY},uA:{value:o.alpha??1},uCool:{value:o.cool??0},uLift:{value:o.lift??0},uGlow:{value:0},uGloss:{value:o.gloss||0},
  uC0:{value:c(pal.cold[0])},uC1:{value:c(pal.cold[1])},uC2:{value:c(pal.cold[2])},uH0:{value:c(pal.hot[0])},uH1:{value:c(pal.hot[1])},uH2:{value:c(pal.hot[2])},uH3:{value:c(pal.hot[3])},
  uHeart:{value:new THREE.Vector4(0,-99,0,.1)},uHI:{value:0},...(o.uniforms||{})};
 /* an optional second palette, blended in by a per-vertex attribute (aZone): a shell, a dark beak tip… on one seamless mesh */
 const Z=o.zone;if(Z){uniforms.uZ0={value:c(Z.cold[0])};uniforms.uZ1={value:c(Z.cold[1])};uniforms.uZ2={value:c(Z.cold[2])};
  uniforms.uZH0={value:c(Z.hot[0])};uniforms.uZH1={value:c(Z.hot[1])};uniforms.uZH2={value:c(Z.hot[2])};uniforms.uZH3={value:c(Z.hot[3])}}
 /* an optional image (by its alpha) that is both carved into the surface and painted with the zone palette — e.g. a signature */
 const ZM=o.zmap;if(ZM){uniforms.uZM={value:ZM.tex};uniforms.uZR={value:new THREE.Vector4(...ZM.rect)};uniforms.uZD={value:ZM.depth||0}}
 const ZA=Z&&o.zoneAttr!==false;
 const decl=Object.keys(o.uniforms||{}).map(k=>`uniform ${o.uniforms[k].type||'float'} ${k};`).join('')+(o.attrs||'')+(ZA?'attribute float aZone;':'')+(ZM?'uniform sampler2D uZM;uniform vec4 uZR;uniform float uZD;varying vec2 vZU;':'');
 const vs=`uniform float uT;${decl}varying vec3 vN;varying vec3 vW;varying vec3 vV;varying vec3 vO;varying float vZ;
vec2 rot2(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
void main(){vO=position;vZ=${ZA?'aZone':'0.'};vec3 P=position;vec3 Nn=normal;${o.deform||''}
 ${ZM?'vZU=(uv-uZR.xy)/(uZR.zw-uZR.xy);':''}
 vec4 w=modelMatrix*vec4(P,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*Nn);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`;
 const fs=`uniform vec4 uS[${NS}];uniform float uI[${NS}];uniform vec3 uKey;uniform float uA;uniform float uCool;uniform float uLift;uniform float uGlow;uniform float uGloss;
uniform vec3 uC0;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uH0;uniform vec3 uH1;uniform vec3 uH2;uniform vec3 uH3;uniform vec4 uHeart;uniform float uHI;
${Z?'uniform vec3 uZ0;uniform vec3 uZ1;uniform vec3 uZ2;uniform vec3 uZH0;uniform vec3 uZH1;uniform vec3 uZH2;uniform vec3 uZH3;':''}${ZM?'uniform sampler2D uZM;uniform float uZD;varying vec2 vZU;float zh(vec2 q){return (q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)?-texture2D(uZM,q).a*uZD:0.;}':''}
varying vec3 vN;varying vec3 vW;varying vec3 vV;varying vec3 vO;varying float vZ;
vec3 hot(float h){return h<.33?mix(uH0,uH1,h/.33):h<.66?mix(uH1,uH2,(h-.33)/.33):mix(uH2,uH3,(h-.66)/.34);}
void main(){vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(vV);${ZM?`{vec2 q=vZU,dx=dFdx(q),dy=dFdy(q);float H=zh(q),bx=zh(q+dx)-H,by=zh(q+dy)-H;
 vec3 sx=dFdx(vW),sy=dFdy(vW),r1=cross(sy,N),r2=cross(N,sx);float det=dot(sx,r1);
 N=normalize(abs(det)*N-sign(det)*(bx*r1+by*r2));}`:''}float ndv=clamp(dot(N,V),0.,1.),lam=clamp(dot(N,uKey)*.5+.5,0.,1.);
 float h=0.;for(int i=0;i<${NS};i++){vec3 d=vW-uS[i].xyz;h+=uI[i]*exp(-dot(d,d)/(uS[i].w*uS[i].w*2.));}
 /* a love heart drawn in heat (object space, facing +z) */
 if(uHI>0.){vec3 q=(vO-uHeart.xyz)/uHeart.w;float x=q.x,y=q.y+.25;float f=pow(x*x+y*y-1.,3.)-x*x*y*y*y;h+=uHI*(1.-smoothstep(-.05,.12,f))*smoothstep(-.6,.2,q.z);}
 h=clamp((h+uGlow*.35)*(1.+uGlow*.6)*(1.-uCool),0.,1.);
 float b=pow(ndv,1.3)*.55+lam*.5;
 vec3 base=mix(uC0,uC1,smoothstep(.3,.95,b));base=mix(base,uC2,smoothstep(.88,1.05,b)*.7);base=mix(base,uC1,uLift);
 vec3 col=mix(base,hot(h),smoothstep(.03,.48,h));
 ${Z?`vec3 zb=mix(uZ0,uZ1,smoothstep(.3,.95,b));zb=mix(zb,uZ2,smoothstep(.88,1.05,b)*.7);
 vec3 zh=h<.33?mix(uZH0,uZH1,h/.33):h<.66?mix(uZH1,uZH2,(h-.33)/.33):mix(uZH2,uZH3,(h-.66)/.34);
 float zz=vZ;${o.zoneGLSL?'{vec3 p=vO;zz=max(zz,('+o.zoneGLSL+'));}':''}${ZM?'{vec2 q=vZU;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)zz=max(zz,smoothstep(.15,.6,texture2D(uZM,q).a));}':''}
 col=mix(col,mix(zb,zh,smoothstep(.03,.48,h)),clamp(zz,0.,1.));`:''}
 /* a little translucency: the edges let some light through and glow softly */
 float fr=pow(1.-ndv,2.2);col+=mix(uC1,uC2,.5)*fr*.18;
 col+=vec3(1.,.96,.86)*(pow(max(dot(reflect(-V,N),normalize(uKey)),0.),40.)*.9+pow(max(dot(reflect(-V,N),normalize(vec3(-.5,.3,.8))),0.),18.)*.35)*uGloss;   /* a wet shine, for honey */
 gl_FragColor=vec4(col,${o.solid?'uA':'mix(1.,.66,fr)*uA'});}`;
 const side=o.side??THREE.FrontSide;
 const m=new THREE.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:!!o.alpha?false:false,depthFunc:THREE.LessEqualDepth,side});
 if(ZM)m.extensions={derivatives:true};
 /* depth pre-pass: only the outermost surface is drawn, so the translucency never turns muddy */
 /* (pushed back a hair, so the coloured pass never loses the depth test to it: no black specks) */
 if(!o.alpha)m.userData.depth=new THREE.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:'void main(){gl_FragColor=vec4(0.);}',colorWrite:false,side,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2});
 return {m,spots,heat}}
/* a mesh in the thermal look (with its depth pre-pass) */
const tmesh=(geo,mat)=>{const g=new THREE.Group(),m=new THREE.Mesh(geo,mat);m.renderOrder=2;g.add(m);if(mat.userData.depth){const d=new THREE.Mesh(geo,mat.userData.depth);d.renderOrder=1;g.add(d)}return g};
const darkEye=r=>new THREE.Mesh(new THREE.SphereGeometry(r,24,16),new THREE.MeshBasicMaterial({color:0x020208}));
/* a blink now and then: the eyes close quickly top-to-bottom and open again; sometimes twice in a row */
const blinker=(eyes,o={})=>{const base=eyes.map(m=>m.scale.y),d=o.dur??.15;let next=(o.first??1.5)+Math.random()*2,t0=-9,two=false;
 const one=x=>x<0||x>d?0:Math.sin(Math.PI*x/d);
 return t=>{if(t>next){t0=t;two=Math.random()<.25;next=t+(o.min??2.6)+Math.random()*(o.spread??3.5)}
  const k=Math.max(one(t-t0),two?one(t-t0-d-.09):0);eyes.forEach((m,i)=>m.scale.y=base[i]*(1-.9*k))}};
const skinMesh=(geo,mat,order=2)=>{const g=new THREE.Group(),m=new THREE.Mesh(geo,mat);m.renderOrder=order;g.add(m);
 if(mat.userData.depth){const d=new THREE.Mesh(geo,mat.userData.depth);d.renderOrder=1;g.add(d)}g.material=mat;return g};

/* the seam of a tube: both copies of the seam vertex get the same normal (no hairline down the body) */
function seam(g,tSeg,rSeg){const n=g.attributes.normal;for(let i=0;i<=tSeg;i++){const a=i*(rSeg+1),b=a+rSeg;
 const x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)}}
/* an organic tube: a curve with a radius that changes along it (closed ends come from the radius going to 0) */
function organic(curve,radius,tSeg=200,rSeg=40,flat=1){
 const pos=[],uv=[],idx=[],frames=curve.computeFrenetFrames(tSeg,false);
 for(let i=0;i<=tSeg;i++){const u=i/tSeg,p=curve.getPointAt(u),N=frames.normals[i],B=frames.binormals[i],r=radius(u);
  for(let j=0;j<=rSeg;j++){const v=j/rSeg*Math.PI*2,cx=-r*Math.cos(v),cy=r*Math.sin(v)*flat;
   pos.push(p.x+cx*N.x+cy*B.x,p.y+cx*N.y+cy*B.y,p.z+cx*N.z+cy*B.z);uv.push(u,j/rSeg)}}
 for(let i=0;i<tSeg;i++)for(let j=0;j<rSeg;j++){const a=i*(rSeg+1)+j,b=a+rSeg+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();seam(g,tSeg,rSeg);return g}
/* growing a tube along its curve, as if drawn: every ring knows its centre on the curve (aC) and the moment it is reached
   (aT); before that it lies folded onto its centre (an invisible line), and just as it is reached it opens out — so the tube
   grows from its base with a soft round tip, never a cut */
function growable(geo,curve,t0,dur){const uv=geo.attributes.uv,n=uv.count,C=new Float32Array(n*3),T=new Float32Array(n);
 for(let i=0;i<n;i++){const u=uv.getX(i),c=curve.getPointAt(Math.min(1,u));C[i*3]=c.x;C[i*3+1]=c.y;C[i*3+2]=c.z;T[i]=t0+u*dur}
 geo.setAttribute('aC',new THREE.BufferAttribute(C,3));geo.setAttribute('aT',new THREE.BufferAttribute(T,1));return geo}
function growMat(mat,U){const prev=mat.onBeforeCompile;mat.onBeforeCompile=(sh,r)=>{if(prev)prev.call(mat,sh,r);sh.uniforms.uGrow=U;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aC;attribute float aT;uniform float uGrow;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\n{float f=clamp((uGrow-aT)/.16,0.,1.);f=sqrt(f*(2.-f));transformed=aC+(transformed-aC)*f;}')};
 const pk=mat.customProgramCacheKey?mat.customProgramCacheKey.bind(mat):()=>'';mat.customProgramCacheKey=()=>pk()+'|grow';return mat}
/* a tube along a curve with a fixed "up", so flat cross-sections (beaks, wings) do not twist */
function organicUp(curve,radius,up,tSeg=120,rSeg=32,flat=1){
 const pos=[],uv=[],idx=[];
 for(let i=0;i<=tSeg;i++){const u=i/tSeg,p=curve.getPointAt(u),T=curve.getTangentAt(u),B=up.clone().sub(T.clone().multiplyScalar(up.dot(T))).normalize(),N=T.clone().cross(B).normalize(),r=radius(u);
  for(let j=0;j<=rSeg;j++){const v=j/rSeg*Math.PI*2,cx=r*Math.cos(v),cy=r*Math.sin(v)*flat;
   pos.push(p.x+cx*N.x+cy*B.x,p.y+cx*N.y+cy*B.y,p.z+cx*N.z+cy*B.z);uv.push(u,j/rSeg)}}
 for(let i=0;i<tSeg;i++)for(let j=0;j<rSeg;j++){const a=i*(rSeg+1)+j,b=a+rSeg+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();seam(g,tSeg,rSeg);return g}

/* ---- one continuous organic form: a signed-distance field (shapes melted together) turned into a mesh ---- */
const SD={
 sph:(x,y,z,cx,cy,cz,r)=>Math.hypot(x-cx,y-cy,z-cz)-r,
 ell:(x,y,z,cx,cy,cz,a,b,c)=>{const X=(x-cx)/a,Y=(y-cy)/b,Z=(z-cz)/c,k0=Math.hypot(X,Y,Z),k1=Math.hypot(X/a,Y/b,Z/c);return k1<1e-9?-Math.min(a,b,c):k0*(k0-1)/k1},
 cone:(x,y,z,ax,ay,az,bx,by,bz,ra,rb)=>{const px=x-ax,py=y-ay,pz=z-az,ux=bx-ax,uy=by-ay,uz=bz-az;let h=(px*ux+py*uy+pz*uz)/(ux*ux+uy*uy+uz*uz);h=Math.max(0,Math.min(1,h));return Math.hypot(px-ux*h,py-uy*h,pz-uz*h)-(ra+(rb-ra)*h)},
 smin:(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},
 smax:(a,b,k)=>-SD.smin(-a,-b,k)};
function surfaceNets(f,mn,mx,cell){
 const nx=Math.ceil((mx[0]-mn[0])/cell)+1,ny=Math.ceil((mx[1]-mn[1])/cell)+1,nz=Math.ceil((mx[2]-mn[2])/cell)+1;
 const val=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k);
 const S=4,cx=Math.ceil((nx-1)/S)+1,cy=Math.ceil((ny-1)/S)+1,cz=Math.ceil((nz-1)/S)+1,co=new Float32Array(cx*cy*cz),far=S*cell*1.6;
 for(let k=0;k<cz;k++)for(let j=0;j<cy;j++)for(let i=0;i<cx;i++)co[i+cx*(j+cy*k)]=f(mn[0]+i*S*cell,mn[1]+j*S*cell,mn[2]+k*S*cell);
 for(let k=0;k<nz;k++){const K2=Math.round(k/S);for(let j=0;j<ny;j++){const J2=Math.round(j/S);for(let i=0;i<nx;i++){const c=co[Math.round(i/S)+cx*(J2+cy*K2)];
  val[I(i,j,k)]=Math.abs(c)>far?c:f(mn[0]+i*cell,mn[1]+j*cell,mn[2]+k*cell)}}}
 const vid=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[];
 const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
  const c=[];let inside=0;for(let n=0;n<8;n++){const v=val[I(i+(n&1),j+(n>>1&1),k+(n>>2&1))];c.push(v);if(v<0)inside++}
  if(inside===0||inside===8)continue;let sx=0,sy=0,sz=0,m=0;
  for(const [a,b] of E){if((c[a]<0)===(c[b]<0))continue;const t=c[a]/(c[a]-c[b]);
   sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2&1)+((b>>2&1)-(a>>2&1))*t;m++}
  vid[I(i,j,k)]=pos.length/3;pos.push(mn[0]+(i+sx/m)*cell,mn[1]+(j+sy/m)*cell,mn[2]+(k+sz/m)*cell)}
 const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;if(flip)idx.push(a,c,b,a,d,c);else idx.push(a,b,c,a,c,d)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v0=val[I(i,j,k)]<0;
  if(v0!==(val[I(i+1,j,k)]<0))quad(vid[I(i,j-1,k-1)],vid[I(i,j,k-1)],vid[I(i,j,k)],vid[I(i,j-1,k)],!v0);
  if(v0!==(val[I(i,j+1,k)]<0))quad(vid[I(i-1,j,k-1)],vid[I(i-1,j,k)],vid[I(i,j,k)],vid[I(i,j,k-1)],!v0);
  if(v0!==(val[I(i,j,k+1)]<0))quad(vid[I(i-1,j-1,k)],vid[I(i,j-1,k)],vid[I(i,j,k)],vid[I(i-1,j,k)],!v0)}
 /* smooth normals from the field itself */
 const nor=new Float32Array(pos.length),e=cell*.5;
 for(let v=0;v<pos.length;v+=3){const x=pos[v],y=pos[v+1],z=pos[v+2];
  let gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e);const l=Math.hypot(gx,gy,gz)||1;nor[v]=gx/l;nor[v+1]=gy/l;nor[v+2]=gz/l}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setIndex(idx);return g}
/* Taubin smoothing: irons out the small lumps of a field mesh without shrinking it */
function smoothMesh(g,iters=8){const p=g.attributes.position,n=p.count,ix=g.index.array,nb=Array.from({length:n},()=>new Set());
 for(let i=0;i<ix.length;i+=3){const a=ix[i],b=ix[i+1],c=ix[i+2];nb[a].add(b).add(c);nb[b].add(a).add(c);nb[c].add(a).add(b)}
 const P=p.array,T=new Float32Array(P.length),L=nb.map(s=>[...s]);
 const step=f=>{for(let v=0;v<n;v++){const l=L[v];if(!l.length){T[v*3]=P[v*3];T[v*3+1]=P[v*3+1];T[v*3+2]=P[v*3+2];continue}let x=0,y=0,z=0;for(const q of l){x+=P[q*3];y+=P[q*3+1];z+=P[q*3+2]}const k=1/l.length;
  T[v*3]=P[v*3]+f*(x*k-P[v*3]);T[v*3+1]=P[v*3+1]+f*(y*k-P[v*3+1]);T[v*3+2]=P[v*3+2]+f*(z*k-P[v*3+2])}P.set(T)};
 for(let i=0;i<iters;i++){step(.5);step(-.53)}p.needsUpdate=true;g.computeVertexNormals();return g}
/* the look of the ecosystem's props (trees, flowers…): matte graphite that only shows where the creatures' glow falls on it */
function propsLook(){scene.children.filter(o=>o.isLight).forEach(l=>scene.remove(l));
 scene.add(new THREE.HemisphereLight(0x2a2a55,0x040406,.1));const rim=new THREE.DirectionalLight(0x6a7aff,.25);rim.position.set(-3,4,-5);scene.add(rim);
 R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
 return {mat:(c=0x15151c)=>new THREE.MeshStandardMaterial({color:c,roughness:.92,metalness:0}),
  glow:(color,intensity=3,dist=2.2)=>new THREE.PointLight(color,intensity,dist,2)}}
/* even out the triangles and put every vertex back exactly on the surface: no zig-zags that crumple when the shape bends */
function relax(g,f,rounds=4,iters=4,e=.002){const p=g.attributes.position;
 for(let r=0;r<rounds;r++){smoothMesh(g,iters);
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);
   for(let k=0;k<1;k++){const d=f(x,y,z),gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e),l2=(gx*gx+gy*gy+gz*gz)/(4*e*e)||1;
    x-=d*gx/(2*e)/l2;y-=d*gy/(2*e)/l2;z-=d*gz/(2*e)/l2}
   p.setXYZ(i,x,y,z)}}
 p.needsUpdate=true;return fieldNormals(g,f,e)}
/* smooth shading: after smoothing, take every normal again from the field itself, not from the triangles (no stair-steps) */
function fieldNormals(g,f,e=.002){const p=g.attributes.position,n=g.attributes.normal;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
  const gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(gx,gy,gz)||1;n.setXYZ(i,gx/l,gy/l,gz/l)}
 n.needsUpdate=true;return g}
/* a per-vertex weight from a function of position (used for tinting and for which parts bend) */
function weigh(g,name,fn){const p=g.attributes.position,a=new Float32Array(p.count);for(let i=0;i<p.count;i++)a[i]=fn(p.getX(i),p.getY(i),p.getZ(i));g.setAttribute(name,new THREE.BufferAttribute(a,1));return g}
/* a heavy step of a creature's own (a solver, a slow geometry): in a page it just runs; in the universe its result is baked */
const heavy=(key,f)=>f();
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
/* many small geometries into one (one draw call) */
function merge(geos){let n=0;const pos=[],nor=[],uv=[],idx=[];
 geos.forEach(g=>{const p=g.attributes.position,no=g.attributes.normal,u=g.attributes.uv;
  for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(no.getX(i),no.getY(i),no.getZ(i));uv.push(u?u.getX(i):0,u?u.getY(i):0)}
  const ix=g.index;if(ix)for(let i=0;i<ix.count;i++)idx.push(ix.getX(i)+n);else for(let i=0;i<p.count;i++)idx.push(i+n);n+=p.count});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}

/* neon: the glowing parts seen through the skin */
const glow=(c,i=1)=>new THREE.MeshStandardMaterial({color:C(c),emissive:C(c),emissiveIntensity:i,roughness:.4});
const neon=(c,i=1.6)=>{const m=glow(c,i);m.toneMapped=false;return m};
const HALO=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const halo=(col,s,pos,o=.75)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO,color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:o,depthTest:false}));sp.scale.set(s,s,s);if(pos)sp.position.copy(pos);sp.renderOrder=3;return sp};
/* eyes: a dark glossy bead with a small glint */
const eyeM=new THREE.MeshPhysicalMaterial({color:C(0x05070a),metalness:.2,roughness:.08,clearcoat:1,clearcoatRoughness:.02,iridescence:.6,iridescenceIOR:1.4});
function eye(r){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.SphereGeometry(r,24,18),eyeM));
 const gl=new THREE.Mesh(new THREE.SphereGeometry(r*.22,10,8),neon(0xffffff,2));gl.position.set(r*.35,r*.45,r*.75);g.add(gl);return g}
/* fins and membranes: fine rays on a milky film */
function rayTex(col='255,235,245'){const W=256,H=256,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,`rgba(${col},.18)`);g.addColorStop(1,`rgba(${col},.45)`);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle=`rgba(${col},.95)`;x.lineWidth=2.2;for(let i=0;i<=14;i++){const y=H*i/14;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const finMat=(tex,tint=0xffffff)=>new THREE.MeshPhysicalMaterial({map:tex,emissiveMap:tex,emissive:C(tint),emissiveIntensity:.6,color:C(tint),transparent:true,side:THREE.DoubleSide,depthWrite:false,roughness:.3,metalness:0,iridescence:1,iridescenceIOR:1.35,clearcoat:1});

/* ---- camera: the viewer turns around the creature on the Y axis only; drag or scroll; after 5 s idle it turns right slowly ---- */
function run(o){
 const target=o.target,KEYW=V(3,6,4).normalize();
 let yaw=o.yaw??.6,yawT=yaw,vel=0,down=null,last=0,idle=performance.now();const ctr=V(0,o.focusY,0);
 if(!o.fixed){cv.addEventListener('pointerdown',e=>{down=e.clientX;last=e.clientX;vel=0;cv.classList.add('drag');cv.setPointerCapture(e.pointerId);idle=performance.now()});
 cv.addEventListener('pointermove',e=>{idle=performance.now();if(down===null)return;const dx=e.clientX-last;last=e.clientX;yawT-=dx*.006;vel=vel*.6-dx*.006*.4});
 cv.addEventListener('pointerup',()=>{down=null;cv.classList.remove('drag')});
 cv.addEventListener('wheel',e=>{e.preventDefault();idle=performance.now();yawT+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*.0015},{passive:false});}   /* (fixed: a game is played here, the shot never turns) */
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.9?42:32;cam.updateProjectionMatrix()};
 addEventListener('resize',size);new ResizeObserver(size).observe(cv);size();
 const ck=new THREE.Clock(),w=document.getElementById('wait');if(w)w.remove();
 (function tick(){const t=ck.getElapsedTime(),now=performance.now();
  SU.uT.value=t;o.update(t,now);
  if(down===null&&!o.fixed){yawT+=vel;vel*=.94;if(now-idle>5000)yawT-=.0012}
  yaw+=(yawT-yaw)*.06;
  const dist=(o.fixed&&cam.aspect<.9?Math.max(1.3,.92/cam.aspect):cam.aspect<.9?1.3:1)*o.dist;   /* (a fixed shot on a phone: wide enough for the whole row) */
  if(o.follow){ctr.lerp(V(target.position.x,o.focusY+target.position.y,target.position.z),.03)}else ctr.set(target.position.x*.4,o.focusY,target.position.z*.4);
  cam.position.set(ctr.x*(o.follow?1:0)+Math.sin(yaw)*dist,o.height+(o.follow?ctr.y-o.focusY:0),ctr.z*(o.follow?1:0)+Math.cos(yaw)*dist);cam.lookAt(ctr);cam.updateMatrixWorld();
  SU.uL.value.copy(KEYW).transformDirection(cam.matrixWorldInverse);
  const b=new THREE.Vector3().subVectors(target.position,cam.position).normalize().add(V(0,.35,0)).normalize();SU.uB.value.copy(b).transformDirection(cam.matrixWorldInverse);
  R.render(scene,cam);requestAnimationFrame(tick)})()}

return {growable,growMat,heavy,blinker,propsLook,relax,fieldNormals,tmesh,thermalMat,darkEye,smoothMesh,neonDeform,SU,SD,surfaceNets,weigh,sstep,R,scene,cam,C,V,skinMat,skinMesh,organic,organicUp,merge,glow,neon,halo,eye,rayTex,finMat,run}})();

const TESTH=/[?&]debug\b/.test(location.search)||/^(127\.|localhost$)/.test(location.hostname)?window:{};   /* test handles: only with ?debug or on a local test server, never on the live site */
/* ===== ECO: the universe engine =====
   every creature is a module: ECO.register(name, K => { ...the creature's own code... }).
   spawn(name) runs it inside its own root group, with a kit whose `scene` is that root and whose `run` only records
   the creature's view (its target, best camera angle, and update function). so the creature files stay exactly as they are.

   baking: building a creature's shapes (signed-distance fields → meshes, smoothing, relaxing, per-vertex weights) is what
   makes loading slow. spawn(name,{record:true}) builds it normally while recording what each of those heavy steps produced;
   spawn(name,{bake}) builds it again replaying those results instead of computing them — same creature, almost instantly. */
const ECO_BAKE_EXT=typeof BAKE_EXT!=='undefined'?BAKE_EXT:'.bin';
const ECO=(()=>{
 const species={},order=[];
 const register=(name,fn)=>{species[name]=fn;order.push(name)};
 /* one lighting for everything: the graphite props' look (the thermal shaders do not use scene lights) */
 let lit=null;
 const sharedProps=()=>{if(!lit){const sc=K.scene;sc.children.filter(o=>o.isLight).forEach(l=>sc.remove(l));
   if(typeof LIGHT!=='undefined'&&LIGHT){
    /* light mode: a white maquette under an overcast sky. a soft key from the upper left, a sky that fills every shadow,
       no tone curve (the paper white of the land meets the page). the creatures' glows become faint tints */
    sc.add(new THREE.HemisphereLight(0xffffff,0xa9a69e,.5));
    /* the key casts soft shadows, so everything sits on the land (the shadows are only the key's: the sky fills them) */
    const C=typeof LAND!=='undefined'?LAND.centre:{x:0,z:0,rx:6,rz:4};
    const key=new THREE.DirectionalLight(0xfffaf2,.6);key.position.set(C.x-4,8,C.z+5);key.target.position.set(C.x,0,C.z);sc.add(key,key.target);
    key.castShadow=true;key.shadow.mapSize.set(innerWidth<=760?2048:4096,innerWidth<=760?2048:4096);const SQ=new URLSearchParams(location.search).get('sh');key.shadow.bias=-.0003;key.shadow.normalBias=SQ==='old'?.012:.006;key.shadow.radius=SQ==='old'?1:3.2;   /* soft-edged shadows that sit close under the feet */   /* sunlit: defined shadows, softened only at their edges */
    Object.assign(key.shadow.camera,{left:-C.rx*1.05,right:C.rx*1.05,top:C.rz*1.25,bottom:-C.rz*1.25,near:1,far:24});key.shadow.camera.updateProjectionMatrix();
    K.R.shadowMap.enabled=true;K.R.shadowMap.type=SQ==='old'?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;   /* (PCF with a wide radius: a softer penumbra than PCFSoft, which ignores the radius) */
    const back=new THREE.DirectionalLight(0xeef2ff,.18);back.position.set(3,2,-5);sc.add(back);
    K.R.toneMapping=THREE.NoToneMapping;
    const paper=c=>{const k=new THREE.Color(c),l=(k.r+k.g+k.b)/3;return new THREE.Color(0xdcdad4).offsetHSL(0,0,Math.min(.05,l*.4))};   /* every dark prop becomes a warm paper grey */
    lit={mat:(c=0x15151c)=>new THREE.MeshStandardMaterial({color:paper(c),roughness:.95,metalness:0}),glow:(color,intensity=3,dist=2.2)=>new THREE.PointLight(color,intensity*.12,dist*.8,2)}}
   else{
   sc.add(new THREE.HemisphereLight(0x2a2a55,0x040406,.1));const rim=new THREE.DirectionalLight(0x6a7aff,.25);rim.position.set(-3,4,-5);sc.add(rim);
   K.R.toneMapping=THREE.ACESFilmicToneMapping;K.R.toneMappingExposure=1.1;
   lit={mat:(c=0x15151c)=>new THREE.MeshStandardMaterial({color:c,roughness:.92,metalness:0}),glow:(color,intensity=3,dist=2.2)=>new THREE.PointLight(color,intensity,dist,2)}}}
  return lit};

 /* ---------- record / replay of the heavy steps ---------- */
 const HEAVY=['surfaceNets','smoothMesh','relax','fieldNormals','weigh'];
 const snap=g=>({attrs:Object.keys(g.attributes).map(k=>{const a=g.attributes[k];return [k,a.itemSize,Float32Array.from(a.array)]}),index:g.index?Uint32Array.from(g.index.array):null});
 const restore=(g,s)=>{for(const k of Object.keys(g.attributes))if(!s.attrs.some(a=>a[0]===k))g.deleteAttribute(k);
  for(const [k,size,data] of s.attrs)g.setAttribute(k,new THREE.BufferAttribute(data.slice(),size));
  if(s.index)g.setIndex(new THREE.BufferAttribute(s.index.slice(),1));return g};
 const recorder=()=>{const ids=new WeakMap();let n=0;const id=g=>{if(!ids.has(g))ids.set(g,++n);return ids.get(g)};
  const calls=[],snaps=new Map(),values=[],wrap={};let deep=0;   /* (steps inside a creature's own heavy step are part of it: not recorded on their own) */
  for(const f of HEAVY)wrap[f]=(...a)=>{if(deep)return K[f](...a);const out=K[f](...a),i=id(out);calls.push([f,i]);snaps.set(i,snap(out));return out};
  /* a creature's own heavy step: a geometry is kept like the others, any other result as plain data */
  wrap.heavy=(key,f)=>{deep++;let out;try{out=f()}finally{deep--}if(out&&out.isBufferGeometry){const i=id(out);calls.push(['heavy:'+key,i]);snaps.set(i,snap(out))}
   else{calls.push(['value:'+key,values.length]);values.push(out)}return out};
  return {wrap,calls,snaps,values}};
 /* the replay: a heavy step returns what it returned when recorded; the last step on each shape restores it exactly */
 const player=bake=>{let k=0;const objs=new Map(),wrap={};
  for(const f of HEAVY)wrap[f]=(...a)=>{const c=bake.calls[k++];if(!c||c[0]!==f)throw new Error(`bake out of step at ${f} (#${k})`);
   const [,i,last]=c;let g=objs.get(i);
   if(!g){g=f==='surfaceNets'?restore(new THREE.BufferGeometry(),bake.snaps.get(i)):a[0];objs.set(i,g)}
   if(last)restore(g,bake.snaps.get(i));return g};
  wrap.heavy=(key,f)=>{const c=bake.calls[k++];
   if(c&&c[0]==='value:'+key)return bake.values[c[1]];
   if(!c||c[0]!=='heavy:'+key)throw new Error(`bake out of step at ${key} (#${k})`);
   return restore(new THREE.BufferGeometry(),bake.snaps.get(c[1]))};
  return {wrap,done:()=>k===bake.calls.length}};
 /* the file: a small JSON header, then the arrays. every float attribute is stored as 16-bit steps between its own
    per-component min and max (positions to ~0.01 mm at this scale, normals to 1/30000), indices as 16 or 32 bit;
    the bake script then gzips the whole file */
 const quant=(d,size)=>{const mn=new Array(size).fill(Infinity),mx=new Array(size).fill(-Infinity);
  for(let i=0;i<d.length;i++){const c=i%size;if(d[i]<mn[c])mn[c]=d[i];if(d[i]>mx[c])mx[c]=d[i]}
  const q=new Uint16Array(d.length);for(let i=0;i<d.length;i++){const c=i%size,r=mx[c]-mn[c];q[i]=r>0?Math.round((d[i]-mn[c])/r*65535):0}
  return {q,mn,mx}};
 const pack=(calls,snaps,values)=>{const last=new Map();calls.forEach((c,j)=>{if(!c[0].startsWith('value:'))last.set(c[1],j)});
  const parts=[],head={v:2,calls:calls.map((c,j)=>[c[0],c[1],!c[0].startsWith('value:')&&last.get(c[1])===j?1:0]),snaps:{},values};let off=0;
  const put=a=>{const pad=(4-off%4)%4;if(pad){parts.push(new Uint8Array(pad));off+=pad}const o=off;parts.push(a);off+=a.byteLength;return [o,a.length]};
  for(const [i,s] of snaps){if(!calls.some(c=>c[1]===i&&!c[0].startsWith('value:')))continue;
   head.snaps[i]={attrs:s.attrs.map(([k,size,d])=>{const {q,mn,mx}=quant(d,size);return [k,size,...put(q),mn,mx]}),
    index:s.index?(()=>{let m=0;for(const v of s.index)if(v>m)m=v;return m<65536?[16,...put(Uint16Array.from(s.index))]:[32,...put(s.index)]})():null}}
  const hj=new TextEncoder().encode(JSON.stringify(head)),pad=(4-(hj.length+4)%4)%4,buf=new Uint8Array(4+hj.length+pad+off);
  new DataView(buf.buffer).setUint32(0,hj.length+pad,true);buf.set(hj,4);buf.fill(32,4+hj.length,4+hj.length+pad);
  let p=4+hj.length+pad;for(const a of parts){buf.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),p);p+=a.byteLength}return buf};
 /* v3 (the web bakes, from slim.js): meshoptimizer streams — positions 16-bit, normals octahedral, weights 8-bit */
 const unpack3=(ab,head,base)=>{const D=MeshoptDecoder,snaps=new Map();
  for(const i of Object.keys(head.snaps)){const s=head.snaps[i],n=s.n,attrs=[];
   for(const a of s.attrs){const [k,size,kind,o,len]=a,src=new Uint8Array(ab,base+o,len);
    if(kind==='p16'){const q=new Uint16Array(n*4),mn=a[5],mx=a[6],d=new Float32Array(n*3);D.decodeVertexBuffer(new Uint8Array(q.buffer),n,8,src);
     for(let j=0;j<n;j++)for(let c=0;c<3;c++)d[j*3+c]=mn[c]+(mx[c]-mn[c])*q[j*4+c]/65535;attrs.push([k,3,d])}
    else if(kind==='oct'){const q=new Int16Array(n*2),d=new Float32Array(n*3);D.decodeVertexBuffer(new Uint8Array(q.buffer),n,4,src);
     for(let j=0;j<n;j++){let x=q[j*2]/32767,y=q[j*2+1]/32767;const z=1-Math.abs(x)-Math.abs(y);if(z<0){const u=x,v=y;x=(1-Math.abs(v))*(u>=0?1:-1);y=(1-Math.abs(u))*(v>=0?1:-1)}
      const l=Math.hypot(x,y,z)||1;d[j*3]=x/l;d[j*3+1]=y/l;d[j*3+2]=z/l}attrs.push([k,3,d])}
    else{const st=a[7],mn=a[5],mx=a[6],q=new Uint8Array(n*st),d=new Float32Array(n*size);D.decodeVertexBuffer(q,n,st,src);
     for(let j=0;j<n;j++)for(let c=0;c<size;c++)d[j*size+c]=mn[c]+(mx[c]-mn[c])*q[j*st+c]/255;attrs.push([k,size,d])}}
   const ix=new Uint32Array(s.ix[2]);D.decodeIndexBuffer(new Uint8Array(ix.buffer),s.ix[2],4,new Uint8Array(ab,base+s.ix[0],s.ix[1]));
   snaps.set(+i,{attrs,index:ix})}
  return {calls:head.calls,snaps,values:head.values||[]}};
 const unpack=ab=>{const L=new DataView(ab).getUint32(0,true),head=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,L))),base=4+L,snaps=new Map();if(head.v===3)return unpack3(ab,head,base);
  for(const i of Object.keys(head.snaps)){const s=head.snaps[i];
   snaps.set(+i,{attrs:s.attrs.map(([k,size,o,n,mn,mx])=>{const q=new Uint16Array(ab,base+o,n),d=new Float32Array(n);
     for(let j=0;j<n;j++){const c=j%size;d[j]=mn[c]+(mx[c]-mn[c])*q[j]/65535}return [k,size,d]}),
    index:s.index?(s.index[0]===16?Uint32Array.from(new Uint16Array(ab,base+s.index[1],s.index[2])):new Uint32Array(ab,base+s.index[1],s.index[2])):null})}
  return {calls:head.calls,snaps,values:head.values||[]}};

 /* ---------- spawning ---------- */
 const spawn=(name,o={})=>{const root=new THREE.Group();root.name=name;const view={};
  const rec=o.record?recorder():null,play=o.bake?player(o.bake):null;
  const ctx=Object.assign({},K,rec?rec.wrap:{},play?play.wrap:{},{scene:root,run:v=>Object.assign(view,v),propsLook:sharedProps,opts:o.opts||{}});
  const t0=performance.now();species[name](ctx);
  if(play&&!play.done())throw new Error('bake has unused steps');
  const c={name,root,view,ms:performance.now()-t0,baked:!!play};if(rec)c.bakeFile=pack(rec.calls,rec.snaps,rec.values);return c};
 /* load a creature: its baked shapes if they are there, otherwise build it (and say so) */
 const fetchBake=async url=>{try{const r=await fetch(url);if(!r.ok)return null;let ab=await r.arrayBuffer();let h=new Uint8Array(ab,0,4);
  if(h[0]===72&&h[1]===52&&h[2]===115&&h[3]===73){const t=atob(new TextDecoder().decode(ab)),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);ab=u.buffer;h=u}   /* the same file as base64 text (hosts that only serve text) */
  if(h[0]===0x1f&&h[1]===0x8b)ab=await new Response(new Blob([ab]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();   /* gzipped bake */
  if(typeof MeshoptDecoder!=='undefined')await MeshoptDecoder.ready;return unpack(ab)}catch(e){console.warn('ECO bake not loaded',url,e.message);return null}};
 const BAKEDIR=(new URLSearchParams(location.search).get('bakedir')||(typeof BAKE_DIR!=='undefined'?BAKE_DIR:'bake'))+'/';
 const load=async(name,opts={},dir=BAKEDIR,ext=ECO_BAKE_EXT)=>{const b=await fetchBake(`${dir}${name}${ext}`);
  if(b){try{return spawn(name,{bake:b,opts})}catch(e){console.warn('ECO bake failed for',name,e.message)}}
  return spawn(name,{opts})};
 return {species,order,register,spawn,load,sharedProps,unpack}})();

/* ===== the composition of the universe (step 5: the pond and the sea) =====
   a clearing in the dark: the land has no edge, it fades into black, and what shows it is the light of the creatures.
   · the high terrace (right, ~1.4 m): a little lake where the water is born, the tree beside it with its leaves, the
     woodpecker on the trunk, the wasps' hive hanging from a branch, the hummingbirds by the crown; from the lake a thin
     cascade drops straight down the cliff into the pond at its foot.
   · the low terrace (left, ~0.6 m): the cat, looking out. a narrow path runs between the two terraces (the turtle).
   · the pond, at the foot of the falls: a soft bowl in the land with a sheet of water on it. the swan on the surface, the
     axolotl peeking shyly from under a lily pad.
   · the sea, in front on the left: the meadow slopes gently down to a dark shore; by it the water is shallow and the bed
     shows (the octopuses and the seahorses live there and light it); further out it darkens and melts into the black.
   · the dragonfly between the pond and the sea; the meadow on the right: the flamingo among the reeds, the goose on a swell.
   x runs left → right across the frame, z from the back (negative) to the front (positive). `y` is where the creature's base
   sits (left out: on the ground under it, plus `lift`); `bottom` puts it on the bed under the water, `float` lifts it off
   it. `size` is the height (or length, for long animals) in metres, `h` the same measure in the model; `face` turns it from
   facing the viewer, `rot` sets its heading outright (degrees); `glow` is the light it throws on the graphite around it. */
const LAYOUT=[
 /* the high terrace — the tree comes first: the hive hangs from it */
 {name:'carpintero',project:'Signaturit',    x:3.05, z:-3.3, size:2.5,h:3.61,rot:-20,glow:0x3ab0ff},
 {name:'abeja',     project:'Mainder',       hangFromTree:true,size:.3,h:.75, face:0,  glow:0xffa020},
 {name:'colibries', project:'Omoda',         x:2.05, z:-2.55,size:.26,h:.72, face:25, glow:0x5affb0,y:2.6,lab:{side:'l'}},
 /* the low terrace */
 {name:'gato',      project:'Collectibol',   x:-3.05,z:-2.3, size:.55,h:1.44,face:20, glow:0x3a7aff},
 /* the path between the terraces */
 {name:'tortuga',   project:'Flashy',        x:-.35, z:-2.1, size:1.0,h:2.40,face:20, glow:0x3affc8,lift:.85},
 /* the pond */
 {name:'cisne',     project:'Tayna',         x:2.2,  z:-.25, size:.5, h:.58, rot:110, glow:0x9a8aff,water:true,opts:{glide:true},lab:{dy:46,dx:-.75}},   /* it glides round the pond (bench) */
 {name:'ajolote',   project:'Las Chicas',    x:1.2,   z:-.6,  size:.26,h:1.44,face:0,  glow:0x3ae0ff,y:-.19,lab:{side:'l',dy:12}},   /* swimming freely in the deep left of the pond: never under the swan or a lily pad */
 /* between the pond and the sea */
 {name:'libelula',  project:'Chery',         x:-.45, z:.55,  size:.28,h:1.46,face:-35,glow:0xb4ff5a,y:.45,opts:{roam:true},lab:{side:'l',dy:-14}},   /* flies all over the clearing (bench) */
 /* the sea's shallows */
 {name:'pulpo',     project:'Revolut',       x:-1.25,z:3.2,  size:.46,h:1.21,face:10, glow:0xa04aff,bottom:true,lab:{side:'l',dx:-.22,dy:-10}},
 {name:'caballitos',project:'Anna Andreu',   x:.35,  z:3.0,  size:.2, h:1.12,face:50, glow:0xd04aff,bottom:true,float:.22},
 /* the meadow */
 {name:'flamenco',  project:'Val de Zafán',  x:3.0,  z:.95,  size:.9, h:1.88,face:-60,glow:0xff4a9a},
 {name:'oca',       project:'Oques Grasses', x:4.3,  z:-.05, size:.62,h:1.12,face:25, glow:0x3a6aff},
 {name:'ranas',     project:'La Marató',     x:2.0,  z:-2.55,size:1,  h:1,   rot:0,   glow:0x2ae07a,lake:true,lab:{dx:-.1,dy:14}},   /* the choir, on pads in the high lake */
 {name:'erizos',    project:'Enrique Tomás', x:-4.2, z:-2.45,size:.22,h:.3,  face:25, glow:0xff8a3a,lab:{side:'l',dx:-.3,dy:6}},   /* the family round the stump, on the low terrace beside the cat */
 {name:'mariposas', project:'Sia Gia',       x:-2.35,z:.35,  size:.7, h:.5,  rot:0,   glow:0x6a7aff,lab:{dx:.05,dy:8}},   /* the lilies in the meadow; the two butterflies dance round them */];

/* the land: two terraces (soft, irregular outlines) with a narrow path between them; a lake on the high terrace whose stream
   drops straight down the cliff into the pond; the pond, a soft bowl with a flat sheet of water (the land only slopes gently
   under its level, never a wall); the sea, past a shoreline drawn as a wide, wobbly arc; a few swells in the meadow; reeds */
const LAND={
 centre:{x:-.2,z:-.5,rx:6.6,rz:4.6},                                 /* where the clearing is lit; beyond, it fades to black */
 terraces:[{x:-3.45,z:-2.65,rx:2.2,rz:1.55,h:.6,ph:.7},{x:2.75,z:-2.9,rx:2.2,rz:1.55,h:1.4,ph:2.1}],   /* roomy tops: more creatures will live up there */
 path:{x:-.35,z0:-3.6,z1:-.7,w:.55},                                 /* the narrow way between the two terraces */
 pond:{x:1.65,z:-.5,rx:1.28,rz:.96,level:-.06,depth:.45},             /* at the foot of the falls; its back reaches the cliff */
 lily:{x:1.0,z:-.02,r:.13,to:[-.35,1]},                             /* the axolotl's pad, and the way it peeks out (towards us) */
 sea:{x:-7.2,z:6.0,r:6.6,level:-.09},                                /* the shore: an arc around a point far off in front, on the left */
 fallTo:[1.45,-1.0],                                                  /* the stream leaves the lake this way, over the cliff */
 lake:{x:2.0,z:-2.55,rx:.55,rz:.4,depth:.26},
 swells:[[4.3,-.05,1.2,.24],[3.6,2.2,1.1,.12],[-4.2,-.9,.9,.08]],
 reeds:[{x:2.8,z:1.55,n:7},{x:2.75,z:.3,n:5},{x:2.85,z:-.05,n:5},{x:.02,z:-.95,n:4}]};
/* the frame: what the shot must always show */
const FRAME=[[-4.9,0,2.6],[4.9,0,2.6],[-.6,0,4.75],[-4.9,0,-3.8],[4.9,0,-3.8],[3.05,3.95,-3.3],[-.35,2.2,-2.1]];

/* waiting to be polished on their own study pages, then they come in (their places are decided) */
const LAYOUT_PENDING=[];

ECO.register('libelula',function(K){
/* ===== Libellula novem — the dragonfly of nine (Chery) · thermal look =====
   ported into the kit from the first standalone page: same model, same motion */
const {scene,run,C,cam}=K;
scene.background=new THREE.Color(0x020604);scene.fog=null;
/* ---- materials: the frog's palette ---- */
const glass=new THREE.MeshPhysicalMaterial({color:C(0xbff3df),emissive:C(0x0b2a22),metalness:0,roughness:.12,transmission:1,thickness:.35,ior:1.35,
 attenuationColor:C(0x56e0b4),attenuationDistance:.8,iridescence:.7,iridescenceIOR:1.3,clearcoat:1,clearcoatRoughness:.05,transparent:true,opacity:.92});
/* edge glow: a slightly larger shell, bright where it turns away from us */
const fresnel=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 uniforms:{cA:{value:new THREE.Color(0x9ff8de)},cB:{value:new THREE.Color(0xe7a9ff)}},
 vertexShader:`varying vec3 vN;varying vec3 vV;varying float vY;void main(){vec4 w=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-w.xyz);vY=position.y;gl_Position=projectionMatrix*w;}`,
 fragmentShader:`uniform vec3 cA;uniform vec3 cB;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(1.-abs(dot(vN,vV)),2.6);gl_FragColor=vec4(mix(cA,cB,.5+.5*sin(vY*6.))*f*1.15,f);}`});
const glow=(c,i=1)=>new THREE.MeshStandardMaterial({color:C(c),emissive:C(c),emissiveIntensity:i,roughness:.4});
const heartM=new THREE.MeshStandardMaterial({color:C(0x17195e),emissive:C(0x0a0b3a),roughness:.3});

/* wing: an outline with a vein network drawn on a canvas; pink-violet towards the tip */
function veinTex(){const c=document.createElement('canvas');c.width=512;c.height=160;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,512,0);g.addColorStop(0,'rgba(170,250,225,.10)');g.addColorStop(.6,'rgba(190,230,255,.12)');g.addColorStop(1,'rgba(235,160,255,.55)');
 x.fillStyle=g;x.fillRect(0,0,512,160);
 x.strokeStyle='rgba(225,255,245,.9)';x.lineWidth=2.2;
 [[0,80,512,74],[0,60,500,40],[0,100,490,118],[0,40,470,20],[0,120,460,140]].forEach(([a,b,c2,d])=>{x.beginPath();x.moveTo(a,b);x.bezierCurveTo(170,b-6,340,d+4,c2,d);x.stroke()});
 x.lineWidth=1;x.strokeStyle='rgba(225,255,245,.55)';
 for(let i=0;i<70;i++){const px=30+Math.random()*470,py=18+Math.random()*124;x.beginPath();x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*26,py+(Math.random()<.5?-1:1)*(10+Math.random()*16));x.stroke()}
 x.fillStyle='rgba(245,170,255,.95)';x.beginPath();x.ellipse(470,62,18,6,0,0,7);x.fill();/* the pterostigma, the little dark-pink cell near the tip */
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const VT=veinTex();
function wingGeo(len,w){const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(len*.25,w*.9,len*.8,w*.75,len,w*.2);s.bezierCurveTo(len*1.02,-w*.15,len*.7,-w*.55,len*.3,-w*.4);s.bezierCurveTo(len*.12,-w*.3,0,-w*.12,0,0);
 const g=new THREE.ShapeGeometry(s,24);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++){uv.setXY(i,p.getX(i)/len,.5+p.getY(i)/(w*2))}return g}
const wingM=new THREE.MeshPhysicalMaterial({map:VT,emissiveMap:VT,emissive:C(0xffffff),emissiveIntensity:.9,transparent:true,side:THREE.DoubleSide,depthWrite:false,
 roughness:.1,metalness:0,iridescence:1,iridescenceIOR:1.35,clearcoat:1,opacity:1});

/* ---- the dragonfly, built like a Blaschka glass model: one continuous organic body ---- */
/* ---- skin: not glass. A milky, wet, translucent jelly (the frog's skin):
   clear and glowing where it is thin (the edges, light from behind passing through),
   milkier where it is thick, a soft wet sheen, fine relief, speckles and faint veins ---- */
const skinUniforms={uT:{value:0},uL:{value:new THREE.Vector3()},uB:{value:new THREE.Vector3()},
 cDeep:{value:C(0x2fd6a6)},cMilk:{value:C(0xd9fff0)},cRim:{value:C(0xc79bff)},uAlpha:{value:1}};
const skinMat=(deep,milk,rim,bend=0)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.FrontSide,
 uniforms:{uT:skinUniforms.uT,uBend:{value:bend},uL:skinUniforms.uL,uB:skinUniforms.uB,cDeep:{value:C(deep)},cMilk:{value:C(milk)},cRim:{value:C(rim)},uAlpha:skinUniforms.uAlpha},
 vertexShader:`uniform float uT;uniform float uBend;varying vec3 vN;varying vec3 vP;varying vec3 vO;
vec3 bend(vec3 p){float k=max(0.,-.28-p.z);k=k*k*uBend;return p+vec3(sin(uT*1.3+p.z*1.6)*.07*k,sin(uT*1.75+p.z*2.1)*.05*k,0.);}
void main(){vO=position;vec4 m=modelViewMatrix*vec4(bend(position),1.);vP=m.xyz;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}`,
 fragmentShader:`
uniform vec3 uL;uniform vec3 uB;uniform vec3 cDeep;uniform vec3 cMilk;uniform vec3 cRim;uniform float uAlpha;
varying vec3 vN;varying vec3 vP;varying vec3 vO;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}
float dots(vec3 p){vec3 i=floor(p),f=fract(p);vec3 c=vec3(h(i),h(i+11.3),h(i+27.1));float on=step(.62,h(i+5.7));return on*(1.-smoothstep(.06,.12,length(f-c)));}
void main(){
 vec3 q=vO*9.;float n=fbm(q);
 /* fine wet relief: nudge the normal with the noise */
 vec3 e=vec3(.06,0,0);vec3 g=vec3(fbm(q+e.xyy)-n,fbm(q+e.yxy)-n,fbm(q+e.yyx)-n);
 vec3 N=normalize(vN+g*1.6);vec3 V=normalize(-vP);
 float ndv=clamp(dot(N,V),0.,1.),fres=pow(1.-ndv,2.2),thick=smoothstep(.05,.95,ndv);
 float wrap=clamp((dot(N,uL)+.6)/1.6,0.,1.);
 /* light from behind, scattered through the thin parts */
 float through=pow(clamp(dot(V,-normalize(uB+N*.4)),0.,1.),2.5)*(1.-thick*.6);
 vec3 col=mix(cDeep*.7,cMilk,thick*.3+n*.15)*(.3+.7*wrap);
 col+=cDeep*through*1.9;
 col+=cDeep*(.32+.25*n)*(1.-thick*.35);   /* the jelly glows from inside: neon within the translucency */
 /* veins: thin pale lines where the noise crosses a level */
 float vein=1.-smoothstep(0.,.018,abs(fbm(vO*4.5)-.5));col+=mix(cMilk,cDeep*1.7,.55)*vein*.4;
 /* speckles: tiny white-gold dots like the frog's */
 float sp=dots(vO*38.)+dots(vO*61.+3.)*.6;col+=vec3(1.,.96,.82)*sp*.9;
 /* soft wet sheen: one tight highlight, one broad */
 vec3 H=normalize(uL+V);float sh=pow(max(dot(N,H),0.),90.)*1.1+pow(max(dot(N,H),0.),14.)*.1;col+=vec3(sh);
 col+=mix(cRim,cDeep*1.9+cMilk*.2,.6)*fres*1.15;   /* glowing, coloured edges instead of grey ones */
 float a=mix(.24,.62,thick*.85+n*.15)+fres*.3+sh*.6+sp*.4;
 gl_FragColor=vec4(col,clamp(a,0.,1.)*uAlpha);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`});
const SK=skinMat(0x28d9a0,0xa9f3d6,0xe0a2ff);
const SKbody=skinMat(0x28d9a0,0xa9f3d6,0xe0a2ff,1);   /* the body bends its tail */
const tailBend=(p,t)=>{let k=Math.max(0,-.28-p.z);k*=k;p.x+=Math.sin(t*1.3+p.z*1.6)*.07*k;p.y+=Math.sin(t*1.75+p.z*2.1)*.05*k;return p};         /* body */
const SKeye=skinMat(0x1aa784,0x98ecd0,0x9ff8de);      /* eyes: a little deeper */

/* ==== THE THERMAL LOOK: matte, opaque, soft. A cold blue body lit from inside by warm spots of heat
   (yellow, orange, red, magenta at the hottest), all softened afterwards by a gentle blur and grain. ==== */
const NS=12,spots=[...Array(NS)].map(()=>new THREE.Vector4(0,-99,0,.1)),heat=new Array(NS).fill(0);
/* palette per creature. The dragonfly: emerald green, heating towards lime, yellow and gold */
const PALETTE={cold:[[.0,.32,.16],[.25,.95,.55],[.86,1.,.9]],hot:[[.72,1.,.3],[1.,.94,.25],[1.,.72,.12],[1.,.45,.16]]};
const v3=a=>new THREE.Vector3(...a);
const TU={uT:skinUniforms.uT,uS:{value:spots},uI:{value:heat},uKey:{value:new THREE.Vector3(.4,.8,.45).normalize()},
 uC0:{value:v3(PALETTE.cold[0])},uC1:{value:v3(PALETTE.cold[1])},uC2:{value:v3(PALETTE.cold[2])},
 uH0:{value:v3(PALETTE.hot[0])},uH1:{value:v3(PALETTE.hot[1])},uH2:{value:v3(PALETTE.hot[2])},uH3:{value:v3(PALETTE.hot[3])}};
const thermal=(bend=0,o={})=>{const uniforms={...TU,uBend:{value:bend},uA:{value:o.alpha??1},uCool:{value:o.cool??0},uLift:{value:o.lift??0}};
 const vs=`uniform float uT;uniform float uBend;varying vec3 vN;varying vec3 vW;varying vec3 vV;
vec3 bend(vec3 p){float k=max(0.,-.28-p.z);k=k*k*uBend;return p+vec3(sin(uT*1.3+p.z*1.6)*.07*k,sin(uT*1.75+p.z*2.1)*.05*k,0.);}
void main(){vec4 w=modelMatrix*vec4(bend(position),1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`;
 const fs=`uniform vec4 uS[${NS}];uniform float uI[${NS}];uniform vec3 uKey;uniform float uA;uniform float uCool;uniform float uLift;uniform vec3 uC0;uniform vec3 uC1;uniform vec3 uC2;uniform vec3 uH0;uniform vec3 uH1;uniform vec3 uH2;uniform vec3 uH3;varying vec3 vN;varying vec3 vW;varying vec3 vV;
vec3 hot(float h){vec3 y=uH0,o=uH1,r=uH2,m=uH3;
 return h<.33?mix(y,o,h/.33):h<.66?mix(o,r,(h-.33)/.33):mix(r,m,(h-.66)/.34);}
void main(){vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(vV);float ndv=clamp(dot(N,V),0.,1.),lam=clamp(dot(N,uKey)*.5+.5,0.,1.);
 float h=0.;for(int i=0;i<${NS};i++){vec3 d=vW-uS[i].xyz;h+=uI[i]*exp(-dot(d,d)/(uS[i].w*uS[i].w*2.));}
 h=clamp(h*(1.-uCool),0.,1.);
 float b=pow(ndv,1.3)*.55+lam*.5;
 vec3 base=mix(uC0,uC1,smoothstep(.3,.95,b));base=mix(base,uC2,smoothstep(.88,1.05,b)*.7);base=mix(base,uC1,uLift);
 vec3 col=mix(base,hot(h),smoothstep(.03,.48,h));
 /* a little translucency: the edges let some light through and glow softly */
 float fr=pow(1.-ndv,2.2);col+=mix(uC1,uC2,.5)*fr*.18;
 gl_FragColor=vec4(col,mix(1.,.66,fr)*uA);}`;
 const side=o.side??THREE.FrontSide;
 const m=new THREE.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,depthFunc:THREE.LessEqualDepth,side});
 /* depth pre-pass: only the outermost surface is drawn, so the translucency stays clean */
 if(!o.alpha)m.userData.depth=new THREE.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:'void main(){gl_FragColor=vec4(0.);}',colorWrite:false,side});
 return m};
const SKt=thermal(),SKtBody=thermal(1),SKtBall=thermal(0,{cool:.15});
const wingT=thermal(0,{alpha:.6,side:THREE.DoubleSide,cool:.3,lift:.45});

/* an organic tube: a curve with a radius that changes along it */
function organic(curve,radius,tSeg=200,rSeg=40){
 const pos=[],uv=[],idx=[],frames=curve.computeFrenetFrames(tSeg,false);
 for(let i=0;i<=tSeg;i++){const u=i/tSeg,p=curve.getPointAt(u),N=frames.normals[i],B=frames.binormals[i],r=radius(u);
  for(let j=0;j<=rSeg;j++){const v=j/rSeg*Math.PI*2,cx=-r*Math.cos(v),cy=r*Math.sin(v);
   pos.push(p.x+cx*N.x+cy*B.x,p.y+cx*N.y+cy*B.y,p.z+cx*N.z+cy*B.z);uv.push(u,j/rSeg)}}
 for(let i=0;i<tSeg;i++)for(let j=0;j<rSeg;j++){const a=i*(rSeg+1)+j,b=a+rSeg+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}

/* wings: the real cell network (a Voronoi pattern), milky, pink-violet at the tip */
function wingTex(){const W=512,H=170,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const sites=[];for(let i=0;i<220;i++){const u=Math.pow(Math.random(),.8);sites.push([u*W,Math.random()*H])}
 for(let i=0;i<5;i++)for(let k=0;k<26;k++)sites.push([k*W/25,H*(.15+i*.17)+(Math.random()-.5)*4]);
 const img=x.createImageData(W,H),own=new Int16Array(W*H);
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){let b=1e9,bi=0;for(let s=0;s<sites.length;s++){const dx=px-sites[s][0],dy=(py-sites[s][1])*1.6,d=dx*dx+dy*dy;if(d<b){b=d;bi=s}}own[py*W+px]=bi}
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const i=py*W+px,edge=(px<W-1&&own[i]!==own[i+1])||(py<H-1&&own[i]!==own[i+W]);const tip=Math.max(0,(px/W-.55)/.45),o=i*4;
  if(edge){img.data[o]=215+40*tip;img.data[o+1]=255-90*tip;img.data[o+2]=235+20*tip;img.data[o+3]=210}
  else{img.data[o]=200+50*tip;img.data[o+1]=250-70*tip;img.data[o+2]=235+20*tip;img.data[o+3]=38+80*tip*tip}}
 x.putImageData(img,0,0);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const WT=wingTex();wingM.map=WT;wingM.emissiveMap=WT;wingM.emissiveIntensity=.55;wingM.roughness=.35;wingM.needsUpdate=true;

/* soft halos so the neon inside glows through the skin */
function haloTex(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
const HALO=haloTex();
const halo=(col,s,pos,o=.75)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO,color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:o}));sp.scale.set(s,s,s);sp.position.copy(pos);sp.renderOrder=3;return sp};
const neon=(c,i=1.6)=>{const m=glow(c,i);m.toneMapped=false;return m};

const fly=new THREE.Group();scene.add(fly);
const body=new THREE.Group();fly.add(body);
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const skinMesh=(geo,mat)=>{const m=new THREE.Mesh(geo,mat);m.renderOrder=2;return m};
/* the body line: head at the front (+z), thorax, then a long abdomen that dips and lifts at the tail */
const line=new THREE.CatmullRomCurve3([V(0,.03,.5),V(0,.02,.3),V(0,0,.05),V(0,-.02,-.25),V(0,-.03,-.7),V(0,-.05,-1.15),V(0,.0,-1.5)]);
const prof=u=>{const head=.12*Math.exp(-Math.pow((u-.035)/.05,2)),neck=.065,thor=.225*Math.exp(-Math.pow((u-.2)/.095,2));
 const ab=u>.26?(.092-.045*(u-.26)/.74)*(1+.17*Math.pow(Math.abs(Math.sin((u-.26)/.74*9*Math.PI)),.7)):0;
 const tip=u>.97?(1-(u-.97)/.03):1,nose=Math.sqrt(Math.min(1,u/.03)); /* closed at both ends: no hole in the face */
 return Math.max(neck*(u<.3?1:0),head,thor,ab)*tip*nose+.002};
body.add(skinMesh(organic(line,prof,280,56),SKtBody));

/* ---- head: compound eyes made of iridescent facets, turning; the head twitches like an insect's ---- */
const headG=new THREE.Group();headG.position.set(0,.05,.42);body.add(headG);
const facetM=new THREE.MeshPhysicalMaterial({color:C(0x0f5a4c),emissive:C(0x06261f),flatShading:true,metalness:.35,roughness:.22,iridescence:1,iridescenceIOR:1.5,iridescenceThicknessRange:[200,900],clearcoat:1});
const eyes=[];
[-1,1].forEach(s=>{const g=new THREE.Group();g.position.set(s*.085,.01,.03);headG.add(g);
 const facets=new THREE.Object3D();g.add(facets);
 /* a round eye with a deep socket, and a black pupil sunk inside it */
 const dir=new THREE.Vector3(s*.072,.02,.055).normalize(),sg=new THREE.SphereGeometry(.105,64,48),sp=sg.attributes.position,n=new THREE.Vector3();
 for(let i=0;i<sp.count;i++){n.fromBufferAttribute(sp,i).normalize();const w=Math.exp(-(1-n.dot(dir))/.025);sp.setXYZ(i,...n.multiplyScalar(.105-.032*w).toArray())}
 sg.computeVertexNormals();
 const shell=new THREE.Mesh(sg,SKt);shell.scale.set(.95,.9,1);g.add(shell);
 const pupil=new THREE.Mesh(new THREE.SphereGeometry(.03,24,16),new THREE.MeshBasicMaterial({color:0x020208}));pupil.position.copy(dir.clone().multiplyScalar(.105-.036));pupil.scale.set(1,1.1,.7);pupil.lookAt(pupil.position.clone().add(dir));g.add(pupil);
 eyes.push({g,facets,s})});
let headGoal=new THREE.Euler(),nextTwitch=0;

/* ---- inside the tail: nine pink beads, one in each segment, each just floating within it ---- */
const inner=new THREE.CatmullRomCurve3(line.points.map(p=>p.clone().add(V(0,-.01,0))));
const beads=[];for(let k=0;k<9;k++){const u=.26+.74*(k+.5)/9,m=new THREE.Mesh(new THREE.SphereGeometry(.02-k*.0011,20,14),neon(0xff8fd8,1.4)),h=halo(0xff7ad9,.12-k*.006,m.position,.65);
 m.visible=false;h.visible=false;body.add(m);body.add(h);beads.push({m,h,u,ph:k*.9+Math.random(),r:prof(u)*.32})}
function updateInside(t){beads.forEach(b=>{const p=inner.getPointAt(b.u).clone();
 p.x+=Math.sin(t*.9+b.ph)*b.r;p.y+=Math.sin(t*1.25+b.ph*1.7)*b.r*.7;p.z+=Math.sin(t*.7+b.ph*2.3)*b.r*.6;
 tailBend(p,t);b.m.position.copy(p);b.h.position.copy(p)})}

/* ---- a football, held in the legs: translucent skin with a glowing panel pattern ---- */
const BALL_R=.3,ballC=V(0,-.47,.04);   /* a real-size ball: as big as the creature can carry */
const ballG=new THREE.Group();ballG.position.copy(ballC);body.add(ballG);
const SKball=skinMat(0x3fb6ff,0xc9ecff,0x8fd8ff);
ballG.add(new THREE.Mesh(new THREE.SphereGeometry(BALL_R,72,54),SKtBall));ballG.rotation.set(.35,.5,0);  /* still: it does not turn */
/* the classic pentagon-and-hexagon seams: edges of a truncated icosahedron, pushed onto the sphere */
(function(){const ico=new THREE.IcosahedronGeometry(1,0),p=ico.attributes.position,verts=[];
 for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)).normalize();if(!verts.some(w=>w.distanceTo(v)<1e-3))verts.push(v)}
 const edges=[];for(let i=0;i<verts.length;i++)for(let j=i+1;j<verts.length;j++)if(verts[i].distanceTo(verts[j])<1.1)edges.push([i,j]);
 const T=(i,j)=>verts[i].clone().lerp(verts[j],1/3);   /* truncation points */
 const seg=[];const push=(a,b)=>{for(let k=0;k<8;k++){const u0=k/8,u1=(k+1)/8;seg.push(a.clone().lerp(b,u0).normalize().multiplyScalar(BALL_R*1.002),a.clone().lerp(b,u1).normalize().multiplyScalar(BALL_R*1.002))}};
 /* pentagons around each original vertex */
 verts.forEach((v,i)=>{const ring=edges.filter(e=>e.includes(i)).map(e=>T(i,e[0]===i?e[1]:e[0]));
  const n=v.clone(),ax=V(1,0,0).cross(n).lengthSq()>.01?V(1,0,0):V(0,1,0),u=ax.clone().cross(n).normalize(),w=n.clone().cross(u);
  ring.sort((a,b)=>Math.atan2(a.dot(w),a.dot(u))-Math.atan2(b.dot(w),b.dot(u)));ring.forEach((a,k)=>push(a,ring[(k+1)%ring.length]))});
 /* the edges joining neighbouring pentagons */
 edges.forEach(([i,j])=>push(T(i,j),T(j,i)));
 /* the seams as fine dark tubes */
 const sm=new THREE.MeshBasicMaterial({color:0x0a3a22});
 for(let i=0;i<seg.length;i+=16){const pts=[];for(let k=0;k<16;k+=2)pts.push(seg[i+k]);pts.push(seg[i+15]);
  ballG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.0016,6,false),sm))}})();


/* ---- six jointed legs, each on its own hinge; they reach down and hold the ball ---- */
const legs=[];
for(let i=0;i<3;i++)[-1,1].forEach(s=>{const z=.16-i*.11,hinge=new THREE.Group();hinge.position.set(s*.05,-.1,z);body.add(hinge);
 /* where this foot grips the ball: on its side, spread front to back */
 const grip=ballC.clone().add(V(s*.95,.55-i*.12,(z-ballC.z)*4.5+(1-i)*.25).normalize().multiplyScalar(BALL_R*1.03)).sub(hinge.position);
 const c=new THREE.CatmullRomCurve3([V(0,0,0),V(s*.12,-.03,(z-ballC.z)*.2+(1-i)*.03),V(s*.24,grip.y*.45,grip.z*.75),grip]);
 hinge.add(new THREE.Mesh(organic(c,u=>.017*(1-u*.55)+(Math.abs(u-.33)<.04||Math.abs(u-.66)<.04?.004:0),48,12),SKt));
 legs.push({hinge,s,ph:i*1.1+(s>0?.5:0)})});

/* four wings: two pairs, mirror images of each other */
const wings=[];
[[.1,.15,1.12,.42,1],[-.08,.13,1.05,.46,-1]].forEach(([z,y,len,w,ph])=>[-1,1].forEach(s=>{const pivot=new THREE.Group();pivot.position.set(s*.12,y,z);const m=new THREE.Mesh(wingGeo(len,w),wingT);m.rotation.x=-Math.PI/2;m.renderOrder=4;if(s<0){m.scale.x=-1}pivot.add(m);body.add(pivot);wings.push({pivot,s,ph})}));
fly.position.set(0,1.6,0);
/* keep the skin's lights in step with the camera (they are given in view space) */
const KEYW=new THREE.Vector3(3,6,4).normalize(),BACKW=new THREE.Vector3(-1,.6,-3).normalize();
function skinLights(){skinUniforms.uL.value.copy(KEYW).transformDirection(cam.matrixWorldInverse);
 /* backlight: always from behind the creature, as seen from the camera */
 const b=new THREE.Vector3().subVectors(fly.position,cam.position).normalize().add(V(0,.35,0)).normalize();skinUniforms.uB.value.copy(b).transformDirection(cam.matrixWorldInverse)}



/* every thermal mesh gets its depth twin, drawn first */
{const add=[];scene.traverse(o=>{if(o.isMesh&&o.material.userData&&o.material.userData.depth)add.push(o)});
 add.forEach(o=>{const d=new THREE.Mesh(o.geometry,o.material.userData.depth);d.position.copy(o.position);d.rotation.copy(o.rotation);d.scale.copy(o.scale);d.renderOrder=1;o.renderOrder=Math.max(o.renderOrder,2);o.parent.add(d)})}

/* ---- life: hovering with tiny corrections; now and then a quick exact dart that stops dead ---- */
const ROAM=!!(K.opts&&K.opts.roam);
const home=new THREE.Vector3(0,1.6,0),goal=home.clone();let nextDart=performance.now()+3000;
const GAMECAM=new THREE.Object3D();
const PET={p:0,v:0,on:0,t0:-9};const ext={pet:0,look:null};let lt0=0,wph=0;
/* ================= the game (in its sheet, [PLAY]): the dragonfly keeps goal. A goal draws itself behind it, it sets the
   ball on the spot and flies back between the posts. You take the ball and aim at the goal: a dotted line shows the exact
   flight; let go and the ball follows it. It reads the shot and dives. Five shots a round; each goal makes it a little
   quicker. Whatever happens it fetches the ball — into the net by the mouth, over the bar to behind it — and sets it on
   the spot again. An invisible box keeps every ball close ================= */
const RN=Math.random,RR=(a,b)=>a+RN()*(b-a);
const PW=2.1,PH=1.95,PD=.85,PZ=-1.9,SPOT=V(0,0,2.6),PACE=8,KZ=PZ+1.0;   /* (KZ: the line it keeps, a step in front of its goal, so its long tail never goes through the net) */   /* the goal (half-width, height, depth, its line); the penalty spot; the shot's speed (all in the pitch's own frame) */
const BOX={x:PW+1.3,z0:PZ-PD-.95,z1:SPOT.z+1.2,y:3.4};   /* the invisible walls */
const pitch=new THREE.Group();pitch.visible=false;   /* (only in the scene while it plays: out of it, it takes no room in the creature's bounds) */
/* the pitch's own frame ↔ the creature's frame (its 'scene': the world in the study, its root in the universe) */
const P2W=(x,y,z)=>{pitch.updateMatrix();return V(x,y,z).applyMatrix4(pitch.matrix)},W2P=v=>{pitch.updateMatrix();return v.clone().applyMatrix4(pitch.matrix.clone().invert())};
const S2W=v=>{scene.updateMatrixWorld(true);return scene.localToWorld(v.clone())},SCALE=()=>{scene.updateMatrixWorld(true);return scene.getWorldScale(V()).x};
const INK=0x22211e;
/* the net's side profile (y,z), from the crossbar back and down to the ground: a professional goal, its net hanging a little */
const BZ=PZ-PD,PROF=[[PH,PZ],[PH*.97,PZ-.2],[PH*.88,PZ-.42],[PH*.7,BZ+.1],[PH*.45,BZ+.01],[PH*.2,BZ],[0,BZ]];
const TOP=z=>{if(z>=PZ)return PH;for(let i=0;i<PROF.length-1;i++){const [y0,z0]=PROF[i],[y1,z1]=PROF[i+1];if(z<=z0&&z>=z1)return y0+(y1-y0)*(z0-z)/Math.max(1e-6,z0-z1)}return PH*.45};   /* (how high the net is at a depth) */
const PROFAT=u=>{const L=[0];for(let i=1;i<PROF.length;i++)L.push(L[i-1]+Math.hypot(PROF[i][0]-PROF[i-1][0],PROF[i][1]-PROF[i-1][1]));const d=u*L[L.length-1];for(let i=1;i<PROF.length;i++)if(d<=L[i]){const k=(d-L[i-1])/(L[i]-L[i-1]);return [PROF[i-1][0]+(PROF[i][0]-PROF[i-1][0])*k,PROF[i-1][1]+(PROF[i][1]-PROF[i-1][1])*k]}return PROF[PROF.length-1]};
/* white tubes, shaded without lights (a matcap: white, soft grey at the edges, a touch of shadow underneath) */
const MATCAP=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(54,46,6,64,64,64);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#f2f1ee');g.addColorStop(.85,'#a9a7a1');g.addColorStop(1,'#6d6b66');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
const PORT=(()=>{const g=new THREE.Group();pitch.add(g);const pm=new THREE.MeshMatcapMaterial({matcap:MATCAP,transparent:true,opacity:1});
 const tube=(pts,r)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(8,pts.length*16),r,16,false),pm);
 const cap=(p,r)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),pm);m.position.copy(p);return m};
 const R0=.06;   /* (posts and bar: the real thing is 12 cm) */
 const L=tube([V(-PW,0,PZ),V(-PW,PH,PZ)],R0),Rr=tube([V(PW,0,PZ),V(PW,PH,PZ)],R0),bar=tube([V(-PW,PH,PZ),V(PW,PH,PZ)],R0);
 const corners=[cap(V(-PW,PH,PZ),R0),cap(V(PW,PH,PZ),R0)];
 /* the support: two bent stanchions from the top of the posts down to the back, a bar along the ground at the back and at each side */
 const st=s=>tube(PROF.slice(0,4).map(([y,z])=>V(s*PW,y,z)).concat([V(s*PW,PH*.48,BZ+.02),V(s*PW,0,BZ)]),.022);
 const frame=[st(-1),st(1),tube([V(-PW,.02,BZ),V(PW,.02,BZ)],.022),tube([V(-PW,.02,PZ),V(-PW,.02,BZ)],.022),tube([V(PW,.02,PZ),V(PW,.02,BZ)],.022)];
 g.add(L,Rr,bar,...corners,...frame);
 /* the net: a diamond mesh over the roof-and-back (one sheet) and the two sides */
 const pts=[],idx=[],at=p=>{pts.push(p);return pts.length-1};
 const NU=34,NS=22,sheet=[];for(let j=0;j<=NS;j++){sheet.push([]);const [y,z]=PROFAT(j/NS);for(let i=0;i<=NU;i++)sheet[j].push(at(V(-PW+2*PW*i/NU,y,z)))}
 const dia=(G,ni,nj)=>{for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){idx.push(G[j][i],G[j+1][i+1],G[j][i+1],G[j+1][i])}};dia(sheet,NU,NS);
 for(const s of [-1,1]){const NZ=12,NV=12,G=[];for(let v=0;v<=NV;v++){G.push([]);for(let k=0;k<=NZ;k++){const [y,z]=PROFAT(k/NZ*.62);const z2=PZ+(BZ-PZ)*k/NZ;const top=TOP(z2);G[v].push(at(V(s*PW,top*v/NV,z2)))}}dia(G,NZ,NV)}
 const rest=pts.map(p=>p.clone()),pos=new Float32Array(pts.length*3);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setIndex(idx);
 const nm=new THREE.LineBasicMaterial({color:0x6f6d68,transparent:true,opacity:0,toneMapped:false,depthWrite:false});const net=new THREE.LineSegments(geo,nm);net.renderOrder=5;g.add(net);
 const lm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false,toneMapped:false});
 const lmD=new THREE.MeshBasicMaterial({color:INK,transparent:true,opacity:0,depthWrite:false,toneMapped:false});
 const gl=new THREE.Mesh(new THREE.PlaneGeometry(BOX.x*2,.03),lmD);gl.rotation.x=-Math.PI/2;gl.position.set(0,.003,PZ);
 const sp=new THREE.Mesh(new THREE.CircleGeometry(.07,28),lmD);sp.rotation.x=-Math.PI/2;sp.position.set(SPOT.x,.003,SPOT.z);g.add(gl,sp);
 /* a soft paper floor under it all (in the world it levels the ground the goal stands on; at its rim it fades into the land) */
 const fl=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),gr=x.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,'rgba(250,250,249,1)');gr.addColorStop(.72,'rgba(250,250,249,.96)');gr.addColorStop(1,'rgba(250,250,249,0)');x.fillStyle=gr;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)})();
 const fm=new THREE.MeshBasicMaterial({map:fl,transparent:true,opacity:0,depthWrite:true,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});const floor=new THREE.Mesh(new THREE.CircleGeometry(1,64),fm);floor.rotation.x=-Math.PI/2;floor.scale.set(BOX.x+.9,(BOX.z1-BOX.z0)/2+.9,1);floor.position.set(0,.0015,(BOX.z0+BOX.z1)/2);floor.renderOrder=-2;g.add(floor);
 const blobT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(40,38,34,.42)');gr.addColorStop(.55,'rgba(40,38,34,.15)');gr.addColorStop(1,'rgba(40,38,34,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
 const blob=()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:blobT,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.renderOrder=-1;g.add(m);return m};
 const shB=blob(),shF=blob();
 let bulge=null;
 return {k:0,kick(p,s){bulge={x:p.x,y:p.y,t:0,s}},
  step(dt){const k=this.k,e=k*k*(3-2*k);g.visible=k>.001;
   /* it builds itself: the posts rise, the bar goes across, the frame and the net appear */
   const up=Math.min(1,e/.45),ac=Math.max(0,Math.min(1,(e-.35)/.35)),nt=Math.max(0,Math.min(1,(e-.6)/.4));
   L.scale.y=Rr.scale.y=Math.max(.001,up);bar.scale.x=Math.max(.001,ac);bar.visible=corners[0].visible=corners[1].visible=ac>.001;frame.forEach(f=>f.visible=nt>.01);
   nm.opacity=.5*nt;lmD.opacity=.32*e;pm.opacity=Math.min(1,up*1.4);fm.opacity=(ext.stage?1:0)*e;
   /* (on the paper floor: the ball's and the dragonfly's own soft shadows, fainter and wider the higher they are) */
   {const on=ext.stage?e:0,b=W2P(ballG.parent===scene?GB.p:scene.worldToLocal(ballW())),f=W2P(fly.position);shB.position.set(b.x,.004,b.z);const hb=Math.max(0,b.y-BALL_R);shB.scale.setScalar(.75+hb*.35);shB.material.opacity=on*Math.max(.15,1-hb*.45);
    shF.position.set(f.x,.003,f.z);shF.scale.setScalar(1.2+f.y*.25);shF.material.opacity=on*Math.max(.1,.75-f.y*.16)}
   if(bulge){bulge.t+=dt;if(bulge.t>2.4)bulge=null}
   for(let n=0;n<rest.length;n++){const r=rest[n];let dz=0;if(bulge&&r.z<PZ-.05){const d2=(r.x-bulge.x)**2+(r.y-bulge.y)**2;dz=-bulge.s*.4*Math.exp(-d2/.35)*Math.exp(-bulge.t*2.2)*Math.cos(bulge.t*9)*((PZ-r.z)/PD)}
    pos[n*3]=r.x;pos[n*3+1]=r.y;pos[n*3+2]=r.z+dz}geo.attributes.position.needsUpdate=true}}})();
/* the aim: a dotted arc, the exact flight, and a small ring where it crosses the goal line */
const AIM=(()=>{const N=40,geo=new THREE.BufferGeometry(),pos=new Float32Array(N*3);geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const m=new THREE.PointsMaterial({color:INK,size:.055,transparent:true,opacity:0,depthWrite:false,toneMapped:false});const dots=new THREE.Points(geo,m);dots.renderOrder=6;dots.frustumCulled=false;pitch.add(dots);
 const rm=new THREE.MeshBasicMaterial({color:INK,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});const ring=new THREE.Mesh(new THREE.RingGeometry(.13,.16,40),rm);ring.renderOrder=6;pitch.add(ring);
 let on=0,want=0;
 /* a ring that breathes round the ball: here, press here */
 const hm=new THREE.MeshBasicMaterial({color:INK,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});const hr=new THREE.Mesh(new THREE.RingGeometry(.4,.46,48),hm);hr.rotation.x=-Math.PI/2;hr.renderOrder=6;pitch.add(hr);let hk=0;
 return {hint(p,k,t){hk+=(k-hk)*.08;hm.opacity=.55*hk*(.55+.45*Math.sin(t*4));hr.visible=hk>.01;if(p){hr.position.set(p.x,.012,p.z);hr.scale.setScalar(1+.18*(.5+.5*Math.sin(t*4)))}},
  show(p0,v,tf,tgt,ghost){want=ghost?.38:1;for(let i=0;i<N;i++){const t=tf*1.04*i/(N-1);pos[i*3]=p0.x+v.x*t;pos[i*3+1]=p0.y+v.y*t-.5*GB.G*t*t;pos[i*3+2]=p0.z+v.z*t}geo.attributes.position.needsUpdate=true;ring.position.set(tgt.x,tgt.y,PZ+.01)},
  hide(){want=0},step(dt){on+=(want-on)*(1-Math.exp(-dt*(want>0&&want<1?3:12)));m.opacity=.75*on;rm.opacity=.8*on;dots.visible=ring.visible=on>.01}}})();
const GB={mode:'hold',p:V(),v:V(),grab:false,rest:0,t0:0,R:BALL_R,G:9,ground:(x,z)=>0,center:V(0,0,0),yaw:0,aimT:null,
 q0:ballG.quaternion.clone(),l0:ballG.position.clone(),on:null,shots:0,goals:0,best:null,lv:0,res:null,aim:null,react:0,mx:1.5,go:0,ROUNDS:5,inNet:false};
const GSAY=(m,i)=>{GB.mode=m;if(GB.on)try{GB.on(m,Object.assign({shots:GB.shots,goals:GB.goals,best:GB.best,rounds:GB.ROUNDS},i||{}))}catch(x){}};
const ANN=(m,i)=>{if(GB.on)try{GB.on(m,Object.assign({shots:GB.shots,goals:GB.goals,best:GB.best,rounds:GB.ROUNDS},i||{}))}catch(x){}};   /* (tells, without changing what it is doing) */
const ballW=()=>ballG.getWorldPosition(new THREE.Vector3());
let sndT=-9;const SNDX=(k,v)=>{if(ext.onSound&&(k!=='net'||(GB.t||0)-sndT>.35)){if(k==='net')sndT=GB.t||0;try{ext.onSound(k,v)}catch(x){}}};   /* (the page plays them: the foot, the net, the post, the aim) */
const place=()=>{const gy=GB.ground(GB.center.x,GB.center.z);pitch.position.set(GB.center.x,gy,GB.center.z);pitch.rotation.y=GB.yaw;pitch.updateMatrixWorld()};
const KEEP=()=>P2W(0,.95+.47,KZ);   /* (where it waits: in the middle of its goal, its legs at about half the goal's height) */
/* the shot for an aim point on the goal line: a low, quick arc */
const SHOT=(p0,tx,ty)=>{const D=V(tx,ty,PZ).sub(p0),Lh=Math.hypot(D.x,D.z),tf=Lh/PACE;return {v:V(D.x/tf,D.y/tf+.5*GB.G*tf,D.z/tf),tf}};
ext.game={
 get mode(){return GB.mode},set on(f){GB.on=f},set ground(f){GB.ground=f},set center(v){GB.center.copy(v)},set yaw(a){GB.yaw=a},set range(r){},
 get shots(){return GB.shots},get goals(){return GB.goals},get best(){return GB.best},get rounds(){return GB.ROUNDS},
 ball:ballW,flyPos:()=>fly.position.clone(),radius:BALL_R,spot:()=>S2W(P2W(SPOT.x,0,SPOT.z)),
 /* what the camera should hold while it plays (world box: the goal and the spot), or null */
 frame(){if(GB.mode==='hold'||GB.mode==='home')return null;const b=new THREE.Box3();for(const x of [-PW-.4,PW+.4])for(const y of [0,PH+.5])for(const z of [BZ,SPOT.z+.4])b.expandByPoint(S2W(P2W(x,y,z)));return b},
 get active(){return GB.mode!=='hold'||PORT.k>.002},
 get extent(){return {x:BOX.x+.9,z0:BOX.z0-.9,z1:BOX.z1+.9}},   /* (the ground the floor covers, in the pitch's frame) */
 hit(ray){return GB.mode==='ready'&&ballG.parent===scene&&!!ray.intersectSphere(new THREE.Sphere(ballW(),GB.R*1.4*SCALE()),new THREE.Vector3())},
 start(){const fin=(GB.next==='done'||GB.next==='home')&&(GB.mode==='fetch'||GB.mode==='carry');if(GB.mode!=='hold'&&GB.mode!=='done'&&GB.mode!=='home'&&!fin)return;   /* (also while it is still on its way home from the last game) */if(pitch.parent!==scene)scene.add(pitch);place();pitch.visible=true;GB.shots=0;GB.goals=0;GB.lv=0;GB.t0=null;
  if(fin){GB.next='setup';ANN('setup')}else if(ballG.parent===scene){GB.mode='fetch';GB.next='setup';ANN('setup')}else{GB.next=null;GSAY('setup')}},
 /* back to its own life (the sheet closes): the goal folds away, it takes the ball and goes home */
 stop(){SNDX('aim',0);if(GB.mode==='hold')return;GB.grab=false;AIM.hide();if(ballG.parent===scene){GB.mode='fetch';GB.next='home'}else GB.mode='home';GSAY(GB.mode)},
 /* the hand: take the ball, aim (a pointer ray: where it meets the goal line is where the ball will cross), let go */
 grab(){if(GB.mode!=='ready'||ballG.parent!==scene)return false;GB.grab=true;GB.aimT=null;SNDX('aim',1);GSAY('aim');return true},
 aim(ray){if(!GB.grab)return;scene.updateMatrixWorld(true);ray=ray.clone().applyMatrix4(scene.matrixWorld.clone().invert());const pl=new THREE.Plane().setFromNormalAndCoplanarPoint(V(0,0,1).applyAxisAngle(V(0,1,0),GB.yaw),P2W(0,0,PZ));const h=ray.intersectPlane(pl,V());
  if(!h){GB.aimT=null;AIM.hide();return}const l=W2P(h);const tx=Math.max(-PW-.7,Math.min(PW+.7,l.x)),ty=Math.max(.12,Math.min(PH+.55,l.y));
  GB.aimT={x:tx,y:ty};const p0=W2P(GB.p),s=SHOT(p0,tx,ty);AIM.show(p0,s.v,s.tf,GB.aimT)},
 /* ok false: let go without shooting (it never left the ball) */
 release(ok=true){if(!GB.grab)return;GB.grab=false;AIM.hide();SNDX('aim',0);if(!ok||!GB.aimT){GSAY('ready');return}SNDX('kick',1);
  const p0=W2P(GB.p),{x:xt,y:yt}=GB.aimT,s=SHOT(p0,xt,yt);GB.v.copy(s.v.applyAxisAngle(V(0,1,0),GB.yaw));GB.shots++;GB.res=null;GB.inNet=false;
  /* the keeper reads it: a guess (less wrong as it warms up), a moment to react, a dive (quicker after every goal) */
  const lv=GB.lv,E=Math.max(.25,.6-.1*lv),fk=(p0.z-KZ)/(p0.z-PZ),tk=fk*s.tf,xk=p0.x+(xt-p0.x)*fk,yk=p0.y+s.v.y*tk-.5*GB.G*tk*tk;   /* (where the ball will cross its own line) */
  GB.aim={x:Math.max(-PW+.3,Math.min(PW-.3,xk+RR(-E,E))),y:Math.max(.35,Math.min(PH-.2,yk+RR(-E,E)*.6))};
  GB.react=(GB.t||0)+Math.max(.08,.2-.04*lv);GB.mx=2.4+.45*lv;GB.rest=0;GSAY('shot')}};
/* —— its way round the goal: into the net only by the mouth, to behind it only over the bar —— */
const REG=l=>Math.abs(l.x)<PW+.05&&l.z<PZ+.08&&l.z>PZ-PD-.1&&l.y<TOP(Math.max(BZ,l.z))+.05?'net':l.z<=PZ-PD-.1&&Math.abs(l.x)<PW+.4?'behind':'front';
const ROUTE=tw=>{const f=W2P(fly.position),t=W2P(tw),rf=REG(f),rt=REG(t),HI=PH+.95;
 if(rf===rt)return tw;
 if(rf==='net')return P2W(f.x,Math.max(f.y,.62),PZ+.75);                                                      /* out of the net: straight out of the mouth */
 if(rt==='net'){if(Math.abs(f.x-t.x)>.12||Math.abs(f.y-t.y)>.12||f.z>PZ+.9)return P2W(t.x,Math.max(t.y,.62),PZ+.6);return tw}   /* in: line up in front of the mouth, then go straight in */
 if(f.y<HI-.1)return P2W(f.x,HI,f.z);                                                                          /* to or from behind: up over the bar first */
 return P2W(t.x,HI,t.z)};
const FV=V(),tmpG=V();
function GAMESTEP(t,dt){GB.t=t;const R=GB.R;PORT.k+=((GB.mode==='hold'||GB.mode==='home'?0:1)-PORT.k)*(1-Math.exp(-dt*(GB.mode==='home'?2.5:1.6)));if(PORT.k<.002&&GB.mode==='hold')pitch.visible=false;PORT.step(dt);AIM.step(dt);
 fly.updateMatrixWorld();const off=scene.worldToLocal(body.localToWorld(ballC.clone())).sub(fly.position);   /* from the dragonfly to where its legs hold the ball */
 /* the free ball */
 if(ballG.parent===scene&&!GB.grab){const was=W2P(GB.p);GB.v.y-=GB.G*dt;GB.p.addScaledVector(GB.v,dt);const fl=GB.ground(GB.p.x,GB.p.z)+R;
  if(GB.p.y<fl){GB.p.y=fl;if(GB.v.y<0){GB.v.y=-GB.v.y*.5;if(GB.v.y<.6)GB.v.y=0}const f=Math.exp(-dt*1.8);GB.v.x*=f;GB.v.z*=f}
  const lp=W2P(GB.p),lv=GB.v.clone().applyAxisAngle(V(0,1,0),-GB.yaw);
  /* across the line: in the mouth it is a goal (and it is in the net); outside it, a miss */
  if(was.z>=PZ&&lp.z<PZ){const inside=Math.abs(lp.x)<PW-R*.4&&lp.y<PH-R*.4;if(inside){GB.inNet=true;if(GB.mode==='shot'&&!GB.res){GB.res='goal';GB.goals++;GB.lv++;GSAY('goal')}}else if(GB.mode==='shot'&&!GB.res){GB.res=lp.y>=PH-R*.4?'over':'wide';GSAY('miss',{why:GB.res})}}
  const bz=BZ;
  if(GB.inNet){   /* inside: the net catches it, the back gives */
   const backZ=bz+R;if(lp.z<backZ&&lv.z<0){lp.z=backZ;PORT.kick(lp,Math.min(1,Math.abs(lv.z)/6));if(Math.abs(lv.z)>.8)SNDX('net',Math.min(1,Math.abs(lv.z)/6));lv.z=-lv.z*.1;lv.x*=.5;lv.y*=.4}
   if(Math.abs(lp.x)>PW-R){lp.x=Math.sign(lp.x)*(PW-R);lv.x*=-.15}
   const top=TOP(lp.z)-R;if(lp.y>top){lp.y=top;if(lv.y>0)lv.y*=-.2;if(lv.z<0){PORT.kick(lp,Math.min(.6,Math.abs(lv.z)/8));lv.z*=.5}}
   if(lp.z>PZ+R)GB.inNet=false}
  else{   /* outside: the goal is solid — the posts and bar turn it, the net's outside stops it */
   for(const s of [-1,1]){const dx=lp.x-s*PW,dz=lp.z-PZ;if(Math.hypot(dx,dz)<R+.06&&lp.y<PH){const n=V(dx,0,dz).normalize(),vn=lv.x*n.x+lv.z*n.z;if(vn<0){if(vn<-.6)SNDX('post',Math.min(1,-vn/6));lv.x-=1.6*vn*n.x;lv.z-=1.6*vn*n.z}lp.x=s*PW+n.x*(R+.06);lp.z=PZ+n.z*(R+.06)}}
   {const dy=lp.y-PH,dz=lp.z-PZ;if(Math.hypot(dy,dz)<R+.06&&Math.abs(lp.x)<PW){const n=V(0,dy,dz).normalize(),vn=lv.y*n.y+lv.z*n.z;if(vn<0){if(vn<-.6)SNDX('post',Math.min(1,-vn/6));lv.y-=1.6*vn*n.y;lv.z-=1.6*vn*n.z}lp.y=PH+n.y*(R+.06);lp.z=PZ+n.z*(R+.06)}}
   if(Math.abs(lp.x)<PW+R&&lp.z<PZ&&lp.z>bz-R){const top=TOP(Math.max(bz,lp.z))+R;
    if(lp.y<top){const pT=top-lp.y,pS=PW+R-Math.abs(lp.x),pB=lp.z-(bz-R);const m=Math.min(pT,pS,pB);
     if(m===pT){lp.y=top;if(lv.y<0)lv.y=-lv.y*.3;lv.x*=.8;lv.z=Math.min(lv.z*.8,-.9)}   /* (on the roof it rolls off the back: a ball over the bar ends up behind the goal) */
     else if(m===pS){lp.x=Math.sign(lp.x)*(PW+R);lv.x=Math.abs(lv.x)*Math.sign(lp.x)*.3}else{lp.z=bz-R;if(lv.z>0)lv.z=-lv.z*.3}}}}
  /* the invisible box */
  if(Math.abs(lp.x)>BOX.x-R){lp.x=Math.sign(lp.x)*(BOX.x-R);lv.x*=-.4}if(lp.z<BOX.z0+R){lp.z=BOX.z0+R;lv.z=Math.abs(lv.z)*.4}if(lp.z>BOX.z1-R){lp.z=BOX.z1-R;lv.z=-Math.abs(lv.z)*.4}if(lp.y>BOX.y){lp.y=BOX.y;lv.y=-Math.abs(lv.y)*.3}
  GB.p.copy(P2W(lp.x,lp.y,lp.z));GB.v.copy(lv.applyAxisAngle(V(0,1,0),GB.yaw));
  const sp=GB.v.length();GB.rest=GB.p.y<=GB.ground(GB.p.x,GB.p.z)+R+.002&&sp<.15||sp<.05?GB.rest+dt:0;
  /* a save: the ball reaches its legs while it is still coming */
  if(GB.mode==='shot'&&!GB.res&&lp.z>KZ-.35){const grip=fly.position.clone().add(off);if(grip.distanceTo(GB.p)<.45){body.attach(ballG);GB.res='saved';GSAY('saved');GB.mode='carry';GB.t0=t;GB.next='set';GB.saveT=t}}
  const vx=GB.v.x,vz=GB.v.z,hs=Math.hypot(vx,vz);if(ballG.parent===scene&&hs>1e-4){const ax=V(vz,0,-vx).normalize();ballG.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(ax,hs*dt/R))}
  if(ballG.parent===scene)ballG.position.copy(GB.p)}
 /* after a goal or a miss: once the ball settles (or after a moment), it goes for it */
 if((GB.mode==='goal'||GB.mode==='miss')&&(GB.rest>.25||t-(GB.rt||(GB.rt=t))>2.6)){GB.rt=0;GB.mode='fetch';GB.next='set';GB.t0=t}
 if(GB.mode==='shot'&&GB.rest>.4){GB.res='miss';GSAY('miss',{why:'wide'});GB.rt=t}
 /* where it wants to be */
 let tgt=KEEP(),stiff=10,mx=3.2,face=true;
 if(GB.mode==='hold'){tgt=V(GB.center.x,1.6,GB.center.z);stiff=6;face=false}   /* (game over: home, up at its own height — never left drifting down to the goal line) */
 if(GB.mode==='setup'||GB.mode==='set'){const above=P2W(SPOT.x,0,SPOT.z).add(V(0,R+.25,0)).sub(off);tgt=ROUTE(above);stiff=8;face=false;
  if(GB.mode==='setup'){if(GB.t0==null)GB.t0=t;if(t-GB.t0<.6)tgt=fly.position.clone()}   /* (it lets the goal appear first) */
  if(fly.position.distanceTo(above)<.05&&FV.length()<.25){scene.attach(ballG);GB.p.copy(ballG.position);GB.v.set(0,0,0);GB.rest=0;GB.inNet=false;GB.mode='drop';GB.t0=t}}
 else if(GB.mode==='drop'){tgt=fly.position.clone().add(V(0,.15,0));if(GB.rest>.2){GB.mode='back';GB.t0=t}}
 else if(GB.mode==='back'){tgt=ROUTE(KEEP());stiff=9;if(fly.position.distanceTo(KEEP())<.06){if(GB.shots>=GB.ROUNDS){GB.best=GB.best==null?GB.goals:Math.max(GB.best,GB.goals);GB.mode='fetch';GB.next='done';ANN('done')}else GSAY('ready')}}
 else if(GB.mode==='ready'||GB.mode==='aim'){const sx=Math.sin(t*.83)*.85+Math.sin(t*2.1+1.3)*.3,sy=Math.sin(t*1.27+.4)*.22+Math.sin(t*2.9)*.06;tgt=P2W(sx,.95+sy+.47,KZ);stiff=9;mx=2.2}   /* (it patrols its line: never still, never where you expect) */
 else if(GB.mode==='shot'){if(GB.aim&&t>GB.react){tgt=P2W(GB.aim.x,GB.aim.y,KZ).sub(off);stiff=45;mx=GB.mx}else tgt=fly.position.clone()}
 else if(GB.mode==='goal'||GB.mode==='miss'){tgt=fly.position.clone();stiff=3}
 else if(GB.mode==='fetch'){face=false;if(ballG.parent!==scene){GB.mode='carry';GB.t0=t}else{const grip=GB.p.clone().sub(off),l=W2P(GB.p);
  const r=ROUTE(grip);if(r!==grip){tgt=r;stiff=8}
  else{const above=grip.clone().add(V(0,.5,0));const far=Math.hypot(fly.position.x-grip.x,fly.position.z-grip.z);
   tgt=REG(l)==='net'?grip:far>.12?above:grip;stiff=far>.12?7:12}   /* (in the net it goes straight at it, from the mouth; elsewhere it comes down on it from above) */
  if(fly.position.distanceTo(grip)<.05){body.attach(ballG);GB.inNet=false;GB.mode='carry';GB.t0=t}}}
 else if(GB.mode==='carry'){face=false;const u=Math.min(1,(t-GB.t0)/.35);ballG.position.lerp(GB.l0,1-Math.exp(-dt*14));ballG.quaternion.slerp(GB.q0,1-Math.exp(-dt*6));tgt=fly.position.clone();
  if(GB.saveT&&t-GB.saveT<.5){tgt=fly.position.clone().add(V(0,.1,0))}   /* (a catch: it holds it a moment, there) */
  if(u>=1&&!(GB.saveT&&t-GB.saveT<.9)){GB.saveT=0;ballG.position.copy(GB.l0);const nx=GB.next||'set';GB.next=null;GB.mode=nx;GB.t0=nx==='setup'?null:t}}
 else if(GB.mode==='home'){tgt=ROUTE(V(GB.center.x,1.6,GB.center.z));stiff=6;face=false;
  if(fly.position.distanceTo(V(GB.center.x,1.6,GB.center.z))<.06&&PORT.k<.01){scene.remove(pitch);GSAY('hold')}}
 if(GB.mode==='done'){tgt=ROUTE(KEEP());stiff=6}
 /* waiting for a shot and nothing happens: the ball breathes, and a faint arc swings across the goal showing what aiming looks like */
 {const waiting=GB.mode==='ready'&&!GB.grab&&ballG.parent===scene&&GB.rest>.2;GB.idleT=waiting?(GB.idleT||0)+dt:0;const hk=waiting&&GB.idleT>.8?1:0;const lp=W2P(GB.p);AIM.hint(lp,hk,t);
  if(hk){const tx=Math.sin(t*.7)*(PW-.6),ty=PH*.5+Math.sin(t*1.13)*.38,sh=SHOT(lp,tx,ty);AIM.show(lp,sh.v,sh.tf,{x:tx,y:ty},true)}else if(GB.mode==='ready'&&!GB.grab&&GB.hintOn)AIM.hide();GB.hintOn=!!hk}
 if(['ready','aim','shot','goal','miss','drop'].includes(GB.mode)&&ballG.parent===scene)ext.look=ballW();else if(GB.mode!=='hold')ext.look=null;
 /* the spring */
 const w=Math.sqrt(stiff);FV.addScaledVector(tmpG.copy(tgt).sub(fly.position).multiplyScalar(stiff).addScaledVector(FV,-2*w),dt);
 if(FV.length()>mx)FV.setLength(mx);fly.position.addScaledVector(FV,dt);fly.position.y+=Math.sin(t*2.1)*.0012;
 /* in goal it keeps facing the shooter and leans into its dive; elsewhere, nose into the way it flies */
 const hs=Math.hypot(FV.x,FV.z);let yaw=!face&&hs>.35?Math.atan2(FV.x,FV.z):GB.yaw;let d=yaw-fly.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));fly.rotation.y+=d*(1-Math.exp(-dt*(hs>.35?3.2:1.6)));
 fly.rotation.x+=((face?0:Math.min(.35,hs*.12))-fly.rotation.x)*(1-Math.exp(-dt*4));
 const lat=V(FV.x,0,FV.z).applyAxisAngle(V(0,1,0),-GB.yaw).x;fly.rotation.z+=((face?Math.max(-.6,Math.min(.6,-lat*.22)):0)-fly.rotation.z)*(1-Math.exp(-dt*8));
 return {speed:FV.length(),held:ballG.parent!==scene}}
const GAMEON=()=>GB.mode!=='hold'||FV.lengthSq()>1e-4||PORT.k>.002;
GAMECAM.position.set(0,0,-.9/.4);   /* (the study's shot: from just behind the spot, like taking the penalty) */   /* (the study's shot: the spot and the goal both in frame) */
run({target:K.game?GAMECAM:fly,dist:K.game?8.4:3.9,height:K.game?2.1:2.15,focusY:K.game?.8:1.38,yaw:K.game?0:.6,ext,fixed:!!K.game,update(t,now){
 const dt=Math.min(.05,Math.max(0,t-lt0));lt0=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 wph+=dt*38*(1+.7*pp+(GB.mode!=='hold'?.25:0)+.12*FV.length());   /* noticed: its wings beat faster (and when it hurries) */
 let GS=null;if(GAMEON()){GS=GAMESTEP(t,dt);goal.copy(fly.position);nextDart=now+2500;if(GB.mode==='hold'&&FV.lengthSq()<1e-3&&fly.position.distanceTo(V(GB.center.x,1.6,GB.center.z))<.02){FV.set(0,0,0);fly.rotation.z=0}}   /* (the game flies it) */
 else{if(!ROAM&&now>nextDart){goal.set((Math.random()-.5)*.9,1.45+Math.random()*.4,(Math.random()-.5)*.6);nextDart=now+2600+Math.random()*3000}   /* roaming (universe): it flies the whole clearing instead */
 const k=fly.position.distanceTo(goal)>.05?.11:.02;fly.position.lerp(goal,k);
 fly.position.y+=Math.sin(t*2.1)*.0012;fly.rotation.y*=.95;fly.rotation.x*=.95}
 body.rotation.set(Math.sin(t*1.3)*.04,Math.sin(t*.7)*.12,Math.sin(t*1.7)*.03);
 wings.forEach(w=>{w.pivot.rotation.z=w.s*(.12+Math.sin(wph+(w.ph>0?0:1.6))*.32)});
 skinUniforms.uT.value=t;updateInside(t);
 {const free=ballG.parent===scene?1:0;GB.open=(GB.open||0)+(free-(GB.open||0))*(1-Math.exp(-dt*6));
 legs.forEach(l=>{l.hinge.rotation.z=l.s*(Math.sin(t*1.6+l.ph)*.03+GB.open*.32);l.hinge.rotation.x=Math.sin(t*1.2+l.ph)*.035+GB.open*.12})}   /* empty-handed: the legs open, ready to take it */
 /* insect head: sudden small turns, then stillness; the facets keep turning */
 if(ext.look){headG.parent.updateMatrixWorld();const q=headG.parent.worldToLocal(ext.look.clone()).sub(headG.position);headGoal.set(-Math.max(-.3,Math.min(.3,Math.atan2(q.y,Math.hypot(q.x,q.z))))*.8,Math.max(-.7,Math.min(.7,Math.atan2(q.x,q.z))),0);nextTwitch=now+400}
 if(now>nextTwitch){headGoal.set((Math.random()-.5)*.25,(Math.random()-.5)*.6,(Math.random()-.5)*.15);nextTwitch=now+600+Math.random()*1600}
 headG.rotation.x+=(headGoal.x-headG.rotation.x)*.25;headG.rotation.y+=(headGoal.y-headG.rotation.y)*.25;headG.rotation.z+=(headGoal.z-headG.rotation.z)*.25;
 eyes.forEach(e=>{e.facets.rotation.y=t*.6*e.s;e.facets.rotation.x=t*.35});
 /* heat: a warm core in the thorax, a pulse that runs down the nine tail segments, a warm cheek, the ball where it is held */
 fly.updateMatrixWorld();const tmp=new THREE.Vector3();
 spots[0].set(...body.localToWorld(line.getPointAt(.21).clone().add(V(0,-.06,0))).toArray(),.12);heat[0]=.78+.12*Math.sin(t*1.7);
 beads.forEach((b,k)=>{b.m.getWorldPosition(tmp);spots[1+k].set(tmp.x,tmp.y,tmp.z,.085-k*.003);heat[1+k]=.05+.85*Math.pow(Math.max(0,Math.sin(t*1.6-k*.55)),3)});
 headG.localToWorld(tmp.set(0,-.06,.06));spots[10].set(tmp.x,tmp.y,tmp.z,.09);heat[10]=.5+.1*Math.sin(t*2.6);
 ballG.localToWorld(tmp.set(.05,.2,.12).applyEuler(new THREE.Euler(-.35,-.5,0,'YXZ')));spots[11].set(tmp.x,tmp.y,tmp.z,.17);heat[11]=.72;
 skinLights();
}});

});

ECO.register('oca',function(K){
/* ===== Anser grassus — the fat goose that cannot take off (Oques Grasses) · thermal look ===== */
const {tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x03040b);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];

/* palette: the reference's cold blue, heating to yellow, orange, red and magenta */
const PAL={cold:[0x0a16c8,0x4fb0ff,0xd8f4ff],hot:[0xffe680,0xff7a1a,0xf22a1e,0xe02ab8]};

/* ================= shapes: heavy, round, goofy =================
   a huge sitting body, almost no neck, a big round head, a short round beak, black sunken eyes */
const NK=[.6,.42];                     /* neck pivot (y, z) */
const HC=[0,1.0,.52],HR=.17;           /* the head: a big round ball */
const JW=[.968,.66];                   /* jaw hinge (y, z) */
const WS=[.37,.9,.14];                /* wing shoulder (|x|, y, z) */
const EYE=[-1,1].map(s=>nrm([s*.6,.36,.72]));
const body=(x,y,z)=>{let d=ell(x,y,z,0,.48,-.04,.64,.49,.68);d=smin(d,ell(x,y,z,0,.55,.28,.46,.4,.42),.22);return smax(d,.03-y,.14)};
const tail=(x,y,z)=>cone(x,y,z,0,.62,-.52,0,.72,-.8,.15,.05);
const neck=(x,y,z)=>{let d=cone(x,y,z,0,.62,.4,0,.86,.5,.2,.15);d=smin(d,sph(x,y,z,...HC,HR),.1);
 /* sunken eye sockets */
 for(const e of EYE)d=smax(d,-sph(x,y,z,HC[0]+e[0]*HR,HC[1]+e[1]*HR,HC[2]+e[2]*HR,.042),.025);
 return d};
const upper=(x,y,z)=>smax(smin(ell(x,y,z,0,.99,.7,.068,.038,.075),ell(x,y,z,0,.982,.76,.046,.026,.042),.035),JW[0]-.002-y,.01);
const lower=(x,y,z)=>smin(ell(x,y,z,0,.957,.705,.05,.016,.062),ell(x,y,z,0,.957,.755,.032,.012,.034),.02);
const main=(x,y,z)=>smin(smin(body(x,y,z),tail(x,y,z),.2),smin(neck(x,y,z),upper(x,y,z),.03),.16);
const geo=smoothMesh(surfaceNets(main,[-.72,-.02,-.92],[.72,1.22,.84],.011),10);
weigh(geo,'aNeck',(x,y,z)=>sstep(-.02,.14,body(x,y,z)-Math.min(neck(x,y,z),upper(x,y,z)))*sstep(.62,.95,y));
weigh(geo,'aTail',(x,y,z)=>sstep(.48,.82,-z)*sstep(.45,.62,y));

/* the neck bends gently, the head tilts like a curious bird; the tail wags and lifts */
const U={uNX:{value:0},uNY:{value:0},uNZ:{value:0},uTail:{value:0},uTailUp:{value:0}};
const DEFORM=`
 vec2 tp=vec2(0.,-.5);P.xz=tp+rot2(P.xz-tp,uTail*aTail);Nn.xz=rot2(Nn.xz,uTail*aTail);
 vec2 tq=vec2(.6,-.5);P.yz=tq+rot2(P.yz-tq,uTailUp*aTail);Nn.yz=rot2(Nn.yz,uTailUp*aTail);
 vec2 np=vec2(${NK[0]},${NK[1]});
 P.xz=vec2(0.,np.y)+rot2(P.xz-vec2(0.,np.y),uNY*aNeck);Nn.xz=rot2(Nn.xz,uNY*aNeck);
 P.yz=np+rot2(P.yz-np,uNX*aNeck);Nn.yz=rot2(Nn.yz,uNX*aNeck);
 P.xy=vec2(0.,np.x)+rot2(P.xy-vec2(0.,np.x),uNZ*aNeck);Nn.xy=rot2(Nn.xy,uNZ*aNeck);`;
const T=thermalMat(PAL,{uniforms:U,attrs:'attribute float aNeck;attribute float aTail;',deform:DEFORM});
const {spots,heat}=T;
const part=()=>{const p=thermalMat(PAL);p.m.uniforms.uS.value=spots;p.m.uniforms.uI.value=heat;return p.m};
const Mw=part(),Mf=part(),Mj=part();

const goose=new THREE.Group();scene.add(goose);
const inner=new THREE.Group();goose.add(inner);
inner.add(tmesh(geo,T.m));
const mesh=(f,mn,mx,cell,pv,it,mat)=>{const g=smoothMesh(surfaceNets(f,mn,mx,cell),it);g.translate(-pv[0],-pv[1],-pv[2]);return tmesh(g,mat)};

/* ---- wings: small, folded on the back; they open to flap (and heat up with the effort) ---- */
const WT=nrm([-.12,-.1,-1]),WW=nrm(crs(nrm([.62,.78,0]),WT)),WN=crs(WT,WW);
const wingF=s=>(x,y,z)=>{const X=x*s,p=[X-(WS[0]+WT[0]*.2),y-(WS[1]+WT[1]*.2),z-(WS[2]+WT[2]*.2)];
 return smax(ell(dot(p,WT),dot(p,WW),dot(p,WN),0,0,0,.3,.155,.06),.02-X,.02)};
const wings=[-1,1].map(s=>{const pv=[s*WS[0],WS[1],WS[2]];
 const flap=new THREE.Group();flap.position.set(...pv);inner.add(flap);const unf=new THREE.Group();flap.add(unf);
 unf.add(mesh(wingF(s),s<0?[-.85,.72,-.85]:[.02,.72,-.85],s<0?[-.02,1.16,.45]:[.85,1.16,.45],.008,pv,6,Mw));
 return {s,flap,unf,tip:V(s*WT[0]*.45,WT[1]*.45,WT[2]*.45)}});

/* ---- feet: soft round paddles, hidden under the weight; they only peek out when it tries to fly ---- */
const footF=s=>(x,y,z)=>{const X=x*s;let d=cone(X,y,z,.15,.16,.26,.18,.05,.4,.055,.034);
 return smin(d,ell(X,y,z,.18,.036,.5,.08,.018,.085),.03)};
const feet=[-1,1].map(s=>{const pv=[s*.17,.09,.38],g=new THREE.Group();g.position.set(...pv);inner.add(g);
 g.add(mesh(footF(s),s<0?[-.34,-.01,.18]:[.04,-.01,.18],s<0?[-.04,.24,.68]:[.34,.24,.68],.006,pv,4,Mf));return {s,g,pv}});

/* ---- the head: the lower beak on its hinge, black eyes sitting deep in their sockets ---- */
const headPivot=new THREE.Group();headPivot.position.set(0,NK[0],NK[1]);inner.add(headPivot);
const jaw=new THREE.Group();jaw.position.set(0,JW[0]-NK[0],JW[1]-NK[1]);headPivot.add(jaw);
jaw.add(mesh(lower,[-.08,.92,.62],[.08,.99,.81],.005,[0,JW[0],JW[1]],4,Mj));
const eyes=EYE.map(d=>{const e=darkEye(.03);e.position.set(HC[0]+d[0]*(HR-.014),HC[1]+d[1]*(HR-.014)-NK[0],HC[2]+d[2]*(HR-.014)-NK[1]);e.scale.set(1,1.1,.75);
 e.lookAt(e.position.clone().add(V(...d)));headPivot.add(e);return e});

goose.rotation.y=.35;

/* ================= life ================= */
const wob=(t,s)=>Math.sin(t*.53+s)*.55+Math.sin(t*1.27+s*2.1)*.3+Math.sin(t*2.9+s*3.3)*.15;
const st={nx:0,ny:0,nz:0,gx:0,gy:0,gz:0,nextLook:0,blink:-9,nextBlink:0,chat:-9,nextChat:2,wag:-9,nextWag:1.5,ruff:-9,nextRuff:4,tryT:-99,nextTry:5,j:0,jv:0,landed:false};
const env=(T,a,b,c,d)=>sstep(a,b,T)*(1-sstep(c,d,T));
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));spots[i].set(W.x,W.y,W.z,r);heat[i]=I};
let lastT=0;
/* a handle for the universe: while it flaps like mad, a feather or two comes loose (ext.emit: where; the universe lets it drift down and fade) */
const PET={p:0,v:0,on:0,t0:-9};const ext={emit:[],pet:0,look:null,play:0},PL={p:0,v:0};   /* look: a point it keeps its eyes on (in its sheet: the pointer) */let lastFeather=-9;   /* pet: the pointer is on it */
run({target:goose,dist:3.7,height:1.25,focusY:.55,yaw:.7,ext,update(t){
 const dt=Math.min(.05,t-lastT);lastT=t;const k=r=>1-Math.exp(-dt*r);
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 if(pp>.05&&t-st.tryT>6.2)st.nextTry=Math.max(st.nextTry,t+3);   /* (it does not try to fly while we look at it) */
 /* the attempt to fly: wind up, flap like mad, fail, flop */
 if(t>st.nextTry){st.tryT=t;st.nextTry=t+9+Math.random()*4;st.landed=false}
 const Tt=t-st.tryT,wind=env(Tt,0,.35,.45,.7),fly=env(Tt,.55,.85,2.9,3.2),sulk=env(Tt,3.1,3.5,4.6,6.2);
 if(Tt>3.1&&!st.landed){st.landed=true;st.jv-=.07}
 st.jv+=(-st.j*.2)-st.jv*.1;st.j+=st.jv;                                  /* a heavy jelly wobble */
 const hop=fly*Math.pow(Math.abs(Math.sin(t*9.5)),1.6)*.045;
 if(fly>.7&&t-lastFeather>.9&&Math.random()<dt*1.1){lastFeather=t;const w=wings[Math.random()<.5?0:1];w.unf.updateMatrixWorld();ext.emit.push(w.unf.localToWorld(w.tip.clone()))}
 const sq=st.j+Math.sin(t*1.4)*.014+wind*.05+fly*Math.sin(t*19)*.03-sulk*.025;
 inner.scale.set(1+sq*.8,1-sq,1+sq*.6);goose.position.y=hop;
 goose.rotation.z=wob(t,1)*.025+fly*Math.sin(t*7.3)*.04;goose.rotation.x=wind*.05-fly*.04+sulk*.05;
 /* wings */
 if(t>st.nextRuff){st.ruff=t;st.nextRuff=t+4+Math.random()*6}
 const R=Math.max(0,Math.sin(Math.min(1,(t-st.ruff)/.9)*Math.PI)),ph=t*46;
 wings.forEach(w=>{const o=w.s<0?0:.5;
  w.unf.rotation.y=-w.s*(fly*1.45+wind*.3+R*.18+sulk*.2)*(w.s<0?1:.97);
  w.flap.rotation.z=w.s*(wob(t,4+o)*.03+R*.08*Math.sin((t-st.ruff)*24+o)+fly*(.25+Math.sin(ph+o)*.8)-sulk*.35+pp*(.1+.09*Math.sin(t*5.5+o*2)));
  w.unf.rotation.y+=-w.s*pp*(.16+.05*Math.sin(t*5.5+o*2))});   /* noticed: the wings lift a little and stir */
 /* head: curious tilts (goofy), looks around, little nods; upright while trying, drooping after */
 if(t>st.nextLook){st.gx=Math.random()*.2-.04;st.gy=(Math.random()-.5)*.9;st.gz=(Math.random()-.5)*.55;st.nextLook=t+1.2+Math.random()*2.6}
 if(ext.look){headPivot.parent.updateMatrixWorld();const q=headPivot.parent.worldToLocal(ext.look.clone()).sub(headPivot.position);st.gy=-Math.max(-.85,Math.min(.85,Math.atan2(q.x,q.z)));st.gx=-Math.max(-.25,Math.min(.3,Math.atan2(q.y,Math.hypot(q.x,q.z))))*.7;st.gz=0;st.nextLook=t+.5}
 st.nx+=(st.gx-st.nx)*k(6);st.ny+=(st.gy-st.ny)*k(6);st.nz+=(st.gz-st.nz)*k(4);
 const idle=1-Math.max(fly,wind,sulk);
 U.uNX.value=Math.max(-.06,(st.nx+wob(t,7)*.04)*idle+fly*(.04+Math.sin(t*9.5)*.04)+sulk*.25);
 U.uNY.value=(st.ny+wob(t,9)*.08)*idle+fly*Math.sin(t*3.1)*.06+sulk*.1;
 U.uNZ.value=(st.nz+wob(t,13)*.05)*idle+fly*Math.sin(t*6)*.1-sulk*.15;
 /* noticed: the neck straightens up a little, the head turns to us, and it honks */
 U.uNX.value+=(-.05-U.uNX.value)*pp*.8;U.uNY.value*=1-.75*pp;U.uNZ.value*=1-.75*pp;
 headPivot.rotation.set(U.uNX.value,-U.uNY.value,U.uNZ.value,'ZXY');
 /* beak */
 if(t>st.nextChat){st.chat=t;st.nextChat=t+3+Math.random()*5}
 const ct=t-st.chat,chat=ct<.7?Math.max(0,Math.sin(ct*28))*.22*(1-ct/.7):0;
 const ht=t-PET.t0,honk=ht>.15&&ht<.95?Math.pow(Math.max(0,Math.sin((ht-.15)/.8*Math.PI*2)),.8)*.32:0;
 jaw.rotation.x=chat+fly*(.22+Math.max(0,Math.sin(t*6))*.22)+wind*.08+honk;
 /* tail */
 if(t>st.nextWag){st.wag=t;st.nextWag=t+2+Math.random()*4}
 const wt=t-st.wag;U.uTail.value=(wt<1.1?Math.sin(wt*24)*.2*(1-wt/1.1):0)+fly*Math.sin(t*19)*.12+pp*.16*Math.sin(t*9);   /* and the tail wags */
 U.uTailUp.value=fly*.22+wob(t,11)*.03-sulk*.06;
 /* feet: tucked up inside the body; they come down and paddle only while it tries */
 const out=Math.max(fly,wind*.6);
 feet.forEach(f=>{f.g.position.y=f.pv[1]+.15*(1-out);f.g.position.z=f.pv[2]-.06*(1-out);
  f.g.rotation.x=-fly*Math.sin(t*16+(f.s<0?0:2))*.45});
 /* blink */
 if(t>st.nextBlink){st.blink=t;st.nextBlink=t+1.8+Math.random()*3.5}
 PL.v+=(8*((ext.play||0)-PL.p)-5.6*PL.v)*dt;PL.p+=PL.v*dt;const pl=Math.max(0,Math.min(1,PL.p));
 const bt=t-st.blink,bl=bt<.16?Math.sin(bt/.16*Math.PI):0;eyes.forEach(e=>{e.scale.y=1.1*(1-Math.max(bl*.85,pl*.55))});   /* stroked: its eyes half close, like the cat's */
 /* heat: the beak is always warm, rosy cheeks, the haunches glow, wings and feet heat up with the effort */
 goose.updateMatrixWorld();
 put(0,headPivot,V(0,.985-NK[0],.76-NK[1]),.07,.95);put(1,jaw,V(0,0,.07),.05,.85);
 EYE.forEach((e,i)=>put(2+i,headPivot,V(e[0]*HR*1.05,HC[1]-.06-NK[0],HC[2]+.02-NK[1]),.065,.42));
 feet.forEach((f,i)=>put(4+i,f.g,V(f.s*.01,-.05,.12),.1,.9*out));
 [-1,1].forEach((s,i)=>put(6+i,inner,V(s*.4,.32,-.24),.22,.5+fly*.2));
 wings.forEach((w,i)=>put(8+i,w.unf,w.tip,.16,fly*.95+R*.2));
 put(10,inner,V(0,.66,-.74),.11,.3+fly*.3);put(11,inner,V(0,.26,.3),.34*pl+.01,.85*pl);   /* and its belly warms */
}});

});

ECO.register('caballitos',function(K){
/* ===== Hippocampus concertans — two seahorses (Anna Andreu) · thermal look ===== */
const {tmesh,thermalMat,darkEye,scene,C,V,organicUp,run}=K;
scene.background=new THREE.Color(0x05030a);scene.fog=null;
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const rot2=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return [c*x-s*y,s*x+c*y]};

/* one seahorse: a single soft form (snout, round head, chest, a tail that ends in a curl), facing +x */
function seahorse(pal,ph){
 const g=new THREE.Group(),uPh={value:ph},nod={value:0},turn={value:0},curl={value:0},breath={value:0},snap={value:0};
 const up=[[.27,1.0],[.2,1.01],[.13,1.025],[.07,1.045],[-.01,1.015],[-.035,.93],[-.03,.82],[.01,.71],[.045,.6],[.035,.47],[-.01,.35],[-.03,.22],[-.02,.1]];
 const pts=up.map(([x,y])=>V(x,y,0));
 for(let i=0;i<=28;i++){const u=i/28,a=Math.PI+u*Math.PI*1.55,r=.13*(1-u*.5);pts.push(V(.11+Math.cos(a)*r,-.02+Math.sin(a)*r,0))}
 const spine=new THREE.CatmullRomCurve3(pts),L=spine.getLength();
 const uAt=pt=>{let U=0,b=9;for(let u=0;u<1;u+=.0005){const d=spine.getPointAt(u).distanceTo(pt);if(d<b){b=d;U=u}}return U};
 const SH=uAt(pts[3])*L;                                   /* where the head is, along the body */
 /* round and chubby: a short thick snout, a big round head, a fat belly; parts melt into each other */
 const prof=u=>{const s=u*L;
  const snout=s<SH-.04?.03+.008*Math.exp(-Math.pow(s/.022,2)):0;
  const head=.112*Math.exp(-Math.pow((s-SH-.03)/.085,2));
  const neck=.068*ss(SH-.02,SH+.04,s)*(1-ss(SH+.2,SH+.28,s));
  const trunk=.16*Math.exp(-Math.pow((s-SH-.37)/.2,2));
  const tl=(.072*Math.pow(Math.max(0,1-(s-SH-.5)/(L-SH-.5)),1.25)+.01)*ss(SH+.45,SH+.56,s);
  const sx=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.max(a,b)+h*h*k*.25};
  const sm=[head,neck,trunk,tl].reduce((a,v)=>sx(a,v,.035),snout);
  return Math.max(.001,sm)*Math.sqrt(Math.min(1,s/.012))*Math.sqrt(Math.min(1,(L-s)/.02))+.001};
 let UC=.8,best=9;for(let u=.5;u<1;u+=.0005){const d=spine.getPointAt(u).distanceTo(pts[13]);if(d<best){best=d;UC=u}}
 const UH=(SH+.16)/L,UT=(SH+.37)/L,CP=[pts[13].x,pts[13].y],NP=[-.05,.9],f=x=>x.toFixed(4);
 /* the body is alive: the belly breathes, a slow wave runs to the tail, the tail curls and uncurls,
    the head nods and turns, the snout puffs when it snaps */
 const HCp=spine.getPointAt(uAt(pts[3])+.03/L),RH=.112;
 const EYES=[-1,1].map(s=>{const d=V(.3,.32,s*.9).normalize();return {s,c:V(HCp.x+d.x*RH,HCp.y+d.y*RH,d.z*RH*.8),d}});
 const DEF=`float u=uv.x;
 float tw=exp(-pow((u-${f(UT)})/.08,2.));P+=Nn*tw*uBreath;
 float sw=1.-smoothstep(0.,.035,u);P+=Nn*sw*uSnap*.009;
 if(u>${f(UC)}){float k=(u-${f(UC)})/(1.-${f(UC)});float a=uCurl*k;vec2 cp=vec2(${f(CP[0])},${f(CP[1])});P.xy=cp+rot2(P.xy-cp,a);Nn.xy=rot2(Nn.xy,a);}
 float amp=smoothstep(${f(UH)},1.,u);
 float a2=amp*amp;P.z+=sin(uT*1.7+uPh-u*9.)*.07*a2;P.x+=sin(uT*1.25+uPh*1.3-u*7.)*.045*a2;
 float hw=1.-smoothstep(${f(UH)}-.13,${f(UH)}+.09,u);vec2 np=vec2(${NP[0]},${NP[1]});
 P.xy=np+rot2(P.xy-np,-uNod*hw);Nn.xy=rot2(Nn.xy,-uNod*hw);
 P.xz=vec2(np.x,0.)+rot2(P.xz-vec2(np.x,0.),uTurn*hw);Nn.xz=rot2(Nn.xz,uTurn*hw);`;
 const T=thermalMat(pal,{uniforms:{uPh,uNod:nod,uTurn:turn,uCurl:curl,uBreath:breath,uSnap:snap},deform:DEF,spots:6});
 const geo=organicUp(spine,prof,V(0,0,1),420,40,.8);
 {const P=geo.attributes.position,N=geo.attributes.normal,q=new THREE.Vector3(),n=new THREE.Vector3();
  for(let i=0;i<P.count;i++){q.fromBufferAttribute(P,i);n.fromBufferAttribute(N,i);let w=0;for(const E of EYES)w+=Math.exp(-q.distanceToSquared(E.c)/(.05*.05));
   if(w>1e-4){q.addScaledVector(n,-.055*w);P.setXYZ(i,q.x,q.y,q.z)}}
  geo.computeVertexNormals();
  const NN=geo.attributes.normal;for(let i=0;i<=420;i++){const a=i*41,b=a+40,x=NN.getX(a)+NN.getX(b),y=NN.getY(a)+NN.getY(b),z=NN.getZ(a)+NN.getZ(b),l=Math.hypot(x,y,z)||1;NN.setXYZ(a,x/l,y/l,z/l);NN.setXYZ(b,x/l,y/l,z/l)}}
 g.add(tmesh(geo,T.m));
 /* the same bend in JS, for what rides on the body (eyes, heat spots) */
 const bendP=(p,u,t)=>{
  if(u>UC){const k=(u-UC)/(1-UC);[p.x,p.y]=rot2(p.x-CP[0],p.y-CP[1],curl.value*k);p.x+=CP[0];p.y+=CP[1]}
  const a=Math.min(1,Math.max(0,(u-UH)/(1-UH))),am0=a*a*(3-2*a),am=am0*am0;
  p.z+=Math.sin(t*1.7+ph-u*9)*.07*am;p.x+=Math.sin(t*1.25+ph*1.3-u*7)*.045*am;
  const hx=Math.min(1,Math.max(0,(u-(UH-.13))/.22)),hw=1-hx*hx*(3-2*hx);
  [p.x,p.y]=rot2(p.x-NP[0],p.y-NP[1],-nod.value*hw);p.x+=NP[0];p.y+=NP[1];
  {const [x2,z2]=rot2(p.x-NP[0],p.z,turn.value*hw);p.x=x2+NP[0];p.z=z2}
  return p};
 /* black eyes, sunk deep in their sockets */
 const eyes=EYES.map(E=>{const e=darkEye(.024);e.scale.set(1,1.1,.5);e.position.copy(E.c).addScaledVector(E.d,-.062);e.lookAt(e.position.clone().add(E.d));g.add(e);return {e,s:E.s,base:e.position.clone()}});
 /* fins: a dorsal fan on the back and two small ones behind the head, fluttering fast; translucent, in the same heat colours */
 const FM=thermalMat(pal,{alpha:.78,side:THREE.DoubleSide,spots:6}).m;FM.uniforms.uS.value=T.spots;FM.uniforms.uI.value=T.heat;FM.uniforms.uLift.value=.55;
 const fins=[];
 function fin(u0,u1,side,len,spd){const NU=16,NV=6,gm=new THREE.BufferGeometry(),pos=new Float32Array((NU+1)*(NV+1)*3),idx=[];
  for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+NV+1;idx.push(a,b,a+1,b,b+1,a+1)}
  gm.setAttribute('position',new THREE.BufferAttribute(pos,3));gm.setIndex(idx);
  const m=new THREE.Mesh(gm,FM);m.renderOrder=3;m.frustumCulled=false;g.add(m);
  const base=[];for(let i=0;i<=NU;i++){const u=u0+(u1-u0)*i/NU,c=spine.getPointAt(u),T_=spine.getTangentAt(u),r=prof(u);
   let n,dir;if(!side){n=V(T_.y,-T_.x,0).normalize();dir=n.clone().addScaledVector(T_,-.3).normalize();base.push({u,p:c.clone().addScaledVector(n,r*.82),dir})}
   else{n=V(0,0,side);dir=V(-.45,-.1,side).normalize();base.push({u,p:c.clone().add(V(0,0,side*r*.72)),dir})}}
  fins.push({gm,NU,NV,base,len,spd,side})}
 fin((SH+.27)/L,(SH+.5)/L,0,u=>.095*Math.pow(Math.sin(Math.PI*u),.7)+.01,30);
 [-1,1].forEach(sd=>fin((SH+.1)/L,(SH+.17)/L,sd,u=>.055*Math.pow(Math.sin(Math.PI*u),.6)+.006,36));
 function updateFins(t){fins.forEach((f,k)=>{const P=f.gm.attributes.position;
  for(let i=0;i<=f.NU;i++){const b=f.base[i],ku=i/f.NU,l=f.len(ku);
   for(let j=0;j<=f.NV;j++){const v=j/f.NV,q=b.p.clone().addScaledVector(b.dir,l*v);
    const w=Math.sin(t*f.spd-ku*9+k)*v*(f.side?.012:.016);if(f.side)q.x+=w;else q.z+=w;
    bendP(q,b.u,t);P.setXYZ(i*(f.NV+1)+j,q.x,q.y,q.z)}}
  P.needsUpdate=true;f.gm.computeVertexNormals()})}
 const W=new THREE.Vector3();
 const put=(i,local,u,t,r,I)=>{g.localToWorld(W.copy(bendP(local.clone(),u,t)));T.spots[i].set(W.x,W.y,W.z,r);T.heat[i]=I};
 let snapT=-9,nextSnap=2+Math.random()*4,curlGoal=0,nextCurl=0,tg=0,nextTurn=0;
 function update(t,glow,look,d){                                   /* d: the dance's own tail curl and nod, on top of the idle ones */
  breath.value=Math.sin(t*1.9+ph)*.006;
  if(t>nextSnap){snapT=t;nextSnap=t+2.5+Math.random()*5}const st=t-snapT;snap.value=st<.3?Math.sin(st/.3*Math.PI):0;
  curl.value=(Math.sin(t*.7+ph)*.2+Math.sin(t*1.9+ph*2)*.06)*(d?1-d.hold:1)+(d?d.curl:0);
  if(t>nextTurn){tg=(Math.random()-.5)*.8;nextTurn=t+1+Math.random()*2.5}turn.value+=(tg*(1-look)-turn.value)*.06;
  nod.value+=(.04*Math.sin(t*.8+ph)+(1-look)*.05*Math.sin(t*1.7+ph)+look*.05+(d?d.nod:0)-nod.value)*.08;
  eyes.forEach(e=>e.e.position.copy(bendP(e.base.clone(),.1,t)));
  updateFins(t);
  /* heat: a warm belly, a warm snout tip, the cheek, and the tail curl; all of it rises while they stare */
  g.updateMatrixWorld();
  put(0,V(.05,.66,0),UT,t,.12,.55+.1*Math.sin(t*1.3+ph));
  put(1,V(.27,1.0,0),0,t,.05,.6+snap.value*.4);
  put(2,V(HCp.x+.02,HCp.y-.05,0),.1,t,.08,.35);
  put(3,V(.2,-.05,0),.95,t,.09,.35);
  put(4,V(.0,.4,0),UT+.2,t,.1,.15);put(5,V(0,-9,0),0,t,.1,0);
  T.m.uniforms.uGlow.value=glow;}
 return {g,update}}

/* palettes: one pink, one violet; both heat towards coral, peach and white */
const A=seahorse({cold:[0xb0107e,0xff4fc8,0xffd8f4],hot:[0xff9fe0,0xf04fff,0xa83cff,0x6a3cff]},0);
const B=seahorse({cold:[0x8e12b0,0xd86bff,0xf2deff],hot:[0xffa6ec,0xff5ad6,0xb43cff,0x7445ff]},2.1);
const SC=.82;A.g.scale.setScalar(SC);B.g.scale.setScalar(SC);scene.add(A.g,B.g);

/* ---- life: a courtship dance, in a loop of about 20 s, every move eased (nothing starts or stops dead):
   · they circle each other, face to face, rising and falling together — one a beat behind the other
   · they glide in close, slowing, until their snouts almost touch; both rise a little, nod to each other, curl their tails
     together and glow brighter (in the real courtship, seahorses change colour); a few small bubbles go up
   · they part with a slow, wider turn, and the glow settles
   a handle for the universe: ext.emit collects where bubbles start (it draws them and lets them rise to the surface) ---- */
const center=new THREE.Object3D();scene.add(center);
const st=[A,B].map((h,i)=>({h,head:i?Math.PI:0}));
const PET={p:0,v:0,on:0,t0:-9};const ext={emit:[],pet:0,glowK:1,hold:false,play:0},PL={p:0,v:0,bub:0};let hk=0;   /* hold: on show — they stop circling (slowly) */   /* glowK: the courtship's glow (the universe, on white, turns it off: it would tint them whole) */
const ease=x=>x<=0?0:x>=1?1:.5-.5*Math.cos(Math.PI*x);
const band=(x,a,b,c,d)=>ease((x-a)/(b-a))*(1-ease((x-c)/(d-c)));             /* 0 → 1 between a and b, back to 0 between c and d */
let lastT=0,orbit=0,lastBub=0;
const CY=20;
run({target:center,dist:4.2,height:.45,focusY:0,yaw:.5,follow:true,ext,update(t){
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 const c=(t+3)%CY;
 const close=band(c,6,9.5,13,16.5),touch=band(c,9.2,10.4,12.4,13.6),part=band(c,13,14.5,16.5,19);
 center.position.set(Math.sin(t*.06)*.5,Math.sin(t*.09)*.1+.12*touch,Math.sin(t*.045+1)*.35);
 hk+=((ext.hold?1:0)-hk)*(1-Math.exp(-dt*1.5));PL.v+=(8*((ext.play||0)-PL.p)-5.6*PL.v)*dt;PL.p+=PL.v*dt;const pl=Math.max(0,Math.min(1,PL.p));
 orbit+=dt*((.3*(1-close)+.05*close+.3*part)*(1-hk)+1.5*pp+2.6*pl);   /* stroked in its sheet: faster circles still */   /* noticed: they circle faster */                                 /* slow circling, nearly still when close, a wider turn as they part */
 const R=.52-.17*close+.05*Math.sin(t*.37)*(1-close);                       /* close: the snouts (≈.32 ahead of each body) just meet */
 st.forEach((s,i)=>{
  const sd=i?1:-1,dir=V(Math.cos(orbit),0,Math.sin(orbit));
  const pos=center.position.clone().addScaledVector(dir,sd*R);
  pos.y+=.06*Math.sin(t*.9-i*.7)*(1-touch);
  pos.y+=pl*.2*(.5-.5*Math.cos(t*2.4-i*1.3));                                      /* rising and falling as they go (only upwards from where they swim: never into the floor) */                                  /* together, one a beat behind */
  const to=dir.clone().multiplyScalar(-sd);const h=Math.atan2(-to.z,to.x);
  let dh=h-s.head;dh=Math.atan2(Math.sin(dh),Math.cos(dh));s.head+=dh*(1-Math.exp(-dt*3));
  s.h.g.position.copy(pos).add(V(0,-.45,0));
  s.h.g.rotation.set(Math.sin(t*.6+i)*.04,s.head,Math.sin(t*.9+i)*.05-.12*touch);   /* leaning in towards each other */
  const glow=(.18+.22*(.5+.5*Math.sin(t*1.1+i*.8))*(1-touch)+.55*touch)*ext.glowK;
  s.h.update(t,glow,.55+.4*close,{curl:.32*touch+.1*close*Math.sin(t*1.3),nod:.1*touch,hold:touch})});
 /* a few small bubbles from their snouts while they touch, and now and then while they circle */
 if(pl>.3&&t-PL.bub>.22){PL.bub=t;st.forEach(s=>{s.h.g.updateMatrixWorld();ext.emit.push(s.h.g.localToWorld(V(.3+Math.random()*.05,1.0+Math.random()*.05,(Math.random()-.5)*.05)))})}   /* and blowing bubbles */
 if((touch>.6&&t-lastBub>.45)||(touch<.1&&Math.random()<dt*.05)){lastBub=t;const s=st[Math.random()<.5?0:1];s.h.g.updateMatrixWorld();
  const n=touch>.6?2:1;for(let k=0;k<n;k++)ext.emit.push(s.h.g.localToWorld(V(.3+Math.random()*.05,1.0+Math.random()*.05,(Math.random()-.5)*.05)))}
}});

});

ECO.register('gato',function(K){
/* ===== Felis collectibilis — the cat with a trading card in its mouth (Collectibol) · thermal look ===== */
const {tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,organic,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x03040b);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};

/* palette: blue and garnet — a deep blue body that heats up through gold to garnet */
const PAL={cold:[0x0a20e0,0x3a7aff,0xdce8ff],hot:[0xfff46a,0xffb21a,0xff4a3a,0xff1a8a]};
const CARD={cold:[0x9a8f78,0xfff2d6,0xffffff],hot:[0xfff46a,0xffb21a,0xff4a3a,0xff1a8a]};

/* ================= shapes: a round sitting cat, a big round head, sunken black eyes ================= */
const HC=[0,.98,.1],HR=.3,PV=[.76,.05];
const EYE=[-1,1].map(s=>{const d=nrm([s*.42,.26,.87]);return {d,p:[HC[0]+d[0]*HR*1.04,HC[1]+d[1]*HR*.94,HC[2]+d[2]*HR*.95]}});
const body=(x,y,z)=>{let d=ell(x,y,z,0,.4,-.02,.36,.4,.36);d=smin(d,ell(x,y,z,0,.46,.1,.3,.32,.29),.15);
 for(const s of [-1,1])d=smin(d,ell(x,y,z,s*.19,.2,-.06,.16,.18,.21),.12);                /* haunches */
 for(const s of [-1,1])d=smin(d,ell(x,y,z,s*.13,.06,.28,.09,.065,.12),.08);              /* front paws */
 return smax(d,.01-y,.06)};
const headF=(x,y,z)=>{let d=smin(ell(x,y,z,...HC,HR*1.05,HR*.92,HR*.95),ell(x,y,z,0,.92,.14,.33,.22,.26),.1);
 d=smin(d,ell(x,y,z,0,.9,.37,.11,.075,.06),.05);                                           /* muzzle */
 for(const e of EYE)d=smax(d,-sph(x,y,z,e.p[0]+e.d[0]*.03,e.p[1]+e.d[1]*.03,e.p[2]+e.d[2]*.03,.07),.045);   /* soft, shallow eye sockets */
 return d};
/* the tail: a chain of tapering segments that leaves the back low down and curls round to the front */
const TP=[[0,.2,-.26],[.14,.08,-.37],[.34,.05,-.33],[.47,.05,-.13],[.49,.055,.07],[.46,.06,.22],[.4,.07,.33]];   /* ends beside the paws, never on them */
const TR=[.07,.062,.055,.05,.045,.04,.032];
const TC=new THREE.CatmullRomCurve3(TP.map(p=>V(...p))),TS=[...Array(29)].map((_,i)=>{const u=i/28,p=TC.getPointAt(u);return [p.x,p.y,p.z,.07-.04*u]});
const tailF=(x,y,z)=>{let d=1e9;for(let i=0;i<TS.length-1;i++){const a=TS[i],b=TS[i+1];d=Math.min(d,cone(x,y,z,a[0],a[1],a[2],b[0],b[1],b[2],a[3],b[3]))}return d};
const tailU=(x,y,z)=>{let b=1e9,bi=0;for(let i=0;i<=60;i++){const f=i/60*(TP.length-1),k=Math.min(TP.length-2,Math.floor(f)),r=f-k;const q=[0,1,2].map(j=>TP[k][j]+(TP[k+1][j]-TP[k][j])*r);const dd=(q[0]-x)**2+(q[1]-y)**2+(q[2]-z)**2;if(dd<b){b=dd;bi=i}}return bi/60};
const main=(x,y,z)=>smin(smin(body(x,y,z),headF(x,y,z),.12),tailF(x,y,z),.06);
const geo=smoothMesh(surfaceNets(main,[-.5,-.01,-.46],[.56,1.32,.5],.009),10);
weigh(geo,'aHead',(x,y,z)=>sstep(.7,.86,y));
weigh(geo,'aTail',(x,y,z)=>sstep(-.01,.05,body(x,y,z)-tailF(x,y,z))*sstep(.25,1,tailU(x,y,z)));

/* the head tilts (very cat), turns and nods; the body breathes */
const U={uHX:{value:0},uHY:{value:0},uHZ:{value:0},uBr:{value:0},uFl:{value:0},uUp:{value:0}};
const DEFORM=`
 P+=Nn*uBr*(1.-aHead)*smoothstep(.1,.5,P.y);
 float tq=aTail*aTail;P.y+=(sin(uT*2.6)*.05+tq*.06)*tq*uFl;P.x+=(sin(uT*1.7)*.5+.5)*.03*tq;
 P.y+=uUp*tq*(.34+.04*sin(uT*1.5));P.x-=uUp*tq*tq*.07;P.z-=uUp*tq*tq*.04*sin(uT*1.1);   /* pleased: the tail end lifts into a hook, its tip swaying slowly */
 vec2 pv=vec2(${PV[0]},${PV[1]});
 P.xz=vec2(0.,pv.y)+rot2(P.xz-vec2(0.,pv.y),uHY*aHead);Nn.xz=rot2(Nn.xz,uHY*aHead);
 P.yz=pv+rot2(P.yz-pv,uHX*aHead);Nn.yz=rot2(Nn.yz,uHX*aHead);
 P.xy=vec2(0.,pv.x)+rot2(P.xy-vec2(0.,pv.x),uHZ*aHead);Nn.xy=rot2(Nn.xy,uHZ*aHead);`;
const T=thermalMat(PAL,{uniforms:U,attrs:'attribute float aHead;attribute float aTail;',deform:DEFORM,spots:12});
const share=m=>{m.uniforms.uS.value=T.spots;m.uniforms.uI.value=T.heat;return m};
const Mp=share(thermalMat(PAL,{spots:12}).m),Mc=share(thermalMat(CARD,{spots:12}).m);

const cat=new THREE.Group();scene.add(cat);
cat.add(tmesh(geo,T.m));

/* ---- the head group: eyes, ears and the card ---- */
const headPivot=new THREE.Group();headPivot.position.set(0,PV[0],PV[1]);cat.add(headPivot);
const L=v=>V(v[0],v[1]-PV[0],v[2]-PV[1]);
const eyes=EYE.map(e=>{const m=darkEye(.036);m.scale.set(1,1.15,.45);m.position.copy(L(e.p)).addScaledVector(V(...e.d),-.028);m.lookAt(m.position.clone().add(V(...e.d)));headPivot.add(m);return m});
/* ears: soft rounded triangles, each on its own pivot so they can twitch */
const ears=[-1,1].map(s=>{const base=[s*.15,1.17,.04],g=new THREE.Group();g.position.copy(L(base));headPivot.add(g);
 const f=(x,y,z)=>{const X=x*s;let d=cone(X,y,z/.5,0,0,0,.07,.2,-.02/.5,.125,.03)*.5;
  return smax(d,-ell(X,y,z,.035,.085,.045,.06,.09,.028),.02)};                                   /* the hollow of the ear */
 const eg=smoothMesh(surfaceNets(f,[-.2,-.12,-.12],[.2,.3,.12],.006),6);g.add(tmesh(eg,Mp));g.rotation.z=-s*.18;
 return {g,s}});
/* the card, held in the teeth: the 1945 membership card, printed on the front of a thin rounded card */
const cw=.17,ch=cw/1.545,cr=.016,cs=new THREE.Shape();
cs.moveTo(-cw+cr,-ch);cs.lineTo(cw-cr,-ch);cs.quadraticCurveTo(cw,-ch,cw,-ch+cr);cs.lineTo(cw,ch-cr);cs.quadraticCurveTo(cw,ch,cw-cr,ch);
cs.lineTo(-cw+cr,ch);cs.quadraticCurveTo(-cw,ch,-cw,ch-cr);cs.lineTo(-cw,-ch+cr);cs.quadraticCurveTo(-cw,-ch,-cw+cr,-ch);
const cardG=new THREE.ExtrudeGeometry(cs,{depth:.006,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:3,curveSegments:12});cardG.center();
const card=new THREE.Group();card.position.copy(L([.02,.775,.465]));card.rotation.set(-.15,.08,.12);headPivot.add(card);
card.add(tmesh(cardG,Mc));
const faceG=new THREE.ShapeGeometry(cs,16),fu=faceG.attributes.position,fuv=faceG.attributes.uv;
for(let i=0;i<fu.count;i++)fuv.setXY(i,(fu.getX(i)+cw)/(2*cw),(fu.getY(i)+ch)/(2*ch));
const tex=new THREE.TextureLoader().load('data:image/jpeg;base64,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');tex.encoding=THREE.sRGBEncoding;tex.anisotropy=8;
/* the printed face sits clearly on top of the card and is always drawn after it: no flicker where the two surfaces meet,
   however small the cat is drawn (its own pass after the translucent card, and a depth offset towards the viewer) */
const faceM=new THREE.MeshBasicMaterial({map:tex,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
const face=new THREE.Mesh(faceG,faceM);face.position.z=.0075;face.scale.setScalar(.985);face.renderOrder=3;card.add(face);
/* a few more cards lying at its feet, the same size as the one in its mouth (Collectibol: Barça 125, the 10, the 2009 card,
   the old 'Socio' card and the 1934 annual card). they lie on the ground, slightly fanned; the cat's own light shows them */
const CROMOS=[['data:image/jpeg;base64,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',1],['data:image/jpeg;base64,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',1],['data:image/jpeg;base64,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',0],['data:image/jpeg;base64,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',0],['data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBAUEBAYFBQUGBgYHCQ4JCQgICRINDQoOFRIWFhUSFBQXGiEcFxgfGRQUHScdHyIjJSUlFhwpLCgkKyEkJST/2wBDAQYGBgkICREJCREkGBQYJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCT/wAARCAEQAaQDASIAAhEBAxEB/8QAHAAAAAcBAQAAAAAAAAAAAAAAAQIDBAUGBwAI/8QAUxAAAQMDAwEGAwQGBQgGCQUBAQIDEQAEBQYSITEHEyJBUWEUcYEVMpGhFiNCscHRCCRSYoImMzRykqKy4RdTc8LS8BglJ0NUY2SD8TU3RISTo//EABsBAAEFAQEAAAAAAAAAAAAAAAEAAgMEBgUH/8QAOxEAAgECBAMDCAgHAQEAAAAAAAECAxEEEiExBUFRE3GRFBUiIzIzYfAGJEJScoGx4TRDU5KhwdFiY//aAAwDAQACEQMRAD8A2rb4FAeY6UhiCVYu1KkKSS2JC90/73i/HmnRSdqhHkaaYNCm8TapWAkpbAjbtj6SY/E1y7aF4imtYWtxqFOHYYW54igvboAUAZgeY46091Mm6RjWnrNl151u6ZWW2lhClJCxu6gzx5efqKi8ljXhrbG3jdqruEtqLryUeEGD1P4U81Re2ysfbEhLqRe2xgthcfrBCoJER6jkeQPSmUW7vN1LeLhTSi6fNf5HWRzLWMw6sncMOoED9UeFAkxFMtL6st9TB9CWFMOMwSkq3Ag+cx+VSOfecGHfet7NOQXAKGVJ3BRnrHnHWqvoZm9s1X6r3GvsXDy0q79xs+OTEBPtyeKjlKXaKK2JaVGm8LKpJekn1/0WnwfbmzcncbQnbuTP3/SN0e8x7TTtDjjy1oaSNqDtUtRjmOgHn1pLuSb5Nwly5gNltSS2UtiTIVz5zxTTJX17jLq3Frau3DVw6A89ulLAMDcU9Yjn6VYat7RRhFydkGvnn7drdvAcSoBQA469flRcftu0X6HHEvo+JcbWlStwAgSnlIgQenPXqalXcS24l25U98OhhmXJTu75XPJJ8/Ko3HsqQxc253pBuFkbtx446bvL5celOnDKMUkxVy8bx2MQ5cK7sFQZZ8ydxhA/dQXyQ1j3wTCUsqlRUBEJ9wR+RpPPKuHrJDDVh8Q4txO1aTAYI6L9ePSnd6k/AvIBO8tqG5JI5jrxyPpzTJa6EmW0VLqNGHO5xTb4hYQwFggiFQmfIR+Aqt6V1ld6jya7Vyyt2mkoKitDhkH5HrVnS26nFJShCX3e4A2rUYWrb5k88+p5qpaf09khqNvIv41nGMMNlJbbPDhiOkn/AMiqtRyU1Yv4WFJ0ajnvy1/0WjJW+9dmUhXguEqMAniD6EevnI9qZ6izjencYbp1rvVFWxCJjcr508ynK7CdvF2iJCTHCum4iD7iT7daj9bYO5zWJQi0CVPsuBwJUYChEEVJUuotx3K+FjCVaKqbcztLZl7P49d0/bssEL2pDbm6RHn6GntklIyOQjYVbmgQCg/seceIf4vpxULofCX2Ibu3L9pLCrhYUlpEHaBP86nLGDlMgN8wWjG6dso9IEfiZ9ulCk2467jsZGEa0lT2IHWGezmDcS9ZW9ou0ISkqd5VvM8QDVhxjr9xjbZ26QlDzjSVuJAgAkc8VDaswl/mrzHIYShVo05vdJUAeo8vlVlKQBxz7U2Ced32H1nT7GCilm5/uQ+lg3+j1kWtiWygkbQiI3HpsJT+Bqot9oWSVqUWPwLfcF/ui2UneBMTPr51b9MK73BWiipCwUkyhaVg+I9ClKQfwFVE6Dyyc2XA6x8N3/ffEE/rImY9aFfNdZSXhyoNT7a22ly6ZkluwKkLKVd62AQpSZ8Y4lIJj6R6wOaWv7+1xLJvrxWy1aP6xQSVbQeJge8U3zAX8Ee7SpR75swlJUY3ieAQenv9D0pTKW7t3j7m3ZSypxxBSlLwlBPv7VLdpXRRgouSUtjnczjsheW9ja3LVwFoLyg0dwCfKY6CofUj/wBk5Bm5tGG/iEWdytB2JPTZ6ncP8II45jikdHaPewV3cXt0613riO7S2z91KZn+FPNQNquczZ2rcKdesrtKEqUEpJ8HXifwP40YSlJNvQlrQpU6qjB5loR95ldVL01bZCzYQSG1PXDwCRKZ42pPtyak8JmF5zTfxbo2uqbWlWyRyAeRHI+lSWKTcMYpNhesd84pspX3EEQeCDyPWo7D4lWBwf2ctDhUGnFbi3wfbgzPI48/Wh2ck009B1StTlTccqUk9LdNSM1HmsliLKwTY25IWlO95wFQBgeHnmT780pkdQX9rqHHWQt+7tHlhBWUg96Ykx6ATT7MYe4zGEt2bVSG3RsX+slIA28+pn2NJ5TA3V7kMO+0tkJs1S5uPJ6dPwqGcZJu3wLFGdBwipJXtK/+iRyW6bDaFE/FomElUCD1giB7mR7URi7vrp94G1uGCyo7UbQd6PJU/Q8UplhC8elSQQbxEcJ44V6n93NO7U7b24fTa3LigEtBSACkACSOSPM1bjDNY5mdJMgre/z9vmm2bxpLmPf3AOd13amz5D3qTQlSMpevJZUtXw7ZEJI3kbuJJ2/gB7k0+vnjcMoaVaXKJcQdy0iBCp9famzACM3dQlMlhqT4ZIlXB53fjx6edDs8rauOnVU7O1irYrO5y/ezLVwtu3etmt7aHECGjPPTrxS2hdRZDL3F1b3ziX0tJStDgASeTEcdad/o7kLe+zF1b3jLDl8mGVhJJRzPIo2ltKu4e9fv7y5Q6+8NsNJhPWZ8qqRjPMjrVZ4d0p2tfS3+Lkdl8llMdgFu4xACfiXy88FNnux3h6beOfx9eab57U99Z4DHoZuFJvn2g666IkD/AJ1YHMec3p67s0uJbW684kKUd4EOH2Hp9Peml5oS2vsUywpxIvWmktB/xbYB/szTqsJuTykeErYdQh2q2fzcd3t2X9HruirvCu1CiQEmSQJMK8J+tQ17mMyxrGxsSstWDi0hsJiHUR1Pp51YHLNOG0yu1S7tDLBT3gWpHPmZAJH0BpvkNOqvs1jsmm4QhNoBKCkkq8+DT5xk4K25Bh6lKNWebZp2/wBFSTlsqxqxKb29vmbM3JCEc7VDdER5irlm3VNXmLI3QbhUwtaQB3auu0QR/rcfWo1WjLi5yyLu8y7t1btul1DSkmQZmOsAfKpXPtC5dxzRQpSF3BSspQowChXWDAHzkUMPGSbzDuIVaU8jp20Wth3pt1F/j1XCww6tTipUkAjy4mhulMIyzFs2Q28WVuqbSI3pkAH6U0axKrBbD1gltPcyA2AEjaeCOOPyotpi31ZdeZvnpuFMhlDSR4Wk+Y/GrEnokijCzbctCLeN8zktQKxrNu5dlLGzcW0kSk8qIO4wORuj2qBxdzl8rpS9ddzLrFxaXClF4Kk7Qn7s/OrnaEKzuTQVJJ7pk7UqSSJB5IiR9SfaKhrfRS7XBX2JTfpm6d7zvA3ASOJETz0qvXhJyuuhfwVanGnadr3XLlzGGIubwaFyN/kLx13c06tC3HCClITH3oMc+x+VI60vcraY7HO2r5ZtFIb3LSuFKWRPPSRFWS8sfszSdxZoV3hZs1okBQ3EJPMJ8X4c+lEyeARqTA2Vup8s7UtuTtJ/Z6c8+fnz60pU32OXmCliKaxbqSSy3KLqrNZNrUK0N5FxAa2FtDaiEpEDqPWrz8QXNQYltT0l2yeWdqwAsjZztjnr1kfI0yyWgbXJZA3art9sOBIdQlI8cCOvlT163FtqfDsNylpNo+kDevoNkcAbSfmZ9KFCEk5Nj8fXo1KdNU91voQV8rJNa7sW7m63NOEllttRCQmDAI9armNvMja6nt3HH7n4tV0UPJXMbSYiP/PlWlXunGLvN2mWW84ly1EJQANqvnTWz0bj7PKKyRW8+8VFae8IIST++opUZt6dS1Sx1CMLSWuW23PUm1qCVQTXUC4UqSa6uitjPPcWU8ruHC2jvFhJ2pkDcY6c1X7TI5uxtG7dOlrlYZQUp2XVujfCZECYHPH51Ym0pSOgmj/eHJ+XFNi9NR7RCOZnKqbWn9GL9W6UjbcM9OIP3vOT/s+4qNy32vlWUsK0/ds7XmllYdYUCG3hESroQN3qB05q2/cBO3oJgU2Wt1exQ2gT0nr86cpW5ASGFnkci000wrT96Bu2lZfZO2VET97pEK+R9af4x569ebL7C7Zxod4plagpSCZABIkE+cg+dJP368bi7i8uGHrhTCVLLbKdy1geSR5n0pnj9UY3J5l/H2zd4i9YaSp7fbqSGgeQlaugVz92ZpR11sJ6Dm8u7s378Yy8fabUUIKHW0oVCdwMEz96U8+ftzTN+9yqnXls4u5WEg7W++aAMJBjk9SSR9KmkJCehmeefM01euEIudrbBccSNyo8hQz3YVEYu5rUl/dOMX2HW40EK2LFyjbPABA8pBPX096NjkXln3qPsxwJceU5u7xsRKgOeeeBu/LrT9N2pT6G4AStJUD507SmRzRlK4FGwyN5ewn/ANVr/ZB/Xo4kkE/QAH6+1Iu3WQfa7pWGcCXU7VxcoBTKTPT0IA4/tT5U6vr4Y4NLLLj3eObDs6pEElRHUwAeBzRMZl2soXi2w6hCAhbbi0kB1ChIUAeR0IgjyoW0vYXwGzd1kGWG2hh3TsQBPxKOSET5/wB7wz9elC7e5ZAUW8Gt3wqIAu2xJABA56SSR7bfepWU9eZFATPAke9DQOpD3a8ncqaUMQtPw7veAfENHvIIA6gxIUo8QRtjzpc3eQKiPss7QeouUcjdEx/q+L8utScqmTyKKvgGIk0HYSIn4rIKUn/1QRJTP9ZR4QSQT9AAfeY8qIw7kkrW6cO4lTuzclV6lQR4TMDyggAx13T5VLbuOnI60ZJBoKw53Ib47LgEjByQJA+MRydkxMf2vD+fShN/l0lRGDkDdE3iBugAjy8yVD22+9TKkCOD0pNSRE8TQ0BYhrNeRsLRFq3jH3w1uCVu3iFLX4xBKvUgk+22PMUsq+yiVR9iKIkSo3TcRvIn/ZhX1jrUklEEmKEdeUwKSYiAvvtPJ2qWnMHtBW04d1w0sAhRURB9Nqef70jpToXWVWmVYRQkDwm7bnlBJ/BUJ+s9KkMk6u1x11cN8KaZW4n5hJIqpquLpmxZuLrP3LQW2lSluKbQJInqR71BicTGgk5K9x9Om57Mm1XeVQhRTg1KIBIHxbYk7QQPqSU/SehprdIv3cjbZMYR5T1m2822BetpSoLKOojzgx6R71CKzdspPh1f58xcM8Ul9ttpT3h1eNoMT8QzH7qqPikF9h+BJ5O3zLUMjlmHlKZwoUJKdxukCRuABj5Sr6R1pO5vsndoW29h5S4koP8AWWyAkqIMp8/DCo85jrVXXnWikEavbSP+2Yrvt+3SI/TJo+qg8xQ87RatlfgHyV3vctNpdZJFuy39ihCUpQgxdNgJ4IPAHlA6f2vajpvMqBP2IASAebxB52kkdP7UJ+s1UBqa0RM64Z49X2P5VydSWxJKdbtmen9YYj91LzpD7j8A+Tvqi1XzuVue4V9lgdy4HgBdt+IhPCTKTAJJEj0nzoy3c3vdUxZ93uJUJvREiAONvnz+HvVWGoraCtWtGSAenxDFAdT2LnH6aNAnzS+z/KiuLRT0g/Aa8M3zRaxeakLx7+ysnWUnw7bgJUTuiSY/s+KPXigQrLC8XcnH24U4lDZSboQlIUZIhEkxBiY8uKqLmpLEyBrmD7XDJ/KKJ+kNlJH6cEx/89o/wovisX9h+DEsM1zRdzc5hSkA460AJEn4rpwZP3fIwPr7Uom5yykibG1kdZuuJ2z/AGem7j5c+1UhWo7JpIUrWsBR4Knm4/dRTqnGIEHXTY4/69r8elDzkvuPwYewfVFytxkrRhTTNkyuVLWO9vCrk8xO3pJI9gBS4ucvK4sbMxO3+tETyI/Z4kT+HvVIRqjGlQ/y5bWOv+kNfyo6tV4wKP8AluhPsLho/wAKK4mvuPwF5O+qLddfat004w5YWvdODaSi9UhUb44ITI8PPz496L8VnwranGY/aNoBVeK9SD+x6QfmSKqS9UYyCVa3QD73LQH7qROqcYVAfpugTxAuWv5UnxSK+w/ASw76ot6b3UwgHEYwfdmL5RA4M/sesD6+1Jvoz94tlx7D4grYV3jZN6s7Fd2efuf2iU/Ln2qoq1HiZBVrhM+943Q/pPilETrkQfIXjX8qb51X9N+DF5M+qLx3+fCOLDGboVA+KXEwNv7HmdwPoAKFbudKlbbPGEQYm5XzyInw+m76gVSP0twzain9OkBQEkG9aPH4V36XYVYEa2bI9r5v+VLzov6b8GLyf/0i2tsagbvnbptjHnvUoQpC7pwpSErPKRt4O0z8+OnNLJd1FKd9ph4hO4B92QZO6PD6bY+tUherMGVSdcj0j45H8qOdWYYJn9NkbR/9aj+VHzp/85eDF5P/AOkXC4Zzd9Zrt7m1xBS6gNuJS+6JBSd0HbPWI9p6GgQNSMW6W2rTCjYkJSFPukABHmds/e/L3qluaq0/wpzWyR5Am9R/Kga1Rhbt1Nvba4Up1w7UpbvUFRPoOKHnR86bt3P/AILybpJF2KtT8hDGGJlUAuO9IEeXrun6UwuUZpzPMuf+o/jmWHSy18Q8D3SlpG5SI56RPkaQ04u8ttQOWTmTvLpkW4ci5XuO6YkGKfuQNdIXIkYxQgbJP60f4o/Kr+FxMa0M8VoQzpuLsxRxWq9yAhOCM9dy3QT4/L/D+ftTVbuskltE6aCztkFx4HqZj142x7zULrTHKVl0Pt3i3L25WhFtboMFsDqflULnO9Tlr65efWbq2um0IIMcRzA+lNnicraynUo8L7WKkp7roXlv9LQgd8MBvjnYXorqmkfrGm1k8qSCfwrquRd1exxZKzsOGWyDuPPzpbYZmKKgRE0stQCfWKjitCRsJIT1HNEJZV1UmfnRVJCkEKHB4Ipu1jbdAgNJ48zSENs7cJOByTrSlnZbuCWnNipg9Ffsn38utVvTzNpY5HHWmNN6xb2xfYdZU+koW73aVFRA5cHPCyZn1qw5K0DWFyLS2E3DbjThLXICwU/d45/CoHC4zCWeoLF/F47TzbS2ClC7BID6FbfESUmC2eByJmKfFrK0NktUXKSUyY+lJrt0h9LwWpBHB2/tD3pwNoiivtOuoHcvhog8+EGajQ5iCLNHxPfha5IPhPSnQCugERTMW1yLppff7gkncAmOIqQTBMTNOsC5WtcWTd9jLdt21eu1JuUqQyzd/ClR2qmXPIRPE89KR0KjHxerxdre2tqsNFCbt4qUuAZUEqJKRPHPWJAqQ1obIYlpN58AlK7ltCHL4Sw0szClCQDHMAnrFNdFrs2xeM2tzh7soKCp/GJCUKBmApIJAUOeh5EVYXuyF+2WIyn9ia6QOR19KVUdyZHSkO7Cju3dPL1qu0TIAqUDE8muI3kTRwN6jIopkGJ600ImuVHjgCuQQnmDRiRHQ+lCAT5xQHHGSOnUUUoPQjilFJVHlx6GkVEkx5UmBBunSj7JHNFCgExNAVedFAY3y5CcVeyeBbuTH+oayXtTcbToSzWsBaYa6j+4K1bKqnGXoAk9w4I9fCayLtWUk9n9iogwe58+ngqtUf1qgviFr1NTuJy37AtJXDDbveZUFaUq4uBwSJ48NHV/R80kUrSp7KQesvp/8NaLjXAcfakjjuUf8IpPOd8vD3abWO/W2UoBMcnjr9a6bxVVfaIYYenJpW3MwX/Rr0iSSm9zISTMB1v/AMFJq/o2aPS3Px+YR5cvt/8AgqT0Rk38fqF3GXSlAOS1ClE7Vjp/EVe80y0/irpLjaXAltSgFCRIHBqFY6rKN0y5iOGQoVVTlre2ply/6N+kCkbchlkwOYcaP/doW/6OejF8i/yy4Pk+2f3IpZSHdHamQ4qVWzoBgmQtpQ5H0P7qv+mrK0t2rp20Q0EOXCyFN+aeI+nNRw4hWm7XJMTwunRipp3T2M5H9HfR29Y+0cpx5d+3Kf8Adorv9HfSQjbmco0T/adaII/2atHaNgEuWyMpbISlTRh7aIJSeivx/fTnSrjGpGbJ1+1bKrBBSsqQAFL/AGY9RHPzpeX11PJcXm2j2Crp6c/gVVH9GzTgEnK5XnzHd9P9mu/9HLSe8pRkssFccFxsn/hrWyQhsg9PUVlmqDc2uRt8u06YuHC4lQP3dquAfoBT6uPrQV7keD4bTxMnHYF/+jzpx+1aaGSyrfdSNwLZ3fPw0gP6PWk2h+tymTSSP2nG08+3hrVLC9byNixdNcoeQF/Kao/aiopXYKHBhY5Hyp1TG1YwzXG4Xh8K1bsnoQSP6OumFJSW8rklokkkFsz9Qnil2f6O+mErKlX2TWmICZQI+ZCea0LAtts4i1ShARuaSo7RAJIEmnqn22iO8WhE8DeoCfxoxxdVq7kV54aCk4pGYL/o8aWUo773KSfRaBH+7TYf0f8ARirgMjKZAujqgPt7uOvG2tZLidu4qSUxMp5kVneFeW5r95wo2lwuKg+hHH1iKZUxtWFtdyxhsBCrGcnplVyNP9HTSQJ7y9yikxx+tQNv+7RGP6P2hrqUMX+Qd29dtyhRHz8NXbW6bpzBOptAtR3DvAjklHn/AAqsXmU+EvNPvWSglxLCEObU9fFBSfzqOpxCrF2uTYfhcKsMy31/wNXf6OmikgqVc5VH943CfD+KaFP9H7Qje2bjI88bjdp5/wB2tDzdictjHrOdodgEgcgAgmPeKplnisXpfPWpyKbkh6Ph1OBO1CpiVAdPL1p08dXi0k9BlDh9GrBt7rlYZf8Ao6aPhf6/Lcnj9enw/wC7z9aD/oB0C0sIcdvtxgEKvQCT+HFaooKI5FZi880rVRzDgSpLtyG7VBE94ZCSr5D99Oq46tC3pDcLw+nWzcrIBf8AR20TPCcoI4H9bP8AKs17TNAYXQep9NsYVFyRduBTnfO7zIcSBHSOtekgFKkc8VhvbySNZ6RHMhXIjy71NWqNepPNGTurP9Dn1KUYuLiuaNFxQA1kUkjxWZMf4qkV7RrdKCZP2YTtC0/9aBMRu+sx7edRuMSP01C/MWZH+/TvI2oyOqn7M3d3bpdxe0qt31NqT+t6pgQD7zNcHhH8P8/A6GJfpjm/0hi8peKvLlD5eVAJS6R0EUe40liLi9Teu2ylOpj9owojoSPM8VA39ng2r56ye1Dmm33AptQF6uEFYSOCBAI2iPST605ubDF2V83bXOazKX31FSWxeL6qWFeXQSIHsSOlXMtInVTFJJK+2ncWh2N30866oP8ARm0bkfH5cyVK8V6sxJJj5c8egrqtxWhzZPUtCVbo6UZ1MCKSB9BRiT1Jj1qG5KDHhFFUSBEmjGIAmikhP3qQhG83ptHlJeS0Q2opWoSEmOCfl1qjaXWhvMWrlrncLcLvitVxb2+I+FuHdqT4lGdwAMfeAB8utXjIbFY66C3S2nuV7nEiSgbTzHqKpmnbG9tNQsXV6NQMfFeFDt+5buIu9rcAKDYCkEDkAkjg+dS016LGT3RexJ68GKMDt5AmhEHrQcA/Koh4baOSaOhQCeRRR04riCRABogK9r3It4/CNvLUygKu2mw67Zqug0VEgKDSeVH296baEy6M43cXhtGbR4oaS4w3bLaKY3QSVJTunk8CAOJqX1C1dKxa/hG7pxQUkrRaOBD6m/2g2o8BfpyPmKj9Gpu0IuVG2zVrYnaGWcw93j4VzuIJKiEdIBJ5BjirCa7Mia9NFlJASQJikDuUr28ppVS4EjikkuE+n1qBslSFACgST7US5tmLju1OAktq3JIkQaTuQVd2Vc8+RigC3QgBKDtnrumgGwulIUqZkUO0IJIHU/hQbgfLijFRUZ4ilYVwNpX1ke9FUkeZmKMSEiSaTKhMjzoMSA46DpRZEjoB5UMgc80AHnPHlTRw3yDc2F3tAJLK+P8ACaxntbBV2eWUqKdvdHjzOzpW0XqJsrn/ALFf/CaxjtXH/s5s4A+9bjnpG2Kp1f4vD/iHP3VTuNlx5AsLYdIaQP8AdFdlJdtO5FkLtt0hLiCsJAT5nnrXlFjtW1swkNjUuQLaRAEp49vu08R2qa1cVC9Q5BEjgBYgflWg811HzRz44+EWnY2fMaNyZzxu8PZNssNqSpv9akSR5gTwJ8quV8u+ewrm2yHxbrZQWS6AASIJ3dIrzUjtV1gE+HUuQPHU7ePyol12p63KBs1NdqnyG2f+GmLg043s9y3V42quXPH2fnXU3nUODutQYVjdahjIWxASjvArcOAefzqS0jYXWLw4tbtO11DiupmR5EVgWN1JrzIWiLr9LsgneTCQtPAn5VMW+V1ykndqq+Xu5AU6P/DXPdCnCbvNXWnzodJSxVagoKm8u6+bm3ajtrrIYh+ztWUuLfTtKlOBIT789ajdE4jIYJt+3vGWwlw70uocCoPTbFZKu+1u5A/Sq+EHqHf+VNn7zXKSFfpZkZ8/1sRSdKlmzua+fyDGni1SdFUnZ/PU37LrvTZOIsG21vrBSCte0Ikfe96rGY0y7kMExaM460t75KhKw6PIQTMcz6Vkpy+vGkQ1qy9MxG52SPlIquZLtM15YXRt1aovVKHRSdv/AIalhhI4htRmmV3Wr4JKUoW1+eZ6R0faZPD4/wCAyDTO1sktuNu7uD5ER+dNNaYHIagethaIaCGgfGtyJJ9q82HtU1twn9KMmqfMOAT+VSrHahq9Voyk5+/3NnxEr6g+pjmrPmibjkb0KseL5a3bpa/PxPQi7bOKt7CxTa27TDJb75YfBKgkjpwOOKmshi7HKlHxlu2/3c7d08TXl09putJI/SPI+Y++I/dRG+0zWASgfpJklyeQpc7fypy4TNLVojlxNSacVbu+J6sZZatGEW9u2lDTYhKR0FVJjAZVGql5tbVsEOE7mu+lQBETMc1mVnmdbOBlxWpcgUlE8uCOR58U3uMnrlaylWrcied0JWkD91UalKk7JzWh0qEMVBScabeZG6ZWxdv8c+xbXBYeWPAuSI/D1qAs9LXjtzjnckskWKTwXd5cVukGY4H51kK8hrvgDV+TB/7Qfyooy+vikA6vyKY/vp5/Ko5UqMndzX+SWlTxtOLjGmze89iXsxi3bRl/uXFkEKkgcHoY8jUU7pN7JPY0X2xtixQElPe94p3kHrAgcVjSM3rhKJXrLJr/AMaQfpxVZve0vWrbzjI1TlZbWRuDgH8KtUcDHEN5JJlOri6+Ciozi1e9j1jfW5vbdTIfUylX3ij7xHmAfKfWqtnNJXV9fWD1m6hDFlEIccgkAyNpA46edecB2qa4T01ZlBHQb0z+6uPafrx0z+lGU4EyHQI/KrU+Dzlu0UqHF+xd4nrhCylIJ4+s1ifbujvNZaRISZUuArnydTWYHtS1uBKtU5Qn0DoH/dpG21Bl9RajxT2WyN1erTctpQq4XuKRvHT0qSOAnRUpN8n+hWeJjUlFJc0emMWkDVZXx/osT/jNP0tka1ccg7TjQmfFE94f8P8AGmWNI/SY8CfhuT/iNOX1MW+rTdPLKEGyQ0D3ZgkucDcD+UfWsvwd+ofz0Ovil6ZTdYLxv6QOMMNvoX3oVcunxSfRI9KltUWdszqTD3DKdq7hxKnFEnxQQAT9KsDmawDpS4pxhRXtIKmDJkEjqn0SfwrnNRYB3Y4u4acKBuQosKMDZvkeHjw8/wDOrXk7d/iXvOSWRJPRNb9STdkLgbfqa6mzGUsr4KXbulwIOxRCVCDAMcj0Irqvxi7HDluTAUDwKAmJ86TSnxSOnzo/Q1BcnsCFQRPNEdVBo5IHI5pN1BVyBNK4giU96CkpCwrgpiQR6VF4zR+KxF8b60ZuC7BDYeuXHEMA9Q2lRIQPlQ6gxdxlMaq1t1ISoqCilxxxtLgH7JU2QoDz49Kc41YxFljsfkL0vXTn6hC9qj3qwCTJ5jgdSfL1p0b20YJb6kgkEcn/APFcqRyDRVkkwPyoRIMR+NMCGQ4RIijb1GIPFJL4jbJPTigCwCOIPvRuKxE5/VjGn7u2Yetnn++AUpbbjY7tJUEg7VKBXyRwkE1OyY6edRmcucXYsMZDJWgf7l5CWlJt+9W2tZCQUgAkdeoppjM0xl87fsWmUS81bNoS5afDqSphwkmSs9ZH7PlFPeq0Q1b6k6VSPlSe2hmOCa6dxgGox4JMIiQfmKIq5AEfkkUDiULG1YmuLZJ8KogURB0feMqo5nyHWiKA2+9AInqYFIAcJ4nnikysJ96HfHEmk+9M8gQPOaQgxhQ44oGkkg89KELCoFKpTwI6ULBG90QbV4ExLaunyNY32qgr7OGOSdncEE+XHWtmuU/1d0RzsV+41i/ayI7OmZ3CVMDjny8/aqVZPyvD/i/4O/k1O4wTvHJlSpp4i4W8lKVIG4T4h1NNEtEpPiTx0FOLMbnOg6etegIzDYdtXmkCOnJoy0bUlRUFHjp5VyUSqDA449qOpLRaKUq3qJ9OOnlTnsKKuzQdPQnFsuJkhckqPrPSpptSVTuMEdPaoDSpUrCWw3KlO4eLy5qaBKATxB6815/i5Wrz72eucPX1Wmvgv0HW4gSkhQV1pJxRAiPw4ogWSpMngVoVja95a4u3s7DGOPO2xdUu4bnoYqFPMOxFdUEm1e5nLgVv6FIPQnmazPUid2Vc5E16YvbK5xthc3V1iMK4Gkbkhts8n+VUZ27xFytbj2ksAoqPiV3BJJ/Gr+BxMcNNymcTiNKpxKko0Vs+pha2TtiDPSYp3inA2+N890rhQA5j1r0Ji9J4nO474my0lp/vA6UrDrZAPAgjmnLfZ5ibVYXfaR062yOimQpSp/GutLjlGMc7i7GYfBqsZOLkr9LnnhduRdeEkpJ4HrRQytLgCgoSrit8xmM09f3aWV6Ww42hRCg0eCPrTjH4jT16+sK0phQNhVuS2ZkfWl59ou6syXzHiIPWxWbFJbs2RtST3SeZ68UkvcFcjkeZHSrrjr60uXXbdeFxqEstkp2o9BwKDB3ljmrssOYXHN7UyClBJ61l6taDb1NpDEypw1hsuqKTvIMcevNET4uYT6gE+VTGp7Nm3zd02y2httLkBKOAOPIVDuJhJVG76efqKanZ2OjTmpxUlzGbwhCieVQQJ4IrLshuN4+qABvgkGtRukksEgKMAmay66b7zIPeIIlZ5VwK0vAvakY/6WrSn+YzcHMDoKUQpad3dbgkiFehoQgBRCuf40KQUJUEqIChBAPX51pUYi4TuyVckSak8A1tzGPUZMXLf18QpmgAhCinp7xUhhUA52wWlYj4lueeviFQ4leql3Mlw79ZHvPUOM41MeJm2/7xp6htJ1k65sTvGPSndtTIHeHiZ3flFNcYP8pwR1Nv0/xU9BSdYugqTu+AT4dyZA7w8x1/hXn/AAheofz0NRivbGGQ1v8AZ2XcsjYly3aWlpx7vIgn2ihc1TepzrFqzbtqs33CygrSQokHlQ/u0w1NbZ2/zKPhcZ3trbLCkgwEumOST5+lR2XtdTJvDlDjbpk2yChtu0UhxQQB1TJEzz71bU6l2kdDscNaLlZXXXmXi9vnbd1KDa7/AAzKXAB1PrXVnrnbKfCGNG6huYSAtamSkhXmOEn/AMmuroxbscJ09TUUOCj9R6miNNQPcUtEeXWqqJhMK5gijKVB9TXDn0BoyQfOJpCELqfhnVBSm/ArxJ5KeOo96pmAyWbfvcc/fXOUtbFw9w1bOsha7lW0kOPL2wgGDCUn0k+VXkzPEUWQfunmnRdkNaucFlKgfzoS6T5DmklKJUeD86H7qaYmOsCqQeKEoMjzNAnxR19qVgxzREMstjVZXHO2Qun7UOwFOsK2rCZ5APlI4n3php/Tb2EuV7LsixDZbasktpShJ3T3kgDxHoZma7UGrGNO3lrbO2rj/fwVKQ82koSVBIISogrMnomTU6uRUl5KNuTGWTYHMiAB86EiJ8yaKnk8mjHnqQKjHiTjatoPHWu2rIgFNC+4W0HbBV7nimq7l5BJAbMCSB1pCH48Q5RTdZ2mPF9KTTcOqMT15oQ6qYn/AJ0mIURuV+yTQhHUGubeKk8EUbvd/AABo2BcTACTHn604QTs96J3ImSZ9q7z44AoLQIW4EW7k8eFXI8uKxntU2udnTSZmFsEEjz8jWy3ZBaUP7p4HyrG+0lf+QTAIgktbgfKqlX+Lw/4hz9zU7jBHCpyNxTKRAgfy60tZoUHwSAQDRnEhpZ9+keVCzypvzIPU1vkZZsVuEtube6KpjxAgiPahSDs5SABxJ9a5aIdJ5SekDrRloQFcBzaRySZJNOlsPhuXbTAWnBW5ECFrEHz5qcSNiDuSSogQAelMtFWzdzh7NDiwyha1DeqSBz1q3XWmsXYvm2udTYll4AKKFqIIB6cVgMZCUq87Lmz1PB4qlRw1JVHbRFeaTuEBJ6+flWk2V7YYS2w91eXXd/1RSUp2lRVJnyqqJw+FSJVq3Enz4UeKcalucc/Z421sMhb3ptmChamjImeKgUZQTk0NxFWlipRpRl1v4Fh1DrHD32Furdm4c71xMJlsjmazoQQSiBPrQhJJEiT++jIQlSxKYI4HlTZVHJ3ZcwuEhh4uMC6aN1HjcRjXWLq47twulW0JJ4gelTjup8blR8Pa3HeOQVbdpHEe9Ze4Ex0M1LaTG3LJ5H3FT+FQ4mrLsXHkUq/DqeZ17u+450u7GYcaURBSvb7GnOFKvi1p8XLbgP0qvWufssNlXHnipyN4CWhJk0zyuWyardhxu2vbJb6iCjulJ3z5Axz5dKmoYadS/LREeLxNOm2t7pFnwDiXLq8hQJ7hc8zSuh+Mg6qSfCI/EVQGb29xr57tx1h9rwqQoEKAPUEVZNG6tsMdkFjJEW5VCe8HKU8zJ9BQxWAnBOUdb2IVjYVKc09Gx5rAD9I7yCRuX5fIVDK8IE7vkBVk1hjrld+5lG0B6wfIUh5ohSYjzjp8+lVswoQCI9qbLSTOzhJqVKNnyGz43NOnavoeT8qye9KkXrscjcTWuvNJW0skFYAMSYExWS5JuMg/A2+LgTxWi4A/SkZb6WaqH5jXqoevpXdCen1opHoTXeJST8q1KMO0KJ3Dn9noTTzEHbmLFO9SQbhvkGOdwpghW1XnCuo8jT/AAqgvM49Cp/0lrn/ABioq/u5dzJKHvI956osONTI9fhz/wAVKXPxKtWPC0fabe+Bb/zsrTt70z4RHMTBn6UnYydUIA6fDn/ip6NydXLhUg2A48fXvPlt/OfpXn3Cfcs1GJ9sKGtRhxO2/wAUraQVj4ZYMbiYndx4YHzk0mEamJSpV5iS0Y6MLCvOfP12/gagtS5rN2rpubW5NvZI27TtH65wnxJ9Z6/hSeQzmVtcvYAX6kpuA2tVupva2hKvKT1PWrbxKV1Ysw4bOSUlJaosrT2YQ2lN6/YLdAAltKkg8c8E+s/lXU9uknvBtmI9RXVdi3Y5Mkrkkg8x5UsFAetIoHrS3BgCoUTMIQCeKMkfWuiOaFH978qNhHEGek1xbHmPrRyJI5gUaYPUUbAuIqZBiPKiKRtTEUqVkGKKVpPU02yDcIj7gHQg9KN0iDRSPMT9K4Aq8qARK7bt3FtOPWjT7jKtzalNhRbPqknoflRWlPOrWpSCEmNoPlS5lNckyJ6fOjcVgCgefWiOulKgkNqPv5UqSmZkUDiklMgj60BDRxi4fjhQAMyDFcjHuT4jH+KaUfVut1NoXCjyCD0NFQpawQHnCfZIiloIXDCgD4kT8q42oP3lH6cUZpwBCUEcgR86EAGD1ijYRzbYiIECihIHiIgilUlUkCPWh68gR6+9OsNYKVSketJO8GPWuTKeZkdPlQSpSoPHHHvQYkNrlYDK1HySTH0rDtbZNOR0z8I2VK7tLSjI9DzW6PNjarj1rGte4+3tdGpyCRsd2IbKo4UDxzVZyjHE0sy1voSPWlPuMZukBqZ+VIIcKlpSDCfT3pW4eDpjn0HHWuFi+bdF3EW6ne537hIWBMETMR59K3MdtTLPcFZKHAYAjzP8qUCkEJHM9SroCflQKUEkIgq8iTRkLCdqdoMHoOtOewYPU0TSqSnCMT94qWevvUjmMIc7bJft0TkrVMR/8SyP2R/eT1HqJHpTLSxDmDYVG2FKEfWp9d6jTWPTl1wbtyUWTZ/tdC4R6D99YirnWJlk6s9IapvAQz9FbvsUAkMpCt4SmY5PX2q3dmmNtc5mX7O6C0o7krGw7TII/nVOcQ05uUtJWsqKpJ9eenzq/wDY0jbqO5Wrki2IA9BuFWa0U42Zy4VJQ9KLsy06i0NYY3GLu7W4dSWVBa0ueLemYIB4g+9UdSyTARtjiSeorTtf53H47B3DF1ctNvOgd20VeNcEdB/GsRvs2p7clpKkoIjkyTXOnh3KdoLQ6uA4go0nKtK7uXewOm28W5cZa6dTcBZAYYUCtQjrt/jVcdvru5yBbxVlfMJcR+qZEqccSfOYEz7UnoawZzOpbK0uUJWwtcrE9YEx9anu1Uqs9XNLtl90UWjRTt42wVRFWqeGgtGrso18ZVlO2Z2fIpbSUqdSAg8KAKSYPWtc16sMHTbzm4BL8mASfujyHU1kLToDgUoiQZn15rRtY6uw+UTgzZ3yVm0fC3SW1DaNsT09almrP8itJNuPeQfaNqHHZ3PJXYNuJcZZ7p1bjRbUtUyJCgDwPM1TVLba5+8T1KvKrV2ramx+avbbJY5p11m2YKHH1NlHeEqkATyQPX3qg4PVD/2004i3tVoAJDbzQcSPOYPnViEJThmjyIFNU7Qlo2aJoG31eXg5iFn7OmXTcjbbFPnwev8Ahqd1WvCF6cUAHzy53Q/VT5x/yqunte1KkbE/BbQICRagJj8amNK6x1VqTJNWzbOLQ0rxOLNoIQgdSea5lei5a2sdHB4l0Z5mv8/qQtyIaX4UmUngesVkORc/rj3hI8Z4B6Vv2uMs1lLjurVKE27IKQUNxvJ8/lWC5JhXx76iTyszXT4DG05kH0lm506cmrN3GaQoiQDxzMTSjZK4TEc9aIlKm1QNw9fcUoo7CQD0MA+talGMZxREbhJB8qe4PjL2X3RNw35SfvCo8umYMhJ4I9aksD3JzliN/Hft/P7wqLEe6l3MfQ95HvPU2Pj9JUSJ/qx4/wAVPkhwarWpLatpsAN21UT3h4mY/KfemVhB1Ijkf6OePP71K3FoxeazU26p9vZYtuhTSigkpdMAqBkj1SRBrz7hCvRfz0NPifaG+V0ddZa9dedye1tS97aO7P6sxHHMUFxom4vbxpVzln37NpYWGVp5BAjrUn9gY1txtv4y97xO0pSq+XKoBAkTz94/Pj0pJelsUju2nLi+Svoib9wKV4Nn9rnj8+etXuwgSxx1dJJfoST6DuH3hx6kV1MBhrWyKkNKulhR3EruHFGYA9fQCuq7HZHLluSaVuJ5B4pw2pfE80RsJIgUsAQfaqqRZYcmeoNCn7pIEkDoaAERPP1ooX4oiKcNB3uloqCQDHSaBolbSFdTEzXLuUtuJRtJ3HqKVHPQ04AmQT1FEKFKVIPzpcpnrSRSQqB0pjQ5ADaBHM0B9ea4wOPOjSB1mgEJ169KRWqZg9T0pdUK6Uh3bhEmEj86QgmxQTO4R6UKGwknmZ6Vzlu8RtBTtI60dNqvzcJoCEn52KV0gSTFJtpIZEuzxO6KedwIgqKvKKJ8Fbg8t/ieKKEEZcBQlzgKUAY9PUUsl7cfCfnSqW0JQTtTwPSkUoAPABBoiFm1K39eSIFAtRBBQYjqPWgS0nejmCOfnRXPVJj3o3BYO6d5G1R2nkx1rlcBJSCeImkg4S1vnkcH8aUUSV7QRx5UhBFkqChxMGPnWRdoyC92e7TEgtEx061sSkgoJjmKyLtBQg6APEp/V8fWqdZfWaH4h1/VVO4wpSUtgiRzxxSCklK0KC0KKh68ge9OnA2CZVsA+ppk4IWNsEE9a3yMs9xy4s8IUSY6R5Uo0kqegIkkcGOJpupaUpAIkkdTSjKwmD3gSOkJ/lSkGO5qejwyjD2ZfSpxBUd6UcKieasuZ/RnO3zL1xZ5cupQG0NMvJCUpAgACDVR0wpX2BaLjcSVQoK6c1PYrOXGDvy/bttr42lKxMj59R9Kw2JqOFadnzZ6bh8JGvhKbau0lZXsSLuhdHWNibzJqymPCp2Nv3QLi/kkCaqn6Q2+nr24Vphu7tUuo7vvbpYW5H93jwz7yakcxg3M/cuX2Ku1XFy6oqVZXbkOD/slnhQ9EmDVVu2XbZ5TVw2UuoMOtupKVpPuKt0rTje9ziTpuEmpKz6Fl0BjWdR6mJzbKL9K21lYuPHuNBrHGWGHz+YtrbFW4tSlLTe1MJt1lAIKfQ9TTzsqUP0nTCYCmln8qQ7QVq/SrKJW6sN721BueCdg5inxXpNET0kis4XJP4LL21+y2lSmFztJ+8PMVY9YZPHau1ZYOW98hi0dtkIfde8PcEKVIPvH41Ul3KFPoY3pDjqgkA+VTdvimLZs96kOL8yR0NRVpKj6T3Zfw2GeJfo8iq5G/Zx7qm1qKwVqS2T+0kK4P4RzU5grJu6sGL1aSpTwKghXO3mP4VV9c7Tkm4IO1JEEfKrdpkk6cxxEyGSOPI7jTsbphY1I7sfw2N8bOjPVRQ21olsYZYiB7VQMEVfaTY4QIP14q+axJVhXioDcPMmqNpS1uLzNMW9owp55chLaOSqrHDHbCTbKvG1bGx7kWphiVbVuDnzmtR073FpoR1WIkvqXsv1EQtCfKP7v/OqmjQGp0JC04O5kjgAo/MTU9pLDarwOUS+rB3S7Z4d1cNK27Sg9Z58qpVfSjox1KcYyTI5wqDa9vMAzNZRfy5fPRA8ZEGtt1dhjgbtaEblWzoKmz0IHmk+4rC75QF8+JMd4etX+BL0poH0mqKcKc47O4kUJ7w7jz0HHPzpIrmBAABmaO653ixz06EUg4ltCU7XN5IkiI2n0960xjADKl7hBB5+VSWAUEZzHEyYumpjg/fFRu6ZCvwFP8Ck/bmPO37ty0ef9cdagxD9XLuZJQ95HvPVdgT+kiYAP6g/P71PkLA1m4Ik/ZwP7E/5z/a/hTGwWk6lSI8XcE/71Pbm9YsdQ3D1zcNtNNY8LWSseEBZkkRMe8x7V59wj3L+ehp8V7RU9X45n7eBZvEuZC6fQpInaLdI9TPnTbL5w3Wr7a5fS6GrZ8NpTtP3QfvD1k1YMknQt5dPXl9d2peUFKWvvlgeEJk8ccbk/jT25ymlL55p1y+tXHLJRCFd4RsUFhH18RA+tWXh5tto6UOI0VGKkm2k14kvcbVLBInj0rqbDJWN4O9avWVJkpJEHkEg9a6ujF6GfktSUbHv0pTfHNEQNo4odp85P0quThg5J9K5KSoz5+1BsKogVylKS2oQZjyoiFNp7xKiRxMg+dKyfWm6NrqCooUT5AiDSzKVBtO7rTkND8kUBgj0owJHyoq1R6CaQhIpG7z5oCifDMUoSBzRV+KD0FMaCFACOvJoFKSOSQBRuhmkH2gojZyTSCgHb9hkFS1iPQCaBvJtuE7Urj34pB62SoBKkBQ9J4J9KEpSzyAIHX5etJBaHfxBV91IA9Zori1buogCenApMLSoTuA8uOlAVpPmon99IAsHSYSVE/IRQSEk7gOOlA2oxISoHpMUYnbyRE+dERw3KQVkHjxCaUaUlQUBBST0jpTcLJIUJVzzSqEht4pHAIkUkwBGiEpWDBBPlXIO58kq4HEUQmHVyPD04rmUblQkEjqTQuEcGe7O4kGDxWRa/c29nkqBB/V8ehmteWiUmT5Vj3aMkp7OFpTyf1Q/3qq1n9YofiD/Kqdxgzjo3EpCZnzpJKiVpAESZ60VbYUozIA9T0oUIhaQkeYrexMy0Kvq5SRED1rm170jcBHSudO1XIkDy/hRQEqBUlJBn1ovYUdzU9KuhWBtFbum4AfWn+1O5R3ck81D6STGnrVSY4Kp/GpbaCohXCVdfOsBjffy72es8MX1Wn3IWQeUq6kdKj+1B5UY67UVLfVaMgukySPFwafJQQTt5bHTjmo3tLaW5a2KUFZ227JgAn+3VrhXvtTk/STSjFre5D6fu76+QXGdyFN8KcSrb1qccswi3ddfcW+4ElW5RmePeorRDKw1coWko5SYUINWS8bSLZ0D+wZ9uKlxlRxruMdh3DMPCWEVWesmmZxi9ysuynvISXgeVcdfWtLuba4btlXTlrci3SNxd7pW0CesxTzsz0rjsWG7nLWcX1+CbVbwBbUgjony3ex5jpVruW1YR/wCzbh5S8PktzDe9X+irIPEn9n0k9aZxDEQr1FFcjncNrzwkGkrtu55+10ArJoUDIA8SpnmrXpZafsGzgRCSOeZ5NWnVeEs8jh3cVl7ZDebsm4t7pMJF4yOigeilAdUnkeVVjT7HwuGYYVwpO7r5+I03FYiM8JGC3TLfCoyeOnVfNf7Q21cmMO6gSQrzI6VXuylBTrvFHgfrCDx7VY9XqH2M9AIPzqD7L23Wta4tRQopU4RykiOKs4J/Uan5/oVOOL67HuRqeqrq5Rn7zY+4kBcABZHkKjDe3PKRcvmf76o/fT7U5Ks/fQYh2PyFQ6553LVPHNcGW7NVh6ceyjpyQS7eedZWXHnFiDAUd0Vkl9s+JdTzuCzzPlWrPkdy54vI8fSsmvwn4t0KJnvCCQPKtH9H95GZ+lSSjT/MWt7Q3KHnCpLaGkbyVD7wmIB9aYKTyeZHvSpU4Gf894Z+7PPHT6Umg7hE8e9agw7YUQpUJHPz6mn+AUft3HESCbpsEgz+2KYFCQPvQQfKpDA7F53HJUP/AOU11/1xUGI93LuZLR95HvPVmPSBqcQBIY4+W6n4UterXGpWGxj0qKdyonvCOkR9ZmmNigfpQFEmRbn/AI6eb9usnOD/APp6eYX/ANYfP7v5TXn/AAf3L+ehp8V7aAutXYayyZxjy1BwK2E93KEk+RNJnV+OGUXjBaXJdQ73SlhoFAPz9Kq2qX7F7UYtPg32WU3CXLp9ttSi4r29hP50F642dUpOGGTbvHLom4CuG1J46D069asyryTaudSPD6Lim07tXNCfKELghMx7V1IPSpcgmK6rqnocBx1JFBClGlpG7y6UihB27qMQSPSmDxXk+gFELQVz1rgCB7VyVQeIFER27u1oRE7vOnAJikFFtawtREp4EGjNvJdCihQUAYMetOQA6jHJFEWRxFG3yIohEdOaDEcBMyaK54TtB48jXFRT5UmskjcOtNY4OAIHtQ/QAUVA8PJg0DjkR6UBAFlBHnPt50Q2bavXj3o4JUncBI9BSTlw4OEpSD6E0GwiyGGkJCdoIFHCAB4ABNRxfuS5EmCOI4NFX3xUZJHzNJMViUTCBBIoF7CCFEEHyqNQ5AhRhX76P8SEqDZ6kcc8mnIFh0rukpUEcK8qIt0qW2raQRwaQQVEyQr2J86cBJEeU0hAqVL0yCJ6daXbR4lqA69IpNKE7yr1pykx58UUBhVRBETWPdpaEHs5X4SIU1AHl462BfQ8Gsf7STu7OnAR+02eTH7dVa38RQ/Eh38qfcYC4nao+GZ8xQFbaiiEBJkCR5+9LvJKymRCRyPekVtAOoUEAEnyNb1GYZy0qTMyJ9aTUAAUkCPM0u7u2ztknrNJHaAJBk+nSk9hR3NL0mT+jtqYJncflzUg64oqmBAqH0k7On7dJV0Urp6TUq4o8hRI9xXnmMfr597PXeGL6rT7kPrdcsg89fKpZ2/x100wi7xDNw5btBoOF5aCQCSJg+9QTLqtoA4gUt308rVJnoKZTm4u8WOxGFhWVqiuixIxmnbhht9m6+zHliHGvE4njoQTzSTWEwmSfOPtNUWTl64ClFupBSVKjpUIXEkEEAjoPaqVk8k/Z58Xdq4W3bdYcbcJgJUDIrpYOisTNqW5w+JzngKK7J6N7aGqY3NouMY5hcusIW2mLd8f+7Un7o+YPQ+lWmz7vU+m2e/KlpfbQXO7PJUD/MVRkXCNb2bmX033ByZSDe45RAcbXHLjYP3gevz96aY91rGNqZyeByr1xHBTvaUkR08MTVXE4adNtWOfTnTqxTiy86nt7fKtNYYpQ6444hxY2g9w0kgqUf7MgQPWqc5i8DjmmftHUmPxpfK3GmXgdwbKzt6eUVInL22Lw7lxeWv6P4mP1vfSq6vFf2UTyZ6SfWsT1VqO41PmbjJOjuW1QhppPRptIhKR8h+dWeH8PlXi+00iv1IavEJYSXqn6T/Q2FendOPPsi8zltdWkypKEL8Q9iPWiJutPYrJl7H4QLLDhLThu3Ck+hgkiq3jFlWOtZme6T+6nX3m/OCelc2VSUW4Rehq1gKda1Wt6Tt87D+6vvtXKO3akhrvl7tu6QPrTN1UrWobYJ/GgbSsoUlKAT5KPlSRUQCsp4Ag1FzudCEFHRbITu0bWleIAKSevr6VlN+Cq8dEQO8IJHnzWrXDn6lYBmE1lV06W7y4TCvEog/XyrScA9qRkPpZ7MPzEtoTtSqZnr5R8qHagFXnt+kihCiZ3jb5QetIgrT6GeeRFae5hmgXO62lISd3rIpzgFBGfxnAkXTXn18Ypnv3JlKY+Rp1p9K1Z7HeZF01/wAYqHEP1cu4moL1ke89Y2bgOqNv/wBPMf4zQ3Lr7WsX12ln8S+McgbJDcjvTzvJ8vSPrSeO51SCQZ+H/wC9TxHdDXbwk96cYk/dTBHenofvfwrAcHfqpfPQ02K9pDn7QzAaSv7ESFkAlv4tEg7J6xB8Xh/Om7l9kR41YgpPPHxKD+yCPxJI+k+dQOpczqDGZfvEu91al9LbDMJPfDz4601udV3VzqJVuq9XYWzT4aCAzvDhmDuV5TVudeO1i3Dh1VxUk1Zq5bmHVvhan2jbELKUp37tyfJXHSfSuozyQFkBJ+gmuqVNnOdrkw2pXdiAOaAuKTIooc8ISgEGlUqgCadcAIG4cmgV6CfpRogkg0B3JBJE/KkIZONuFJQmD4pnoaVt2TbhQTMKO75ULau9QlQUUnzFHZKnEFSp4mJEUgiqSfMUcmBRWwSDNctI2kQDRAcFAgedEcI/Z5rkpBHX8K6ADFAKOSZHSKKSFK+XtRieeOaMED60BBU8CAYoqkAAlPJmjKIA6Sa7lXRJilYQwcCkKhLfA6c0J7xwDhPSJNPVoBBBApENSZAAplrBuINWqyeXB9E0uixQkgk746cUs2FJ4IHtSwTA8pp6QGxLuEDmTQEJHTpSnIMEUBAPlTgBZMSCBR0Kk8nmgASOIminjgCBSQmLHgiDWRdprXd9nTqySkbmwSBMfrIrWiuePOsr7Q//ANv7hJIJASI/x1BVy9vRv95C17OfcYA+gpJKlkkHor5U0JUDJ45Bn+zTxTYBUkxPkaaLK5BWCOQQD061u0Zqwq6Q1xwR04/jTV9+f2QI6bRTh5MoHPh86QbQkvICghaCZ2rJAI9yKD2CtzQ9HH/Jy2kclSvn1qWWo8nj1ioDTOYxbODtm13tuwtO4Fta4UDNSyM5i3Zi9Ygee/8AKa8/xVKo682ovd8j1bhuJpLC005LZcx6lcEHpIHAo+4QCeP41HHN4xS4N7b/ACKhFCMzZk+G7tY8v1g6VXVGovsvwLvlNJ/aXiiVSsJUCgQCPOs31Vdbcm4E7iRzx61d/tK0cP8ApbB9P1ggVQNR3LbmWf7lxKkTEoMgn5+ddvgsJKq8y5Ga+k1WnKhHLJPUaWl9d2Tqbm3uHLd5BlLraylST8xVhX2t62YZ7hGo7wpHmpKCof4iJqqpG9QSpUJUeeYrn2G0hCUPh4x0AIj2561p5U4S9pXMKpyjsx1f5e/zTnxOQvbi6fV0cfcKz+fSo9wLkgqPyo9ok/dVwZkf/mna2QUpMbtp3HiaLikrIMJPNqaXikzYWiR97uUyD8qdFte6CCY5NMsdksci0t1pu2knu0zKx6U+Xe2Khv8AjGTx13iJrA1KEnJ6HrFHE01CPpLbqdtUoFKVCPeiyT4gNu3iOtJOZaxQD/WbZQUP+sHBpBWYxwQf62wFHyC6j7Cp0ZJ5TS+8vEUuZDS5I+6eJg1ld2t1q9dKf2XN6QeYP1rTH8nZONLKLy3PB/8AeDis3yBIuluHlKySk+RFaHgUJRlK6Mn9KqsJxhld9xitZBKpmTJFDErPikx5dPxoqwSdwB+VGCXePCE/WtIYtia0qbiSY/KnmBVGdx6lbo+JamB18Ypq4pQEQJ8/enWn3T9v40gEkXTUD/GKir+7l3Mkoe8j3nq/HiNTCZn4f6feNPwofpcqFCfs8eHcJ/znWIn8/pTC0V/lRsKjPw88f65p3code1J3Ldy9bxaIWSkk70hwyII289JB3V57wf3MvnoajFe0hnltI5DJ5kZNrLBktkdyC3u7sfupG40J32TXcqv4t3HhcKZCOSv1mrRp3HvIvkNXWSfvkd3Cw6lCdoBPj8IBBgx6cVJX+nEG9FxaZC6ctgoKcZGxbaYH3ZiQD1MmupHCKauHznWhaKeytsiLWQCOnTzrqJmL7Hqvli0ujbNJ8ISptXij9oSOn8q6pMjWhTvfUfpHhnzoxMp86IgEiZpQJV8qaOTCiYkijCTHQD0oyeJSQKHYOooWFcI6tDKC44QEJ6mhtblm8QVsr3AcEen0rlIbfCm1gKSeCJoWmW2D+pQkSIMU5JAYdSinhIFJuKVt58/SlfCOtIuEk8CRQYUA0VEndIoSOfWhHCelAqQefxpoQyfSBR+B8xSQUfWlAd1FCYEE8iKOBIieDQoAIJoOInzo2Bc6BMRRVoAHtRuJ45NcADwoc0rCEkrhQ8xShcH7NAtI9KDgAc0hbg7zzVCtNeKu720x4v7Ndyp5oKUEqHfblqC2gNsApAHM+nrV6UoFPHFUCwzWQey9pZOLvRYG4Sre9ilNjcVHa2lcbQgQCFdTMVJBXTuMloaBu4gc+9AD6D61yQPWaEdfKoh5xHHTmso7RFhHZ8+siSSgD5761YmRFZN2jn/2eXHWAUn/AP6VWqv6xR/Eg/y59xhLsECT04JHU1JYjG2mQxefeWye9s7NDrBkjasvIST78E/jUv2YWmCv9QPp1Gm3XjWbR1xffqKUhQKYPHPmav2qMboVns61BktIMWaXe7aadWyV7oLqCAQozHEitjVxOWSp2fLXkcGFG8XK/Uz7CYDHXehtTZO7YLl1jkNG3cCyNhUqDI6H61X9HY+0zOadtb5sqYTZXbwSlRBCkNFSTx6ECrTpp9I7MdbEE95/Vx0/vVG9jzTF12i2Fs62lxp9m5ZcQehSpsgg/OhKo1Go+n/AwgnKC6/9KKlw90DBBIHl145p3bqWWoSQEpFaT276PwelbnDDB41mwbfadLoaKiFkFIEyT6mnfYRozT2r7XMjM49F45bLaSiVqTtCgqehHWKTxMex7a2g/sZZ8iZR9dY22w2pbmwspSwhDSgFKkjc2lR5PuTVc7xQWDBKfQ1cu2Jlu07Q8qyykJQhTaEiZhIbSIqR1PgtH2nZTgcnbKZZ1BchCilt0qU8JO4rRJ2iPOBzxTo1EowvzGuDbk77Et2R4PROt0PYvK4y4TlWEd7uReOJRcNzBMAwFCRI95pDtEt+z3TFy5iMFh3bzIIO115y7cLTCvSJ8SvboKadk9hkMNidRa3ShTVpY2DrLC1GA48qBx/q8fU1SsFjrnUuetMch7+sXlwlveszyo8qPr5moIQ9bKbk8qJZSvBRtqwtvalxzvHGQ4gcGVFIH/n0q26Jd0U7dox+qcSpjvDsRfM3LiUiTA3pnp/eH1FbZb9iOjUYxNm7j3H3dviui8pLs+oIMD5RWBdoWlDorU7+ILpfaCQ40tXVTauk+/UU6GIhibwi2mMnSlRtJ6lu7Xuz7BaPtMW9hG3WFXLy0ud48pwKASCInpzROyXQ+J1qvKpzTLqvhe6DSmHlNqE7pmOvQUw1NnHs52ZaXXcKKnrS4uLWem4ISAmfoRVv/o6okZwnhR7kR/tVBVnUhhXrrff8yWmoyr7afsWlHYTohQ5sr2J6i9c5/OqZ2i6b0BoRkWrGPvL3KOp3NsKv3AltP9pZ9PbzrcyQy0pRPCQVGPQV491RqF3UGoL2/dUpxT7qjuV1iYA+UQKrYBTqybnJ2RPipKmkorVjjSVnb57U9hjrtK/hX3VBaG1kEDaTAPUdKgrcBy7Yac8SFPJSfEQYKgD+VekNE9kWE0xjLfK3DBucwGu975Th2tKKTwhMxxPU15vx6R9rW4JiH0dB/eFX6daNVycdkVJwlBxUnuegNXdkGk8LpbJ31jZ3SH7e2W42VXS1AKA4kE81jGjLOzz2qMPib1BWzcXSW3diykqQfIenPmK9O9ohUdA50p+8LFzzjyrzP2XK/wDaHp4EwDeoE/jxVfCVJujOTeq/4TV4x7WKI7U1izi83kbW3QpLLNw4hsKJJ2hRA586me0jTmO047hPs1pbabzGNXL25ZVLh6nnp8ulR2sgr9KsyFHcBePQSf75qzdr6Uqf0yOJ+xGOR8zFX8zzwXwZUssjfxM46iT0q/8AY7baWzGprXFZvGOC9UvvbO8auVpCnE+IIWmY8uCPSCPOlbDA6SX2S3mWyC2Ws8m4dRalD36xyCmElE8pieY+tI9iWnbrM68tLxhsm2xixcPO9AkQQkfMny+dRYmopUZ8rXJKEMtWJvNqSnWPBJ3WwP8AvmpUICtZuElfOOAHCtv+cPnO2fpNRjAP6WhYMf1cceR8Zp64tu31iq6edQ0g44IClpAE95Mbp6+0fWsNwj3ckaHE+0iuZtl/HasK7DIk3946ElKDAabIghU+fnHtS1/j02+rbDH2FzeoWsB66V8QuHR15TMSYn61I3WH0tfXir564ty66rvNwuYmE7pAn08Xy5p4o6eYyqssq8tE3WwpUs3AgAATxMCAU/iKt5J7crl94ukkmtXlttz5eBKvMtLXucEqPmokn866iIvWbzcu2dQ8lCi2otKCglQ6gx0I9K6riOI9x8w4lIhQNOUOAiIimQhPJ6ilm1SJJ5piZJYWcIMe9FWTsISDMdaMCI561yTzzRYBtZBwWyCpB3czPFLNLUoK3J2kHijgygKSoQaJ3m4mB0MGKQkFcUQY/Ojog/OuUmRRUAGeOBxQCG5TPUigUueAPxoFGDNACD0Ek0AgpJHG2lDzEdaS5n7sR50cekUUJh5NAo8cET865CiDyKMSDJgCiNE93PAk+tAQoKmTR4HXmumeTSCEIPkKAFIUUq69aOCIPNFUqDJjigIKoEwfKqfYLzLF1ZWys3jkIW8VGxcYCX1thZkpX3it3zjn2q5LAWPn5is/srdFvmEPqsc53j1zbtl16yQGkob3BCZB4TKpKokmpIbMbIn9XattdKWbTjrbtzc3Cyi3tmhKnVASfoBVae7WEpxqSjAZL7XUrYjHqQdx4nfMco9wOtWXUttlEMi/wtsxc5BhpbbCXiAElRHiBPy6SJpa1sry4sra+vmmG80i0U0pSDKEKVBIB9NwFMTVtUJpkfpDWFxnHV2eUw9zicghsPBp0Ha4iYJST6EiR7iqb2lrV/0c3KhIO5HUf/Mq26Us9TOuIuNShgP2yVtsqaUCXN0SVBPAjbx6zVQ7R1FfZxcSZJUgSf8AtKp4h3xVBL7yJI+6n3GPaT0/e6vyL2MxxaF0GFvI3naFlJEpB8iZ6n0q3r0DntJ6C1Pk8yO475hhhtgrCzAfQSoxIHtz61XezPVdjo/VZyuSRcOW/wAO42O4SFK3KiDBI44NXjtC7aNNap0hksLa2+S+IuUoDZeZCUSFpPJCuOnpWtrSrdqoxXo6HEpxp5G29dTP8JqbHWGh9U4R5TqbzJJZ+H2oJSSlXilXlxzzTzsQIPadigkGNj/P/wBs1RFKO/n7s9KufZZqXDaU1QnM5f4ooZZWllu3b3krVxJ5EACfxqevT9XPLuxtKdpRvsi7/wBJnw32nvDuPc3HX/WRT7+jEqbLUE7R+uZ4HX7qqpfbJ2g4nXl1i3sUi6Si1bcQv4hsJMqIPEE+lOOxrtFw2g2sqnLM3ajdlotqt2wv7oUCDyI6iqcqM/JVC2v7lhVI9s5X0IbtoJHaVm/GCC4g/LwJ4p5qPU2ksp2YYPFsW4VqOzS2lx1NsUFCQTuSVx4gZHHPNQHaFnbXVGr8lmLEPJt7pSVIS8gJXwkAyJMdKrqE7eoBnkCauwpXjDNuiu56ytzLx2YqymSu8lpFp5arbN2L6O6KyUpdSjehUfsmUwT5g1VMTkL/AE9m7e+abDd7YvhzY4IhaTylX4EGtE7KNUaN0M6rLZRWSfyzrZZSlq1Hd26CZMHdyo+Z9KQ7Rc3oHV92/lsSvJ43JukKdS5aAsXBjqdqpSo/2hwfOo032kouOjHaZE76o1XH/wBILST+LRcXCb+2uynx2oYKyFeYSseEj3MVhGvdXP6z1Nc5V1BbQuG2WyeW209B8+pPzqAQoBMdKuehl6Ix10xkNSP5C7daVvbs2baWwoHgqVPi+XT1pQw0KF5wTbGyrSqtRk9CQ1RhLjT/AGdaWaugUu3b9xdEHqlKkp2gj5RUt2M61w2k15Q5a4dYTcBrYQ0XASJn7o46jrTbth7QsLri1xbOJF42bVxwud80EiCBEQT6Vm9u8tEjkpJiKEKDq0ctTS//AEE66p1M0NT2TjshZ6hxbV/ZlTtrdIJSSkpJTyDwennXlXV+grzTd/kW1EhFs+UoRzuU2ZKVg+kVrOge17TmD0njsXe/GpuLRra4UM7kzuJ4M89aaa61noDW9mC+vI2120IZu0WslPsoT4k+34VTwkKlGo04uzLNepCpBNPUlOz/ALYLLUWJtsPkGnbXKdybdLgG5p8pQeZH3TA5nz86872zyGsgw4oqAQ8halDngKBP7qsOBurLTOrLHJLecuLBh1SlrbaIJBQoSEHnqRVRc4WoAwnyq9Sw0abko7P9ytKs52b3R6a1D2maZ1fpLUGNw1+49dJxzrxQthaJQAJ5I96wXROTtsDqzDZa9cU1bWt0h1xSQVEJHXgcnrSvZ9ncTh8lfjNi5+Cvcc/ZlVu3vWhS4AMSPSq8ptLa1BDneJSYC9u3ePWD0n0oUMOoKVPkx1Sq5NT5kpqS/ayOdyd9bqJZuLl1xtREEpKiQY8uKtnbFLV5pkFRE4G369epqhW6GHFpS+pbbRIC1J5UlM8kDzMVcu1HUWJ1lmMbcYNF4LWzsUWYL7WwnaSQep8iKkkmqkbbJP8A0NTWRr4jzEan0o12S3uByVt8TmlvuuWygxyyVEbFBzyiDx9KrvZ9qC903q/G3tmtQ33DbDyATDrSlAKSfxn2IqAcbWyYcbWmekiJq69lb2mLHUVpeZy7uS+h9At7Vq2KklZICVLVMAAnoKjrQjClPne4+lJyqR5HodlP+VUCT+pjr/fNO3ENK1t3amUrP2YFBSggx+t/2v4U0txOqkq3H/MdPXxmpBS/8sU+JM/Zp4kT/nfSJj6/SsLwj2JmhxPtIjcnqvH43JKs3MdvbaWlpx7amEEiIiPT8qJe6vxNtlF2H2WlxlDncLf7tAO4jnwxJHT8KaapbyOQzTTTeEdfsWVhbhbhJfVHUq9B0/GmV/pzM3Go3n0WSyVvpdauARsSkeo9R/CrTqzTaR1aWFw0opz0068y/IaYYBDTbbYUdxCUhMn1MeddXOFW7xBJMdYrqurYz0txQKCjEUshMcc0m2kfeAnzpZJ5qNEodUAijQB15oBtPBojijtUU9R0mnAA2pQCZKU+kULKkx4SCJpBl+4WkbmFA+ZkClLUq2qK0bCVEwTzSELLk/xooJ9aHdyQPzoskHoD70GIHaCCSZosgR1mhIKgZAj1FDsG3p+NAJ3JHWh3cgEzHpQBW2eBR49DRQBNS1BfPSjpIX0oFCTzRgjaJFIQJIAoIP0rh1muWoQDJ+lEQVS0t/egUO0LT6g0AeQnqOeokULZCk9IHlSsC4AAbMTwKqSFLVkceldveodt3VNi9XcA2zu5XIkK8ajEBJEpPyq2AHeCZNZ9Y212i4aP2lp1bLd2zbFhlTm9C0uFW0Srb3hBkkDmKlpq6YyTLLqrLuYLGLv0u2yAydym35/WiPupI6K9ODTDUWost3dtb6ZsGr67uWg/3rywlpls9Cr1J8h7U41vpRGrsY1ZLvFWmx8OhaUbieCI6j1p7Y4hy2umHXLpC+7YDEJYCd6R0kyent6mmK1viO1uQunL/VDV4qz1PbWW14n4a4sleEkCSlQ6jjkH2NVDtDAV2a3BkyFI2R/a73j6dauuP0rkrfUN1kbrUFxdWa3FOs2SkwGlGQOZ8gSIEA1RO0WB2Zv+I8ON8q6/52qVdryqh+JD4+6qdzMCfBB6j6VN9nmIsM/rHGYvKsly0vHC2ohwtqSraSCCPOQBzxzUv2W4jB5vVTlvqHYLAWbrhLr3dJSoFMHdIg8mk9D4pm97Vsfa2Dy3bNrIqcbcAMlpsqUkn0kAT862lWp6Mo9EcGnHWL6s2b/0ftDqMm3yMegvVAfurNMDpLReb7Rb/Tymr1nHLCmbF1N4SsOo6kn9rdBge3vWwdq+rDpXRV5cMKCbu6Hw1vzB3K6qHyEmvKVlkbjG39vf2rik3Vs6l5tZPRSTIqhglUqQlJyfwLWIcYzSS7zS+zvssssprbO6d1I0+oYxvckMvFsqJXAVI6gpgx71T+0HT9npnWWUxGPLgtbV0Jb7xW9QBSDBPn1r01pBrG6ju2deWJ2O5LHIt3mgP2kqnk+oMp+grz12uo39pWeHeAHv09f9RNPwteVSs0+n+RuIpqFNW6lXsV2ttcNPXln8bb/ttd8poqHspPI/Otz0X2ZdmGu8OMjjLbJsqQru37dd8rvGFxMK+fUEcH8qpd32Z26+yS21fZLdTfMblXTZVuQ80HNu4A/dKRB44IFMuxDUT2C19bM74tsg25bvpnhUJK0H5giP8Rqav6ym5Um00MpehJKa0Zau0DS/ZxoNBs2bXI3+TWkEWxv1BLYPRSyBx8upqg6EwVnqjWuNw142v4S5cUF92soUBtJgK+gqMzmavNSZm7yTyt7948V8kDqfCPkBA+leidAdjeG0q1Z5W9L13mmk96Xd5S20op5CUjgxMSaFSp5PStJtyYqcHWndKyR5ouGw3cOoR91DikT8lEfwoU7gJmJ4mKeoslG8eD0toD65kcDxnr9KtGdzGjLDLFjH6KYfsEEAuLv30Ld9VJgkJn3Bq5KbWyuVct93YLqbSFjh9HaWy1sHvico2tVyVOFSSREFI/Z61P8AY9oHD6xXlPtdFwTa92Wu6c2RMzPr0FH7WXsfe6N0a/g2nGMatDwaZWolTcBI2k8zBkTU7/RxBH24OvDJ/wCKqFWrPyZzvr+5ap0o9vl5fsTGoOynQGmcZcZXJqyKGUDyujKieiQAOSaxHKv4+6uVjFY52ytOoQt4urI9yePwrSv6QGXduc3Z4gPEMW7AeUgH9tRIk/QfnSfZH2Y47VFq7l80Fv2oWWmrdKikKIiVKI5jmIo0J9lS7Wq27iqU+0qZIJKxlyVplHxLHxDQ5Le8o3D03DkfOtZ0R2YdnWucWq6tmMvb3DcB+2cviVNkjggxyk+RqT7TuyHEY3T1zmMAwbRyzT3jtupxSm1o8yJkgjr6VQeyfOqwuuLEId/V3J+Gck8KSrp+Bg06pU7elnptqw2nHsqmSavcadnGF0JmsivC6pbvLK9LykW10i7KGnfEQEKEQlXHB6H2NTnbL2YYHQ2Jx95hk3aXH7ksuh98uCNpIgEcGayu+3C9u0EGC+5M+fjNWK917ls9p2xwOVcF4mwf71i4cVLu3bt2K/tR5E8+XNSujPtFOMtOaG9rHI4tak/2Pdn2L1llb1jMoue7Yt0uI7lzYZ3RzxyIrX19i+kMdbrdKL1DTbZmX5ATEnyqpf0fnnLjLZAO7j3dsAjiISVzFXztW1AcRghaMORcXZiP7g6/j0qlWlUliOziy1DJGjnaM2032eaX1xc5THLN3aXLaS7ZqS9KQnpKkxyQYJ9ZrKbHFv43V9tjbtuH7fIIZcbP9pLgH8KvmnNQuafz1vk0E7GVeNKf2mzwpP4H8qlu2LTCGtY4HVVisKtMq+whxQEw4CClXyUj801PWlKnKUG9GtCKilNRkt09TVLYpGp25Bnuf+/T+6U8NUpDCQSbBRCFOKSknvBEiNv161G2cDViASd3ccJ/x1IOFX6btEhW041fkqJ70ef3Z/OsVwderkd/Fe0hwHMqUkiytQ4UkwXzE7RAnb/akfLn2oXHsylSwi0sSkFWzdcKBPTbPh4/an5D1qF1Hm85icgp1tCBYpU2htCkgl8q6wevFRue1hf2ecdbYuENIYcQ38MpAPeA8kz+FXnWjHcnp8Oq1LOLWquXK3VcuBZvG22VhagkNr3AonwkyBBI6iupwYUArcRImuqytjly3FkJ556UaIgpiipAHT86MkSfOoiUESBz1oileBShPHlR1AK4j8a7Yg9U9OKIhC3ugUI3EqWoTx5UdLyX0koIImDFCi1abSAlIBHn50LTCGgQiRJmAaVxWBAk+lcqekSPWlOPeg8U9OKQgBJBoQqUgE80KU+proA9efOkIKUARHNH5HSimR0BoxNJCCKVBo09aTUqFCRR5Ch0k0hA7hIBPNHBA5AkGiwkjyNcZ4gdOTRAB1VNDvHPWikKmeAKEg9fKiA5KhuEgxVQRofJDK2mUVmLVbrCkpKTYIBSyFklCVjkEgxuiT7VcBHQ+ZrMLLtYcusixjA5jVXKrxDS1Nuk7kKdKC2ERIWkQSZjz86moqbTyjKjimrl9zd59nY9byFMpWVJbQp5UISpRCQVH0k1Tv0T1Rc3LtzkdcPd0DKG7RPdJSZ5B56davWQx7OSt3bO6YbftnUFDjaxIWPQ1QLrsOwDz6ltX2VYb5IaDwUkfiJP1qOLS+A6SfImLQZfGXzKF6gtcmw64UqZdbSl5IjgpKTzEcgiqPrxKrjszdKQFK3oIHWf1tXrT3Z9hdNkP2tqXLoJKTcvHcsj28h9Ko2tgT2ZPfrO6mPF6frDXOxT+tULfeRLFeqqdzM17Mc3h8Lqr4jPJQce5avMuJUz3oJMQCmDMwaS0xmbLC9o9lkMaytFkciUNMydwZcUUBJ+QUOPaqvao3LkLHBiSqpXCZG1w2TayDwQ6u2BdabVyFugHZPpCiD9K3E6aeZ9VYz8ZtWXQs3blqkZ/V6sYw4pdpi09yIVKVOn75+fRP0qn5PReVx2mcfqN9qLK/eWy36pI6E+yoVHyplZW6srlWbZ1/x3b4S44pXMqVyfnyfrV3c17k9UNnR13bW6MSUqZt7fuwF2fdJJQsK6ynb4p6yelMjF04xhDZbhcs7cpcy0f0cdXdw7e6VunOHZu7Xcr9rgLQPpCvxqn9qDYd7Tc4ogFIuRun02Jqq6eyzmn81ZZe1KRcWryXUjcIMdQfYgkfWpfXmdx+oNW5HL2ji22bl7ekOAJMbQOR6yDUcKOWu5rZofOpmpKPQtWV7SLaz7J7fSdq24b643t3Ctu1DbRWTAPmSI6dOaiOxbBLz2v7VaEn4ewbXcvH0BSUJ/Eq/KlHrzSup9EYjDNvqY1RZd4hnvG4buUqWVd3v6SZ8Mxzx51A6Kvstp/MtZ3Hut2LdkvZcPXSihopJ8TSh1WT/ZAJBg8RNK1qcow0buFXzxctUReaxd1pvN3mKuNzb9k8po/Q8KE9ZEGvSmge2bB6pYscXerXaZp5PdFpTZKHVgdUqHABiYMR0rNu0nVfZtr9Iu273I4/MNp7tNx8EVIcSOiXBPIHkRyPfpVB0PmrLTmsMXk7i4Wu2s7jetTSZKkwRIBg+fSmzgsRTvOLUkOUnSlaL0Ymu7H2g+FrO0vKCgT18Z61Yc1gtMP5InGaxxzdipUgXDDxcanqISmFR5ciqU48gvPKCgQpxShz6qJpRpYJClxHlFXnG+zsVVo9jV+1Y4q30LoxvBXKruwQl8NPlJSXIgKUQeR4p4pTsU1thdMKyhzN8LX4gNBoltSt0bp6A+oqqZ/UNhltE6XwzK3VXmMD/flSNoG48AEfe4qtpQlKgSqCfeOKqxoKdHs5fH9SZ1XGpnj86Gkdst5Y5/IWupMLcC7sXkmzcdSkpCHm+dpkDqlQP0p52S9qtrpK2dw+YQ58EtwutPtjcW1HqFJ6kGJkdKaaD1ho2x0bf6a1Qm4cTdXSnf1bW8AbUgKCgeFAiqRmbTF2l7GHyishaKkoU8yWnEeyh0J9x+VNjTU4djNOy2YXNxl2kXua92ndseJyenbnD4EuXS7tPdvPKQUJQg9QJ5JPSs57KsI/ndcY5KEAtWajdPH+yhI4/FUCoG1YYfuQm4eLDZ5K9hXH0HJrXdEdoHZ5orFKtbFOTduFiXrpdoAt0joDB4A8hQqQ7Gl2dJN3FCXaVM9RmF5lAbvbpe4rKXHDPSfEan9R9n2X0fkGGr3au1u0JXb3SEnY9Inb7LHmn8JFV+/Kblx5cjatavoCSf416Fv+17s8y+DRh8r8XcsKaQlaF2Z6hI5EHgg9COlS1qs6bjlV1zG0qcZReZ2Y07A2E213kHO8SR8OkRPTxdahu0TMu5nUly8Flds1+rbjySP+c1WbLVVlo0Z5Onsk/d2t+whm0dcb7txqVysLB8wniR1ommdQDJ3KLK6Ql9w7nEqWZKgkFWw+ZmKFOCVSVVhqSbgoIe5fTV/iW7N26b2N3zIdbj0noffofrV+7Obqw1tpRzS2VJDuMdbeZcSfFtCtySJ9DKT7GoTI6jyersc4zkEW4Fsg3DKmm9vdRA2/Ig/kKg9IZS40pq3GXrclh5abe4THC0r4I+nB+lNxMJVKLze0g0JKFVW2ZslqsHWKAIO234/wBs1JvobOrmHi+kPCwcT3O3kp7xPimegPlHn1qMt2k/poraQFC2AMf65p5ftur1UylFwG1CwUqRsCoDifIiYPT0rFcJXoSSNBiXqhLM6av8tk0XrWTDKWYLTam9wQfM0OQ0crMZVF1eXoNujaQ0hoBRUBzKvSaQN2zY3Ldpc6mu0PKCfCoolXBHJ28TuB+aR70tcOMWLrdpcasv0XCxshWyZKNoJhPBnxfP2q46cHe7LEMRiYpKC5aacixrISYBEAV1MmcdcMbwvJXL+5UjvEo8IgCBA6cT9TXVZWxzWtR8kKA86WSSkQfOkd6R5mDSgMioSVBgeetGCqKlEGZg1yiFBQiOOtFDWcpfMClB6gU0ZShtCQmR68TNDZeAuiSRvJE+VEQ6I6z1oo7yfveE9K4kE80ZJEQBSECeOtcRJ+VDtHrQpEEcjmgELtNAfehJKT1mg3cnyoiCOJBEjoKFAgcGjcKT5GuSD6RSECT7/SiqJAijFX/k0CT4ulK4LHbyPIT86GATI+tcBJk8fShCZTBNIQBUJAJgk1nDGbxa8lbBvKB5fxiGhjDYAW7Z7yBsXsncnru3GTNX/J5CzxFk7fX903bWrI3OOOGAnmKTx+Qx+ax7V1YXDF5Zr5bW3yiQfTyIP4VLB5VewyWrsOuUiaBSgQT50J56kUG0evFRMchPfuG0mKyPW7RV2cXCFHz59/1hrXVIA5BNZLrMlXZ5ciCoyf8AjVXPxP8AEUH/AOkTR93PuLNoPS2CvdE4O4usNjnn3LNtS3F2yCpao6kxyakbjTumnLtWOc07ilBbXeKm3QJ5jpE0PZ0lLWhMChM7RZNxJnqPWphWPaVfKvtzgdLYa68BIM8fWupWqTzOz5kNCMLekuRCYzSWlr6zYvBpvDtKV4kRbIJSQfWOvFBkcJg8beqv06fxrj94oW7r5aSFL7wwQeOQfP1qatMci0Sy228/3TM7UFQIM+vHPWlL2xbvkIQtS07HEuApPmDIqLPUcd9SZRpKd7aFaexOnrVTjB0viO8QyHC38O3uXJI2p8PJ4pJzB6Zau3bZOmsKFo7sgLt0Aq3zA+7weKsl1iLe7fW8647uWhKJCoKYMgg+RnzpN3GMLded3uFx5KUKVu58MwRxweTTXOr1JF2FtivHEaRRdPsO6ewjKmQpSkKtEpcISJ3DiCPlTnIsYc2gTdYPGv8A9XcvGW1sJKeY39RwoyCT51MpxduCjeFrShZWlC1bgCRBifn06Vy8VaraUyrvClTfciVSUIP7I9KGeq+YfUX2Kx9kabbs7p1rS+EWi2QlW8WqShRMSn7syJ5pZ3T2mktqeXpjBONh9DAUi1SOSYMgieJHzqwKw1s42+guP7HgkOAL+9EQfnwOaXfsGbtRLqnSSUq4WRBSZB/Glnq9Qt0PukHjdIaXvG3VOaUw6UoWQ2tNqgpdT5KHH/mKdHQOkySsaaxAUf8A6VH8qkWrFu3Kfh1qbT3pdUgKMEmZEeQkzFOwSeRzUsKk7WbKtSML3itCHRozTSIKdP4kEdItUCPyo50fp2QTgMUeP/hUcflUsFpKtu4bhzHtXKE07tJdRmVdCI/QvTJEDT+J9f8AREfyoBojTJE/o/igQPK1QP4VLlwJgH8qNu96XaS6iyLoQatA6Uckq09jCo+fcCknOznR7iQlzTeLO3p+oAqwFfNEKiFbiRBo9rLqwZF0IBPZ1o5tfeI0viEqHpbJrh2faS2pR+jmJAR90fCo4/Kp8qChxKj7UZIWpJlIHzpOpN82FRXQr/8A0f6Ukk6cxPIgxbJ/lTm20Vpq1fbuGMDjGnWzKFot0hST7GKmI45UfpRUkBZhH1JodpLmxWQ3RpzCIQ4E4yzAd5WA0IV86zHtax2Psb7Dm1tWbXavevu07QQFCCYrXUrERxWMdvOQNvmcI02CSpMx03frBxNXcLJuVr8mVq6SX5ouNmlatZd6E/etB4vXxmKlX2VuamZQt2UqsnJTuP8AbT5RH1mfamVg4k6kZbKdqjbbvl4ulSVz3bWpm3V7wE2DhUqF7QN4/wAM/n9Kz/CvdyOjiPaRUtfOWDaizb3TAuWiguW/deNfp4/b0qAzbqFX96HGlofddaW2kiSkbZifqBWnXF9gbhSXnnrBxxAlKlgEgbd/HH9nmk7m9wSn++dfsFPtyN6oKkwQDz7FSfxFWJ4eUm2dPDcUhShGOVu3xH1uF/DM7gQru0yD5GK6m6cvjlyfjWOFKQZV5gkEfiCK6rUVZWOJJ3bY/bTBlJHFLgSYIpEN9CCOaWIKYimDw20DmAKK4QlBMgetDvMcxSS0bkKE9ZFEAKVykeIR5QKI253oVH7J20g1YhtIBUtUf3jxTi3YSyVwTClFVANgxbIiOflSqeI/ChESaHaPMxSQmAevFcY6daCJ86A7h0EgUhAcgyelcqBKgfnRhzwQIofCoCCOKIhEOAdQR8hR1LmEggk+U0YJHn500YbbN065EuJMDnpSSELLuG2jC1QR5UqhQUkKHI9aRaZJSQ4B4jJotu6UvuNBJCU9Io2QBwVfSjBUzHApJSgFAHma4Ez50BCOXxdpm8e5YXoWWXYktrKFJIMggjkEECo/GWNrp/GNWuHQbpsv7ll25BUdyvGsqP3iPTz6VMhIJEp+tUwaVvTcovXLTHvFm5LlvaAltu3BXyuB99yJMk9egqWLurNjJb6FyKh5AxXeFR680C/BAgxRVhJH8KiY4FwpCZVx61kGtnwOzq9W3zJVtj17w1rZ56zWX/F4TIYtzGXl62k9653jRUUrSQ4o+nFcziE8kqVS18srk9GOZSj1RP8AZ9mbC10Pgm7jIWjS02TQUlb6UkGPQnirIM5jFghOSsT/AP2EfzrIHNBaEeTtW5b8kid6Znz5iuPZloRaQYaKU+ix/AVK+LYVu7UvD9xiwtVJJW8TYUZTHEE/aFl8+/Rx+dKIyePUPDkLNXnw+j+dYy12baEZUFB5A28CXEmPxFDcdneiHyCu+bSR5pUhJI+YFJcUwl/teAvJ63w8TY1ZOwMAX1pz0h5J/jRV5Cyn/TLb/wD1T/OsbT2ZaE8UX58Q/wCuTx8uOKOrs00OWyTdoIUAndvR/LrRfE8J1l4fuLsK/wAPE2D4y0QJN0wE+pdT/OhOUsgQfjLX598n+dYyOyzRRTxkXVJmP88kg/PigHZbohK94vVpJJMd6kg/Qil5zwfWXh+4uwr9F4m0IytmokJvbQ//AHk/zoTkrLcB8baSfLvk8/nWLs9l+iTO3IKlXIlaR+HFLN9mGkkHam+2xMBK0cHz6ij5zwi5y8AdhX6LxNj+1sang31mk+heR/Ou+0rPbIvLWI/65P8AOsgPZnpJLaEC6SO78z3ZP7qIeyzSJjfeKMiJ3JE0vOmD6y8BeT1+i8TYU5GyBJVe2k+vfJ/nRjkbMJ3m6twgeZdTH4zWKOdlOjoBN+5sHklaEj91AeyvRtwwQjIOpj9pLqZFFcSwX3pf2gdCv0XibX9o2UeG6tiD/ZdSZ/OuTfWyzCXmZHq4n+dYmjsm0cjahGUuBE8d8nn8qdf9Fuk+4CDk3gE8bkupB+vrTvOWC+9L+39xdhiOi8TZTcMKB/rjE+gcT/OkjdWbSfHdMen+cH86xgdlGjw7+qy9yhQHQPJ49+lcvsc0vPObuxPo43/Kj5xwP3n/AGi7HEdF4mz/AGlbgmHmyB6KFCvJsoH+cbn03gT+dYmexrTMAo1BegD/AOY3z+VFc7HdNqHGob5KgPNxs/wpeccD/Uf9rD2OI+6vE213IoAB3sifMrH86RbybSXD3lywlAEkqcSAPzrFFdjWnygRqC93J53FSKBPZHgAnaNQvzJIJU2T8qXnHA/ff9rB2GIX2V4m3jUeHSQk5bHbj0HxCJ/fWOdvdwxd5zTirV9FyfEkpbWlQSd6TzFMXOyLBtpG/OtGDIKgBH4Gjs9m2mLa4Q+rUQQWyPubR/GrNPimDp+lCTf5Mgnh687KSS/M0+0MavtwUncbRXI6CFCpZ1O7VLDu0iLJxO7Z/fTxun8o+tVvA5/F5fWVuzjbtq7LNmsuKaVuCRKYBNWJxtsawtjsTvOPdhZSmQO8TxP3vp0rn8LhKNJ3Vi3iJJyViN1lm8lg+6etfgUskdHhK3FeYA9IplldXX9rc4gJxzbTV53feLcTIJVEhJ9qk9X4bN5WGrJVk7aKTBQ6kb0K8yCR+6meV0jd3OOwtmw62o2CwpalqiflU83O7tc6dDybJDPa+t/DS5atyU8bU/7NdRVTPlXVZRxXuf/Z',0]];
const cardShape=(w,h,r)=>{const s=new THREE.Shape();s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);
 s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);return s};
const groundCards=new THREE.Group();scene.add(groundCards);
const edgeM=new THREE.MeshStandardMaterial({color:0xcfc8b8,roughness:.8,metalness:0});
[[-.46,.36,.55],[-.12,.6,-.25],[.3,.5,.4],[.55,.18,-.7],[.06,.86,.12]].forEach(([x,z,ry],i)=>{const [src,portrait]=CROMOS[i],w=portrait?ch:cw,h=portrait?cw:ch;
 const sh=cardShape(w,h,cr),body=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:true,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:10}),edgeM);
 const fg=new THREE.ShapeGeometry(sh,12),fp=fg.attributes.position,fv=fg.attributes.uv;for(let k=0;k<fp.count;k++)fv.setXY(k,(fp.getX(k)+w)/(2*w),(fp.getY(k)+h)/(2*h));
 const tx=new THREE.TextureLoader().load(src);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
 const fm=new THREE.MeshBasicMaterial({map:tx,color:0xb4b4b4,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 const f=new THREE.Mesh(fg,fm);f.position.z=.0085;f.renderOrder=3;
 const c=new THREE.Group();c.add(body);c.add(f);c.rotation.set(-Math.PI/2+(i%2?.02:-.015),0,ry);c.position.set(x,.004+i*.003,z);c.userData.arr={k:'drop',o:5+i,small:1};groundCards.add(c)});

cat.rotation.y=.25;

/* ================= life ================= */
const wob=(t,s)=>Math.sin(t*.53+s)*.55+Math.sin(t*1.27+s*2.1)*.3+Math.sin(t*2.9+s*3.3)*.15;
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));T.spots[i].set(W.x,W.y,W.z,r);T.heat[i]=I};
const st={g:{x:0,y:0,z:0},c:{x:0,y:0,z:0},next:0,twitch:[-9,-9],nextTw:1.5,flick:-9,nextFlick:2,slow:-9,nextSlow:5,pet:0,pv:0,petOn:false,slowDur:.9};
let lastT=0;
/* a handle for the universe: ext.target = a point it follows with its eyes (the turtle's balloon); ext.near (0..1) = it is close: ears up, tail twitching */
const ext={target:null,near:0,pet:0,rub:0};let rb=0;   /* rub (0..1): being petted (the pointer stroking it, in its sheet) */   /* pet (0..1): someone is paying it attention (the pointer over it) */
run({target:cat,dist:3.4,height:1.15,focusY:.62,yaw:.6,ext,update(t){
 const dt=Math.min(.05,t-lastT);lastT=t;const k=r=>1-Math.exp(-dt*r);
 U.uBr.value=Math.sin(t*1.6)*.008;
 /* the head: long curious tilts, small turns, now and then a little nod over the card */
 if(t>st.next){st.g={x:(Math.random()-.4)*.25,y:(Math.random()-.5)*.8,z:(Math.random()-.5)*.6};st.next=t+1.8+Math.random()*3}
 if(ext.target){cat.updateMatrixWorld();const lt=cat.worldToLocal(ext.target.clone()).sub(V(0,.78,.3));const yaw=Math.atan2(lt.x,lt.z),up=Math.atan2(lt.y,Math.hypot(lt.x,lt.z));
  st.g={x:-Math.max(-.2,Math.min(.55,up))*.8,y:-Math.max(-.9,Math.min(.9,yaw)),z:.12*Math.sin(t*.4)}}   /* watching the balloon */
 /* attention: it lifts its head towards us, tilts it, and gives the slow blink (a cat's hello) */
 {const w=3.2,a=w*w*(ext.pet-st.pet)-2*w*st.pv;st.pv+=a*dt;st.pet+=st.pv*dt}const pt=Math.max(0,Math.min(1,st.pet));   /* a soft spring: it starts at once and takes its time */
 if(ext.pet>.5&&!st.petOn&&pt>.25){st.petOn=true;if(t-st.slow>1.2){st.slow=t;st.slowDur=1.6}}if(ext.pet<.2)st.petOn=false;
 const gx=st.g.x*(1-pt)-.3*pt,gy=st.g.y*(1-pt*.8),gz=st.g.z*(1-pt)+.17*pt;
 st.c.x+=(gx-st.c.x)*k(5);st.c.y+=(gy-st.c.y)*k(5);st.c.z+=(gz-st.c.z)*k(3.5);
 U.uUp.value=pt;
 rb+=(ext.rub-rb)*k(ext.rub>rb?4:1.6);   /* petted: it leans into the hand, rubbing its head from side to side, eyes half shut */
 U.uHX.value=st.c.x+wob(t,1)*.03+.1*rb;U.uHY.value=st.c.y+wob(t,3)*.05+.12*rb*Math.sin(t*2.6);U.uHZ.value=st.c.z+wob(t,6)*.04+.2*rb*Math.sin(t*3.4);
 headPivot.rotation.set(U.uHX.value,-U.uHY.value,U.uHZ.value,'ZXY');
 /* ears twitch one at a time */
 if(t>st.nextTw){st.twitch[Math.random()<.5?0:1]=t;st.nextTw=t+1.2+Math.random()*3}
 const nr=Math.max(ext.near,st.pet)*(1-rb);ears.forEach((e,i)=>{const tt=t-st.twitch[i],tw=tt<.35?Math.sin(tt/.35*Math.PI*2)*.35:0;e.g.rotation.set(tw*.5+wob(t,i*3)*.03-.22*nr,-e.s*tw*.6,-e.s*.18*(1-nr)+tw*.2*e.s)});   /* ears prick up when the balloon is close */
 /* the tail flicks */
 if(t>st.nextFlick){st.flick=t;st.nextFlick=t+2.5+Math.random()*4}
 if(ext.near>.6&&t-st.flick>1.6&&Math.random()<dt*1.2){st.flick=t}                                   /* the tail twitches while it stalks it */
 const ft=t-st.flick;U.uFl.value=.35+(ft<1.2?Math.sin(ft/1.2*Math.PI)*1.2:0);
 /* the card wiggles a little in the teeth */
 card.rotation.set(-.25+Math.sin(t*1.3)*.04,.12+Math.sin(t*.9)*.05,.18+Math.sin(t*2.1)*.03);
 /* the slow cat blink (now and then really slow) */
 if(t>st.nextSlow&&t-st.slow>2){st.slow=t;st.nextSlow=t+3+Math.random()*4}
 const bt=t-st.slow,dur=st.slowDur||.9,bl=bt<dur?Math.sin(bt/dur*Math.PI):0;if(bt>dur)st.slowDur=.9;eyes.forEach(e=>e.scale.y=1.15*(1-Math.max(bl*.9,rb*.62)));
 cat.position.y=0;
 /* heat: rosy cheeks, a warm nose, warm inner ears, the paws, the haunches, the tail tip */
 cat.updateMatrixWorld();
 [-1,1].forEach((s,i)=>put(i,headPivot,L([s*.2,.88,.27]),.08+.02*st.pet,.55+.3*st.pet));   /* its cheeks warm up when it is noticed */
 put(2,headPivot,L([0,.93,.42]),.05,.8);
 ears.forEach((e,i)=>put(3+i,e.g,V(e.s*.04,.12,.03),.06,.6));
 [-1,1].forEach((s,i)=>put(5+i,cat,V(s*.13,.06,.36),.08,.5));
 [-1,1].forEach((s,i)=>put(7+i,cat,V(s*.3,.2,-.12),.16,.42));
 put(9,cat,V(...TP[6]),.08,.7);
 /* a warm chest */
 put(10,cat,V(0,.5,.32),.15,.3);
 put(11,cat,V(0,-9,0),.1,0);
}});

});

ECO.register('ajolote',function(K){
/* ===== Ambystoma dahlia — the axolotl with a dahlia (Heinz) · thermal look ===== */
const {relax,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,organic,merge,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x02060a);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};

/* palette: a cool aqua body that heats up to tomato red (Heinz) */
const PAL={cold:[0x0060b8,0x1fe4ff,0xdcfcff],hot:[0xfff36a,0xffa21a,0xff3a7a,0xff10b0]};
const DAHLIA={cold:[0xb0005a,0xff2a8a,0xffd0e6],hot:[0xfff36a,0xffa21a,0xff3a7a,0xff10b0]};

/* ================= shapes: a wide round head, a soft body, a tall tail fin ================= */
const HC=[0,.64,.3],HA=[.29,.21,.23];                    /* head centre and radii */
const PV=[.62,.08];                                       /* head pivot (y, z) */
const onHead=d=>{const t=1/Math.hypot(d[0]/HA[0],d[1]/HA[1],d[2]/HA[2]);return [HC[0]+d[0]*t,HC[1]+d[1]*t,HC[2]+d[2]*t]};
const EYE=[-1,1].map(s=>{const d=nrm([s*.6,.5,.62]);return {d,p:onHead(d)}});
const GILLS=[-1,1].flatMap(s=>[[.62,.6,-.5]].map((d0,k)=>{
 const d=nrm([s*d0[0],d0[1],d0[2]]),root=onHead(d).map((c,i)=>c-d[i]*.06);
 const dir=nrm([d[0]+s*.15,d[1]+(k===0?.25:k===2?-.2:0),d[2]-.35]);
 return {s,k,d,root,dir,stub:root.map((c,i)=>c+dir[i]*.1)}}));
const head=(x,y,z)=>{let d=ell(x,y,z,...HC,...HA);
 for(const g of GILLS)d=smin(d,cone(x,y,z,...g.root,...g.stub,.05,.042),.06);   /* soft stubs where the gills grow */
 for(const e of EYE)d=smax(d,-sph(x,y,z,...e.p,.038),.022);     /* sunken eye sockets */
 return d};
const bodyF=(x,y,z)=>ell(x,y,z,0,.58,-.06,.19,.16,.27);
const tail=(x,y,z)=>smin(cone(x,y,z,0,.6,-.26,0,.63,-.8,.11,.02),ell(x,y,z,0,.63,-.56,.035,.13,.29),.05);
const main=(x,y,z)=>smin(smin(head(x,y,z),bodyF(x,y,z),.14),tail(x,y,z),.12);
const geo=relax(smoothMesh(surfaceNets(main,[-.32,.36,-1.0],[.32,.86,.56],.0055),4),main,2,4,.002);
weigh(geo,'aHead',(x,y,z)=>sstep(.04,.2,z));
weigh(geo,'aTail',(x,y,z)=>sstep(.12,.8,-z));

/* the head turns and nods; a slow wave runs down the body to the tail */
const U={uHX:{value:0},uHY:{value:0},uSwim:{value:1},uCurl:{value:0}};
const DEFORM=`
 P.x+=sin(uT*2.3-P.z*5.5)*.075*aTail*aTail*uSwim;
 P.x+=uCurl*aTail*aTail*.3;   /* (turning: the body curls into the turn, the tail trailing behind) */
 vec2 pv=vec2(${PV[0]},${PV[1]});
 P.xz=vec2(0.,pv.y)+rot2(P.xz-vec2(0.,pv.y),uHY*aHead);Nn.xz=rot2(Nn.xz,uHY*aHead);
 P.yz=pv+rot2(P.yz-pv,uHX*aHead);Nn.yz=rot2(Nn.yz,uHX*aHead);`;
const T=thermalMat(PAL,{uniforms:U,attrs:'attribute float aHead;attribute float aTail;',deform:DEFORM,spots:12});
const share=m=>{m.uniforms.uS.value=T.spots;m.uniforms.uI.value=T.heat;return m};
const Mp=share(thermalMat(PAL,{spots:12}).m),Md=share(thermalMat(DAHLIA,{spots:12}).m);

const axo=new THREE.Group();scene.add(axo);
axo.add(tmesh(geo,T.m));

/* ---- the head group rides on the head: eyes, gills and the sombrero ---- */
const headPivot=new THREE.Group();headPivot.position.set(0,PV[0],PV[1]);axo.add(headPivot);
const L=v=>V(v[0],v[1]-PV[0],v[2]-PV[1]);
const eyes=EYE.map(e=>{const m=darkEye(.026);m.scale.set(1,1.1,.5);m.position.copy(L(e.p)).addScaledVector(V(...e.d),-.034);m.lookAt(m.position.clone().add(V(...e.d)));headPivot.add(m);return m});

/* gills: three soft fronds on each side, beaded like little coral branches, each waving on its own */
const gills=[];
GILLS.forEach(G=>{const {s,k}=G;
 /* each frond starts inside its stub and carries on from it, so it reads as one with the head */
 const g=new THREE.Group();g.position.copy(L(G.stub.map((c,i)=>c-G.dir[i]*.05)));headPivot.add(g);
 const dir=V(...G.dir),side=V(0,1,0).cross(dir).normalize();
 const pts=[0,.25,.5,.75,1].map(u=>dir.clone().multiplyScalar(u*.26).addScaledVector(side,Math.sin(u*Math.PI)*.03*s));
 const curve=new THREE.CatmullRomCurve3(pts);
 g.add(tmesh(organic(curve,u=>(.043-.026*Math.pow(u,.7))*Math.sqrt(Math.min(1,(1-u)/.1))+.0008,120,24),Mp));
 gills.push({g,s,k,tip:pts[4].clone(),ph:k*1.3+(s>0?.7:0)})});

/* a dahlia on one side of the head: layers of cupped petals in a spiral, tight in the middle, opening outwards */
const flowerDir=nrm([-.42,.86,.2]);
const hatG=new THREE.Group();hatG.position.copy(L(onHead(flowerDir).map((c,i)=>c-flowerDir[i]*.01)));
hatG.quaternion.setFromUnitVectors(V(0,1,0),V(...flowerDir));headPivot.add(hatG);
{const parts=[],N=64,ga=Math.PI*(3-Math.sqrt(5));
 for(let i=0;i<N;i++){const f=i/N,a=i*ga,len=.022+.05*Math.sqrt(f),tilt=.2+1.25*Math.pow(f,.8);
  const p=new THREE.SphereGeometry(1,16,10);p.scale(len*.42,len*.2,len);p.translate(0,0,len*.9);     /* a cupped petal along +z */
  p.rotateX(-(Math.PI/2-tilt));p.translate(0,.004+.02*(1-f),0);p.rotateY(a);parts.push(p)}
 const c=new THREE.SphereGeometry(.018,16,12);c.translate(0,.02,0);parts.push(c);
 hatG.add(tmesh(merge(parts),Md))}

/* ---- four small legs with round feet, paddling slowly ---- */
const legs=[[.15,.52,.14,1],[.13,.52,-.22,-1]].flatMap(([x,y,z,f])=>[-1,1].map(s=>{
 const g=new THREE.Group();g.position.set(s*x,y,z);axo.add(g);
 const c=new THREE.CatmullRomCurve3([V(0,0,0),V(s*.05,-.05,f*.02),V(s*.08,-.1,f*.05)]);
 g.add(tmesh(organic(c,u=>(.036-.01*u+.01*Math.exp(-Math.pow((u-.8)/.12,2)))*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(u-.78)/.22),2)))+.0005,40,16),Mp));
 return {g,s,f}}));

axo.position.y=.05;

/* ================= life: drifting in slow loops, gills waving, the hat bobbing ================= */
const wob=(t,s)=>Math.sin(t*.53+s)*.55+Math.sin(t*1.27+s*2.1)*.3+Math.sin(t*2.9+s*3.3)*.15;
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));T.spots[i].set(W.x,W.y,W.z,r);T.heat[i]=I};
const CAVE=!!(K.opts&&K.opts.cave);const peek={out:.1,v:0,goal:.1,next:2};
/* a handle for the universe: hide = something big is coming (the swan). it backs right under its pad, sinks a little and folds its
   gills; once it is gone it waits, shows only its eyes, and then its whole head again */
const PET={p:0,v:0,on:0,t0:-9};const ext={hide:false,target:null,pet:0,cam:null,hold:false,face:null,play:0},PL={p:0,v:0,t0:-9,was:0};let hk=0;let hid=0,wasHid=false;   /* target: a point in the world it turns its head to look at (the swan) */   /* the cave: it faces out along +x and only ever shows its head */
let wt=0,heading=CAVE?Math.PI/2:0,lastT=0,look={x:0,y:0},goal={x:0,y:0},nextLook=0;
const center=new THREE.Object3D();scene.add(center);
run({target:center,dist:3.2,height:.95,focusY:.55,yaw:.9,follow:true,ext,update(t){
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 hk+=((ext.hold?1:0)-hk)*(1-Math.exp(-dt*1.5));wt+=dt*(1-pp)*(1-hk);   /* its own clock for the wander: it slows to a stop while we look at it */
 /* a slow wandering loop — or, living in a cave (in the universe), a shy peek out of its mouth */
 let p;if(CAVE){hid+=((ext.hide?1:0)-hid)*(1-Math.exp(-dt*(ext.hide?3:.8)));
  if(ext.hide){peek.goal=-.13;peek.next=t+2.2+Math.random();wasHid=true}
  else if(wasHid&&hid<.5){wasHid=false;peek.goal=.03;peek.next=t+1.8+Math.random()*1.5}   /* just the eyes, first */
  if(t>peek.next&&!ext.hide){peek.goal=peek.goal>.2?.08+Math.random()*.06:.28+Math.random()*.16;peek.next=t+(peek.goal>.2?3+Math.random()*3:5+Math.random()*6)}
  const kk=ext.hide?3.2:.9;peek.v+=((peek.goal-peek.out)*kk-peek.v*(ext.hide?3.4:1.9))*dt;peek.out+=peek.v*dt;p=V(peek.out,Math.sin(t*.5)*.01-.24*hid,Math.sin(t*.3)*.015)}
 else{const a=wt*.18;p=V(Math.sin(a)*.55+Math.sin(wt*.07)*.3,Math.sin(t*.4)*.06,Math.cos(a*.8)*.4)}
 const prev=axo.position.clone();axo.position.set(p.x,.05+p.y,p.z);center.position.lerp(axo.position,.05);
 const v=axo.position.clone().sub(prev),vh=Math.hypot(v.x,v.z);if(!CAVE&&vh>1e-6){const h=Math.atan2(v.x,v.z);let d=h-heading;d=Math.atan2(Math.sin(d),Math.cos(d));heading+=d*(1-Math.exp(-dt*1.5))*(1-Math.max(pp,hk))}   /* (along its way — only the way across, never its bobbing; and not while it is turned to us) */
 const tf=Math.max(pp,hk);if(tf>.01&&(ext.face||ext.cam)){const c=axo.parent.worldToLocal((ext.face||ext.cam).clone()),h=Math.atan2(c.x-axo.position.x,c.z-axo.position.z);let d=h-heading;d=Math.atan2(Math.sin(d),Math.cos(d));heading+=d*(1-Math.exp(-dt*2.6))*tf}   /* it turns round to face us */
 PL.v+=(8*((ext.play||0)-PL.p)-5.6*PL.v)*dt;PL.p+=PL.v*dt;const pl=Math.max(0,Math.min(1,PL.p));if((ext.play||0)>.5&&!PL.was)PL.t0=t;PL.was=(ext.play||0)>.5;
 /* stroked in its sheet: a small, lively turn on the spot (a full circle, never a somersault), rolling a little into it, and it blushes */
 const tu=(t-PL.t0)/2.1,ss=x=>x*x*x*(x*(x*6-15)+10),spin=tu>0&&tu<1?ss(tu)*Math.PI*2:0,sv=tu>0&&tu<1?30*tu*tu*(1-tu)*(1-tu):0,roll=tu>0&&tu<1?Math.sin(tu*Math.PI)*.16:0;
 U.uCurl.value+=(.75*sv/1.875-U.uCurl.value)*(1-Math.exp(-dt*5));U.uSwim.value=1+.8*sv/1.875;   /* (sv: how fast it turns, 0…1) */
 axo.rotation.set(Math.sin(t*.7)*.04,heading+spin,Math.sin(t*.9)*.05+roll);axo.position.y+=tu>0&&tu<1?Math.sin(tu*Math.PI)*.04:0;
 /* curious head: looks around a little */
 if(t>nextLook){goal={x:(Math.random()-.5)*.25,y:(Math.random()-.5)*.6};nextLook=t+1.5+Math.random()*2.5}
 if(hid>.3){goal={x:.08,y:0}}                                                                   /* hiding: still, chin down */
 if(ext.target){axo.updateMatrixWorld();const lt=axo.worldToLocal(ext.target.clone());goal={x:-.06,y:-Math.max(-.75,Math.min(.75,Math.atan2(lt.x,lt.z)))}}   /* watching the swan */
 if(tf>.3&&ext.cam){axo.updateMatrixWorld();const lt=axo.worldToLocal(ext.cam.clone()).sub(headPivot.position);goal={x:-Math.max(-.12,Math.min(.2,Math.atan2(lt.y,Math.hypot(lt.x,lt.z))))*.6,y:-Math.max(-.6,Math.min(.6,Math.atan2(lt.x,Math.max(.05,lt.z))))};nextLook=t+.5}   /* and looks at the pointer (measured from its head, not its body: no jumps) */
 const lr=tf>.3?2.4:4;look.x+=(goal.x-look.x)*(1-Math.exp(-dt*lr));look.y+=(goal.y-look.y)*(1-Math.exp(-dt*lr));
 U.uHX.value=look.x+wob(t,2)*.04;U.uHY.value=look.y+wob(t,5)*.06;
 headPivot.rotation.set(U.uHX.value,-U.uHY.value,0,'XYZ');
 /* gills wave, each with its own rhythm; the hat bobs a beat late; legs paddle */
 const ga=1-.75*hid;gills.forEach(gl=>{gl.g.rotation.set(Math.sin(t*2.2+gl.ph)*.13*ga+.25*hid,Math.sin(t*1.7+gl.ph*1.3)*.16*gl.s*ga-.4*gl.s*hid,Math.sin(t*2.6+gl.ph)*.09*ga)});   /* hiding: the gills fold back along the head */
 legs.forEach((l,i)=>{l.g.rotation.set(Math.sin(t*1.8+i*1.6)*.35*l.f,0,Math.sin(t*1.8+i*1.6+1)*.15*l.s)});
 /* heat: gill tips glow red, rosy cheeks, a warm belly, the tail tip */
 axo.updateMatrixWorld();
 gills.forEach((gl,i)=>put(i,gl.g,gl.tip,.06,.5));
 [-1,1].forEach((s,i)=>put(6+i,headPivot,L([s*.17,.58,.4]),.06+.05*pl,.35+.6*pl));   /* (the cheeks: a blush when stroked) */
 put(8,axo,V(0,.48,-.02),.13,.25);put(9,axo,V(0,.64,-.78),.08,.3);
 /* two slow waves of heat run along the back, from the head to the tip of the tail */
 for(const j of [2,3,4,5,10,11]){T.spots[j].set(0,-99,0,.1);T.heat[j]=0}
 
}});

});

ECO.register('flamenco',function(K){
/* ===== Phoenicopterus viae — the flamingo on one leg (Val de Zafán) · thermal look ===== */
const {blinker,relax,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,organic,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x05030a);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};

/* palette: a hot coral pink that heats up through orange to a lemon yellow; the tip of the beak is black */
const PAL={cold:[0xd8086a,0xff3f96,0xffd2ea],hot:[0xfff56a,0xffc21a,0xff7a1a,0xff2f3a]};
const INK={cold:[0x050409,0x15111f,0x3a3150],hot:[0x2a1830,0x3a1c3a,0x4a1f40,0x5a2040]};

/* ================= one piece: an egg of a body with folded wings, a soft S of a neck, a round head, the bent beak ================= */
const tiltY=(y,z,a,cy,cz)=>{const c=Math.cos(a),s=Math.sin(a),Y=y-cy,Z=z-cz;return [c*Y-s*Z+cy,s*Y+c*Z+cz]};
const bodyF=(x,y,z)=>{const [y2,z2]=tiltY(y,z,-.16,1.05,0);
 let d=ell(x,y2,z2,0,1.05,0,.22,.2,.31);
 d=smin(d,ell(x,y2,z2,0,1.12,-.36,.07,.045,.1),.07);                                     /* a short, round tail */
 return d};
const NECK=new THREE.CatmullRomCurve3([[0,1.1,.2],[0,1.27,.3],[0,1.42,.27],[0,1.55,.17],[0,1.67,.16],[0,1.77,.23]].map(p=>V(...p)));
const NS=[...Array(41)].map((_,i)=>{const u=i/40,p=NECK.getPointAt(u);return [p.x,p.y,p.z,.072-.03*Math.pow(u,.8)]});
const HC=[0,1.825,.28],HR=.098,PV=[1.16,.2];
const EYE=[-1,1].map(s=>{const d=nrm([s*.8,.3,.42]);return {d,p:[HC[0]+d[0]*HR*.96,HC[1]+d[1]*HR,HC[2]+d[2]*HR*1.08]}});
/* the beak: deep at the base, narrower than it is tall, bending down sharply halfway and ending in a point;
   a fine mouth line runs along each side, the half past the bend is black */
const BSP=new THREE.CatmullRomCurve3([[0,1.822,.33],[0,1.817,.4],[0,1.804,.447],[0,1.775,.48],[0,1.737,.505],[0,1.7,.525]].map(p=>V(...p)));
const BU=.2;   /* the field holds only the root of the beak; the rest is a smooth tube of the same section */
const BN=24,BPS=[...Array(BN+1)].map((_,i)=>{const u=i/BN*BU,p=BSP.getPointAt(u),t=BSP.getTangentAt(u);return {u,y:p.y,z:p.z,ty:t.y,tz:t.z}});
const bH=u=>(.043-.013*sstep(0,.5,u))*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(u-.35)/.65),1.6)),.55)+.0015;      /* half-height */
const bW=u=>bH(u)*(.8-.08*sstep(.3,.7,u));                                                        /* half-width */
const beakI=(x,y,z)=>{if(z<.3||y<1.62||y>1.88||Math.abs(x)>.06)return {d:.05,u:0};
 let best=1e9,bi=0;for(let i=0;i<=BN;i++){const q=BPS[i],dd=(y-q.y)**2+(z-q.z)**2;if(dd<best){best=dd;bi=i}}
 const q=BPS[bi],ny=-q.tz,nz=q.ty;                                                     /* the normal in the side plane */
 const a=(y-q.y)*ny+(z-q.z)*nz,along=(y-q.y)*q.ty+(z-q.z)*q.tz,u=q.u;
 const h=bH(u),w=bW(u),k=Math.hypot(x/w,a/h);
 let d=(k-1)*Math.min(w,h);
 if(u===0&&along<0)d=Math.max(d,-along);if(u>=BU-1e-6&&along>0)d=Math.max(d,along);
 return {d,u}};
const beakF=(x,y,z)=>beakI(x,y,z).d;
const neckF=(x,y,z)=>{let d=1e9;for(let i=0;i<NS.length-1;i++){const a=NS[i],b=NS[i+1];d=Math.min(d,cone(x,y,z,a[0],a[1],a[2],b[0],b[1],b[2],a[3],b[3]))}
 d=smin(d,ell(x,y,z,...HC,HR,HR*.95,HR*1.1),.05);
 d=smin(d,beakF(x,y,z),.025);
 for(const e of EYE)d=smax(d,-sph(x,y,z,e.p[0]+e.d[0]*.008,e.p[1]+e.d[1]*.008,e.p[2]+e.d[2]*.008,.038),.02);   /* deep, round sockets */
 return d};
const main=(x,y,z)=>smin(bodyF(x,y,z),neckF(x,y,z),.09);
const geo=relax(smoothMesh(surfaceNets(main,[-.3,.78,-.56],[.3,1.98,.6],.0075),4),main,2,4,.003);
weigh(geo,'aNeck',(x,y,z)=>sstep(-.02,.1,bodyF(x,y,z)-neckF(x,y,z))*sstep(1.18,1.75,y));


/* the neck turns, nods and tilts the head — the same bend is mirrored in JS for the eyes and the heat */
const U={uNX:{value:0},uNY:{value:0},uNZ:{value:0},uBr:{value:0}};
const DEFORM=`
 P+=Nn*uBr*(1.-aNeck)*smoothstep(1.25,.95,P.y)*smoothstep(.8,.95,P.y);
 vec2 np=vec2(${PV[0]},${PV[1]});
 P.xz=vec2(0.,np.y)+rot2(P.xz-vec2(0.,np.y),uNY*aNeck);Nn.xz=rot2(Nn.xz,uNY*aNeck);
 P.yz=np+rot2(P.yz-np,uNX*aNeck);Nn.yz=rot2(Nn.yz,uNX*aNeck);
 P.xy=vec2(0.,np.x)+rot2(P.xy-vec2(0.,np.x),uNZ*aNeck);Nn.xy=rot2(Nn.xy,uNZ*aNeck);`;
const r2=(a,b,t)=>{const c=Math.cos(t),s=Math.sin(t);return [c*a-s*b,s*a+c*b]};
const bend=(p,w)=>{let [x,y,z]=p;[x,z]=r2(x,z-PV[1],U.uNY.value*w);z+=PV[1];
 let yy,zz;[yy,zz]=r2(y-PV[0],z-PV[1],U.uNX.value*w);y=yy+PV[0];z=zz+PV[1];
 [x,yy]=r2(x,y-PV[0],U.uNZ.value*w);y=yy+PV[0];return V(x,y,z)};
const T=thermalMat(PAL,{uniforms:U,attrs:'attribute float aNeck;',deform:DEFORM,spots:14});
const share=m=>{m.uniforms.uS.value=T.spots;m.uniforms.uI.value=T.heat;return m};
const Mp=share(thermalMat(PAL,{spots:14}).m);

const bird=new THREE.Group();scene.add(bird);
const sway=new THREE.Group();bird.add(sway);
sway.add(tmesh(geo,T.m));
/* the eyes sit deep in their sockets and ride with the head */
const headPivot=new THREE.Group();headPivot.position.set(0,PV[0],PV[1]);sway.add(headPivot);
const L=v=>V(v[0],v[1]-PV[0],v[2]-PV[1]);
/* the beak: one smooth tube along the same curve — deep, narrower than tall, a fine mouth line, black past the bend, a sharp tip */
{const S=120,Rg=40,pos=[],zn=[],idx=[],X=V(1,0,0);
 for(let i=0;i<=S;i++){const u=i/S,c=BSP.getPointAt(u),Tg=BSP.getTangentAt(u),N=Tg.clone().cross(X).normalize();
  const h=bH(u)+.0012,w=bW(u)+.0012;
  for(let j=0;j<=Rg;j++){const v=j/Rg*Math.PI*2,cv=Math.cos(v),sv=Math.sin(v);
   const line=1-.07*Math.exp(-Math.pow((sv-.18)/.1,2))*sstep(.05,.2,u)*(1-sstep(.8,.95,u));   /* the mouth line along each side */
   const lower=sv<0?1.08:1;                                                                  /* the lower jaw a little deeper */
   const p=c.clone().addScaledVector(X,w*cv*line).addScaledVector(N,h*sv*line*lower);pos.push(...L([p.x,p.y,p.z]).toArray());zn.push(sstep(.47,.6,u))}}
 for(let i=0;i<S;i++)for(let j=0;j<Rg;j++){const a=i*(Rg+1)+j,b=a+Rg+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('aZone',new THREE.Float32BufferAttribute(zn,1));g.setIndex(idx);g.computeVertexNormals();
 {const n=g.attributes.normal;for(let i=0;i<=S;i++){const a=i*(Rg+1),b=a+Rg,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)}}
 headPivot.add(tmesh(g,share(thermalMat(PAL,{spots:14,zone:INK}).m)))}
const EYES=[];EYE.forEach(e=>{const m=darkEye(.024);EYES.push(m);m.scale.set(1,1.1,.6);m.position.copy(L(e.p)).addScaledVector(V(...e.d),-.034);m.lookAt(m.position.clone().add(V(...e.d)));headPivot.add(m)});

/* ================= the wings: folded flat against the body, they open a little now and then (black flight feathers inside) ================= */
/* each wing is a curved plate cut from a skin laid over the body, so it hugs it exactly when folded */
const HINGE=[.15,1.16,.12];
const wingGeo=s=>{const f=(x,y,z)=>{if(s*x<.02)return .05;
  const [y2,z2]=tiltY(y,z,-.16,1.05,0);
  const Y=(y2-1.16)/.15,Z=(z2+.12)/.34,tip=Math.max(0,-Z-.5);
  const out=(Math.hypot(Y*(1+tip*.9),Z)-1)*.12;                          /* the outline seen from the side: long, tapering to the tail */
  let d=Math.max(bodyF(x,y,z)-.026,out);
  d=smax(d,-(bodyF(x,y,z)+.012),.01);                                    /* hollow inside: a plate, not a lump */
  return smax(d,.02-s*x,.01)};
 const g=smoothMesh(surfaceNets(f,[s>0?0:-.3,.85,-.55],[s>0?.3:0,1.3,.3],.0045),8);
 weigh(g,'aZone',(x,y,z)=>{const [y2,z2]=tiltY(y,z,-.16,1.05,0);return sstep(-.27,-.38,z2)*.9});
 g.translate(-s*HINGE[0],-HINGE[1],-HINGE[2]);weigh(g,'aW',(x,y,z)=>sstep(.0,.5,Math.hypot(x,y,z)));return g};
/* the wing bends as it opens: the root moves little, the tip more and a beat late, like feathers, not a board */
const WDEF=`float ww=.25+.75*pow(aW,1.3);
 float az=uWz*ww+uWf*aW*aW,ay=uWy*ww,ax=uWx*ww;
 P.xy=rot2(P.xy,az);Nn.xy=rot2(Nn.xy,az);
 P.xz=rot2(P.xz,-ay);Nn.xz=rot2(Nn.xz,-ay);
 P.yz=rot2(P.yz,ax);Nn.yz=rot2(Nn.yz,ax);`;
const wings=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*HINGE[0],HINGE[1],HINGE[2]);sway.add(g);
 const U2={uWx:{value:0},uWy:{value:0},uWz:{value:0},uWf:{value:0}};
 const M=share(thermalMat(PAL,{spots:14,zone:INK,uniforms:U2,attrs:'attribute float aW;',deform:WDEF}).m);
 const o=new THREE.Group();g.add(o);o.add(tmesh(wingGeo(s),M));return {g,o,s,U2}});

/* ================= the one leg it stands on (the other is tucked away, hidden in the belly feathers) ================= */
let FOOT=null;
const LEG=new THREE.CatmullRomCurve3([[0,.98,-.02],[0,.8,-.03],[0,.6,-.035],[0,.5,-.03],[0,.3,0],[0,.07,.02]].map(p=>V(...p)));
const legG=organic(LEG,u=>(.03-.012*u+.008*Math.exp(-Math.pow((u-.47)/.07,2)))+.0005,120,20);
const LU={uCr:{value:0}};const Ml=share(thermalMat(PAL,{spots:14,uniforms:LU,deform:`float q=clamp((P.y-.07)/.91,0.,1.);P.y+=uCr*(1.-q);P.z+=uCr*1.6*sin(3.14159*q);`}).m);   /* uCr: the body sinks this much and the knee bends forward (the foot stays on the ground) */
sway.add(tmesh(legG,Ml));
/* a webbed foot: three slim toes spread forward, a soft web between them */
{const toes=[-.55,0,.55].map(a=>[Math.sin(a)*.12,.012,.03+Math.cos(a)*.12]);
 const f=(x,y,z)=>{let d=sph(x,y,z,0,.03,.02,.032);
  for(const t of toes)d=smin(d,cone(x,y,z,0,.03,.02,...t,.02,.01),.03);
  const web=smax(ell(x,y,z,0,.016,.1,.1,.012,.07),-(z-.02),.02);d=smin(d,web,.02);
  return smax(d,-y,.01)};
 const fg=smoothMesh(surfaceNets(f,[-.16,-.02,-.04],[.16,.08,.18],.004),8);
 const foot=tmesh(fg,Mp);foot.position.set(0,.04,.0);sway.add(foot);FOOT=foot}

/* ================= life: balancing on one leg, looking from side to side, opening its wings now and then ================= */
const wob=(t,s)=>Math.sin(t*.53+s)*.55+Math.sin(t*1.27+s*2.1)*.3+Math.sin(t*2.9+s*3.3)*.15;
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));T.spots[i].set(W.x,W.y,W.z,r);T.heat[i]=I};
const st={g:{x:0,y:0,z:0},c:{x:0,y:0,z:0},v:{x:0,y:0,z:0},next:0,side:1,wing:-9,nextWing:4};
let lastT=0;
bird.rotation.y=-.3;
const blink=blinker(EYES);
const PET={p:0,v:0,on:0,t0:-9};const ext={pet:0,look:null,play:0},PL={p:0,v:0,ph:0,nk:0};
run({target:bird,dist:4.1,height:1.45,focusY:1.0,yaw:.5,ext,update(t){
 blink(t);
 const dt=Math.min(.05,t-lastT);lastT=t;const k=r=>1-Math.exp(-dt*r);
 if(!PL.init){PL.init=1;PL.nk=t*.2}PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 /* noticed: a light hop — it crouches a touch, springs up, lands softly on its one leg (the wings lift a little with it) */
 const hp=t-PET.t0,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 /* it bends its knee and sinks (.35 s), pushes off (the leg straightens fast), is in the air (.45 s), and lands bending again */
 const dn=hp<0||hp>1.5?0:hp<.35?sm(hp/.35):hp<.45?1-sm((hp-.35)/.1):hp<.9?0:hp<1.05?sm((hp-.9)/.15)*.6:.6*(1-sm((hp-1.05)/.45));
 const air=hp>.4&&hp<.92?Math.sin((hp-.4)/.52*Math.PI):0;
 const D=.075*dn;LU.uCr.value=D;sway.position.y=-D;FOOT.position.y=.04+D;bird.position.y=.11*air;
 /* balancing: a slow sway from the foot, and a soft breath in the chest */
 sway.rotation.set((Math.sin(t*.43)*.6+Math.sin(t*.71+1)*.4)*.016,0,(Math.sin(t*.37+2)*.6+Math.sin(t*.61)*.4)*.02);
 /* the head turns slowly from one side to the other, resting a moment on each */
 if(t>st.next){st.side=-(st.side||1);st.g={x:.05,y:st.side*(.45+Math.random()*.35),z:st.side*.12};st.next=t+3+Math.random()*2.5}
 if(ext.look){headPivot.parent.updateMatrixWorld();const q=headPivot.parent.worldToLocal(ext.look.clone()).sub(headPivot.position);st.g={x:-Math.max(-.2,Math.min(.25,Math.atan2(q.y,Math.hypot(q.x,q.z))))*.6,y:-Math.max(-.9,Math.min(.9,Math.atan2(q.x,q.z))),z:0};st.next=t+.5}   /* (in its sheet: it watches the pointer) */
 PL.v+=(10.24*((ext.play||0)-PL.p)-6.4*PL.v)*dt;PL.p+=PL.v*dt;const pl=Math.max(0,Math.min(1,PL.p));PL.ph+=dt*(1+1.6*pl);
 if(pl>.02){const q=PL.ph;st.g={x:st.g.x*(1-pl)+pl*(.1+.12*Math.sin(q*3.4)),y:st.g.y*(1-pl)+pl*(.75*Math.sin(q*2.3)+.2*Math.sin(q*5.1)),z:st.g.z*(1-pl)+pl*(.28*Math.sin(q*2.9+1))};st.next=Math.max(st.next,t+.6)}   /* stroked: it plays with its neck, side to side, bobbing */
 {const k=1+2.2*pl;for(const a of ['x','y','z']){st.v[a]+=((st.g[a]-st.c[a])*2.2*k-st.v[a]*2.9*Math.sqrt(k))*dt;st.c[a]+=st.v[a]*dt}}      /* a soft spring: it eases in and out, never snaps */
 U.uNX.value=st.c.x;U.uNY.value=st.c.y;U.uNZ.value=st.c.z;
 headPivot.rotation.set(U.uNX.value,-U.uNY.value,U.uNZ.value,'ZXY');
 /* now and then the wings open a little, give a couple of soft beats, and fold again */
 if(t>st.nextWing){st.wing=t;st.nextWing=t+8+Math.random()*5}
 const wt=t-st.wing,open=wt<6?sstep(0,1.9,wt)*(1-sstep(4.1,6,wt)):0;
 const hop=air*.35;wings.forEach(w=>{const b=Math.sin(wt*3)*open,lag=Math.sin(wt*3-1.1);w.U2.uWx.value=0;
  const o2=Math.max(open,hop);w.U2.uWx.value=o2*(.28+.06*b);w.U2.uWy.value=-w.s*o2*(.7+.1*b);w.U2.uWz.value=-w.s*o2*(.5+.12*b);w.U2.uWf.value=-w.s*open*.22*lag});
 /* heat: waves run up the neck to the head, warm cheeks and chest; the wings warm up as they open */
 bird.updateMatrixWorld();
 const nk=u=>sstep(1.18,1.75,NECK.getPointAt(u).y);
 PL.nk+=dt*.2*(1+3*pl);[0,.5].forEach((o,j)=>{const u=(PL.nk+o)%1,p=NECK.getPointAt(u);put(j,sway,bend([0,p.y,p.z],nk(u)),.08,Math.sin(u*Math.PI)*.7)});
 [-1,1].forEach((s,i)=>put(2+i,sway,bend([s*.07,1.8,.36],1),.055,.45));
 put(4,sway,V(0,-9,0),.045,0);
 put(5,sway,V(0,.98,.12),.14,.35);
 wings.forEach((w,i)=>put(6+i,w.o,V(0,-.02,-.1),.12,.12+open*.4));
 put(8,sway,V(0,1.14,-.4),.08,.45);
 for(let i=9;i<14;i++){T.spots[i].set(0,-99,0,.1);T.heat[i]=0}
}});

});

ECO.register('tortuga',function(K){
/* ===== Testudo somnians — the turtle tied to a balloon, floating on a dream (Flashy · 31fam) · thermal look ===== */
const {fieldNormals,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,organic,merge,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x03050a);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};

/* palette: mint skin and a deep turquoise shell (thermally the shell is the cold part), both heating to lime, gold and hot pink */
const SKIN={cold:[0x00946a,0x29ffb4,0xe2fff2],hot:[0xf6ff5a,0xffc81a,0xff5a3a,0xff1a8a]};
const SHELL={cold:[0x003f7a,0x00c8d8,0xcffcff],hot:[0xeaff5a,0xffc21a,0xff4a5a,0xff1aa0]};
const BALLOON={cold:[0xb0006e,0xff2fa8,0xffd6f0],hot:[0xff9ae0,0xff6ad0,0xffa8f2,0xffe6fb]};
const RIBBON={cold:[0x6a2ab0,0xc8a8ff,0xf6f0ff],hot:[0xfff07a,0xffa03a,0xff3a6a,0xff10b0]};

/* ================= the carapace: a high dome with a lip, divided into soft plates (scutes) ================= */
const CR=[.37,.27,.43],CC=[0,.0,0];                                   /* dome centre and radii */
const toU=(x,y,z)=>nrm([(x-CC[0])/CR[0],(y-CC[1])/CR[1],(z-CC[2])/CR[2]]);
/* the plates: five down the spine, four on each flank, a ring of small ones around the rim */
const SC=[];
[-.82,-.42,0,.42,.82].forEach(a=>SC.push(nrm([0,Math.cos(a),Math.sin(a)])));
[-1,1].forEach(s=>[-.62,-.2,.2,.62].forEach(z=>SC.push(nrm([s*.78,.58,z*1.05]))));
for(let i=0;i<24;i++){const a=(i+.5)/24*Math.PI*2;SC.push(nrm([Math.sin(a),.12,Math.cos(a)]))}
const plates=(x,y,z)=>{const u=toU(x,y,z);let a=-9,b=-9,ia=0;
 for(let i=0;i<SC.length;i++){const d=u[0]*SC[i][0]+u[1]*SC[i][1]+u[2]*SC[i][2];if(d>a){b=a;a=d;ia=i}else if(d>b)b=d}
 return {e:a-b,a,ia}};
const carapace=(x,y,z)=>{let d=ell(x,y,z,...CC,...CR);
 d=smin(d,ell(x,y,z,0,.02,0,CR[0]+.035,.05,CR[2]+.04),.06);                 /* the lip that runs round the rim */
 d=smax(d,-(y+.02),.035);                                                   /* cut flat underneath */
 if(y>-.06&&d<.04){const P=plates(x,y,z),k=sstep(-.06,-.015,y);
  d+=k*(.009*Math.exp(-Math.pow(P.e/.024,2))-.007*sstep(.9,1,P.a))}           /* soft grooves between the plates, each plate gently puffed */
 return d};
const plastron=(x,y,z)=>smax(ell(x,y,z,0,-.06,0,.31,.07,.37),y+.1,.03);      /* the flat belly plate */
const bodyF=(x,y,z)=>ell(x,y,z,0,-.03,0,.31,.1,.39);                       /* the soft body between them */
/* head and neck, coming out of the front */
const HC=[0,.0,.53],HR=.135;
const EYE=[-1,1].map(s=>{const d=nrm([s*.62,.4,.68]);return {d,p:HC.map((c,i)=>c+d[i]*HR)}});
const headF=(x,y,z)=>{let d=smin(cone(x,y,z,0,-.03,.24,0,-.01,.45,.085,.08),ell(x,y,z,...HC,HR,HR*.92,HR*1.05),.06);
 d=smin(d,ell(x,y,z,0,-.03,.6,.09,.07,.08),.05);                                                   /* a round snout */
 for(const e of EYE)d=smax(d,-sph(x,y,z,e.p[0]+e.d[0]*.008,e.p[1]+e.d[1]*.008,e.p[2]+e.d[2]*.008,.042),.022);   /* deep sockets */
 return d};
const tailF=(x,y,z)=>cone(x,y,z,0,-.04,-.36,0,-.07,-.52,.06,.012);
const skin=(x,y,z)=>smin(smin(bodyF(x,y,z),headF(x,y,z),.07),tailF(x,y,z),.05);
const shell=(x,y,z)=>Math.min(carapace(x,y,z),plastron(x,y,z));
const main=(x,y,z)=>Math.min(shell(x,y,z),skin(x,y,z));
const geo=fieldNormals(smoothMesh(surfaceNets(main,[-.46,-.2,-.6],[.46,.32,.75],.0048),6),main,.0025);
weigh(geo,'aHead',(x,y,z)=>sstep(-.01,.04,shell(x,y,z)-skin(x,y,z))*sstep(.3,.44,z));
weigh(geo,'aZone',(x,y,z)=>{const s=sstep(-.012,.012,skin(x,y,z)-shell(x,y,z));if(s<=0||y<-.03)return s;const {e}=plates(x,y,z);return s*(.35+.65*sstep(.0,.045,e))});

const U={uHX:{value:0},uHY:{value:0}};
const PV=[-.02,.3];
const DEFORM=`vec2 pv=vec2(${PV[0]},${PV[1]});
 P.xz=vec2(0.,pv.y)+rot2(P.xz-vec2(0.,pv.y),uHY*aHead);Nn.xz=rot2(Nn.xz,uHY*aHead);
 P.yz=pv+rot2(P.yz-pv,uHX*aHead);Nn.yz=rot2(Nn.yz,uHX*aHead);`;
const T=thermalMat(SKIN,{uniforms:U,attrs:'attribute float aHead;',deform:DEFORM,spots:14,zone:SHELL});
const share=m=>{m.uniforms.uS.value=T.spots;m.uniforms.uI.value=T.heat;return m};
const Ms=share(thermalMat(SKIN,{spots:14}).m),Mr=share(thermalMat(RIBBON,{spots:14}).m);

/* the turtle hangs from the knot on top of its shell: that point is the origin of its group */
const top=(()=>{let lo=0,hi=.6;for(let i=0;i<30;i++){const m=(lo+hi)/2;main(0,m,0)<0?lo=m:hi=m}return lo})();
const turtle=new THREE.Group();scene.add(turtle);
const inner=new THREE.Group();inner.position.y=-top-.012;turtle.add(inner);
inner.add(tmesh(geo,T.m));
const headPivot=new THREE.Group();headPivot.position.set(0,PV[0],PV[1]);inner.add(headPivot);
const L=v=>V(v[0],v[1]-PV[0],v[2]-PV[1]);
const eyes=EYE.map(e=>{const m=darkEye(.027);m.scale.set(1,1.1,.6);m.position.copy(L(e.p)).addScaledVector(V(...e.d),-.036);m.lookAt(m.position.clone().add(V(...e.d)));headPivot.add(m);return m});

/* four stubby legs with round feet, rooted inside the body under the shell, paddling at the air */
const legGeo=(()=>{const f=(x,y,z)=>{let d=cone(x,y,z,0,0,0,0,-.15,.02,.07,.06);
  d=smin(d,ell(x,y,z,0,-.17,.035,.075,.04,.085),.04);                                       /* the round foot */
  for(const a of [-.5,0,.5])d=smin(d,sph(x,y,z,Math.sin(a)*.05,-.18,.035+Math.cos(a)*.075,.014),.012);   /* three tiny claws */
  return d};
 return smoothMesh(surfaceNets(f,[-.11,-.24,-.1],[.11,.08,.15],.005),6)})();
const legs=[[.2,-.04,.22,1],[.21,-.04,-.22,-1]].flatMap(([x,y,z,f])=>[-1,1].map(s=>{
 const g=new THREE.Group();g.position.set(s*x,y,z);inner.add(g);
 const o=new THREE.Group();o.rotation.set(-f*.35,s*f*.5,s*.75);g.add(o);
 o.add(tmesh(legGeo,Ms));return {g,o,s,f}}));

/* ================= the string tied round the shell, like a parcel, with a bow on top ================= */
const surf=(cx,cy,cz,dx,dy,dz)=>{let lo=0,hi=.7;for(let i=0;i<28;i++){const m=(lo+hi)/2;main(cx+dx*m,cy+dy*m,cz+dz*m)<0?lo=m:hi=m}return lo};
{const pts=[];for(let i=0;i<96;i++){const a=i/96*Math.PI*2,dx=Math.sin(a),dy=Math.cos(a),r=surf(0,-.02,0,dx,dy,0)+.008;pts.push(V(dx*r,-.02+dy*r,0))}
 const loop=new THREE.CatmullRomCurve3(pts,true);
 const rg=new THREE.TubeGeometry(loop,240,.008,10,true);inner.add(tmesh(rg,Mr));
 /* the bow: two soft loops and the knot */
 const bow=[];[-1,1].forEach(s=>{const c=new THREE.CatmullRomCurve3([V(0,0,0),V(s*.03,.035,.02),V(s*.075,.04,0),V(s*.06,.012,-.02),V(0,0,0)],true);
  bow.push(new THREE.TubeGeometry(c,60,.0075,10,true))});
 [-1,1].forEach(s=>bow.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0,0,0),V(s*.025,-.02,.02),V(s*.04,-.045,.03)]),20,.007,8,false)));
 const kg=new THREE.SphereGeometry(.017,16,12);kg.scale(1,.8,1);bow.push(kg);
 const b=tmesh(merge(bow),Mr);b.position.set(0,top+.012,0);inner.add(b)}

/* ================= the balloon: translucent neon, a few toys from a childhood floating inside ================= */
const balloon=new THREE.Group();scene.add(balloon);
const BR=.44;
const bg=new THREE.SphereGeometry(1,64,48);{const p=bg.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setY(i,y*(y<0?1.18:1.05));p.setX(i,p.getX(i)*(1-Math.max(0,-y)*.12));p.setZ(i,p.getZ(i)*(1-Math.max(0,-y)*.12))}bg.computeVertexNormals()}
bg.scale(BR,BR,BR);
/* drawn in two layers: the far wall fills it with colour behind the toys, the near wall veils them lightly */
const BMb=share(thermalMat(BALLOON,{alpha:.78,spots:14,lift:.55,side:THREE.BackSide}).m),BMf=share(thermalMat(BALLOON,{alpha:.3,spots:14,lift:.35}).m);
const backB=new THREE.Mesh(bg,BMb);backB.renderOrder=3;balloon.add(backB);
const skinB=new THREE.Mesh(bg,BMf);skinB.renderOrder=5;balloon.add(skinB);
/* the tied neck of the balloon: a little pinched cone and a rolled lip, the string leaves from its bottom */
const KY=-BR*1.18;
{const prof=new THREE.SplineCurve([[0,.002],[.034,0],[.022,-.02],[.016,-.034],[.03,-.05],[.034,-.06],[.022,-.071],[0,-.075]].map(p=>new THREE.Vector2(p[0],p[1])));const n=new THREE.LatheGeometry(prof.getPoints(40),36);
 const k=tmesh(n,share(thermalMat(BALLOON,{spots:14,side:THREE.DoubleSide}).m));k.position.y=KY+.004;balloon.add(k)}
const KNOT=V(0,KY-.07,0);
/* the toys */
const toys=[];
const addToy=(geo,pal,pos,spin)=>{const m=tmesh(geo,share(thermalMat(pal,{spots:14}).m));m.position.set(...pos);balloon.add(m);toys.push({m,spin,ph:Math.random()*6,base:V(...pos)})};
const HOT=[0xfff07a,0xffa03a,0xff3a6a,0xff10b0];
{const s=new THREE.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2+Math.PI/2,r=i%2?.045:.1;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
 const g=new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:4});g.center();
 addToy(g,{cold:[0xb88a00,0xffe03a,0xfffbd0],hot:HOT},[.14,.12,.05],[.3,.9,.2])}                     /* a star */
{const g=new THREE.SphereGeometry(.07,28,20);addToy(g,{cold:[0x1a2ad8,0x3fa0ff,0xdcecff],hot:HOT},[-.16,-.06,.1],[.5,.3,.7])}   /* a ball */
{const g=new THREE.BoxGeometry(.11,.11,.11,4,4,4);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i));const n=v.clone().normalize().multiplyScalar(.075);v.lerp(n,.35);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
 addToy(g,{cold:[0x009a4a,0x3fff8a,0xdcffe8],hot:HOT},[.05,-.18,-.12],[.6,.4,.2])}                   /* a toy block */
{const parts=[new THREE.CylinderGeometry(.035,.035,.12,20),new THREE.ConeGeometry(.035,.07,20).translate(0,.095,0)];
 [0,1,2].forEach(i=>{const f=new THREE.BoxGeometry(.01,.05,.04);f.translate(0,-.04,.04);f.rotateY(i*Math.PI*2/3);parts.push(f)});
 const g=merge(parts);g.rotateZ(.5);addToy(g,{cold:[0x6a0ad8,0xb46bff,0xf2e4ff],hot:HOT},[-.08,.2,-.12],[.2,.6,.3])}   /* a little rocket */
{const s=new THREE.Shape();s.moveTo(0,-.05);s.bezierCurveTo(-.015,-.036,-.062,-.008,-.058,.022);s.bezierCurveTo(-.055,.048,-.02,.056,0,.032);s.bezierCurveTo(.02,.056,.055,.048,.058,.022);s.bezierCurveTo(.062,-.008,.015,-.036,0,-.05);
 const g=new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelThickness:.012,bevelSize:.01,bevelSegments:4,curveSegments:20});g.center();
 addToy(g,{cold:[0xd0004a,0xff3f7a,0xffd6e4],hot:HOT},[.2,-.1,-.08],[.4,.7,.1])}                    /* a little heart */

/* the string, from the balloon's knot down to the bow (rebuilt each frame, so it always stays attached at both ends) */
let stringMesh=null;

/* ================= life ================= */
const wob=(t,s)=>Math.sin(t*.53+s)*.55+Math.sin(t*1.27+s*2.1)*.3+Math.sin(t*2.9+s*3.3)*.15;
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));T.spots[i].set(W.x,W.y,W.z,r);T.heat[i]=I};
const center=new THREE.Object3D();scene.add(center);
let lastT=0,yaw=0,sw={x:0,z:0,vx:0,vz:0},look={x:0,y:0},goal={x:0,y:0},nextLook=0;
const LEN=.72;
/* a handle for the universe: where its balloon is (the cat watches it) */
const PET={p:0,v:0,on:0,t0:-9};const ext={balloon,pet:0,look:null,hold:false,face:null,tap:0},PP={t0:-99,seen:0,bits:null,bsc:1};
/* the balloon under the pointer? (only a whole one can be popped) */
ext.hot=ray=>{if(PP.bsc<.98)return null;balloon.updateMatrixWorld();const c=balloon.getWorldPosition(new THREE.Vector3()),s=balloon.getWorldScale(new THREE.Vector3()).x;return ray.intersectsSphere(new THREE.Sphere(c,BR*1.1*s))?'pop':null};
run({target:center,dist:4.6,height:1.4,focusY:1.05,yaw:.6,follow:true,ext,update(t){
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 const tug=(()=>{const x=t-PET.t0;return x>0&&x<1.4?Math.sin(Math.min(1,x/.35)*Math.PI*.5)*Math.exp(-Math.max(0,x-.35)*3)*Math.cos(Math.max(0,x-.35)*9):0})();   /* noticed: the balloon gives a little tug upwards, and bobs */
 /* the balloon drifts and sways */
 /* popped in its sheet: the balloon bursts (a few bits fly off), a new one grows back at once, and the turtle dangles
    worried for a couple of seconds — cartoon style */
 if((ext.tap||0)!==PP.seen){PP.seen=ext.tap;if(t-PP.t0>1.15)PP.t0=t}
 const pu=t-PP.t0,eob2=f=>{const c=1.9;return 1+(c+1)*Math.pow(f-1,3)+c*Math.pow(f-1,2)};
 const bsc=pu<0||pu>1.1?1:pu<.07?1+.22*pu/.07:pu<.32?0:Math.max(.001,eob2(Math.min(1,(pu-.32)/.78)));
 const dpu=(pu-.07)/1.9,drop=dpu>0&&dpu<1?Math.pow(Math.sin(dpu*Math.PI),2)*.12:0,worry=pu>.07&&pu<2.4?1-sstep(1.8,2.4,pu):0;
 PP.bsc=bsc;balloon.scale.setScalar(1);   /* (scaled only after the knot is found: the string, and the turtle, never jump) */
 if(!PP.bits){PP.bits=[...Array(12)].map(()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.05,3),new THREE.MeshBasicMaterial({color:0xff5fb2,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));m.visible=false;scene.add(m);return {m,d:V()}})}
 PP.bits.forEach((b,k)=>{if(pu>0&&pu<.08&&!b.on){b.on=1;b.d.set(Math.random()-.5,Math.random()*.8-.2,Math.random()-.5).normalize();b.m.position.copy(balloon.position)}
  if(pu>.9)b.on=0;b.m.visible=pu>.07&&pu<.9;if(b.m.visible){const f=(pu-.07)/.83;b.m.position.copy(balloon.position).addScaledVector(b.d,BR*(1+2.2*Math.sqrt(f)));b.m.position.y-=f*f*.4;b.m.rotation.set(t*7+k,t*5+k*2,0);b.m.material.opacity=1-f}});
 balloon.position.set(Math.sin(t*.21)*.35,2.0+Math.sin(t*.6)*.08+.09*tug-drop,Math.sin(t*.17+1)*.25);
 balloon.rotation.set(Math.sin(t*.5)*.07,t*.08,Math.sin(t*.43)*.07);
 balloon.updateMatrixWorld();
 center.position.set(balloon.position.x,0,balloon.position.z);
 const knot=scene.worldToLocal(balloon.localToWorld(KNOT.clone()));balloon.scale.setScalar(PP.bsc);balloon.updateMatrixWorld();   /* in the scene's own space (it may be moved, in the universe) */
 /* the turtle swings below it like a pendulum, a beat late, and turns slowly on its string */
 const tx=Math.sin(t*.7)*.12+Math.sin(t*1.3)*.04,tz=Math.sin(t*.55+1)*.1;
 sw.vx+=((tx-sw.x)*2.2-sw.vx*1.4)*dt;sw.vz+=((tz-sw.z)*2.2-sw.vz*1.4)*dt;sw.x+=sw.vx*dt;sw.z+=sw.vz*dt;
 const dir=V(sw.x,-1,sw.z).normalize();
 turtle.position.copy(knot).addScaledVector(dir,LEN);
 if(ext.hold&&ext.face){const f=scene.worldToLocal(ext.face.clone()),w=Math.atan2(f.x-turtle.position.x,f.z-turtle.position.z);let d=w-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*(1-Math.exp(-dt*1.2))}else yaw+=dt*.22;   /* (on show: it turns slowly to face us) */turtle.rotation.set(sw.z*.7+Math.sin(t*.9)*.04,yaw,-sw.x*.7,'YXZ');
 turtle.updateMatrixWorld();
 const bowW=scene.worldToLocal(turtle.localToWorld(V(0,0,0)));
 const mid=knot.clone().lerp(bowW,.5).add(V(Math.sin(t*1.1)*.025,0,Math.cos(t*.9)*.025));
 if(stringMesh){scene.remove(stringMesh);stringMesh.children.forEach(c=>c.geometry.dispose())}
 stringMesh=tmesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([knot,mid,bowW]),32,.0055,8,false),Mr);scene.add(stringMesh);
 /* legs paddle, the head looks around, blinks */
 PP.lp=(PP.lp||0)+dt*2.1*(1+2.4*worry);legs.forEach((l,i)=>{const p=PP.lp+(l.f>0?0:Math.PI)+(l.s>0?.4:0);l.g.rotation.set(Math.sin(p)*.35*l.f*(1+.5*worry),0,Math.cos(p)*.18*l.s*(1+.5*worry))});   /* (worried: it paddles hard) */
 if(t>nextLook){goal={x:(Math.random()-.4)*.35,y:(Math.random()-.5)*.9};nextLook=t+1.5+Math.random()*2.5}
 if(pp>.3||worry>.2)goal={x:-.42,y:worry>.2?.25*Math.sin(t*5):0};   /* (looking up for its balloon) */
 else if(ext.look){const q=turtle.worldToLocal(ext.look.clone()).sub(headPivot.position);goal={x:-Math.max(-.3,Math.min(.35,Math.atan2(q.y,Math.hypot(q.x,q.z))))*.8,y:-Math.max(-.8,Math.min(.8,Math.atan2(q.x,q.z)))};nextLook=t+.5}   /* and it looks up at it */
 look.x+=(goal.x-look.x)*(1-Math.exp(-dt*3));look.y+=(goal.y-look.y)*(1-Math.exp(-dt*3));
 U.uHX.value=look.x+wob(t,2)*.04;U.uHY.value=look.y;headPivot.rotation.set(U.uHX.value,-U.uHY.value,0,'XYZ');
 eyes.forEach(e=>e.scale.y=1.1*(1-(t%3.7<.15?Math.sin((t%3.7)/.15*Math.PI)*.85:0)));
 /* the toys turn slowly and drift inside */
 toys.forEach(ty=>{ty.m.rotation.set(t*ty.spin[0],t*ty.spin[1],t*ty.spin[2]);ty.m.position.copy(ty.base).add(V(Math.sin(t*.7+ty.ph)*.03,Math.sin(t*.9+ty.ph*1.3)*.04,Math.sin(t*.6+ty.ph*2)*.03))});
 /* heat, just what it needs: a warm back, rosy cheeks, warm feet, the bow where it pulls; the balloon glows warm inside */
 put(0,inner,V(0,.2,-.12),.15,.45);
 put(1,inner,V(0,-9,0),.1,0);put(2,inner,V(0,-9,0),.1,0);
 [-1,1].forEach((s,i)=>put(3+i,headPivot,L([s*.09,-.04,.6]),.055,.5));
 put(5,headPivot,L([0,-9,0]),.08,0);
 legs.forEach((l,i)=>put(6+i,l.o,V(0,-.17,.05),.07,.5));
 put(10,turtle,V(0,0,0),.055,.45);put(11,inner,V(0,-.07,-.5),.06,.5);
 put(12,balloon,V(.12,.12,.2),.26,.55);put(13,balloon,V(-.15,-.15,.15),.2,.35);
}});

});

ECO.register('pulpo',function(K){
/* ===== Octopus argentarius — the octopus holding a card in every arm (Revolut) · thermal look ===== */
const {relax,fieldNormals,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x04030b);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};

/* palette: a deep violet that heats up through pink and orange to lemon */
const PAL={cold:[0x4a00c0,0xa64dff,0xf0e2ff],hot:[0xfff36a,0xffa02a,0xff3a6a,0xff1ab0]};
const CARDS=[{cold:[0x101826,0x2a3a52,0x8a9ab8],hot:[0x9adfff,0x6ac8ff,0x4aa8ff,0x3a8aff]},           /* a dark card */
             {cold:[0x9aa4b8,0xeef2ff,0xffffff],hot:[0xd6f0ff,0xa8dcff,0x8ac8ff,0x6ab0ff]},           /* a white card */
             {cold:[0x0040d8,0x3a8aff,0xd8e8ff],hot:[0xb8f4ff,0x7ae0ff,0x4ac8ff,0x2aa8ff]}];          /* a blue card */

/* ================= one piece: a round mantle, a soft face with sunken eyes, eight arms that curl up at the tips ================= */
const NA=8,AR=[...Array(NA)].map((_,i)=>{const a=(i+.5)/NA*Math.PI*2,c=Math.cos(a),s=Math.sin(a);
 /* the arm in its own radial plane (r out from the centre, y up): down and out, then curling up at the tip */
 const prof=[[.1,.56],[.24,.44],[.42,.33],[.6,.29],[.75,.33],[.84,.44],[.82,.55]];
 const curve=new THREE.CatmullRomCurve3(prof.map(([r,y])=>V(c*r,y,s*r)));
 const pts=[...Array(41)].map((_,k)=>{const u=k/40,p=curve.getPointAt(u);return [p.x,p.y,p.z,.09*(1-u)+.026*u,u]});
 const lo=[0,1,2].map(i=>Math.min(...pts.map(p=>p[i]))-.12),hi=[0,1,2].map(i=>Math.max(...pts.map(p=>p[i]))+.12);
 return {a,c,s,curve,pts,lo,hi,root:V(c*.14,.56,s*.14)}});
const armD=(x,y,z,A)=>{if(x<A.lo[0]||y<A.lo[1]||z<A.lo[2]||x>A.hi[0]||y>A.hi[1]||z>A.hi[2])return {d:.12,u:0};let d=1e9,u=0;for(let k=0;k<A.pts.length-1;k++){const p=A.pts[k],q=A.pts[k+1];
  const e=cone(x,y,z,p[0],p[1],p[2],q[0],q[1],q[2],p[3],q[3]);if(e<d)u=p[4];d=smin(d,e,.02)}return {d,u}};
const face=(x,y,z)=>smin(ell(x,y,z,0,1.02,-.06,.34,.38,.33),ell(x,y,z,0,.72,.02,.3,.22,.3),.14);   /* the mantle, leaning back a little, and the face */
const EYE=[-1,1].map(s=>{const d=nrm([s*.55,.2,.8]),o=[0,.74,.02];let lo=0,hi=.6;for(let i=0;i<30;i++){const m=(lo+hi)/2;face(o[0]+d[0]*m,o[1]+d[1]*m,o[2]+d[2]*m)<0?lo=m:hi=m}
 return {d,p:[o[0]+d[0]*lo,o[1]+d[1]*lo,o[2]+d[2]*lo]}});
const bodyF=(x,y,z)=>{let d=face(x,y,z);
 for(const e of EYE)d=smax(d,-sph(x,y,z,e.p[0]+e.d[0]*.02,e.p[1]+e.d[1]*.02,e.p[2]+e.d[2]*.02,.058),.025); /* deep, round sockets */
 return d};
const armsF=(x,y,z)=>{let d=1e9;const r=Math.hypot(x,z);if(y>.8||r<.02&&y>.6)return .2;
 for(const A of AR){const q=(x*A.c+z*A.s);if(q<-.1)continue;d=smin(d,armD(x,y,z,A).d,.05)}return d};
const main=(x,y,z)=>smin(bodyF(x,y,z),armsF(x,y,z),.1);
const geo=relax(smoothMesh(surfaceNets(main,[-.98,.15,-.98],[.98,1.45,.98],.0075),4),main,3,4,.003);
/* which arm each point belongs to, and how far along it */
{const p=geo.attributes.position,aA=new Float32Array(p.count),aU=new Float32Array(p.count),aM=new Float32Array(p.count);
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);let best=1e9,bi=0,bu=0;
  for(let j=0;j<NA;j++){const A=AR[j];if(x*A.c+z*A.s<-.1)continue;const r=armD(x,y,z,A);if(r.d<best){best=r.d;bi=j;bu=r.u}}
  const b=bodyF(x,y,z);aA[i]=bi;aU[i]=b<best-.02?0:bu;aM[i]=sstep(.75,.95,y)}
 geo.setAttribute('aArm',new THREE.BufferAttribute(aA,1));geo.setAttribute('aU',new THREE.BufferAttribute(aU,1));geo.setAttribute('aMantle',new THREE.BufferAttribute(aM,1))}

/* each arm bends near its root and moves on as one piece (so lifting it never coils it up like a spring), and swings sideways;
   the same bend is mirrored in JS for the cards */
const DEFORM=`
 int ia=int(aArm+.5);float cu=0.,sw=0.;for(int i=0;i<${NA};i++){if(i==ia){cu=uCurl[i];sw=uSwing[i];}}
 float an=(aArm+.5)/${NA}.*6.2831853,wa=smoothstep(.06,1.,aU);
 vec3 R=vec3(cos(an)*.14,.56,sin(an)*.14),ax=vec3(-sin(an),0.,cos(an));
 P+=Nn*uBr*aMantle;
 vec3 q=P-R;float th=cu*wa+uWv*.1*sin(uT*1.15+aArm*.9-aU*2.6)*aU*aU,c=cos(th),s=sin(th);
 q=q*c+cross(ax,q)*s+ax*dot(ax,q)*(1.-c);Nn=Nn*c+cross(ax,Nn)*s+ax*dot(ax,Nn)*(1.-c);
 float ps=sw*wa;q.xz=rot2(q.xz,ps);Nn.xz=rot2(Nn.xz,ps);
 P=R+q;`;
const wArm=u=>sstep(.06,1,u);
const makeOcto=(pal,scale)=>{
 const CURL=new Array(NA).fill(0),SWING=new Array(NA).fill(0),U={uBr:{value:0},uWv:{value:1}};
 const T=thermalMat(pal,{uniforms:U,attrs:`attribute float aArm;attribute float aU;attribute float aMantle;uniform float uCurl[${NA}];uniform float uSwing[${NA}];`,deform:DEFORM,spots:12});
 T.m.uniforms.uCurl={value:CURL};T.m.uniforms.uSwing={value:SWING};
 const g=new THREE.Group();g.scale.setScalar(scale);scene.add(g);
 const bob=new THREE.Group();g.add(bob);bob.add(tmesh(geo,T.m));
 const eyes=EYE.map(e=>{const m=darkEye(.037);m.scale.set(1,1.15,.55);m.position.set(...e.p).addScaledVector(V(...e.d),-.03);m.lookAt(m.position.clone().add(V(...e.d)));bob.add(m);return m});
 /* the bend in JS: about the arm's root, first the lift round its tangent, then the sideways swing */
 const bendArm=(j,p,u)=>{const A=AR[j],w=wArm(u),q=p.clone().sub(A.root),ax=V(-A.s,0,A.c);
  const th=CURL[j]*w+U.uWv.value*.1*Math.sin(K.SU.uT.value*1.15+j*.9-u*2.6)*u*u;
  q.applyAxisAngle(ax,th);q.applyAxisAngle(V(0,1,0),-SWING[j]*w);
  return {p:q.add(A.root),qt:new THREE.Quaternion().setFromAxisAngle(V(0,1,0),-SWING[j]*w).multiply(new THREE.Quaternion().setFromAxisAngle(ax,th))}};
 return {g,bob,eyes,CURL,SWING,U,T,bendArm,st:{blink:-9,nextBlink:1+Math.random()*2}}};

const big=makeOcto(PAL,1);
const small=makeOcto({cold:[0x7a0ac8,0xd06bff,0xf8e6ff],hot:[0xfff36a,0xffa02a,0xff3a6a,0xff1ab0]},.5);
small.g.position.set(1.58,.3,.45);   /* a little off the bed: its arms never sink into it */
const share=m=>{m.uniforms.uS.value=big.T.spots;m.uniforms.uI.value=big.T.heat;return m};

/* ================= the cards: plain bank cards with round corners; each arm presses its tip flat against the face of one, like a sucker ================= */
const cardGeo=(()=>{const w=.19,h=w/1.586,r=.014,s=new THREE.Shape();
 s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);
 s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
 const g=new THREE.ExtrudeGeometry(s,{depth:.003,bevelEnabled:true,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:10});g.center();return g})();
const cardMats=CARDS.map(p=>share(thermalMat(p,{spots:12}).m));
/* the R mark, small in the top corner, on both faces of every card */
const logoTex=new THREE.TextureLoader().load('data:image/png;base64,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');logoTex.anisotropy=8;
const logoMats=[0xffffff,0x141826,0xffffff].map(c=>new THREE.MeshBasicMaterial({map:logoTex,color:c,transparent:true,depthWrite:false,toneMapped:false}));
const logoG=new THREE.PlaneGeometry(.036,.036);
const UC=.9;
const cards=AR.map((A,j)=>{const m=tmesh(cardGeo,cardMats[j%3]);big.bob.add(m);
 [1,-1].forEach(f=>{const l=new THREE.Mesh(logoG,logoMats[j%3]);l.renderOrder=3;l.position.set(f*(-.19/2+.03),.12/2-.028,f*.0066);if(f<0)l.rotation.y=Math.PI;m.add(l)});
 /* the card stands in the arm's own plane, beside the tip, so the arm never passes through it */
 const side=j%2?1:-1,ax=V(-A.s,0,A.c),tipR=.09*(1-.72)+.026*.72+.012;   /* clear of the arm all along the card's width (the arm is thicker further down), plus the smoothed mesh's bulge */
 const base=A.curve.getPointAt(UC).add(V(0,.03,0)).addScaledVector(ax,side*(tipR+.006)).addScaledVector(V(A.c,0,A.s),-.015);
 const q0=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(V(0,0,0),ax.clone().multiplyScalar(-side),V(0,1,0)));
 q0.multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),side*.12));
 return {m,base,q0,arm:j}});
/* every arm's own card frame (a card can be passed round the ring) */
const FR=cards.map(c=>({base:c.base,q0:c.q0}));

/* ================= life: hovering and bobbing, the arms always moving; now and then a wave runs round the ring and lifts every card ================= */
const wob=(t,s)=>Math.sin(t*.53+s)*.55+Math.sin(t*1.27+s*2.1)*.3+Math.sin(t*2.9+s*3.3)*.15;
const W=new THREE.Vector3(),put=(O,i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));O.T.spots[i].set(W.x,W.y,W.z,r);O.T.heat[i]=I};
const st={wave:-9,nextWave:4};
let lastT=0;
const center=new THREE.Object3D();center.position.set(1.6,0,.3);scene.add(center);
const octoLife=(O,t,dt,ph,amp)=>{
 const br=Math.sin(t*1.1+ph);
 O.bob.position.y=.06*Math.sin(t*1.1-.6+ph)+.02*wob(t,4+ph);
 O.U.uBr.value=br*.014;
 for(let j=0;j<NA;j++){const p=j*.9+ph;O.CURL[j]=.07*Math.sin(t*.8+p)+.025*Math.sin(t*1.45+p*1.7)-.04*br+(amp?amp(j):0);O.SWING[j]=.07*Math.sin(t*.6+p*1.3)+.02*Math.sin(t*1.2+p)}
 if(t>O.st.nextBlink){O.st.blink=t;O.st.nextBlink=t+2.5+Math.random()*3}
 const bl=t-O.st.blink<.16?Math.sin((t-O.st.blink)/.16*Math.PI)*.85:0;O.eyes.forEach(e=>e.scale.y=1.15*(1-bl));
 return br};
/* life:
   · the big one hovers, its arms always moving, each card held at its arm's tip
   · the little one stays beside it, watching it all the time; it holds one card of its own, and now and then passes it, in a
     little arc, from one arm to the next — the arm that gives and the arm that takes reach up for it */
const sc=new THREE.Group();small.bob.add(sc);                                       /* the little one's card */
{const m=tmesh(cardGeo,cardMats[1]);sc.add(m)}
const hop={from:2,to:2,t0:-99,next:4};const pass={t0:-99,next:9,done:true};   /* the big one passes its cards round the ring now and then */const HOP=1.2;
const tmpP=V(),qa=new THREE.Quaternion(),qb=new THREE.Quaternion();
const PET={p:0,v:0,on:0,t0:-9};const ext={pet:0,cam:null};let waveArm=0;
/* ================= the game ([PLAY] in its sheet): pairs. the eight cards leave the arms one by one and lie face down in
   front of it; you turn two: a pair goes back to its arm, two that differ turn face down again. finish in as few turns as you
   can ================= */
/* the game's cards. Fronts: four deep gradients (pink, blue, amber, green) with a faint motif and the white R in a corner.
   Back (the same on all eight): the plain blue-grey with the R in the middle. Both are drawn again once the R image is in */
const CARDBG='#1a1d2b';   /* (the study draws canvas colours lighter: this shows as the soft blue-grey) */
const RIMG=new Image();RIMG.src='data:image/png;base64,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';
const FACED=[['#e20436','#1a0295'],['#0322ff','#01033d'],['#ff6100','#c20e01'],['#008641','#002028']];   /* (painted dark: they show as saturated magenta→violet, blue→ink, amber→red, emerald→teal) */
const whiteR=(()=>{const c=document.createElement('canvas');c.width=c.height=128;return {c,ready:false,make(){if(this.ready||!(RIMG.complete&&RIMG.naturalWidth))return this.ready;const x=c.getContext('2d');x.clearRect(0,0,128,128);x.drawImage(RIMG,0,0,128,128);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,128,128);x.globalCompositeOperation='source-over';this.ready=true;return true}}})();   /* (the R mark, made white whatever colour it comes in) */
/* a card face, quiet and rich: a deep gradient lit from one corner, one soft sheen across it, a hairline inset, the R small and white */
const paintFace=(x,[a,b])=>{const g=x.createLinearGradient(0,0,304,192);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,304,192);
 const r=x.createRadialGradient(40,20,0,40,20,260);r.addColorStop(0,'rgba(255,255,255,.16)');r.addColorStop(.6,'rgba(255,255,255,0)');x.fillStyle=r;x.fillRect(0,0,304,192);
 const sh=x.createLinearGradient(80,0,230,192);sh.addColorStop(0,'rgba(255,255,255,0)');sh.addColorStop(.48,'rgba(255,255,255,.07)');sh.addColorStop(.52,'rgba(255,255,255,.07)');sh.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=sh;x.fillRect(0,0,304,192);
 x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=1.5;x.strokeRect(10,10,284,172);
 if(whiteR.make())x.drawImage(whiteR.c,256,20,28,28)};   /* the R, white, top right */
const paintBack=x=>{x.fillStyle=CARDBG;x.fillRect(0,0,304,192);x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=1.5;x.strokeRect(10,10,284,172);if(whiteR.make())x.drawImage(whiteR.c,152-22,96-22,44,44)};
const mkTex=paint=>{const c=document.createElement('canvas');c.width=304;c.height=192;const x=c.getContext('2d');paint(x);const T=new THREE.CanvasTexture(c);T.anisotropy=8;T.redo=()=>{paint(x);T.needsUpdate=true};return T};
const FACES=FACED.map(d=>mkTex(x=>paintFace(x,d)));
const BACKT=mkTex(paintBack);
const redoCards=()=>{whiteR.ready=false;FACES.forEach(T=>T.redo());BACKT.redo()};if(RIMG.complete&&RIMG.naturalWidth)redoCards();else RIMG.addEventListener('load',redoCards);
const faceG=new THREE.PlaneGeometry(.19-.004,.19/1.586-.004);
cards.forEach(c=>{const mk=()=>new THREE.MeshBasicMaterial({map:FACES[0],toneMapped:false,transparent:true,opacity:0,depthWrite:false});   /* (each card its own materials: one card's fade never touches another's) */
 const f=new THREE.Mesh(faceG,mk());f.position.z=.0068;f.renderOrder=4;f.visible=false;c.m.add(f);c.face=f;
 const bk=new THREE.Mesh(faceG,mk());bk.material.map=BACKT;bk.position.z=-.0068;bk.rotation.x=Math.PI;bk.renderOrder=4;bk.visible=false;c.m.add(bk);c.back=bk;
 c.logos=c.m.children.filter(o=>o.geometry===logoG)});
/* the game's look on a card: k 0…1 (the face on the front, the back design behind; the bank card's own marks hidden) */
const sleeveMat=()=>new THREE.MeshBasicMaterial({color:CARDBG,transparent:true,opacity:0,toneMapped:false});
cards.forEach(c=>{const sl=new THREE.Mesh(cardGeo,sleeveMat());sl.scale.set(1.012,1.012,1.08);sl.renderOrder=3;sl.visible=false;c.m.add(sl);c.sleeve=sl;c.body=c.m.children.filter(o=>o.isMesh&&o.geometry===cardGeo&&o!==sl)});   /* (the bank card's edges never show in the game: all eight are the same card from every side) */
const DRESS=(c,k)=>{const on=k>.001;c.face.visible=c.back.visible=c.sleeve.visible=on;c.face.material.opacity=c.back.material.opacity=c.sleeve.material.opacity=k;c.body.forEach(b=>b.visible=k<.999);c.logos.forEach(l=>l.visible=k<.5)};
const PG={mode:'idle',turns:0,best:null,picks:[],pairs:0,t:0,on:null,cs:cards.map(()=>({st:'arm'}))};
const PSAY=(m,i)=>{PG.mode=m;if(PG.on)try{PG.on(m,i||{})}catch(x){}};
const SC=1.9;const PGCAM=new THREE.Object3D();PGCAM.position.set(.62/.4,0,.55/.4);   /* (the study's camera aims at 0.4× its target: a point between them and the table) */   /* the cards grow a little on the table, to be read from the camera */
const yawT=()=>K.game?.25:.25;
const slot=i=>{const col=i%4,row=Math.floor(i/4),yw=yawT(),fw=V(Math.sin(yw),0,Math.cos(yw)),rt=V(Math.cos(yw),0,-Math.sin(yw));
 return V(.62,0,.1).addScaledVector(fw,.8+row*.36).addScaledVector(rt,(col-1.5)*.45).setY(.012)};   /* (the table: on the bed in front of the two of them) */
const qFlat=(yw,up)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2-Math.PI*up,yw,0,'YXZ')),qDown=yw=>qFlat(yw,0);   /* (turning over about its long side: face down 0 … face up 1) */
ext.game={get mode(){return PG.mode},get turns(){return PG.turns},get best(){return PG.best},set on(f){PG.on=f},
 start(){if(PG.mode!=='idle'&&PG.mode!=='won')return;const d=[0,0,1,1,2,2,3,3].sort(()=>Math.random()-.5);
  cards.forEach((c,i)=>{const C=PG.cs[i];C.face=d[i];C.slot=i;C.map=FACES[d[i]];C.d0=c.face.visible?c.face.material.opacity:0;if(!C.d0){c.face.material.map=C.map;C.map=null}C.st='deal';C.t0=PG.t+.25+i*.16;C.up=0;C.upT=0;C.from=null;C.dress=0});PG.undress=null;PG.fb=null;PG.turns=0;PG.pairs=0;PG.picks=[];PSAY('deal')},
 /* which card a ray points at (only those lying on the table, face down) */
 hit(ray){const rc=new THREE.Raycaster();rc.ray.copy(ray);let best=-1,bd=1e9;cards.forEach((c,i)=>{const C=PG.cs[i];if(C.st!=='table'||C.upT>0)return;const h=rc.intersectObject(c.m,true)[0];if(h&&h.distance<bd){bd=h.distance;best=i}});return best},
 pick(i){if((PG.mode!=='turn'&&PG.mode!=='pair')||i<0||PG.picks.length>=2)return;const C=PG.cs[i];if(C.st!=='table'||C.upT>0)return;C.upT=1;PG.picks.push(i);if(ext.onSound)try{ext.onSound('bop')}catch(x){}
  if(PG.picks.length===2){PG.turns++;const [a,b]=PG.picks.map(k=>PG.cs[k]);PSAY('turn',{turns:PG.turns});
   if(a.face===b.face){setTimeout(()=>{[a,b].forEach(X=>{X.st='home';X.t0=PG.t;X.from=null});PG.picks=[];PG.pairs++;PG.happy=PG.t;
     if(PG.pairs===4){PG.best=PG.best==null?PG.turns:Math.min(PG.best,PG.turns);setTimeout(()=>{PSAY('won',{turns:PG.turns,best:PG.best});PG.party=PG.t},900)}
     else PSAY('pair',{turns:PG.turns})},700)}
   else setTimeout(()=>{a.upT=0;b.upT=0;PG.picks=[];PSAY('turn',{turns:PG.turns})},1100)}},
 center(i){return cards[i].m.getWorldPosition(new THREE.Vector3())},
 /* what the camera should hold while the cards are out (world box: the octopus and its table), or null */
 frame(){if(!(PG.mode==='deal'||PG.mode==='turn'||PG.mode==='pair'||(PG.mode==='won'&&PG.cs.some(C=>C.st!=='arm'))))return null;if(PG.fb)return PG.fb;scene.updateMatrixWorld(true);const b=new THREE.Box3().expandByObject(big.g);for(let i=0;i<8;i++)b.expandByPoint(scene.localToWorld(slot(i)));return PG.fb=b},   /* (worked out once a game) */
 stop(){PG.picks=[];PG.cs.forEach(C=>{if(C.st==='table'||C.st==='deal'){C.st='home';C.t0=PG.t;C.from=null;C.home=null;C.upT=0}});   /* (left mid-game: every card goes home, softly, then they all fade back to the octopus's own) */
  if(cards.some(c=>c.face.visible))PG.undress='after';PSAY('idle')}};
const PGSTEP=(t,dt)=>{PG.t=t;let busy=false;const yw=yawT();
 cards.forEach((c,i)=>{const C=PG.cs[i],m=c.m;if(C.st==='arm')return;busy=true;
  if(!C.from){if(m.parent!==scene)scene.attach(m);C.from={p:m.position.clone(),q:m.quaternion.clone(),s:m.scale.x}}
  if(C.st==='deal'){const u=Math.max(0,Math.min(1,(t-C.t0)/.85)),e=u*u*(3-2*u),to=slot(C.slot);m.position.copy(C.from.p).lerp(to,e);m.position.y+=Math.sin(Math.PI*e)*.55;m.quaternion.copy(C.from.q).slerp(qDown(yw),e);m.scale.setScalar(C.from.s+(SC-C.from.s)*e);
   DRESS(c,Math.max(C.d0||0,e));if(e>.5&&C.map){c.face.material.map=C.map;C.map=null}   /* (a card already wearing a face from the last game changes it only once it is turned away, mid-flight) */
   if(u>=1){C.st='table';C.up=0;C.from=null}}
  else if(C.st==='table'){C.up+=((C.upT)-C.up)*(1-Math.exp(-dt*9));const to=slot(C.slot);m.position.copy(to);m.position.y+=Math.sin(Math.PI*C.up)*.12;m.quaternion.copy(qFlat(yw,C.up));m.scale.setScalar(SC);DRESS(c,1);C.from=null}   /* (turning over: a little lift as it flips) */
  else if(C.st==='home'){const u=Math.max(0,Math.min(1,(t-C.t0)/.9)),e=u*u*(3-2*u);if(!C.home){C.home={p:m.position.clone(),q:m.quaternion.clone()}}
   if(m.parent!==scene)scene.attach(m);const A=big.bendArm(c.arm,FR[c.arm].base,UC);const tw=big.bob.localToWorld(A.p.clone());scene.worldToLocal(tw);const tq=big.bob.getWorldQuaternion(new THREE.Quaternion()).multiply(A.qt).multiply(FR[c.arm].q0);
   m.position.copy(C.home.p).lerp(tw,e);m.position.y+=Math.sin(Math.PI*e)*.4;m.quaternion.copy(C.home.q).slerp(tq,e);m.scale.setScalar(SC+(1-SC)*e);DRESS(c,1);   /* (a pair goes home still wearing its face: it stays the same card) */
   if(u>=1){big.bob.attach(m);C.st='arm';C.home=null}}});
 /* the game's cards stay as they are after the game; only when the sheet is left (stop) do they fade back, softly, to the octopus's own */
 if(PG.undress==='after'&&PG.cs.every(C=>C.st==='arm'))PG.undress=t+.4;
 if(typeof PG.undress==='number'&&PG.cs.every(C=>C.st==='arm')){const k=1-Math.max(0,Math.min(1,(t-PG.undress)/1.2));cards.forEach(c=>DRESS(c,k));if(k<=0)PG.undress=null}
 if(PG.mode==='deal'&&PG.cs.every(C=>C.st==='table'))PSAY('turn',{turns:0});
 return busy};
let JOY=0;
run({target:K.game?PGCAM:center,dist:K.game?4.8:5.2,height:K.game?3.1:1.4,focusY:K.game?.35:.65,yaw:.25,ext,fixed:!!K.game,update(t){
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 if(PET.on&&PET.t0===t&&ext.cam){big.g.updateMatrixWorld();let bd=-9;for(let j=0;j<NA;j++){const tip=big.bob.localToWorld(big.bendArm(j,AR[j].curve.getPointAt(.86),.86).p.clone()),c=big.bob.localToWorld(V(0,.4,0)),d=tip.sub(c).setY(0).normalize().dot(ext.cam.clone().sub(c).setY(0).normalize());if(d>bd){bd=d;waveArm=j}}}   /* noticed: the arm nearest us waves hello */
 const joy0=Math.max(PG.happy!=null&&t-PG.happy<1.4?Math.sin(Math.min(1,(t-PG.happy)/1.4)*Math.PI):0,PG.party!=null&&t-PG.party<3?Math.sin(Math.min(1,(t-PG.party)/3)*Math.PI):0);
 JOY+=(joy0-JOY)*(1-Math.exp(-dt*4));const joy=JOY;   /* (eased: one ripple flows into the next, never jumps) */
 const wave=j=>(j===waveArm?pp*(.34+.16*Math.sin(t*7.5)):0)+joy*.3*Math.sin(t*6+j*.8);   /* (a pair: its arms ripple; all four pairs: a long happy ripple) */
 const GB=PGSTEP(t,dt);if(GB||PG.mode!=='idle'&&PG.mode!=='won'){pass.next=Math.max(pass.next,t+6)}   /* (no passing round while the cards are out) */
 if(t>pass.next&&t-pass.t0>12){pass.t0=t;pass.next=t+16+Math.random()*8;pass.done=false}
 const pt=t-pass.t0,PH=1.1,STEP=.42,on=pt<NA*STEP+PH;
 const hopK=k=>{const x=(pt-k*STEP)/PH;return x<=0?0:x>=1?1:.5-.5*Math.cos(Math.PI*x)};
 if(pass.t0>0&&!on&&!pass.done){cards.forEach(c=>c.arm=(c.arm+1)%NA);pass.done=true}   /* hand over before drawing: no frame at the old arm */
 const br=octoLife(big,t,dt,0,j=>{if(!on)return wave(j);const give=hopK(j),take=hopK((j+NA-1)%NA);return .26*Math.sin(Math.PI*give)+.26*Math.sin(Math.PI*take)+wave(j)});
 big.bob.rotation.set(wob(t,1)*.04,.25*Math.sin(t*.11),wob(t,2)*.04);
 cards.forEach((c,ci)=>{if(PG.cs[ci].st!=='arm')return;const a=c.arm,b2=(a+1)%NA,k=on?hopK(a):0;const A=big.bendArm(a,FR[a].base,UC);
  if(k<=0){c.m.position.copy(A.p);c.m.quaternion.copy(A.qt).multiply(FR[a].q0);return}
  const Bf=big.bendArm(b2,FR[b2].base,UC);tmpP.copy(A.p).lerp(Bf.p,k);tmpP.y+=.16*Math.sin(Math.PI*k);c.m.position.copy(tmpP);
  qa.copy(A.qt).multiply(FR[a].q0);qb.copy(Bf.qt).multiply(FR[b2].q0);c.m.quaternion.copy(qa).slerp(qb,k)});
 /* the little one's card: hand it over (decide the new arm before drawing, so there is never a frame at the old one) */
 if(t>hop.next){hop.from=hop.to;hop.to=(hop.from+(Math.random()<.5?1:NA-1))%NA;hop.t0=t;hop.next=t+HOP+4+Math.random()*4}
 const x=Math.min(1,Math.max(0,(t-hop.t0)/HOP)),k=.5-.5*Math.cos(Math.PI*x),lift=Math.sin(Math.PI*x);
 octoLife(small,t,dt,2.1,j=>(j===hop.from||j===hop.to)?.28*lift:0);
 const A=small.bendArm(hop.from,FR[hop.from].base,UC),B2=small.bendArm(hop.to,FR[hop.to].base,UC);
 tmpP.copy(A.p).lerp(B2.p,k);tmpP.y+=.18*lift;sc.position.copy(tmpP);
 qa.copy(A.qt).multiply(FR[hop.from].q0);qb.copy(B2.qt).multiply(FR[hop.to].q0);sc.quaternion.copy(qa).slerp(qb,k);
 /* watching the big one */
 big.g.updateMatrixWorld();const tgt=big.bob.localToWorld(V(0,.9,0));
 let look=Math.atan2(tgt.x-small.g.position.x,tgt.z-small.g.position.z)+.12*Math.sin(t*.4);
 let dl=look-small.g.rotation.y;dl=Math.atan2(Math.sin(dl),Math.cos(dl));small.g.rotation.y+=dl*(1-Math.exp(-dt*1.5));
 small.bob.rotation.set(-.12+wob(t,7)*.04,0,wob(t,8)*.04);
 /* heat: warm cheeks, the top of the mantle with each breath, the arm tips that hold the cards */
 big.g.updateMatrixWorld();small.g.updateMatrixWorld();
 [-1,1].forEach((s,i)=>put(big,i,big.bob,V(s*.16,.6,.24),.08,.45));
 put(big,2,big.bob,V(0,1.25,-.08),.16,.3+.12*br);
 put(big,3,big.bob,V(0,-9,0),.07,0);
 for(let j=0;j<NA;j++)put(big,4+j,big.bob,big.bendArm(j,AR[j].curve.getPointAt(.86),.86).p,.07,.5);
 [-1,1].forEach((s,i)=>put(small,i,small.bob,V(s*.16,.6,.24),.08,.55));
 put(small,2,small.bob,V(0,1.25,-.08),.16,.38);
 put(small,3,small.bob,sc.position.clone(),.07,.45);                             /* the tip that holds its card */
}});

});

ECO.register('colibries',function(K){
/* ===== Trochilus gemini — two hummingbirds, circling each other (Omoda) · thermal look ===== */
const {blinker,fieldNormals,organic,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x03050a);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};

/* two palettes: an emerald one and an electric-blue one, both heating to gold and hot pink; the beak is black */
const HOT=[0xfff36a,0xffb21a,0xff3a6a,0xff1ab0];
const PALS=[{cold:[0x007a5a,0x16f0a0,0xd8fff0],hot:HOT},{cold:[0x0a28d0,0x2aa8ff,0xd8f0ff],hot:HOT}];
const INK={cold:[0x050409,0x15111f,0x3a3150],hot:[0x2a1830,0x3a1c3a,0x4a1f40,0x5a2040]};

/* ================= one piece: a chubby round body, a round head, a long needle of a beak, a forked tail ================= */
const HC=[0,.07,.13],HR=.082;
const EYE=[-1,1].map(s=>{const d=nrm([s*.78,.32,.52]);return {d,p:HC.map((c,i)=>c+d[i]*HR)}});
const bodyF=(x,y,z)=>{let d=ell(x,y,z,0,-.005,-.01,.092,.096,.13);
 d=smin(d,sph(x,y,z,...HC,HR),.06);
 /* the tail: a thin fan of feathers with a notch in the middle */
 const tl=smax(ell(x,y,z,0,-.03,-.2,.05,.009,.1),-ell(x,y,z,0,-.03,-.31,.018,.05,.05),.012);
 d=smin(d,tl,.045);
 for(const e of EYE)d=smax(d,-sph(x,y,z,e.p[0]+e.d[0]*.006,e.p[1]+e.d[1]*.006,e.p[2]+e.d[2]*.006,.026),.014);   /* deep sockets */
 return d};
const beakF=(x,y,z)=>cone(x,y,z,0,.066,.19,0,.062,.235,.013,.011);              /* only the base of the beak: the needle is its own smooth tube */
const main=(x,y,z)=>smin(bodyF(x,y,z),beakF(x,y,z),.02);
const geo=fieldNormals(smoothMesh(surfaceNets(main,[-.14,-.13,-.34],[.14,.18,.26],.003),8),main,.0015);
weigh(geo,'aZone',(x,y,z)=>sstep(.212,.235,z));
weigh(geo,'aTail',(x,y,z)=>sstep(-.11,-.28,z));

/* wings: long, narrow, pointed blades, swept back a little */
const WL=.3;
const wingGeo=s=>{const f=(x,y,z)=>{const X=s*x,u=X/WL;
  const ch=.046*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,u),2.4)))*(.75+.25*sstep(-.05,.3,u))+.003;   /* chord: a long blade with a round tip */
  const zc=-.022*u*u-.012+.008*Math.sin(u*Math.PI),th=.0065*(1-.4*u)+.0025;                            /* gently swept back, thinner at the tip */
  const k=Math.hypot((z-zc)/ch,y/th);                                                      /* an elliptic section: rounded edges */
  return Math.max((k-1)*th*.9,Math.max(-X-.005,X-WL)*.5)};
 const g=smoothMesh(surfaceNets(f,[s>0?-.02:-.33,-.02,-.1],[s>0?.33:.02,.02,.07],.0022),6);return fieldNormals(g,f,.0012)};
const WG=[-1,1].map(wingGeo);

/* the needle of the beak: a smooth, straight black tube with a sharp tip, starting inside the base */
const BEAK=organic(new THREE.LineCurve3(V(0,.063,.22),V(0,.05,.41)),u=>(.0115-.008*u)*Math.sqrt(Math.min(1,(1-u)/.06))+.0004,90,20);
const Mk=thermalMat(INK,{spots:6}).m;
const birds=PALS.map((pal,b)=>{
 const U={uTl:{value:0}};
 const T=thermalMat(pal,{uniforms:U,attrs:'attribute float aTail;',deform:`P.y+=uTl*aTail*.06;P.z+=abs(uTl)*aTail*.01;`,spots:6,zone:INK});
 const Mw=thermalMat(pal,{spots:6,lift:.25}).m;Mw.uniforms.uS.value=T.spots;Mw.uniforms.uI.value=T.heat;
 const g=new THREE.Group();scene.add(g);
 const body=new THREE.Group();body.rotation.x=-.75;g.add(body);           /* hovering: tilted up */
 body.add(tmesh(geo,T.m));
 body.add(tmesh(BEAK,Mk));
 const EYES=[];EYE.forEach(e=>{const m=darkEye(.017);EYES.push(m);m.scale.set(1,1.1,.6);m.position.set(...e.p).addScaledVector(V(...e.d),-.018);m.lookAt(m.position.clone().add(V(...e.d)));body.add(m)});
 const wings=[-1,1].map((s,i)=>{const p=new THREE.Group();p.position.set(s*.045,.055,.03);body.add(p);
  const o=new THREE.Group();p.add(o);o.add(tmesh(WG[i],Mw));return {p,o,s}});
 return {g,body,wings,U,T,ph:b*Math.PI,blink:blinker(EYES)}});

/* ================= life: the two fly round each other, face to face, rising and dipping in turn ================= */
const W=new THREE.Vector3(),put=(B,i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));B.T.spots[i].set(W.x,W.y,W.z,r);B.T.heat[i]=I};
const center=new THREE.Object3D();center.position.y=1.1;scene.add(center);
/* life, loose: each hummingbird flies on its own — a quick dart to a new spot, a hover there (bobbing, the tail flicking),
   another dart; now and then one chases the other for a moment. they keep apart, lean forward as they dart and stand up
   to hover, and turn fast, as hummingbirds do.
   a handle for the universe: ext.ok(worldPoint) can refuse a spot (inside the crown, too close to the trunk or the hive) */
const PET={p:0,v:0,on:0,t0:-9};const ext={ok:null,pet:0,meet:null,hold:false,look:null,eye:null,tap:0},KS={on:0,t0:-9,seen:0};   /* hold: on show — no more darting, they hover where they are */let meet=null;   /* meet: where they come together (world), for the bubble */
const AREA={x:1.6,y:[.55,1.25],z:1.3};   /* (a ceiling: they never climb into the crown, and their bubble stays close) */
const st=birds.map((B,b)=>({p:V((b?.4:-.4),1.1,0),v:V(),goal:V((b?.4:-.4),1.1,0),hold:1+b,head:0,chase:0}));
const pick=(s,b)=>{for(let k=0;k<20;k++){const g=V((Math.random()*2-1)*AREA.x,AREA.y[0]+Math.random()*(AREA.y[1]-AREA.y[0]),(Math.random()*2-1)*AREA.z);
  const d=g.distanceTo(s.p);if(d<.35||d>1.6)continue;if(st[1-b].goal.distanceTo(g)<.45)continue;
  if(ext.ok){scene.updateMatrixWorld();if(!ext.ok(scene.localToWorld(g.clone())))continue}return g}return s.p.clone()};
let lastT=0;
run({target:center,dist:2.8,height:.22,focusY:0,yaw:.3,follow:true,ext,update(t){
 birds.forEach(b=>b.blink(t));
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 /* noticed: they meet halfway, face to face, and touch beaks (they fly there on their own springs: no jump) */
 if(ext.pet>.5&&!meet&&!ext.hold){const m=st[0].p.clone().add(st[1].p).multiplyScalar(.5),d=st[0].p.clone().sub(st[1].p).setY(0);if(d.lengthSq()<1e-6)d.set(1,0,0);d.normalize();meet={m,d};st.forEach(s=>s.chase=0);scene.updateMatrixWorld();ext.meet=scene.localToWorld(m.clone())}
 /* a kiss, asked for in their sheet: they come together and touch beaks for three seconds, then go back to their places watching the pointer */
 if((ext.tap||0)!==KS.seen&&!KS.on){KS.seen=ext.tap;const m=st[0].p.clone().add(st[1].p).multiplyScalar(.5),d=st[0].p.clone().sub(st[1].p).setY(0);if(d.lengthSq()<1e-6)d.set(1,0,0);d.normalize();meet={m,d};st.forEach(s=>s.chase=0);scene.updateMatrixWorld();ext.meet=scene.localToWorld(m.clone());KS.on=1;KS.t0=t;KS.back=st.map(s=>s.p.clone())}
 KS.seen=ext.tap||0;
 if(KS.on&&t-KS.t0>3.6){KS.on=0;meet=null;ext.meet=null;st.forEach((s,b)=>{s.goal.copy(KS.back[b]);s.hold=1.5})}
 if(ext.pet<.2&&meet&&!KS.on){meet=null;ext.meet=null;st.forEach((s,b)=>{s.goal.copy(s.p);s.hold=.8+b*.6})}
 center.position.lerp(st[0].p.clone().add(st[1].p).multiplyScalar(.5),.02);
 birds.forEach((B,b)=>{const s=st[b],o=st[1-b];
  if(meet){s.goal.copy(meet.m).addScaledVector(meet.d,KS.on?(b?-.158:.158):(b?-.17:.17));s.hold=1}
  if(ext.hold&&meet&&!KS.on){meet=null;ext.meet=null}   /* (on show they never come together: they hover a little apart, each watching the pointer) */
  if(ext.hold&&!meet){s.chase=0;s.hold=Math.max(s.hold,.5);if(!st.hg&&ext.eye){const m=st[0].p.clone().add(st[1].p).multiplyScalar(.5),e=scene.worldToLocal(ext.eye.clone()).sub(m).setY(0),d=V(e.z,0,-e.x);if(d.lengthSq()<1e-6)d.set(1,0,0);d.normalize();if(d.dot(st[0].p.clone().sub(st[1].p))<0)d.negate();st[0].goal.copy(m).addScaledVector(d,.3);st[1].goal.copy(m).addScaledVector(d,-.3);st.hg=1}   /* (side by side as seen from the camera, never one behind the other) */}
  if(!ext.hold)st.hg=0;
  s.hold-=dt;if(!meet&&s.hold<=0&&!s.chase){if(Math.random()<.15&&!o.chase){s.chase=2.2+Math.random()}else{s.goal.copy(pick(s,b))}s.hold=1.2+Math.random()*2.2}
  if(s.chase>0){s.chase-=dt;s.goal.copy(o.p).add(V(Math.sin(t*2)*.25,.05,Math.cos(t*2)*.25));if(s.chase<=0){s.chase=0;s.goal.copy(pick(s,b))}}
  /* a stiff spring with damping: a quick dart that settles into a hover, no overshoot */
  const toG=s.goal.clone().sub(s.p),sep=s.p.clone().sub(o.p),sd=sep.length();
  const acc=toG.multiplyScalar(14).addScaledVector(s.v,-7.5);const mn=meet?(KS.on?.298:.3):.35;   /* (a kiss: the beaks only just cross) */   /* (close, face to face, but the beaks never touch) */if(sd<mn)acc.addScaledVector(sep.normalize(),(mn-sd)*40);
  s.v.addScaledVector(acc,dt);s.p.addScaledVector(s.v,dt);
  const sp=s.v.length(),hov=Math.max(0,1-sp/.6);
  B.g.position.copy(s.p).add(V(0,.03*Math.sin(t*2.6+b*1.7)*hov+.012*Math.sin(t*9+b),0));
  /* heading: along the dart; while hovering, towards the other bird or the next spot */
  let want=sp>.12?Math.atan2(s.v.x,s.v.z):Math.atan2(o.p.x-s.p.x,o.p.z-s.p.z);
  if(ext.look&&!meet&&sp<.2){const q=scene.worldToLocal(ext.look.clone());want=Math.atan2(q.x-s.p.x,q.z-s.p.z)}let dh=want-s.head;dh=Math.atan2(Math.sin(dh),Math.cos(dh));s.head+=dh*(1-Math.exp(-dt*7));
  const roll=Math.max(-.35,Math.min(.35,-dh*1.2*(1-hov)));
  B.g.rotation.set(0,s.head,roll+.06*Math.sin(t*.9+b));
  B.body.rotation.x=-.75+.55*Math.min(1,sp/.9)+.05*Math.sin(t*1.7+b*2);                 /* leaning forward into the dart, upright to hover */
  /* wings: a fast figure-of-eight; the tail flicks to steer */
  const w=t*58+b*1.3;
  B.wings.forEach(W2=>{W2.o.rotation.set(.35*Math.sin(w*2)+.1,W2.s*(.95*Math.sin(w)),W2.s*(.25+.15*Math.cos(w)))});
  B.U.uTl.value=.4*Math.sin(t*2.3+b*1.7)+.2*Math.sin(t*5.1+b);
  /* heat: the glowing throat, a warm chest, warm shoulders from all that beating */
  B.g.updateMatrixWorld();
  put(B,0,B.body,V(0,.01,.15),.05,.75);
  put(B,1,B.body,V(0,-.04,.07),.08,.22);
  B.wings.forEach((W2,i)=>put(B,2+i,W2.p,V(W2.s*.03,0,0),.05,.5));
  put(B,4,B.body,V(0,.12,.13),.045,.25);put(B,5,B.body,V(0,-9,0),.1,0);
 });
}});

});

ECO.register('carpintero',function(K){
/* ===== Picus signator — the woodpecker on a bare graphite tree (Signaturit) · thermal creature, matte prop ===== */
const {growable,growMat,heavy,blinker,propsLook,relax,fieldNormals,organic,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x04040a);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};
const PROPS=propsLook();

/* palettes: a slate-cyan bird with a red crown and dark wings */
const BIRD={cold:[0x00508a,0x18b0e8,0xd8f6ff],hot:[0xfff36a,0xffb21a,0xff5a3a,0xff1a5a]};
const CROWN={cold:[0xd8002a,0xff3a3a,0xffd6d0],hot:[0xfff36a,0xffc21a,0xff6a2a,0xff2a3a]};
const WINGC={cold:[0x061428,0x18304e,0x4a6688],hot:[0x2a1830,0x3a1c3a,0x4a1f40,0x5a2040]};
const INK={cold:[0x050409,0x15111f,0x3a3150],hot:[0x2a1830,0x3a1c3a,0x4a1f40,0x5a2040]};
const NS=8;
const base=thermalMat(BIRD,{spots:NS});const SP=base.spots,HE=base.heat;
const share=m=>{m.uniforms.uS.value=SP;m.uniforms.uI.value=HE;return m};

/* ================= the tree (a prop): a thin, tall, gently curving trunk with a few bare branches — matte graphite ================= */
const tree=new THREE.Group();scene.add(tree);
const TRK=new THREE.CatmullRomCurve3([[0,0,0],[.04,.9,0],[-.03,1.8,.02],[.04,2.7,0],[.01,3.5,0]].map(p=>V(...p)));
const trR=u=>.16*(1-.62*u)+.07*Math.exp(-u*16)+.008;
const Mg=PROPS.mat();
/* where the beak strikes, the bark takes the bird's heat: a small thermal mark that glows and fades */
const HIT={pos:{value:new THREE.Vector4(0,-99,0,.05)},amt:{value:0}};
/* and in its game, wherever you peck the tree it warms there too: a few marks that build up with each click and fade */
const MK={pos:{value:[...Array(8)].map(()=>new THREE.Vector4(0,-99,0,.07))},amt:{value:new Array(8).fill(0)}};
Mg.onBeforeCompile=sh=>{sh.uniforms.uHit=HIT.pos;sh.uniforms.uHitA=HIT.amt;sh.uniforms.uMk=MK.pos;sh.uniforms.uMkA=MK.amt;
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvWp=transformed;');
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;uniform vec4 uHit;uniform float uHitA;uniform vec4 uMk[8];uniform float uMkA[8];')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{vec3 d=vWp-uHit.xyz;float h=exp(-dot(d,d)/(uHit.w*uHit.w))*uHitA;\n for(int i=0;i<8;i++){vec3 e=vWp-uMk[i].xyz;h+=exp(-dot(e,e)/(uMk[i].w*uMk[i].w))*uMkA[i];}h=min(h,1.);\n vec3 c=h<.5?mix(vec3(.55,.05,.45),vec3(1.,.25,.35),h*2.):mix(vec3(1.,.25,.35),vec3(1.,.85,.3),(h-.5)*2.);\n totalEmissiveRadiance+=c*h*1.6;}')};
const GROW={value:1e4};tree.userData.grow=GROW;tree.userData.growEnd=1.4;growMat(Mg,GROW);   /* (the arrival draws it: the trunk from its foot up, each branch as the trunk reaches it) */
tree.add(new THREE.Mesh(growable(organic(TRK,u=>trR(u)*Math.pow(Math.min(1,(1-u)/.07),.5),260,36),TRK,0,1),Mg));   /* (the top closes softly, into a rounded point) */
[[.5,2.1,.95,.5],[.6,-.9,.8,.42],[.7,.4,.7,.36],[.78,-2.6,.6,.3],[.86,1.3,.5,.26],[.92,-1.5,.38,.2]].forEach(([u,a,len,r])=>{
 const p=TRK.getPointAt(u),d=V(Math.cos(a),0,Math.sin(a));
 const c=new THREE.CatmullRomCurve3([p.clone().addScaledVector(d,-.02),p.clone().addScaledVector(d,len*.4).add(V(0,len*.28,0)),p.clone().addScaledVector(d,len*.78).add(V(0,len*.66,0)),p.clone().addScaledVector(d,len).add(V(0,len,0))]);
 tree.add(new THREE.Mesh(growable(organic(c,uu=>trR(u)*.62*r*2.2*(1-.72*uu)*Math.pow(Math.min(1,(1-uu)/.16),.55)+.0025,90,16),c,u-.03,.22+.42*len),Mg))});

/* ================= the woodpecker: a slim body, a round head with a pointed red crest, dark wings folded on its flanks, a stiff spiky tail ================= */
const HC=[0,.178,.045],HR=.066,PV=[-.03,-.03];
const EYE=[-1,1].map(s=>{const d=nrm([s*.82,.22,.5]);return {d,p:[HC[0]+d[0]*HR,HC[1]+d[1]*HR*.97,HC[2]+d[2]*HR*1.06]}});
const tilt=(y,z,a,cy,cz)=>{const c=Math.cos(a),s=Math.sin(a),Y=y-cy,Z=z-cz;return [c*Y-s*Z+cy,s*Y+c*Z+cz]};
const torso=(x,y,z)=>smin(ell(x,y,z,0,-.01,0,.07,.14,.078),ell(x,y,z,0,.078,.032,.052,.068,.058),.05);
const tailF=(x,y,z)=>{let d=1e9;const [ty,tz]=tilt(y,z,.25,-.12,-.01);
 for(const [dx,l] of [[-.024,.13],[0,.15],[.024,.13]])d=smin(d,cone(x,ty,tz,dx*.4,-.12,-.01,dx,-.12-l,-.004,.026,.003),.018);
 return smax(d,Math.abs(tz+.004)-.011,.006)};
const crestF=(x,y,z)=>smin(ell(x,y,z,0,.218,.035,.048,.034,.055),cone(x,y,z,0,.228,.022,0,.265,-.07,.034,.006),.03);
const headF=(x,y,z)=>{let d=ell(x,y,z,...HC,HR,HR*.97,HR*1.06);
 d=smin(d,cone(x,y,z,0,.175,.095,0,.17,.118,.022,.017),.016);
 d=smin(d,crestF(x,y,z),.025);
 for(const e of EYE)d=smax(d,-sph(x,y,z,e.p[0]+e.d[0]*.005,e.p[1]+e.d[1]*.005,e.p[2]+e.d[2]*.005,.02),.01);
 return d};
const birdF=(x,y,z)=>smin(smin(torso(x,y,z),headF(x,y,z),.045),tailF(x,y,z),.025);
const bgeo=relax(smoothMesh(surfaceNets(birdF,[-.11,-.36,-.16],[.11,.3,.16],.0024),4),birdF,2,4,.0012);
weigh(bgeo,'aHead',(x,y,z)=>sstep(.0,.13,y));
weigh(bgeo,'aZone',(x,y,z)=>sstep(.006,-.004,crestF(x,y,z)-headF(x,y,z))*sstep(.19,.215,y));
const U={uPk:{value:0},uHY:{value:0},uCr:{value:0}};
const DEFORM=`vec2 pv=vec2(${PV[0]},${PV[1]});P.y+=aZone*uCr*.022;P.z-=aZone*uCr*.016;   /* the crest rises */
 P.xz=vec2(0.,pv.y)+rot2(P.xz-vec2(0.,pv.y),uHY*aHead);Nn.xz=rot2(Nn.xz,uHY*aHead);
 P.yz=pv+rot2(P.yz-pv,uPk*aHead);Nn.yz=rot2(Nn.yz,uPk*aHead);`;
const Tb=thermalMat(BIRD,{uniforms:U,attrs:'attribute float aHead;',deform:DEFORM,spots:NS,zone:CROWN});share(Tb.m);
const bird=new THREE.Group();tree.add(bird);bird.userData.arr={k:'pop',o:12};tree.userData.arr={k:'draw',o:0};   /* (arrival: the tree appears, its leaves come out, then the bird) */
/* the posture: the whole bird leans back from the bark, pivoting on its feet and tail */
const P0=V(0,-.1,.1),pose=new THREE.Group();pose.position.copy(P0);bird.add(pose);
const lean=new THREE.Group();lean.position.copy(P0).negate();pose.add(lean);
lean.add(tmesh(bgeo,Tb.m));
const headPivot=new THREE.Group();headPivot.position.set(0,PV[0],PV[1]);lean.add(headPivot);
const L=v=>V(v[0],v[1]-PV[0],v[2]-PV[1]);
const EYES=[];EYE.forEach(e=>{const m=darkEye(.015);EYES.push(m);m.scale.set(1,1.1,.6);m.position.copy(L(e.p)).addScaledVector(V(...e.d),-.013);m.lookAt(m.position.clone().add(V(...e.d)));headPivot.add(m)});
/* the beak: a long, straight chisel, black */
{const g=organic(new THREE.LineCurve3(V(0,.173,.105),V(0,.167,.215)),u=>(.018-.013*u)*Math.sqrt(Math.min(1,(1-u)/.06))+.0006,60,20);
 g.translate(0,-PV[0],-PV[1]);headPivot.add(tmesh(g,share(thermalMat(INK,{spots:NS}).m)))}
/* wings: a smooth blade on each flank, following the body but lifting away towards the tip, which crosses over the tail;
   the trailing edge is cut into feather tips; dark, lighter at the shoulder */
const flankX=(y,z)=>{let lo=0,hi=.14;for(let i=0;i<24;i++){const m=(lo+hi)/2;birdF(m,y,z)<0?lo=m:hi=m}return lo};      /* the real outside of the body, neck and tail included */
const wingGeo=side=>{const S=70,T=24,LEN=.335,pos=[],zn=[],idx=[];
 const grid=(outer)=>{for(let i=0;i<=S;i++){const s=i/S,y=.075-s*LEN;
   const w=.031*Math.pow(Math.sin(Math.PI*Math.min(1,.005+s*.99)),.6)+.001;
   const zc=-.042+.045*s*s;
   for(let j=0;j<=T;j++){const t=j/T*2-1;
    let ww=w;if(t>0&&s>.62)ww*=1-.14*Math.pow(Math.abs(Math.sin((s-.62)*Math.PI*8)),.7)*sstep(.62,.72,s);   /* the primaries' tips */
    const z=zc+t*ww,fx=flankX(Math.max(y,-.14),z)*(1-sstep(.75,1,s)*.35);
    const th=.0065*Math.sqrt(Math.max(0,1-t*t))*sstep(0,.12,s)*(1-sstep(.85,1,s)*.7);
    const x=fx+.0045+.024*s*s+(outer?th:-th*.4);
    pos.push(side*x,y,z);zn.push(.72+.28*sstep(.1,.6,s))}}};
 grid(true);grid(false);const off=(S+1)*(T+1);
 for(let i=0;i<S;i++)for(let j=0;j<T;j++){const a=i*(T+1)+j,b=a+T+1;
  if(side>0){idx.push(a,b,a+1,b,b+1,a+1);idx.push(off+a,off+a+1,off+b,off+b,off+a+1,off+b+1)}
  else{idx.push(a,a+1,b,b,a+1,b+1);idx.push(off+a,off+b,off+a+1,off+b,off+b+1,off+a+1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('aZone',new THREE.Float32BufferAttribute(zn,1));g.setIndex(idx);g.computeVertexNormals();return g};
const Mwg=share(thermalMat(BIRD,{spots:NS,zone:WINGC,side:THREE.DoubleSide,solid:true}).m);
const wings=[-1,1].map(s=>{const m=tmesh(wingGeo(s),Mwg);lean.add(m);return m});
/* feet: small claws, mostly tucked under the body */
{const f=(x,y,z)=>{let d=1e9;for(const s of [-1,1]){d=smin(d,cone(x,y,z,s*.033,-.07,.05,s*.038,-.075,.1,.01,.0045),.008);d=smin(d,cone(x,y,z,s*.033,-.07,.05,s*.042,-.098,.096,.009,.004),.008)}return d};
 var feet=tmesh(fieldNormals(smoothMesh(surfaceNets(f,[-.08,-.13,.02],[.08,-.04,.13],.002),5),f,.001),share(thermalMat(BIRD,{spots:NS}).m));lean.add(feet)}
/* on the trunk, facing the bark. The place is solved, not guessed: lean, and distance from the bark, so that
   the beak only just touches the bark at the bottom of a peck, the tail rests on it, and nothing ever goes inside it */
const BU=.42,BA=.95,PK0=-.2,PK1=.16;
const TS=[...Array(301)].map((_,i)=>{const u=i/300;return {p:TRK.getPointAt(u),r:trR(u)}});
const surfD=p=>{let b=1e9;for(const q of TS){const d=p.distanceTo(q.p)-q.r;if(d<b)b=d}return b};
const bp=TRK.getPointAt(BU),bd=V(Math.sin(BA),0,Math.cos(BA));
const tipL=L([0,.167,.215]);                                           /* the beak tip, in the head's frame */
const sampleIdx=[];{const n=bgeo.attributes.position.count;for(let i=0;i<n;i+=7)sampleIdx.push(i)}
const posed=(pk)=>{const P=bgeo.attributes.position,A=bgeo.attributes.aHead,out=[];
 headPivot.rotation.set(pk,0,0);bird.updateMatrixWorld(true);
 for(const i of sampleIdx){const w=A.getX(i),v=V(P.getX(i),P.getY(i)-PV[0],P.getZ(i)-PV[1]);v.applyAxisAngle(V(1,0,0),pk*w);v.add(V(0,PV[0],PV[1]));out.push(lean.localToWorld(v))}
 out.push(headPivot.localToWorld(tipL.clone()));return out};
const tailTip=(()=>{const P=bgeo.attributes.position;let b=0;for(let i=1;i<P.count;i++)if(P.getY(i)<P.getY(b))b=i;return V(P.getX(b),P.getY(b),P.getZ(b))})();
const best=heavy('posture',()=>{let best=null;
for(let th=-.5;th<=.35;th+=.02){pose.rotation.x=th;bird.rotation.y=BA+Math.PI;let d=.25;
 for(let k=0;k<4;k++){bird.position.copy(bp).addScaledVector(bd,trR(BU)+d);tree.updateMatrixWorld(true);
  const m=Math.min(...posed(PK1).map(surfD),...posed(PK0).map(surfD));d-=m-.003}
 bird.position.copy(bp).addScaledVector(bd,trR(BU)+d);tree.updateMatrixWorld(true);
 const tail=surfD(lean.localToWorld(tailTip.clone())),tip=surfD(posed(PK1).pop());
 const err=Math.abs(tip-.003)+.6*Math.abs(tail-.004);
 if(!best||err<best.err)best={th,d,err,tip,tail}}
return best});
pose.rotation.x=best.th;bird.position.copy(bp).addScaledVector(bd,trR(BU)+best.d);bird.rotation.y=BA+Math.PI;headPivot.rotation.set(PK0,0,0);tree.updateMatrixWorld(true);
{const tip=tree.worldToLocal(posed(PK1).pop());HIT.pos.value.set(tip.x,tip.y,tip.z,.06);headPivot.rotation.set(PK0,0,0)}
/* the claws reach the bark: slide them along until their tips just touch it */
{tree.updateMatrixWorld(true);const tips=[V(.04,-.075,.105),V(-.04,-.075,.105),V(.045,-.098,.096),V(-.045,-.098,.096)];
 const g=Math.min(...tips.map(p=>surfD(lean.localToWorld(p.clone()))));feet.position.z=Math.max(0,g-.002);
 feet.scale.z=1+Math.max(0,g-.002)*4}
console.log('posture: lean',best.th.toFixed(2),'beak gap',best.tip.toFixed(3),'tail gap',best.tail.toFixed(3));

/* the bird's glow on the graphite: cyan from its body, a little red from its crown, a warm flash where the beak strikes */
const gBody=PROPS.glow(0x2aa8ff,2.4,1.5);gBody.position.set(0,0,.06);lean.add(gBody);
const gCrown=PROPS.glow(0xff3a4a,1.2,.9);gCrown.position.set(0,.24,0);lean.add(gCrown);
const gHit=PROPS.glow(0xffa02a,0,.8);gHit.position.set(0,.17,.24);bird.add(gHit);

/* ================= life: quiet for a few seconds, glancing quickly from side to side; then two seconds of very fast pecking; quiet again ================= */
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));SP[i].set(W.x,W.y,W.z,r);HE[i]=I};
const st={mode:0,t0:0,until:2.5,look:0,goal:0,nextLook:0,warm:0};
let lastT=0;
const blink=blinker(EYES);
/* a handle for the universe: ext.emit collects where the beak struck (wood chips fall from there); ext.pecking says when it is at it */
const PET={p:0,v:0,on:0,t0:-9};const ext={emit:[],pecking:false,quiet:false,pet:0,cam:null,hold:false,flash:1,play:0},PL={p:0,v:0},WR=[];   /* quiet: not there yet (the universe's arrival) — no marks, no chips */let lastChip=0;
/* ================= the game (in its sheet, [PLAY]): ten seconds to make it peck as many times as you can — every click on the tree
   is one peck. the clock starts with your first click; the best count is kept ================= */
const GG={mode:'idle',t:0,t0:0,n:0,best:null,lp:-9,on:null};try{const b=+localStorage.getItem('carpBest');if(b)GG.best=b}catch(x){}
const GSET=(m,i)=>{GG.mode=m;if(GG.on)try{GG.on(m,Object.assign({n:GG.n,best:GG.best},i||{}))}catch(x){}};
ext.game={get mode(){return GG.mode},get count(){return GG.n},get best(){return GG.best},get left(){return GG.mode==='run'?Math.max(0,10-(GG.t-GG.t0)):GG.mode==='done'?0:10},set on(f){GG.on=f},
 start(){if(GG.mode==='run')return;GG.n=0;GSET('ready')},
 /* the tree (or the bird on it) under a ray */
 hit(ray){const rc=new THREE.Raycaster();rc.ray.copy(ray);const h=rc.intersectObject(tree,true)[0];return h?h.point:null},   /* (the point on the tree, or null) */
 tap(p){if(GG.mode==='ready'){GG.t0=GG.t;GSET('run')}if(GG.mode!=='run')return;GG.n++;GG.lp=GG.t;st.warm=Math.min(1,st.warm+.12);
  if(p&&p.isVector3){tree.updateMatrixWorld();const l=tree.worldToLocal(p.clone());let j=-1,bd=.12;MK.pos.value.forEach((m,i)=>{const d=Math.hypot(m.x-l.x,m.y-l.y,m.z-l.z);if(d<bd){bd=d;j=i}});
   if(j>=0){MK.amt.value[j]=Math.min(1.4,MK.amt.value[j]+.3);MK.pos.value[j].w=Math.min(.16,MK.pos.value[j].w+.006)}else{let w=0;MK.amt.value.forEach((a,i)=>{if(a<MK.amt.value[w])w=i});MK.pos.value[w].set(l.x,l.y,l.z,.07);MK.amt.value[w]=.55}}
  if(!ext.quiet){headPivot.updateMatrixWorld();ext.emit.push(headPivot.localToWorld(tipL.clone()))}if(GG.on)try{GG.on('tap',{n:GG.n})}catch(x){}},
 stop(){GG.mode='idle'}};
run({target:tree,dist:2.1,height:1.6,focusY:1.45,yaw:.9,ext,update(t){GG.t=t;
 if(GG.mode==='run'&&t-GG.t0>=10){const rec=GG.best==null||GG.n>GG.best;if(rec){GG.best=GG.n;try{localStorage.setItem('carpBest',GG.n)}catch(x){}}GSET('done',{record:rec})}
 const GA=GG.mode==='ready'||GG.mode==='run';   /* (in the game it pecks only when you click) */
 {const f=Math.exp(-Math.min(.05,t-lastT)*.45);for(let i=0;i<8;i++)MK.amt.value[i]*=f}   /* (the marks cool slowly) */
 blink(t);
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 PL.v+=(4.8*((ext.play||0)-PL.p)-4.4*PL.v)*dt;PL.p+=PL.v*dt;const pl0=Math.max(0,Math.min(1,PL.p)),pl=pl0*pl0*pl0*(pl0*(pl0*6-15)+10);   /* (a slower, critically damped spring, eased at both ends) */
 if((ext.play||0)>.5){if(st.mode===1){st.mode=0;st.t0=t}st.until=Math.max(st.until,t+.6)}   /* stroked in its sheet: it stops pecking… */
 if(ext.pet>.5&&st.mode===1){st.mode=0;st.t0=t;st.until=t+1}if(ext.pet>.5)st.until=Math.max(st.until,t+.6);   /* noticed: it stops pecking */
 if(GA){st.mode=0;st.until=t+1.5}
 if(t>st.until){st.mode=1-st.mode;st.t0=t;st.until=t+(st.mode?2:2.5+Math.random()*2)}
 const bt=t-st.t0;let pk=0;
 if(st.mode===1){pk=Math.pow(Math.max(0,Math.sin(bt*Math.PI*2*8.5)),.7)*sstep(0,.08,bt)*(1-sstep(1.85,2,bt));st.goal=0;st.warm=Math.min(1,st.warm+dt*1.6)}
 else{st.warm=Math.max(0,st.warm-dt*.6);if(t>st.nextLook){const opts=[-.75,-.4,0,.4,.75].filter(v=>Math.abs(v-st.goal)>.2);st.goal=opts[Math.floor(Math.random()*opts.length)];st.nextLook=t+.45+Math.random()*.5}}
 if(GA){const u=(t-GG.lp)/.11;pk=u>=0&&u<1?Math.sin(Math.PI*u):0;st.goal=0;st.warm=Math.max(0,st.warm-dt*.5)}   /* one quick strike per click */
 if(!GA&&(pp>.2||(ext.hold&&st.mode===0))&&ext.cam){headPivot.parent.updateMatrixWorld();const c=headPivot.parent.worldToLocal(ext.cam.clone());st.goal=-Math.max(-.9,Math.min(.9,Math.atan2(c.x,c.z)))*.9;st.nextLook=t+.6}   /* and turns its head to us */
 st.look+=(st.goal-st.look)*(1-Math.exp(-dt*(st.mode?8:(pp>.2?6:16))));U.uCr.value=pp;
 U.uPk.value=PK0+pk*(PK1-PK0);U.uHY.value=st.look;
 ext.pecking=st.mode===1&&!ext.quiet;if(!ext.quiet&&st.mode===1&&pk>.9&&t-lastChip>.32&&Math.random()<.6){lastChip=t;headPivot.updateMatrixWorld();ext.emit.push(headPivot.localToWorld(tipL.clone()))}
 headPivot.rotation.set(U.uPk.value,-U.uHY.value,0,'XYZ');
 
 const qk=ext.quiet?0:1;gHit.intensity=(pk*2.5*st.warm+st.warm*.4)*qk*ext.flash;HIT.amt.value=Math.min(1,st.warm*.85+pk*.25*st.warm)*qk;
 /* heat: the red crown, a warm chest, the beak warming as it works */
 tree.updateMatrixWorld();
 /* …its wings lift a little away from its flanks, and it glows warmer all over (crown, chest, cheeks) */
 if(!WR.length)wings.forEach(w=>WR.push(w.rotation.clone()));wings.forEach((w,i)=>{const sd=i?1:-1,f=(Math.sin(t*2.6)*.5+.5)*.05*pl;w.rotation.set(WR[i].x-.12*pl,WR[i].y,WR[i].z+sd*(.28*pl+f))});
 put(0,headPivot,L([0,.23,-.03]),.04,.25);
 put(1,lean,V(0,.02,.06),.07,.3);
 put(3,lean,V(0,-.06,.02),.05,0);put(4,headPivot,L([0,.19,.06]),.03,0);   /* (no extra spots of its own: it warms only like the cat, through the general glow) */
 put(2,headPivot,L([0,.172,.11]),.035,.1+st.warm*.4);
 for(let i=5;i<NS;i++){SP[i].set(0,-99,0,.1);HE[i]=0}
}});

});

ECO.register('abeja',function(K){
/* ===== Vespa laborans — three wasps flying round the hive that hangs from the tree (Mainder) · thermal look ===== */
const {relax,fieldNormals,organic,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x04030a);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};

/* palettes: lemon wasps with ink-dark markings; a honey-amber hive */
const WASP={cold:[0xff9a00,0xffe01a,0xfffbd0],hot:[0xff6a2a,0xff2a6a,0xe01aa8,0xa01ad8]};
const INK={cold:[0x07061a,0x1a1636,0x4a4270],hot:[0x3a1a40,0x4a1c4a,0x5a1f50,0x6a2050]};
const HEX={cold:[0x9a3200,0xff8a0a,0xffd870],hot:[0xfff2a0,0xffd24a,0xffa21a,0xff6a1a]};     /* honey: deep amber in the shadows, gold in the light */
const WING={cold:[0x6a8aff,0xd8e4ff,0xffffff],hot:[0xfff36a,0xffb21a,0xff3a6a,0xff1ab0]};

/* ================= the hive: a honey-coloured comb hanging from a branch by a short stalk — soft bands round it, a dark doorway,
   drops gathering at its tip and falling now and then ================= */
const HR=.3;
const hiveBody=(x,y,z)=>{let d=ell(x,y,z,0,-.03,0,.2,.26,.19);
 d=smin(d,ell(x,y,z,0,.12,0,.15,.14,.145),.08);                                    /* narrower towards the top */
 d=smin(d,cone(x,y,z,0,.22,0,0,.44,0,.034,.018),.05);                             /* the stalk it hangs by */
 d-=.011*Math.pow(Math.abs(Math.sin((y+.02)*24)),6)*sstep(.3,.18,y);                /* the soft bands of the comb */
 d=smax(d,-ell(x,y,z,0,-.09,.19,.035,.026,.05),.012);                              /* the doorway */
 return d};
/* where the drops hang from: under the hive's lower curve */
const under=x=>{let y=-.05;while(hiveBody(x,y,0)<0)y-=.002;return y};
const DR=[[-.07,.1,.02,0],[.0,.16,.022,1.7],[.08,.07,.018,3.1]].map(([x,L,r,ph])=>({x,y:under(x)+.012,L,r,ph}));
const dripF=(x,y,z)=>{let d=1e9;for(const D of DR){d=Math.min(d,smin(cone(x,y,z,D.x,D.y+.01,0,D.x,D.y-D.L,0,D.r*.9,D.r*.45),sph(x,y,z,D.x,D.y-D.L-D.r*.6,0,D.r),.03))}return d};
const hexF=(x,y,z)=>smin(hiveBody(x,y,z),dripF(x,y,z),.035);
const hgeo=relax(smoothMesh(surfaceNets(hexF,[-.26,-.62,-.24],[.26,.48,.24],.0036),4),hexF,2,4,.0015);
/* each drop slowly stretches and recovers, as if it were about to fall */
{const p=hgeo.attributes.position,a=new Float32Array(p.count),ph=new Float32Array(p.count),cx=new Float32Array(p.count);
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);let bi=0,bd=9;DR.forEach((D,k)=>{const dd=Math.abs(x-D.x);if(dd<bd){bd=dd;bi=k}});
  const D=DR[bi];a[i]=bd<.06?sstep(D.y,D.y-D.L-D.r,y):0;ph[i]=D.ph;cx[i]=D.x}
 hgeo.setAttribute('aDr',new THREE.BufferAttribute(a,1));hgeo.setAttribute('aPh',new THREE.BufferAttribute(ph,1));hgeo.setAttribute('aCx',new THREE.BufferAttribute(cx,1))}
const NS=8;
const Th=thermalMat(HEX,{spots:NS,gloss:1,lift:.08,zone:{cold:[0x6a2000,0xc06a10,0xf0b050],hot:HEX.hot},zoneAttr:false,zoneGLSL:'(smoothstep(.09,.0,abs(fract((p.y+.02)*24./6.2832)-.5)-.4)*smoothstep(.3,.18,p.y)*.8)',attrs:'attribute float aDr;attribute float aPh;attribute float aCx;',deform:`float st=.5+.5*sin(uT*.7+aPh);P.y-=aDr*aDr*(.015+.045*st*st);P.x=aCx+(P.x-aCx)*(1.-aDr*.12*st);P.z*=1.-aDr*.12*st;`});
const SP=Th.spots,HE=Th.heat;
const share=m=>{m.uniforms.uS.value=SP;m.uniforms.uI.value=HE;return m};
const hex=new THREE.Group();hex.position.set(0,1.1,0);scene.add(hex);
const hexSpin=new THREE.Group();hex.add(hexSpin);hexSpin.add(tmesh(hgeo,Th.m));
/* drops that let go now and then and fall away */
const dropG=new THREE.SphereGeometry(1,24,16);{const p=dropG.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>0){p.setX(i,p.getX(i)*(1-.55*y));p.setZ(i,p.getZ(i)*(1-.55*y));p.setY(i,y*1.6)}}dropG.computeVertexNormals()}
const Md=share(thermalMat(HEX,{spots:NS,gloss:1,lift:.1}).m);
const drops=[0,1].map(k=>{const m=tmesh(dropG,Md);scene.add(m);return {m,D:DR[k+1],t0:-9,next:2+k*3,from:V()}});

/* ================= a wasp: one piece — round head with big eyes and little mandibles, a thorax, the thin waist, a pointed striped abdomen ================= */
const HC=[0,.012,.125];
const EYE=[-1,1].map(s=>{const d=nrm([s*.85,.18,.5]);return {d,p:[HC[0]+d[0]*.046,HC[1]+d[1]*.042,HC[2]+d[2]*.036]}});
const headF=(x,y,z)=>{let d=ell(x,y,z,...HC,.046,.042,.036);
 for(const s of [-1,1])d=smin(d,cone(x,y,z,s*.014,-.018,.15,s*.006,-.03,.172,.008,.004),.008);   /* mandibles */
 for(const e of EYE)d=smax(d,-sph(x,y,z,e.p[0]+e.d[0]*.004,e.p[1]+e.d[1]*.004,e.p[2]+e.d[2]*.004,.019),.008);
 return d};
const thoF=(x,y,z)=>smin(ell(x,y,z,0,.012,.05,.04,.038,.052),ell(x,y,z,0,.03,.03,.03,.02,.03),.02);
const abdF=(x,y,z)=>{let d=ell(x,y,z,0,-.01,-.125,.05,.046,.09);
 return smin(d,cone(x,y,z,0,-.02,-.19,0,-.032,-.235,.022,.0015),.03)};             /* tapering to the sting */
const petF=(x,y,z)=>cone(x,y,z,0,.008,.004,0,-.002,-.045,.011,.013);
const waspF=(x,y,z)=>smin(smin(smin(headF(x,y,z),thoF(x,y,z),.02),petF(x,y,z),.012),abdF(x,y,z),.014);
const wgeo=relax(smoothMesh(surfaceNets(waspF,[-.075,-.075,-.26],[.075,.075,.2],.0022),4),waspF,2,4,.001);
weigh(wgeo,'aAbd',(x,y,z)=>sstep(-.02,-.05,z));
weigh(wgeo,'aZone',(x,y,z)=>{
 if(z<-.03){const s=.5+.5*Math.sin((z+.07)*78);return sstep(.38,.56,s)*sstep(-.05,-.075,z)+sstep(-.03,-.045,z)*(1-sstep(-.05,-.075,z))}   /* the waist dark, then stripes */
 if(z<.095)return sstep(.0,.03,y)*.95;                                       /* the back of the thorax */
 return sstep(.03,.045,y)+sstep(.14,.165,z)*.9});                             /* the top of the head, the mandible tips */
const DEFORM=`vec2 pv=vec2(.0,-.025);
 P.yz=pv+rot2(P.yz-pv,uAb*aAbd);Nn.yz=rot2(Nn.yz,uAb*aAbd);
 P.xz=vec2(0.,pv.y)+rot2(P.xz-vec2(0.,pv.y),uAs*aAbd);Nn.xz=rot2(Nn.xz,uAs*aAbd);`;
const wingG=(len,wid)=>{const g=new THREE.SphereGeometry(1,48,16);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,p.getZ(i)*(.75+.25*x))}g.computeVertexNormals();
 g.scale(len,.003,wid);g.translate(len*.95,0,-wid*.3);return g};
const legCurve=(s,z,k)=>new THREE.CatmullRomCurve3([V(s*.012,-.015,z),V(s*.04,-.02,z+.008*(1-k)),V(s*.05,-.055,z+.008-.02*k),V(s*.048,-.082,z-.012-.028*k)]);

const makeWasp=i=>{
 const U={uAb:{value:0},uAs:{value:0}};
 const T=thermalMat(WASP,{uniforms:U,attrs:'attribute float aAbd;',deform:DEFORM,spots:NS,zone:INK});share(T.m);
 const g=new THREE.Group();g.scale.setScalar(.8);scene.add(g);
 const body=new THREE.Group();g.add(body);
 body.add(tmesh(wgeo,T.m));
 EYE.forEach(e=>{const m=darkEye(.017);m.scale.set(.8,1.25,.6);m.position.set(...e.p).addScaledVector(V(...e.d),-.012);m.lookAt(m.position.clone().add(V(...e.d)));body.add(m)});
 /* antennae: long, elbowed, each on its own pivot */
 const Mi=share(thermalMat(INK,{spots:NS}).m),Mw2=share(thermalMat(WASP,{spots:NS}).m);
 const ants=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.014,.03,.152);body.add(a);
  const c=new THREE.CatmullRomCurve3([V(0,0,0),V(s*.008,.03,.012),V(s*.02,.045,.04),V(s*.03,.04,.075),V(s*.036,.03,.095)]);
  a.add(tmesh(organic(c,u=>.0034*(1-.25*u)*Math.sqrt(Math.min(1,(1-u)/.05))+.0008,50,8),Mi));return {a,s}});
 /* six jointed legs, hanging as it flies */
 const legs=[-1,1].flatMap(s=>[.07,.05,.03].map((z,k)=>{const l=new THREE.Group();l.position.set(0,0,0);body.add(l);
  l.add(tmesh(organic(legCurve(s,z,k),u=>.0045*(1-.4*u)*Math.sqrt(Math.min(1,(1-u)/.05))+.0008,40,8),k<2?Mw2:Mi));return {l,s,k}}));
 /* two pairs of long, see-through wings */
 const Mw=share(thermalMat(WING,{spots:NS,alpha:.5,lift:.45,side:THREE.DoubleSide}).m);
 const wings=[-1,1].flatMap(s=>[[.13,.026,.06,0],[.085,.018,.035,1]].map(([len,wid,z,k])=>{
  const p=new THREE.Group();p.position.set(s*.026,.045,z);body.add(p);
  const m=new THREE.Mesh(wingG(len,wid),Mw);m.renderOrder=4;m.scale.x=s;p.add(m);return {p,s,k}}));
 return {g,body,U,T,ants,legs,wings,ph:i*2.1}};

/* ================= the paths: three separate orbits, at three heights, each wasp alone in its lane — they never meet ================= */
const LANES=[{y:-.3,r:.62,w:.62,ph:0},{y:0,r:.74,w:-.5,ph:2.1},{y:.3,r:.66,w:.56,ph:4.2}];
const wasps=LANES.map((_,i)=>makeWasp(i));

/* ================= life ================= */
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));SP[i].set(W.x,W.y,W.z,r);HE[i]=I};
let lastT=0;
/* a handle for the universe: ext.agit (0..1) — the woodpecker's hammering upsets them: they fly out wider and faster, jumpier, then settle back */
const PET={p:0,v:0,on:0,t0:-9};const ext={agit:0,pet:0,play:0};let ag=0;const SW={v:0,p:0,vel:0};const angs=LANES.map(L=>L.ph);
run({target:hex,dist:3.0,height:1.45,focusY:1.1,yaw:.3,ext,update(t){
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 {const mv=(ext.play||0)>.5;SW.v=mv?Math.min(1,SW.v+dt*2.5):SW.v*Math.exp(-dt*.5);}
 /* moved in its sheet: the hive swings side to side on its stalk (a damped pendulum), and they get a bit agitated */
 SW.vel+=(-9*SW.p-1.1*SW.vel+SW.v*7*Math.sin(t*3.0))*dt;SW.p+=SW.vel*dt;
 hexSpin.rotation.set(.03*Math.sin(t*.5),.25*Math.sin(t*.13),.04*Math.sin(t*.41)+SW.p*.22);{const a=SW.p*.22;hexSpin.position.set(.3*Math.sin(a),.3*(1-Math.cos(a)),0)}   /* (it swings from the stalk, not round its middle) */   /* the hive hangs still; it only sways a little on its stalk */
 /* a drop lets go: it forms at the tip, falls, stretches, and is gone */
 hexSpin.updateMatrixWorld();
 drops.forEach(d=>{if(t>d.next){d.t0=t;d.next=t+4+Math.random()*4;d.from.copy(scene.worldToLocal(hexSpin.localToWorld(V(d.D.x,d.D.y-d.D.L-d.D.r*1.9-.03,0))))}
  const k=t-d.t0;if(k<1.3){d.m.visible=true;d.m.position.copy(d.from).add(V(0,-2.2*k*k,0));const sc=d.D.r*.8*(1-sstep(.9,1.3,k));d.m.scale.set(sc*(1-.25*Math.min(1,k*3)),sc*(1+Math.min(1,k*3)*.6),sc*(1-.25*Math.min(1,k*3)))}else d.m.visible=false});
 {const want=Math.max(ext.agit,SW.v*.55);ag+=(want-ag)*(1-Math.exp(-dt*(want>ag?2.5:.5)))}
 wasps.forEach((w,i)=>{const L=LANES[i];angs[i]+=dt*L.w*(1+1.3*ag);const a=angs[i];
  const dance=pp*.06*Math.sin(a*2+t*2.2);   /* noticed: they draw in close round the hive and dance (a little figure of eight, waggling) */
  const r=L.r*(1+.45*ag)*(1-.42*pp)+.04*Math.sin(t*.9+i*2)+.08*ag*Math.sin(t*3.7+i*2.3)+dance,y=L.y*(1+.5*ag)*(1-.55*pp)+.035*Math.sin(t*1.3+i*1.7)+.01*Math.sin(t*7+i)+.09*ag*Math.sin(t*4.3+i*1.1)+pp*.04*Math.sin(a*2);
  w.g.position.set(hex.position.x+Math.cos(a)*r,hex.position.y+y,hex.position.z+Math.sin(a)*r);
  /* facing along the way it flies, banking into the turn, glancing at the hexagon */
  const dir=Math.sign(L.w),hd=Math.atan2(-Math.sin(a)*dir,Math.cos(a)*dir);
  w.g.rotation.set(0,hd,0);
  w.body.rotation.set(-.18+.05*Math.sin(t*2.1+i),.1*Math.sin(t*.7+i)-dir*.12+pp*.35*Math.sin(t*13+i*2),dir*.28+.06*Math.sin(t*1.7+i),'YXZ');
  /* the abdomen pumps and sways, the antennae feel the air, the legs dangle, the wings buzz */
  w.U.uAb.value=.12*Math.sin(t*3.1+w.ph)+.05*Math.sin(t*5.3+w.ph);w.U.uAs.value=.08*Math.sin(t*1.9+w.ph);
  w.ants.forEach((an,k)=>an.a.rotation.set(.25*Math.sin(t*2.3+w.ph+k)+.1*Math.sin(t*5.1+k),an.s*.2*Math.sin(t*1.7+w.ph*1.3+k*2),0));
  w.legs.forEach(l=>l.l.rotation.set(.12*Math.sin(t*1.6+w.ph+l.k)+.08,0,l.s*.06*Math.sin(t*2.2+l.k+w.ph)));
  const b=t*82+i*1.7;w.wings.forEach(wg=>wg.p.rotation.set(0,wg.s*(.35+.3*Math.sin(b*.5+wg.k*.4)),wg.s*(.5*Math.sin(b+wg.k*.5)+.1)));
 });
 /* heat: each thorax (flight muscles are hot), a little on each head; the hexagon warm on its inner edge */
 scene.updateMatrixWorld();
 wasps.forEach((w,i)=>put(i,w.body,V(0,.015,.05),.04,.75));
 wasps.forEach((w,i)=>put(3+i,w.body,V(0,.015,.13),.03,.3));
 put(6,hexSpin,V(0,.15,.1),.1,.22);put(7,hexSpin,V(0,-.2,.05),.12,.28);
}});

});

ECO.register('cisne',function(K){
/* ===== Cygnus elegans — the swan, gliding (Tayna) · thermal look =====
   one sculpted piece: a teardrop body whose folded wings rise and curl softly at the back, a neck drawn as one perfect curve,
   a small bowed head; the wings lift a little now and then, the neck moves slowly */
const {heavy,blinker,relax,fieldNormals,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0x04030a);scene.fog=null;
const nrm=v=>{const l=Math.hypot(...v);return v.map(c=>c/l)};

/* palettes: the violet swan; an orange beak with a black nail */
const HOT=[0xe03ad8,0xff4a9a,0xff8a4a,0xffe36a];   /* violet-hot: magenta first, then coral, amber at the hottest */
const PAL={cold:[0x3a36c8,0xb4b4ff,0xffffff],hot:HOT};
const LINE={cold:[0x2a26a8,0x7a7ae0,0xd0d0ff],hot:HOT};
const BEAK={cold:[0xe04a00,0xff8a1a,0xffd6a0],hot:[0xfff2a0,0xffc23a,0xff7a2a,0xff3a3a]};
const INK={cold:[0x050409,0x15111f,0x3a3150],hot:[0x2a1830,0x3a1c3a,0x4a1f40,0x5a2040]};
const NS=12;const BL={k:0};

const rotX=(y,z,a,cy,cz)=>{const c=Math.cos(a),s=Math.sin(a),Y=y-cy,Z=z-cz;return [c*Y-s*Z+cy,s*Y+c*Z+cz]};
/* ================= the body: a teardrop resting on the water ================= */
const coreF=(x,y,z)=>{let d=ell(x,y,z,0,.08,.0,.16,.13,.28);
 d=smin(d,ell(x,y,z,0,.1,.17,.13,.11,.15),.1);                                     /* the breast */
 {const [y1,z1]=rotX(y,z,-.42,.15,-.27);d=smin(d,ell(x,y1,z1,0,.15,-.26,.06,.028,.075),.07)}                             /* a small tail, tucked under the wings */
 return d};
const bodyF=(x,y,z)=>smax(coreF(x,y,z),-y,.014);   /* floating: flat at the waterline */
/* ================= the neck: one cubic curve — up from the breast, leaning back, arching forward to the head ================= */
const BZ=[[.04,.245],[.27,.335],[.565,.1],[.53,.3]];                        /* (y, z) control points */
const bez=t=>{const u=1-t;return [0,1].map(k=>u*u*u*BZ[0][k]+3*u*u*t*BZ[1][k]+3*u*t*t*BZ[2][k]+t*t*t*BZ[3][k])};
const nR=t=>.033+.031*(1-sstep(0,.55,t))+.002*sstep(.85,1,t);
const NP=[...Array(81)].map((_,i)=>{const t=i/80,[y,z]=bez(t);return [0,y,z,nR(t)]});
/* the head: a small round skull, a smooth forehead running into the beak */
const tEnd=(()=>{const [y1,z1]=bez(.98),[y2,z2]=bez(1);const l=Math.hypot(y2-y1,z2-z1);return [(y2-y1)/l,(z2-z1)/l]})();
const HC=[0,BZ[3][0]+tEnd[0]*.022,BZ[3][1]+tEnd[1]*.022];
const HD=nrm([0,-.5,.866]);                                                    /* the head is bowed: it looks forward and down */
const BB=[0,HC[1]+HD[1]*.045,HC[2]+HD[2]*.045];
const PV=[.12,.27];
const EYE=[-1,1].map(s=>{const d=nrm([s*.86,.26,.44]);return {d,p:[HC[0]+d[0]*.034,HC[1]+d[1]*.035,HC[2]+d[2]*.04]}});
const headF=(x,y,z)=>{let d=ell(x,y,z,...HC,.034,.036,.042);
 d=smin(d,cone(x,y,z,HC[0],HC[1]-.002,HC[2]+.012,...BB,.026,.0192),.02);   /* the face runs forward and wraps the root of the beak */
 for(const e of EYE)d=smax(d,-sph(x,y,z,e.p[0]+e.d[0]*.0105,e.p[1]+e.d[1]*.0105,e.p[2]+e.d[2]*.0105,.0138),.005);   /* deep, round sockets */
 return d};
const neckF=(x,y,z)=>{if(z<.05||y<.0)return .2;let d=1e9;for(let i=0;i<NP.length-1;i++){const a=NP[i],b=NP[i+1];d=smin(d,cone(x,y,z,a[0],a[1],a[2],b[0],b[1],b[2],a[3],b[3]),.006)}
 return smin(d,headF(x,y,z),.045)};   /* the skull melts into the neck: no hump at the nape */
const main=(x,y,z)=>smax(smin(bodyF(x,y,z),neckF(x,y,z),.085),-y,.014);   /* the whole bird floats: one clean waterline */
const geo=relax(smoothMesh(surfaceNets(main,[-.2,-.04,-.44],[.2,.6,.44],.0034),4),main,2,4,.0015);
weigh(geo,'aNeck',(x,y,z)=>sstep(-.02,.05,bodyF(x,y,z)-neckF(x,y,z))*sstep(.12,.45,y));
weigh(geo,'aTl',(x,y,z)=>sstep(-.2,-.3,z)*sstep(.07,.035,Math.abs(x))*sstep(.21,.17,y));   /* the tail, which tips up in the display */
const U={uTl:{value:0},uNX:{value:0},uNY:{value:0},uNZ:{value:0},uWl:{value:0},uWr:{value:0}};
const DEFORM=`
  {vec2 tp=vec2(.13,-.2);P.yz=tp+rot2(P.yz-tp,uTl*aTl);Nn.yz=rot2(Nn.yz,uTl*aTl);}
 vec2 np=vec2(${PV[0]},${PV[1]});
 P.xz=vec2(0.,np.y)+rot2(P.xz-vec2(0.,np.y),uNY*aNeck);Nn.xz=rot2(Nn.xz,uNY*aNeck);
 P.yz=np+rot2(P.yz-np,uNX*aNeck);Nn.yz=rot2(Nn.yz,uNX*aNeck);
 P.xy=vec2(0.,np.x)+rot2(P.xy-vec2(0.,np.x),uNZ*aNeck);Nn.xy=rot2(Nn.xy,uNZ*aNeck);`;
const T=thermalMat(PAL,{uniforms:U,attrs:'attribute float aNeck;attribute float aTl;',deform:DEFORM,spots:NS});
const share=m=>{m.uniforms.uS.value=T.spots;m.uniforms.uI.value=T.heat;return m};
const r2=(a,b,t)=>{const c=Math.cos(t),s=Math.sin(t);return [c*a-s*b,s*a+c*b]};
const bend=(p,w)=>{let [x,y,z]=p;[x,z]=r2(x,z-PV[1],U.uNY.value*w);z+=PV[1];
 let yy,zz;[yy,zz]=r2(y-PV[0],z-PV[1],U.uNX.value*w);y=yy+PV[0];z=zz+PV[1];[x,yy]=r2(x,y-PV[0],U.uNZ.value*w);y=yy+PV[0];return V(x,y,z)};

const swan=new THREE.Group();scene.add(swan);
swan.add(tmesh(geo,T.m));
const headPivot=new THREE.Group();headPivot.position.set(0,PV[0],PV[1]);swan.add(headPivot);

/* ================= the wings: two separate, half-raised wings =================
   each wing is one continuous surface, built as three stacked tiers like a real wing: the long flight feathers underneath,
   a middle row, and the short coverts on top. every tier is a closed sheet with a rounded rim, its trailing edge cut
   into soft feather tips; the tiers overlap, so there are no gaps, and the shoulder tucks into the body */
const sm=x=>x<0?0:x>1?1:x*x*(3-2*x);
const bodyX=(y,z)=>{let lo=0,hi=.25;for(let i=0;i<30;i++){const m=(lo+hi)/2;if(coreF(m,y,z)<0)lo=m;else hi=m}return lo};
/* the planform: the leading edge arches up from the shoulder and sweeps back to the tip; the trailing edge runs along the flank and rises to the tip */
const LEc=new THREE.CatmullRomCurve3([V(0,.165,.11),V(0,.24,.1),V(0,.335,.06),V(0,.405,-.04),V(0,.41,-.17),V(0,.385,-.3),V(0,.35,-.43)]);
const TEc=new THREE.CatmullRomCurve3([V(0,.14,.12),V(0,.15,.08),V(0,.165,.02),V(0,.18,-.1),V(0,.215,-.22),V(0,.27,-.34),V(0,.335,-.43)]);
const lerp=(a,b,t)=>a+(b-a)*t;
/* the mid-surface of the wing at (s along the leading edge, t from the leading edge to the trailing edge) */
const wingMid=(s,t)=>{const a=LEc.getPoint(s),b=TEc.getPoint(s),y=lerp(a.y,b.y,t),z=lerp(a.z,b.z,t);
 const xa=.05+.075*(1-Math.exp(-s*3.2))/(1-Math.exp(-3.2)),xb=lerp(bodyX(b.y,b.z)-.004,.12,(1-Math.cos(Math.PI*Math.min(1,Math.max(0,(s-.2)/.55))))/2);
 const x=lerp(xa,xb,t)+.03*Math.sin(Math.PI*Math.min(t,1))*Math.sin(Math.PI*(.12+.76*s));   /* cupped outwards */
 return V(x,y,z)};
/* the trailing edge of a tier, cut into rounded feather tips */
const tips=(s,n,depth,fade)=>{const q=s*n-Math.floor(s*n);return 1-depth*sm(s/fade)*(1-Math.sqrt(Math.max(0,1-Math.pow(2*q-1,2))))};
const TIERS=[ /* reach (how far towards the trailing edge), start, feathers, tip depth, lift off the tier below */
 {reach:s=>1,start:0,n:9,depth:.16,lift:0},
 {reach:s=>.7+.12*s,start:.05,n:12,depth:.13,lift:.0042},
 {reach:s=>.4+.1*s,start:.05,n:16,depth:.12,lift:.0084}];
const tierGeo=(T,m)=>{const S=150,Tn=34,pos=[],idx=[],e=1e-3,row=Tn+1;
 const P=(s,u)=>{const t=lerp(T.start,T.reach(s)*tips(s,T.n,T.depth,.18),u);return wingMid(s,t)};
 const grid=[];for(let i=0;i<=S;i++){const s=i/S;for(let j=0;j<=Tn;j++){const u=j/Tn,p=P(s,u);
  const da=P(Math.min(1,s+e),u).sub(P(Math.max(0,s-e),u)),db=P(s,Math.min(1,u+e)).sub(P(s,Math.max(0,u-e)));let n=da.cross(db).normalize();if(n.x<0)n.negate();
  const rim=Math.sqrt(Math.max(0,Math.sin(Math.PI*u)))*Math.sqrt(Math.max(0,Math.sin(Math.PI*Math.min(1,s*1.0+.0001)))),h=.0034*rim*(1-.35*u);
  const off=T.lift*sm((u*(T.reach(s)-T.start))/.12);grid.push([p.addScaledVector(n,off),n,h])}}
 for(const side of [1,-1])for(const [p,n,h] of grid){const q=p.clone().addScaledVector(n,side*h);pos.push(m*q.x,q.y,q.z)}
 const sd=grid.length;
 for(let k=0;k<2;k++)for(let i=0;i<S;i++)for(let j=0;j<Tn;j++){const o=k*sd,a=o+i*row+j,b=a+row;let q=[a,b,a+1,a+1,b,b+1];if((k===1)!==(m<0))q=[a,a+1,b,a+1,b+1,b];idx.push(...q)}
 /* the rim: top and bottom share their edge vertices, so weld them for one smooth normal */
 return {pos,idx}};
const wingGeo=m=>{const parts=TIERS.map(T=>tierGeo(T,m)),pos=[],idx=[];for(const p of parts){const o=pos.length/3;pos.push(...p.pos);idx.push(...p.idx.map(i=>i+o))}
 let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);
 g=weld(g);g.computeVertexNormals();return g};
const SH=V(.06,.18,.11);
/* weld vertices that sit on the same spot (the rims), so the edges shade round and smooth */
function weld(g){const P=g.attributes.position.array,map=new Map(),re=[],np=[];
 for(let i=0;i<P.length/3;i++){const k=Math.round(P[3*i]*1e6)+','+Math.round(P[3*i+1]*1e6)+','+Math.round(P[3*i+2]*1e6);let j=map.get(k);if(j===undefined){j=np.length/3;map.set(k,j);np.push(P[3*i],P[3*i+1],P[3*i+2])}re.push(j)}
 const I=g.index.array,ni=[];for(let i=0;i<I.length;i+=3){const a=re[I[i]],b=re[I[i+1]],c=re[I[i+2]];if(a!==b&&b!==c&&a!==c)ni.push(a,b,c)}
 const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(np,3));o.setIndex(ni);return o}
const WT=thermalMat(PAL,{spots:NS,solid:1});share(WT.m);
const wings=[1,-1].map(m=>{const pv=new THREE.Group();pv.position.set(m*SH.x,SH.y,SH.z);swan.add(pv);
 const g=heavy('wing',()=>wingGeo(m));g.translate(-m*SH.x,-SH.y,-SH.z);pv.add(tmesh(g,WT.m));pv.userData.m=m;return pv});
/* a wing opens about its shoulder: up and out (open), tips lifting (lift) */
/* fold: 1 = folded flat along the back (rest), 0 = the half-raised arch */
const setWing=(pv,open,lift,fold)=>{const m=pv.userData.m;pv.rotation.set(lift-.19*fold,m*.12*fold,-m*(open-.27*fold),'XYZ');pv.scale.set(1-.2*fold,1-.66*fold,1-.16*fold)};
const L=v=>V(v[0],v[1]-PV[0],v[2]-PV[1]);
const EYES=[];EYE.forEach(e=>{const m=darkEye(.0108);EYES.push(m);m.scale.set(1,1.12,.6);m.position.copy(L(e.p)).addScaledVector(V(...e.d),-.0012);m.lookAt(m.position.clone().add(V(...e.d)));headPivot.add(m)});
/* the beak: a smooth tapering wedge, flatter on top, a black nail at the tip */
{const tip=[0,BB[1]+HD[1]*.075-.012,BB[2]+HD[2]*.075];
 const B0=[0,BB[1]-HD[1]*.012,BB[2]-HD[2]*.012];   /* the beak starts inside the face */
 const BC=new THREE.CatmullRomCurve3([V(...B0),V(0,(BB[1]*2+tip[1])/3,(BB[2]*2+tip[2])/3),V(0,(BB[1]+tip[1]*2)/3-.003,(BB[2]+tip[2]*2)/3),V(...tip)]);
 const S=60,Rg=32,pos=[],zn=[],idx=[],X=V(1,0,0);
 for(let i=0;i<=S;i++){const u=i/S,c=BC.getPointAt(u),Tg=BC.getTangentAt(u),N=Tg.clone().cross(X).normalize();
  const k=Math.pow(Math.max(0,1-Math.pow(Math.max(0,(u-.84)/.16),2)),.5),h=(.0158-.008*u)*k+.0008,w=(.0172-.0065*u)*k+.0008;
  for(let j=0;j<=Rg;j++){const v=j/Rg*Math.PI*2,sv=Math.sin(v),p=c.clone().addScaledVector(X,w*Math.cos(v)*(1-.1*Math.max(0,sv))).addScaledVector(N,h*sv*(sv>0?.75:1));
   pos.push(...L([p.x,p.y,p.z]).toArray());zn.push(sstep(.9,.97,u)*(sv>-.3?1:.3))}}
 for(let i=0;i<S;i++)for(let j=0;j<Rg;j++){const a=i*(Rg+1)+j,b=a+Rg+1;idx.push(a,a+1,b,b,a+1,b+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('aZone',new THREE.Float32BufferAttribute(zn,1));g.setIndex(idx);g.computeVertexNormals();
 {const n=g.attributes.normal;for(let i=0;i<=S;i++){const a=i*(Rg+1),b=a+Rg,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)}}
 headPivot.add(tmesh(g,share(thermalMat(BEAK,{spots:NS,zone:INK}).m)))}

/* ================= life =================
   a calm glide, broken every ten seconds or so by one of three moments, in turn:
   · display — the wings rise and arch high over the back like sails, the neck draws back, the heat flares, then all settles
   · look back — the neck swings round and the head looks back over a shoulder, then returns
   · ruffle — the swan straightens, gives its wings two quick shakes and smooths them down */
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));T.spots[i].set(W.x,W.y,W.z,r);T.heat[i]=I};
const st={g:{x:0,y:0,z:0},c:{x:0,y:0,z:0},v:{x:0,y:0,z:0},next:0,side:1,act:null,t0:-99,nextAct:5,k:0};
const ACTS=['look','display','ruffle'],DUR={display:7,look:6,ruffle:3.4};
/* handles for the universe: it glides the swan round the pond; the swan only makes its gestures while it is still (allow),
   leans a touch into its turns (bank) and lets its head lead the turn (steer) */
const PET={p:0,v:0,on:0,t0:-9};const GLIDE=!!(K.opts&&K.opts.glide),ext={allow:true,steer:0,bank:0,busy:()=>!!st.act,pet:0,look:null,hold:false};
const FORCE=null;   /* for checking a pose: {act,wt} */
const ease=x=>x<0?0:x>1?1:x*x*x*(x*(x*6-15)+10);
const env=(wt,a,b,d)=>ease(wt/a)*(1-ease((wt-(d-b))/b));   /* rise over a, fall over b, d long */
const NM=bez(.5);
/* where a wing point goes when that wing lifts (mirrors the shader) */
const wingPt=(p,s,lift)=>{const a=lift*s,c=Math.cos(a),sn=Math.sin(a),hx=s*.035,hy=.17,x=p[0]-hx,y=p[1]-hy;return V(hx+c*x-sn*y,hy+sn*x+c*y+lift*.04,p[2])};
swan.rotation.y=-.6;
let lastT=0;
const blink=blinker(EYES);
run({target:swan,dist:1.75,height:.42,focusY:.24,yaw:.5,ext,update(t){
 blink(t);
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 /* the moments */
 if(!st.act&&t>st.nextAct&&ext.allow&&pp<.05){st.act=ACTS[st.k++%ACTS.length];st.t0=t;st.side=-st.side}
 let act=st.act,wt=t-st.t0;if(FORCE){act=FORCE.act;wt=FORCE.wt}
 if(act&&!FORCE&&wt>DUR[act]){st.act=null;act=null;st.nextAct=t+5+Math.random()*4}
 const eD=Math.max(act==='display'?env(wt,1.7,2.2,DUR.display):0,pp*.85),eL=act==='look'?env(wt,.1,2,DUR.look)*(wt<DUR.look-2?1:1):0,eR=act==='ruffle'?env(wt,.5,1,DUR.ruffle):0,eU=act==='raise'?env(wt,1.9,2.4,DUR.raise):0;
 const lookOn=act==='look'&&wt<DUR.look-2.4;
 /* a slow glide; a little rise of the breast when displaying */
 swan.position.y=.003*Math.sin(t*.8)+.006*eD;swan.rotation.y=GLIDE?0:-.6+.22*Math.sin(t*.08);
 swan.rotation.z=.006*Math.sin(t*.55)+(act==='ruffle'?.022*eR*Math.sin(wt*13):0)+ext.bank;swan.rotation.x=-.04*eD;
 /* the neck: slow, soft turns and bows, steered by the moments */
 if(t>st.next&&!act){st.side=-st.side;st.g={x:(Math.random()-.4)*.08,y:st.side*(.08+Math.random()*.16),z:st.side*.025};st.next=t+4.5+Math.random()*3}
 let gx=st.g.x,gy=st.g.y+ext.steer,gz=st.g.z;
 if(act==='display'){gx=.17*eD;gy=.04*st.side*eD;gz=0}
 if(act==='look'){gx=lookOn?-.04:st.g.x;gy=lookOn?st.side*1.2:st.g.y*.3;gz=lookOn?st.side*.1:0}
 if(act==='ruffle'){gx=.09*eR;gy=0;gz=0}
 if(pp>.01){gx+=(.17*eD-gx)*pp;gy*=1-pp;gz*=1-pp}
 if(ext.look&&!act){swan.updateMatrixWorld();const q=swan.worldToLocal(ext.look.clone());gy=-Math.max(-.6,Math.min(.6,Math.atan2(q.x,q.z)))*.8;gz=gy*.15}   /* (in its sheet: the head follows the pointer) */   /* noticed: the neck arches, proud */
 const K=act==='look'?2.4:1.4,D=act==='look'?3.0:2.4;
 for(const [a,g] of [['x',gx],['y',gy],['z',gz]]){st.v[a]+=((g-st.c[a])*K-st.v[a]*D)*dt;st.c[a]+=st.v[a]*dt}
 if(FORCE){st.c={x:gx,y:gy,z:gz}}
 U.uNX.value=st.c.x+.012*Math.sin(t*.5);U.uNY.value=st.c.y;U.uNZ.value=st.c.z;
 headPivot.rotation.set(U.uNX.value,-U.uNY.value,U.uNZ.value,'ZXY');
 /* the wings: they breathe; they rise into the display with two slow beats; they shake in the ruffle */
 const base=-.12,beat=Math.sin(t*1.25),beat2=Math.sin(t*1.25-.7);   /* the wings stay up, proud; a slow, subtle beat runs through them */
 const disp=eD*(.78+.07*Math.sin(Math.max(0,wt-1.7)*2.3)),shake=act==='ruffle'?eR*.32*(.55+.45*Math.sin(wt*15)):0;
 U.uTl.value=.32*eD+.04*eR;
 const fold=1-eD;                                                          /* swimming: the wings lie folded, low along the body; only the display raises them */
 wings.forEach((pv,i)=>{const sh=act==='ruffle'?eR*.16*(.55+.45*Math.sin(wt*15+i*.9)):0;setWing(pv,base+.025*beat+disp*.2+sh,-.04*(1-eD)+.015*beat2+disp*.3+sh*.5,fold)});
 /* heat: soft and alive; it flares over the back and the raised wings in the display */
 swan.updateMatrixWorld();
 BL.k+=((ext.hold&&pp>.2?1:0)-BL.k)*(1-Math.exp(-dt*(pp>.2?2.2:.8)));const bk=BL.k;   /* stroked in its sheet: it blushes — the cheeks, the neck and the breast glow warmer, slowly */
 put(0,swan,V(0,.1,.25),.09+.04*bk,.24+.05*Math.sin(t*.9)+.12*eD+.55*bk);
 put(1,swan,V(0,.17,.28),.06+.03*bk,.28+.5*bk);
 put(2,swan,bend([0,NM[0],NM[1]],.5),.06+.03*bk,.22+.1*eR+.55*bk);
 [-1,1].forEach((s,i)=>put(3+i,swan,bend([s*.03,HC[1]-.008,HC[2]+.016],1),.016+.012*bk,.34+.6*bk));
 put(5,swan,V(0,.2,-.06),.08+.03*eD,.22+.08*Math.sin(t*.7)+.22*eD+.12*eR);
 wings.forEach((pv,i)=>{const m=pv.userData.m;pv.updateMatrixWorld();put(6+i,pv,V(m*.06,.15,-.32),.07+.02*eD,.18+.12*eD+.12*eR);put(10+i,pv,V(m*.06,.1,-.07),.07,.2+.05*Math.sin(t*.7+i)+.08*eD)});
 put(8,swan,V(0,.16,-.35),.05,.26);
 put(9,swan,bend([0,BB[1],BB[2]],1),.02,.3);
 
}});

});

ECO.register('erizos',function(K){
/* ===== Erinaceus familiaris — a family of hedgehogs round a tree stump, sharing acorns (Enrique Tomás) · thermal look =====
   the family at the table: two grown-ups and two little ones sit round a stump; an acorn goes from one to the next (a nod to
   the acorn-fed ibérico, never the pig). v3: the acorn rides balanced on the tip of the holder's nose, then is tossed in a
   high arc over the table to the next one round it, who catches it on its nose. heads move on soft springs, they watch it fly. */
const {tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,heavy,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0xebebe9);scene.fog=null;
if(!K.opts){scene.add(new THREE.HemisphereLight(0xffffff,0xa9a69e,.9));const dl=new THREE.DirectionalLight(0xfffaf2,.7);dl.position.set(-2,4,3);scene.add(dl)}   /* (on its own study page: the universe's daylight) */

/* palette: a warm amber body that heats up to rose; the coat of spines a deep rust; the acorns gold */
const PAL={cold:[0x8a2a12,0xff8a3a,0xffe3c4],hot:[0xfff27a,0xffc23a,0xff6a4a,0xff2a8a]};
const COAT={cold:[0x3a140a,0x9a4418,0xe0a070],hot:[0xfff27a,0xffc23a,0xff6a4a,0xff2a8a]};
const NUT={cold:[0x6a3a0a,0xe0a030,0xfff0c0],hot:[0xfff27a,0xffc23a,0xff6a4a,0xff2a8a]};

/* ================= one hedgehog (unit size: about 1 long, facing +z) ================= */
const BC=[0,.3,-.06];
const bodyF=(x,y,z)=>{let d=ell(x,y,z,...BC,.36,.3,.46);
 d=smin(d,cone(x,y,z,0,.25,.26,0,.17,.6,.19,.05),.12);                                          /* the pointed face */
 d=smin(d,sph(x,y,z,0,.17,.62,.045),.03);                                                       /* the nose */
 for(const s of [-1,1]){d=smin(d,ell(x,y,z,s*.17,.06,.2,.06,.06,.08),.05);d=smin(d,ell(x,y,z,s*.18,.06,-.3,.07,.06,.08),.05)}   /* little feet */
 for(const s of [-1,1])d=smin(d,ell(x,y,z,s*.13,.4,.22,.045,.05,.03),.03);                       /* round ears */
 return smax(d,.0-y,.03)};
/* the coat: the back and the top of the head, never the face, the belly or the feet */
const coatZ=(x,y,z)=>sstep(.16,.26,y)*sstep(.36,.22,z+(.42-y)*.4);
/* spines: soft points standing out all over the coat, in staggered rows */
const spines=(x,y,z)=>{const dx=x-BC[0],dy=y-BC[1],dz=z-BC[2],r=Math.hypot(dx,dy,dz)||1,a=Math.atan2(dx,dz),b=Math.acos(dy/r);
 const j=.35*Math.sin(a*5.3+b*7.1)+.25*Math.sin(a*9.7-b*3.3);const p=Math.cos(a*19+(Math.floor(b*15/Math.PI*2)%2)*1.57+j)*Math.cos(b*30+j*1.3);return Math.pow(Math.max(0,p),6)*(.75+.25*Math.sin(a*3+b*5))};
const hogF=(x,y,z)=>bodyF(x,y,z)-.045*spines(x,y,z)*coatZ(x,y,z)-.035*coatZ(x,y,z);
const geo=heavy('erizo',()=>smoothMesh(surfaceNets((x,y,z)=>hogF(x,y,z)*.4,[-.48,-.02,-.62],[.48,.74,.74],.0075),2));
weigh(geo,'aHead',(x,y,z)=>sstep(.12,.3,z));
weigh(geo,'aZone',(x,y,z)=>coatZ(x,y,z)*sstep(-.03,.0,bodyF(x,y,z)-hogF(x,y,z)-.012)*0+coatZ(x,y,z));
weigh(geo,'aCurl',(x,y,z)=>1);

/* the head nods (down over the acorn, up again); the whole body can curl into a ball */
const SP={value:[...Array(12)].map(()=>new THREE.Vector4(0,-99,0,.1))},HT={value:new Array(12).fill(0)};
const mkHog=()=>{const U={uNod:{value:0},uTurn:{value:0},uBall:{value:0},uBr:{value:0}};
 const DEFORM=`
  P+=Nn*uBr*(1.-aHead);
  vec2 pv=vec2(.3,.18);P.yz=pv+rot2(P.yz-pv,uNod*aHead);Nn.yz=rot2(Nn.yz,uNod*aHead);
  P.xz=vec2(0.,.18)+rot2(P.xz-vec2(0.,.18),uTurn*aHead);Nn.xz=rot2(Nn.xz,uTurn*aHead);
`;
 const T=thermalMat(PAL,{uniforms:U,zone:COAT,attrs:'attribute float aHead;attribute float aCurl;',deform:DEFORM,spots:12});
 T.m.uniforms.uS=SP;T.m.uniforms.uI=HT;if(T.m.userData.depth){T.m.userData.depth.uniforms.uS=SP;T.m.userData.depth.uniforms.uI=HT}
 return {T,U}};

/* ================= the table: a low stump (paper white, like the tree) with a few acorns ================= */
const root=new THREE.Group();scene.add(root);
const stumpM=new THREE.MeshStandardMaterial({color:0xdcdad4,roughness:.95,metalness:0});
const stumpF=(x,y,z)=>{const a=Math.atan2(z,x),r=Math.hypot(x,z);
 const side=r-(.2+.005*Math.sin(a*3+1)+.003*Math.sin(a*7+2)+.0012*Math.sin(a*61+2.5*Math.sin(a*9)+y*14)+.0007*Math.sin(a*97+y*40));   /* a round trunk, fine irregular bark */
 let d=smax(side,Math.abs(y-.04)-.04,.014);                                                        /* rounded rims, nothing jagged */
 return d+.0011*Math.sin(r*95)*sstep(.068,.08,y)*sstep(.19,.15,r)};                               /* the growth rings on top */                                       /* the rings on top */
const stumpG=heavy('erizo-tocon5',()=>smoothMesh(surfaceNets(stumpF,[-.26,-.01,-.26],[.26,.1,.26],.0045),3));
const stump=new THREE.Mesh(stumpG,stumpM);root.add(stump);stump.userData.arr={k:'drop',o:0};   /* (arrival in the universe: the table first) */
/* acorns: an egg with a little cap; one travels from snout to snout */
const nutF=(x,y,z)=>{let d=ell(x,y,z,0,0,0,.032,.042,.032);const cap=smax(ell(x,y,z,0,.022,0,.036,.026,.036),-(y-.012),.006);
 d=smin(d,cap,.004);return smin(d,cone(x,y,z,0,.045,0,0,.06,0,.006,.004),.004)};
const nutG=heavy('erizo-bellota',()=>smoothMesh(surfaceNets(nutF,[-.05,-.05,-.05],[.05,.07,.05],.004),4));
const NT=thermalMat(NUT,{spots:12});NT.m.uniforms.uS=SP;NT.m.uniforms.uI=HT;if(NT.m.userData.depth){NT.m.userData.depth.uniforms.uS=SP;NT.m.userData.depth.uniforms.uI=HT}
const NS=.75;const nut=()=>{const m=tmesh(nutG,NT.m);m.scale.setScalar(NS);return m};
const TABLE=[];   /* the three acorns on the table (you can take them, in its sheet) */
[[.07,.105,.05,.3],[-.08,.105,-.03,1.2],[.0,.105,-.09,2.4]].forEach(([x,y,z,r])=>{const n=nut();n.position.set(x,y,z);n.userData.arr={k:'drop',o:6+r};n.rotation.set(Math.PI/2,0,r);root.add(n);TABLE.push({m:n,home:V(x,y,z),rot:n.rotation.clone(),st:'table',p:V(),v:V(),t0:0,hist:[],aim:V()})});

/* ================= the family, round the stump ================= */
const FAM=[{a:Math.PI-1.45,s:.4},{a:Math.PI+1.45,s:.35},{a:Math.PI-.5,s:.25},{a:Math.PI+.42,s:.22}].map((f,i)=>{const {T,U}=mkHog();const g=new THREE.Group();
 const R=.31+f.s*.66;                                                                            /* sat back: the nose (and the acorn on it) never over the table */g.position.set(Math.sin(f.a)*R,0,Math.cos(f.a)*R);g.rotation.y=f.a+Math.PI;g.scale.setScalar(f.s);g.userData.arr={k:'drop',o:1+i};root.add(g);
 const m=tmesh(geo,T.m);g.add(m);
 /* eyes: small dark beads on the face */
 const head=new THREE.Group();head.position.set(0,.3,.18);g.add(head);                         /* the pivot the shader nods and turns the head about */
 const eyes=[-1,1].map(s=>{const e=darkEye(.042);const x=s*.1,y=.3,z=.42;e.position.set(x,y-.3,z-.18);e.scale.set(1,1.1,.55);e.lookAt(e.position.clone().add(V(s*.55,.25,1)));head.add(e);return e});
 const nose=new THREE.Object3D();nose.position.set(0,.17-.3,.62-.18);head.add(nose);                  /* the centre of the nose, riding with the head */
 return {...f,g,T,U,eyes,head,nose,nod:0,vn:0,turn:0,vt:0,ph:i*1.7}});
/* round the table in order, so the acorn only ever goes to a neighbour (or straight across), never over someone's head */
const RING=FAM.map((f,i)=>i).sort((a,b)=>FAM[a].a-FAM[b].a);
root.rotation.y=.3;

/* ================= life ================= */
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));SP.value[i].set(W.x,W.y,W.z,r);HT.value[i]=I};
/* the travelling acorn */
const SP2={value:[...Array(12)].map(()=>new THREE.Vector4(0,-99,0,.1))},HT2={value:new Array(12).fill(0)};   /* its own warmth: a nose never turns it pink */
const NT2=thermalMat(NUT,{spots:12});NT2.m.uniforms.uS=SP2;NT2.m.uniforms.uI=HT2;if(NT2.m.userData.depth){NT2.m.userData.depth.uniforms.uS=SP2;NT2.m.userData.depth.uniforms.uI=HT2}
const trav=tmesh(nutG,NT2.m);trav.scale.setScalar(NS);root.add(trav);trav.userData.arr={k:'drop',o:10};
const ST={k:0,from:RING[0],to:RING[0],mode:'hold',tw:0,t0:-9,dur:1,h:.15,next:2.5,tc:-9,lastT:0};
/* where the acorn sits on a nose: on top of the little ball of the nose, whatever the head is doing */
const onNose=(f,out)=>{f.nose.getWorldPosition(out);root.worldToLocal(out);out.y+=.045*f.s+.031*NS/.75*.92;return out};
const A=V(),B=V(),P=V(),Q=V();
window.__erizos={trav,FAM,ST,root};
const spring=(x,v,tg,w,dt)=>{const a=w*w*(tg-x)-2*w*v;v+=a*dt;return [x+v*dt,v]};          /* critically damped: no jolts */
const G=2.3,WIND=.5;                                                                              /* gravity (in the family's units), the wind-up */
/* the toss, as a ball would go: the holder dips its nose with the acorn, flicks it up; it flies on a true parabola (steady
   sideways speed, constant fall), turning over once at a steady rate; the catcher's nose gives under it, and the acorn
   rocks a little before it settles */
const PET={p:0,v:0,on:0,t0:-9};const ext={pet:0,cam:null,hold:false,play:0,at:null},PL={who:-1,t0:-9,was:0};
/* ---- take an acorn from the table and throw it (in its sheet): press on one, carry it over the family, let go. it flies a
   short lob (the force is capped, like the dragonfly's ball), bounces, rolls, and after a moment shrinks away and grows back
   on the table. while it is out, the family watches it ---- */
const AC={held:null,R:.03*NS,G:4.2,RANGE:1.35};
const acW=a=>a.m.getWorldPosition(new THREE.Vector3());
const acHit=ray=>{root.updateMatrixWorld();const s=root.getWorldScale(new THREE.Vector3()).x;let best=null,bd=1e9;TABLE.forEach(a=>{if(a.st!=='table')return;const c=acW(a);if(ray.intersectsSphere(new THREE.Sphere(c,.075*s))){const d=c.distanceTo(ray.origin);if(d<bd){bd=d;best=a}}});return best};
ext.acorns=()=>TABLE.map(a=>acW(a));
ext.hot=ray=>AC.held?'hold':acHit(ray)?'grab':null;
ext.grab=ray=>{const a=acHit(ray);if(!a)return false;AC.held=a;a.st='held';a.p.copy(a.m.position);a.hist=[];a.aim.copy(a.p).setY(.3);return true};
ext.drag=ray=>{if(!AC.held)return;root.updateMatrixWorld();const yW=root.localToWorld(V(0,.3,0)).y,pl=new THREE.Plane(V(0,1,0),-yW),q=new THREE.Vector3();if(ray.intersectPlane(pl,q)){root.worldToLocal(q);const r=Math.hypot(q.x,q.z);if(r>AC.RANGE)q.multiplyScalar(AC.RANGE/r);AC.held.aim.set(q.x,.3,q.z)}};
ext.release=()=>{const a=AC.held;if(!a)return;AC.held=null;const h=a.hist,n=h.length;if(n>1){const x=h[Math.max(0,n-6)],y=h[n-1],d=Math.max(.016,y.t-x.t);a.v.set((y.x-x.x)/d,0,(y.z-x.z)/d)}else a.v.set(0,0,0);
 const sp=Math.hypot(a.v.x,a.v.z),mx=1.5;if(sp>mx)a.v.multiplyScalar(mx/sp);a.v.y=.7+Math.min(mx,sp)*.35;a.st='fly';a.t0=-1};
const ACSTEP=(t,dt)=>{TABLE.forEach(a=>{const m=a.m;
 if(a.st==='held'){a.p.lerp(a.aim,1-Math.exp(-dt*16));a.hist.push({x:a.p.x,z:a.p.z,t});if(a.hist.length>12)a.hist.shift();m.position.copy(a.p);m.rotation.x+=dt*1.5;m.rotation.z+=dt*2.2}
 else if(a.st==='fly'){if(a.t0<0)a.t0=t;a.v.y-=AC.G*dt;a.p.addScaledVector(a.v,dt);const fl=AC.R;
  if(a.p.y<fl){a.p.y=fl;if(a.v.y<0){a.v.y=-a.v.y*.42;if(a.v.y<.25)a.v.y=0}const f=Math.exp(-dt*2.6);a.v.x*=f;a.v.z*=f}
  const r=Math.hypot(a.p.x,a.p.z);if(r>AC.RANGE){const nx=a.p.x/r,nz=a.p.z/r,vn=a.v.x*nx+a.v.z*nz;a.p.x=nx*AC.RANGE;a.p.z=nz*AC.RANGE;if(vn>0){a.v.x-=1.4*vn*nx;a.v.z-=1.4*vn*nz}}
  const hs=Math.hypot(a.v.x,a.v.z);if(hs>1e-4)m.rotateOnWorldAxis(V(a.v.z,0,-a.v.x).normalize(),hs*dt/AC.R*.6);m.position.copy(a.p);
  if(a.p.y<=fl+.001&&a.v.length()<.05){a.st='rest';a.t0=t}}
 else if(a.st==='rest'&&t-a.t0>2.6){a.st='back';a.t0=t}
 else if(a.st==='back'){const u=(t-a.t0)/.35;if(u<1)m.scale.setScalar(NS*(1-u*u));else{const w=Math.min(1,(u-1)/1.2),c=1.7,e=1+(c+1)*Math.pow(w-1,3)+c*Math.pow(w-1,2);m.position.copy(a.home);m.rotation.copy(a.rot);m.scale.setScalar(Math.max(.001,NS*e));if(w>=1){a.st='table';m.scale.setScalar(NS)}}}})};
const ACOUT=()=>TABLE.find(a=>a.st==='held'||a.st==='fly'||a.st==='rest')||null;
run({target:root,dist:2.2,height:1.0,focusY:.15,yaw:.5,ext,update(t){
 const dt=Math.min(.05,t-ST.lastT);ST.lastT=t;ACSTEP(t,dt);const out=ACOUT();
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 if(ext.pet>.5&&ST.mode==='hold')ST.next=Math.max(ST.next,t+1.2);   /* noticed: the game pauses */
 const pt=t-PET.t0,puff=pt>0&&pt<1.2?Math.sin(Math.min(1,pt/.25)*Math.PI*.5)*Math.exp(-Math.max(0,pt-.25)*2.5):0;
 root.updateMatrixWorld(true);
 /* stroked in its sheet: the one under the pointer puffs up a little (its quills rise), then settles */
 if((ext.play||0)>.5&&!PL.was){let bi=-1,bd=1e9;if(ext.at)FAM.forEach((f,i)=>{const d=f.g.getWorldPosition(Q).distanceTo(ext.at);if(d<bd){bd=d;bi=i}});PL.who=bi<0?Math.floor(Math.random()*FAM.length):bi;PL.t0=t}
 PL.was=(ext.play||0)>.5;const pu=t-PL.t0,puffOne=pu>0&&pu<2.2?Math.sin(Math.min(1,pu/.3)*Math.PI*.5)*Math.exp(-Math.max(0,pu-.7)*2.2):0;
 if(ST.mode==='hold'&&t>ST.next){ST.mode='wind';ST.tw=t}
 if(ST.mode==='wind'&&t>ST.tw+WIND){ST.mode='fly';ST.from=ST.to;ST.k=(ST.k+1)%RING.length;ST.to=RING[ST.k];ST.t0=t;
  onNose(FAM[ST.from],A);onNose(FAM[ST.to],B);const d=Math.hypot(A.x-B.x,A.z-B.z);
  ST.h=.1+.1*Math.min(1,d/.4)+Math.max(0,B.y-A.y);ST.dur=Math.sqrt(8*ST.h/G);                       /* the higher the arc, the longer the flight */
  FAM[ST.from].vn-=3.2}                                                                                /* the flick */
 if(ST.mode==='fly'&&t>=ST.t0+ST.dur){ST.mode='hold';ST.tc=t;ST.next=t+4.5+Math.random()*3.5;FAM[ST.to].vn+=1.6}   /* caught: the nose gives a little */
 const flying=ST.mode==='fly',u=flying?Math.min(1,(t-ST.t0)/ST.dur):1;
 FAM.forEach((f,i)=>{
  /* heads: the holder balances it (nose up, a slow bob); winding up, it dips; the catcher follows it; the rest look on */
  const holds=!flying&&i===ST.to,gets=flying&&i===ST.to;
  let tn=.05*Math.sin(t*.6+f.ph),tt=.12*Math.sin(t*.35+f.ph*1.3);
  if(holds){tn=-.12+.03*Math.sin(t*2.1+i);tt=.04*Math.sin(t*.9+i);if(ST.mode==='wind')tn=.14}
  if(out&&!holds){f.g.worldToLocal(Q.copy(out.m.position).applyMatrix4(root.matrixWorld));const dz=Q.z-.18,dy=Q.y-.3;tt=-Math.max(-.6,Math.min(.6,Math.atan2(Q.x,Math.max(.05,dz))))*.85;tn=Math.max(-.3,Math.min(.25,-Math.atan2(dy,Math.max(.05,Math.hypot(Q.x,dz)))*.7-.05))}   /* (an acorn you threw: they all watch it) */
  else if(flying&&!holds){f.g.worldToLocal(Q.copy(trav.position).applyMatrix4(root.matrixWorld));          /* look at the acorn */
   const dz=Q.z-.18,dy=Q.y-.3;tt=-Math.max(-.4,Math.min(.4,Math.atan2(Q.x,Math.max(.05,dz))))*.8;tn=Math.max(-.3,Math.min(.25,-Math.atan2(dy,Math.max(.05,Math.hypot(Q.x,dz)))*.7-.05));
   if(gets)tn=tn*(1-u*u)+(-.12)*u*u}                                                                   /* the catcher brings its nose under it */
  const fw=Math.max(pp,ext.hold?1:0);if(fw>.05&&ext.cam&&!flying&&!out){f.g.worldToLocal(Q.copy(ext.cam));const a=-Math.max(-.6,Math.min(.6,Math.atan2(Q.x,Q.z)))*.85;tt+=(a-tt)*fw;if(!holds)tn+=(-.08-tn)*fw}   /* they all turn to us (the one with the acorn keeps it balanced) */
  [f.nod,f.vn]=spring(f.nod,f.vn,tn,6,dt);[f.turn,f.vt]=spring(f.turn,f.vt,tt,5,dt);
  f.U.uNod.value=f.nod;f.U.uTurn.value=f.turn;
  f.U.uBr.value=.004*Math.sin(t*1.6+f.ph)+.018*puff+(i===PL.who?.034*puffOne:0);
  f.head.rotation.set(f.nod,-f.turn,0,'YXZ');                                                        /* the eyes ride with the head */
  /* heat: the nose, the cheeks, the belly */
  put(i*2,f.g,V(0,.18,.64),.07,.75);put(i*2+1,f.g,V(0,.2,.2),.2,.32)});
 root.updateMatrixWorld(true);                                                                     /* heads first, then the acorn rides them */
 onNose(FAM[ST.from],A);onNose(FAM[ST.to],B);
 if(!flying)trav.position.copy(B);
 else{P.lerpVectors(A,B,u);P.y+=4*ST.h*u*(1-u);trav.position.copy(P)}                                 /* linear in time across, a parabola up and down */
 const rk=Math.exp(-(t-ST.tc)*4.5)*Math.sin((t-ST.tc)*16)*.3;                                        /* the little rock as it settles */
 trav.rotation.set(flying?-u*Math.PI*2:rk,0,flying?0:rk*.5);
 {root.localToWorld(W.copy(trav.position));SP2.value[0].set(W.x,W.y,W.z,.035);HT2.value[0]=.2}put(8,root,V(0,-9,0),.04,0);put(9,root,V(0,.15,0),.18,.25);put(10,root,V(0,-9,0),.1,0);put(11,root,V(0,-9,0),.1,0);
}});

});

ECO.register('ranas',function(K){
/* ===== Rana cantorum — a choir of frogs on lily pads in the high lake (La Marató: the making-of of a record many artists
   made together) · thermal look =====
   five frogs, each its own colour (each artist their own voice), sit on pads in a half circle. they sing in turn — the
   throat swells, the head lifts a little, the body warms — and now and then all together, in chorus. */
const {tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,weigh,sstep,scene,C,V,heavy,run}=K;
const {ell,sph,cone,smin,smax}=SD;
scene.background=new THREE.Color(0xebebe9);scene.fog=null;
if(!K.opts){scene.add(new THREE.HemisphereLight(0xffffff,0xa9a69e,.9));const dl=new THREE.DirectionalLight(0xfffaf2,.7);dl.position.set(-2,4,3);scene.add(dl)}   /* (on its own study page: the universe's daylight) */

const HOT=[0xfff27a,0xffc23a,0xff6a4a,0xff2a8a];
const PALS=[[0x0a6a3a,0x2ae07a,0xd8ffe8],[0x0a4a7a,0x2ab8e8,0xdaf6ff],[0x7a5a0a,0xf0c82a,0xfff6c8],[0x8a1a2a,0xff5a6a,0xffe0e4],[0x3a1a8a,0x9a6aff,0xece2ff]]
 .map(c=>({cold:c,hot:HOT}));

/* ================= one frog (unit: about 1 tall, sitting, facing +z) ================= */
const bodyF=(x,y,z)=>{let d=ell(x,y,z,0,.36,-.08,.44,.32,.5);
 d=smin(d,ell(x,y,z,0,.56,.24,.42,.27,.36),.16);                                                /* the broad head */
 for(const s of [-1,1]){d=smin(d,ell(x,y,z,s*.22,.78,.3,.13,.12,.13),.07);                       /* the eye bumps */
  d=smin(d,ell(x,y,z,s*.4,.17,-.18,.2,.15,.33),.08);                                            /* folded back legs */
  d=smin(d,cone(x,y,z,s*.22,.32,.38,s*.27,.05,.52,.085,.065),.06);                                 /* front legs */
  d=smin(d,ell(x,y,z,s*.28,.03,.55,.09,.03,.07),.05);d=smin(d,ell(x,y,z,s*.46,.03,.14,.11,.03,.1),.06)}   /* hands and feet */
 d+=.006*sstep(.012,0,Math.abs(y-.47+.12*x*x))*sstep(.42,.56,z+.15*x*x)*sstep(.36,.3,Math.abs(x));   /* the long mouth: a fine groove, never an opening */
 return smax(d,-y,.02)};
const geo=heavy('rana',()=>smoothMesh(surfaceNets((x,y,z)=>bodyF(x,y,z)*.6,[-.66,-.02,-.62],[.66,.95,.66],.012),4));
weigh(geo,'aHead',(x,y,z)=>sstep(.42,.6,y)*sstep(-.05,.15,z));
/* the vocal sac: a ball under the chin that swells as it sings */
const sacG=new THREE.SphereGeometry(.2,32,20);

const root=new THREE.Group();scene.add(root);
const padM=new THREE.MeshStandardMaterial({color:0xdcdad4,roughness:.9,metalness:0,side:THREE.DoubleSide});
const padG=(r)=>{const s=new THREE.Shape();const n=48;for(let i=0;i<=n;i++){const a=.2+i/n*(Math.PI*2-.4),rr=r*(1+.03*Math.sin(a*5));const x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?s.lineTo(x,y):s.moveTo(0,0),i||s.lineTo(x,y)}s.lineTo(0,0);
 const g=new THREE.ExtrudeGeometry(s,{depth:.006,bevelEnabled:true,bevelThickness:.003,bevelSize:.004,bevelSegments:2,curveSegments:24});g.rotateX(-Math.PI/2);return g};
const SP={value:[...Array(12)].map(()=>new THREE.Vector4(0,-99,0,.1))},HT={value:new Array(12).fill(0)};
const FR=[-1.05,-.5,0,.5,1.05].map((a,i)=>{const R=.34+(i%2)*.04;const x=Math.sin(a)*R,z=Math.cos(a)*R*.62-.08;
 const U={uSing:{value:0},uBr:{value:0},uTurn:{value:0}};
 const T=thermalMat(PALS[i],{uniforms:U,attrs:'attribute float aHead;',spots:12,
  deform:`P+=Nn*uBr;vec2 pv=vec2(.45,.1);float a=-uSing*.22*aHead;P.yz=pv+rot2(P.yz-pv,a);Nn.yz=rot2(Nn.yz,a);float b=uTurn*aHead;P.xz=vec2(0.,.1)+rot2(P.xz-vec2(0.,.1),b);Nn.xz=rot2(Nn.xz,b);`});
 T.m.uniforms.uS=SP;T.m.uniforms.uI=HT;
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=-a*.55;root.add(g);g.userData.arr={k:'drop',o:i*1.6,splash:1};   /* (arrival: one by one, each with a splash) */
 const pad=new THREE.Mesh(padG(.095),padM);pad.rotation.y=a*2+1;pad.position.y=.002;g.add(pad);
 const f=new THREE.Group();f.scale.setScalar(.135-.01*Math.abs(i-2));f.position.y=.012;g.add(f);
 f.add(tmesh(geo,T.m));
 const ST=thermalMat({cold:[PALS[i].cold[1],PALS[i].cold[2],0xffffff],hot:HOT},{spots:12});ST.m.uniforms.uS=SP;ST.m.uniforms.uI=HT;
 const sac=tmesh(sacG,ST.m);sac.position.set(0,.3,.5);sac.scale.setScalar(.6);f.add(sac);       /* under the chin, below the mouth */
 const head=new THREE.Group();head.position.set(0,.45,.1);f.add(head);                          /* the pivot the shader lifts the head about */
 const eyes=[-1,1].map(s=>{const e=darkEye(.085);e.position.set(s*.235,.86-.45,.34-.1);e.scale.set(1,1,.7);e.lookAt(e.position.clone().add(V(s*.75,.35,.9)));head.add(e);return e});
 return {g,f,U,sac,eyes,head,sing:0,ph:i*1.3,turn:0}});
root.rotation.y=0;

/* ================= life: they sing in turn, sometimes all together ================= */
const W=new THREE.Vector3(),put=(i,obj,local,r,I)=>{obj.localToWorld(W.copy(local));SP.value[i].set(W.x,W.y,W.z,r);HT.value[i]=I};
const ST={who:0,t0:0,dur:1.6,chorus:-99,next:.5,lastT:0,nextChorus:14};
const PET={p:0,v:0,on:0,t0:-9};const ext={pet:0,look:null};
/* ================= the game (in its sheet, [PLAY]): listen to the order they sing in, then touch them in that order.
   right → a happy little jump all together; wrong → they shake their heads. a new order every round ================= */
const LENS=[3,4,5,6,7],GAP=1.1;   /* five rounds, all at the same pace: 3 notes, then 4, 5, 6, and the last one 7. a miss replays the same round */
const G={mode:'idle',seq:[],idx:0,t0:0,tEnd:0,now:0,taps:FR.map(()=>-99),hot:-1,shakeT:-99,winT:-99,L:5,gap:1.3,dur:.95,lv:0,cues:[]};
const CUE=(i,at,dur)=>G.cues.push({i,at,dur,done:false});   /* each note, so the page can sound it (green the lowest … lilac the highest) */
const GSET=(m,info)=>{G.mode=m;if(G.on)try{G.on(m,info||{})}catch(x){}};
ext.game={
 get mode(){return G.mode},get level(){return G.lv},get levels(){return LENS.length},get seq(){return G.seq.slice()},get step(){return G.idx},get length(){return G.L},
 set on(f){G.on=f},
 set hot(i){G.hot=i},
 start(){G.L=LENS[G.lv];const q=[];for(let k=0;k<G.L;k++){let n;do n=Math.floor(Math.random()*FR.length);while(k&&n===q[k-1]);q.push(n)}   /* (never the same frog twice in a row) */
  G.gap=GAP;G.dur=Math.min(.95,G.gap*.73);G.seq=q;G.idx=0;G.t0=G.now+.7;G.tEnd=G.t0+G.gap*(G.L-1)+G.dur+.35;G.cues=G.cues.filter(c=>!c.done);q.forEach((n,k)=>CUE(n,G.t0+k*G.gap,G.dur));GSET('listen',{level:G.lv})},
 pick(i){if(G.mode!=='turn'||i<0)return;G.taps[i]=G.now;CUE(i,G.now,.6);
  if(i===G.seq[G.idx]){G.idx++;if(G.idx>=G.L){G.mode='wait';setTimeout(()=>{G.winT=G.now;const was=G.lv,top=was===LENS.length-1;G.lv=top?0:was+1;GSET('win',{level:was,next:G.lv,top})},450)}else GSET('turn',{step:G.idx})}
  else{G.mode='wait';const was=G.seq[G.idx];setTimeout(()=>{G.shakeT=G.now;G.taps[was]=G.now+1.35;CUE(was,G.now+1.35,.6);GSET('lose',{was})},380)}},   /* (after the no, no: the one it was sings once) */
 /* which frog a ray points at (−1: none) */
 hit(ray){let best=-1,bd=1e9;const c=new THREE.Vector3(),s=new THREE.Vector3();FR.forEach((F,i)=>{F.f.getWorldScale(s);F.f.localToWorld(c.set(0,.42,.12));
  const r=s.x*.62,d=ray.distanceSqToPoint(c);if(d<r*r){const t=c.distanceTo(ray.origin);if(t<bd){bd=t;best=i}}});return best},
 center(i){const F=FR[i];return F?F.f.localToWorld(new THREE.Vector3(0,.42,.12)):null},
 stop(){G.mode='idle';G.hot=-1}};
run({target:root,dist:K.game?1.2:1.6,height:K.game?.78:.8,focusY:.05,yaw:0,ext,fixed:!!K.game,update(t){
 const dt=Math.min(.05,t-ST.lastT);ST.lastT=t;const k=r=>1-Math.exp(-dt*r);G.now=t;for(const c of G.cues)if(!c.done&&t>=c.at){c.done=true;if(ext.onNote)try{ext.onNote(c.i,c.dur)}catch(x){}}const inGame=G.mode==='listen'||G.mode==='turn'||G.mode==='wait'||t-G.winT<2.2||t-G.shakeT<2.2;if(G.mode==='listen'&&t>G.tEnd){G.idx=0;GSET('turn',{step:0})}
 if(inGame){ST.next=Math.max(ST.next,t+1.5);ST.nextChorus=Math.max(ST.nextChorus,t+8)}   /* (while they play, no singing of their own) */

 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 if(t>ST.nextChorus){ST.chorus=t;ST.nextChorus=t+16+Math.random()*10;ST.next=t+4}
 if(t>ST.next){ST.who=(ST.who+1+Math.floor(Math.random()*2))%FR.length;ST.t0=t;ST.dur=1.2+Math.random()*.8;ST.next=t+ST.dur+.5+Math.random()*1.2}
 root.updateMatrixWorld(true);
 FR.forEach((F,i)=>{
  const solo=i===ST.who?Math.max(0,Math.sin(Math.min(1,(t-ST.t0)/ST.dur)*Math.PI)):0;
  const ct=t-ST.chorus,chorus=ct>0&&ct<3.4?Math.sin(ct/3.4*Math.PI):0;
  const pulse=.55+.45*Math.sin(t*9+F.ph);                                                          /* the notes */
  const wv=pp*Math.pow(Math.max(0,Math.sin((t-PET.t0)*4.2-i*.85)),1.4);   /* noticed: the choir sings in a wave along the row */
  let tgt=inGame?0:Math.max(Math.max(solo,chorus)*pulse*(1-pp),wv);
  if(G.mode==='listen'||G.mode==='turn'||G.mode==='wait'){G.seq.forEach((n,q)=>{if(n!==i||G.mode!=='listen'&&G.mode!=='turn'&&G.mode!=='wait')return;const u=(t-G.t0-q*G.gap)/G.dur;if(u>0&&u<1)tgt=Math.max(tgt,Math.sin(u*Math.PI)*(.8+.2*pulse))})}   /* the order to remember */
  {const u=(t-G.taps[i])/.6;if(u>0&&u<1)tgt=Math.max(tgt,Math.sin(u*Math.PI)*(.75+.25*pulse))}                                         /* touched: it sings back */
  if(G.mode==='turn'&&G.hot===i)tgt=Math.max(tgt,.12);                                                                                   /* the one under the pointer takes a breath */
  F.sing+=(tgt-F.sing)*k(10);
  F.U.uSing.value=F.sing;F.U.uBr.value=.008*Math.sin(t*1.8+F.ph);
  const s=.6+F.sing*.75;F.sac.scale.set(s,s*.8,s*.9);F.sac.position.set(0,.3-F.sing*.05,.5+F.sing*.07);   /* it swells forward and down, out of the chin */
  {let tg=0;if(ext.look){const q=F.f.worldToLocal(ext.look.clone()).sub(F.head.position);tg=Math.max(-.6,Math.min(.6,Math.atan2(q.x,q.z)))}F.turn+=(tg-F.turn)*k(4);F.U.uTurn.value=-F.turn}   /* (in its sheet: each one turns its head to the pointer) */
  {const u=(t-G.shakeT)/1.3;F.shake=u>0&&u<1?Math.sin(u*Math.PI*6)*.42*Math.sin(u*Math.PI)*(1-.25*Math.abs(i-2)/2):0;F.U.uTurn.value=-(F.turn+F.shake)}   /* wrong: no, no */
  F.head.rotation.set(-F.sing*.22,F.turn+F.shake,0,'YXZ');                                                                   /* the eyes ride with the head */
  let hop=0;{const u=(t-G.winT-i*.07)/1.1;if(u>0&&u<1){const w=(u*2)%1,h=u<.5?1:.6;hop=.05*h*Math.sin(w*Math.PI)}}                                   /* right: two happy little jumps, one after another along the row */
  F.f.position.y=.012+.004*Math.sin(t*1.8+F.ph)+hop*F.f.scale.x/.135;{const sq=hop>0?1:0;F.f.scale.y=F.f.scale.x*(1+sq*.06*Math.sin((t-G.winT)*18))}
  const sc=F.f.scale.x;put(i*2,F.f,V(0,.36,.55),(.14+F.sing*.1)*sc,.3+F.sing*.7);put(i*2+1,F.f,V(0,.5,.1),.22*sc,.08+F.sing*.35)});
 put(10,root,V(0,-9,0),.1,0);put(11,root,V(0,-9,0),.1,0);
}});

});

ECO.register('mariposas',function(K){
/* ===== Lepidoptera angelica — a blue and a red butterfly round a lily (Sia Gia) · thermal look, v3 =====
   the flower: an oriental lily like the reference — two wide-open blooms and a bud on one stem. six tepals each, white with a
   crimson band down the middle, crimson freckles, a green throat, tips that curl back; six long stamens with rust anthers and
   a green pistil; narrow glossy leaves up the stem.
   the butterflies: a thermal body and painted wings (fore and hind, with real venation, black veins and borders, two rows of
   white dots, a dark apex with pale spots, a fine dusting of scales). the wings beat through their full stroke and never
   cross: fore and hind move together, the hind a hair below; the body bobs with each beat; glides fade in and out.
   each flies its own lane round the flower (the blue close, the red further out), so they never meet each other or the
   flower. now and then the blue one lands on a tepal of the top bloom, opens and closes its wings slowly, and takes off. */
const {tmesh,thermalMat,smoothMesh,organic,SD,surfaceNets,sstep,scene,C,V,heavy,run}=K;
const {ell,sph,cone,smin}=SD;
scene.background=new THREE.Color(0xebebe9);scene.fog=null;
if(!K.opts){scene.add(new THREE.HemisphereLight(0xffffff,0xa9a69e,.9));const dl=new THREE.DirectionalLight(0xfffaf2,.7);dl.position.set(-2,4,3);scene.add(dl);
 K.R.toneMapping=THREE.NoToneMapping}                                                              /* (on its own study page: the universe's daylight) */

const root=new THREE.Group();scene.add(root);
const IH=.3;                                                                                      /* the main bloom's height (a short stem) */
const canvas=(w,h)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return [cv,cv.getContext('2d')]};
const texOf=cv=>{const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(11);

/* ================= the lily ================= */
/* a tepal's paint: white, a crimson band down the middle (deep at the heart, pink at its edges, fading at the tip), the green
   throat at the base, faint veins, crimson freckles */
const lilyTex=(()=>{const W=512,H=1024,[cv,g]=canvas(W,H);g.fillStyle='#fdfbfa';g.fillRect(0,0,W,H);
 for(let y=0;y<H;y++){const u=1-y/H,bw=.36*Math.pow(Math.sin(Math.PI*Math.min(1,u*.98+.02)),.55)*(1-.35*u),a=sstep(.03,.14,u)*(1-.55*sstep(.7,1,u));
  const gr=g.createLinearGradient(0,0,W,0),c0=`rgba(160,18,62,${a*.95})`,c1=`rgba(204,40,92,${a*.9})`,c2=`rgba(232,100,146,${a*.55})`,c3='rgba(250,220,232,0)';
  const st=(o,c)=>gr.addColorStop(Math.max(0,Math.min(1,o)),c);
  st(.5-bw*1.25,c3);st(.5-bw,c2);st(.5-bw*.62,c1);st(.5-bw*.18,c0);st(.5+bw*.18,c0);st(.5+bw*.62,c1);st(.5+bw,c2);st(.5+bw*1.25,c3);g.fillStyle=gr;g.fillRect(0,y,W,1)}
 const th=g.createLinearGradient(0,H,0,H*.78);th.addColorStop(0,'rgba(170,200,90,.95)');th.addColorStop(.55,'rgba(205,222,130,.55)');th.addColorStop(1,'rgba(220,230,160,0)');
 g.fillStyle=th;g.fillRect(W*.3,H*.78,W*.4,H*.22);                                                   /* the green throat */
 g.globalAlpha=.16;g.strokeStyle='#7a0a30';g.lineWidth=2;for(let k=-6;k<=6;k++){g.beginPath();for(let y=H*.92;y>H*.08;y-=8){const u=1-y/H,x=W*(.5+k/6*.33*Math.sin(Math.PI*u)*(1-.3*u));y>H*.9?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}
 g.globalAlpha=1;                                                                                   /* freckles: thick near the heart, on and round the band */
 for(let i=0;i<420;i++){const u=.07+Math.pow(rnd(),1.6)*.62,side=rnd()<.5?-1:1,off=side*(.04+Math.pow(rnd(),.8)*.42*Math.sin(Math.PI*u)),x=W*(.5+off),y=H*(1-u),r=1.6+rnd()*3.2*(1-u*.6);
  g.fillStyle=`rgba(${130+rnd()*40|0},${8+rnd()*16|0},${46+rnd()*20|0},${.55+rnd()*.4})`;g.beginPath();g.ellipse(x,y,r,r*1.35,0,0,7);g.fill()}
 return texOf(cv)})();
const tepalM=new THREE.MeshPhysicalMaterial({map:lilyTex,roughness:.5,sheen:.45,sheenColor:new THREE.Color(0xffffff),sheenRoughness:.35,side:THREE.DoubleSide,emissive:0xffffff,emissiveMap:lilyTex,emissiveIntensity:.05});
const greenM=new THREE.MeshPhysicalMaterial({color:C(0x5f8f45),roughness:.45,clearcoat:.4,clearcoatRoughness:.4,side:THREE.DoubleSide});
const paleM=new THREE.MeshPhysicalMaterial({color:C(0xcfe0a2),roughness:.5,emissive:C(0xf2ffc8),emissiveIntensity:.45});   /* the stamens and the pistil glow a little */
const antherM=new THREE.MeshPhysicalMaterial({color:C(0xa8461a),roughness:.7,sheen:1,sheenColor:new THREE.Color(0xffb070),emissive:C(0xff7a2a),emissiveIntensity:.7});
const stigmaM=new THREE.MeshPhysicalMaterial({color:C(0xc7d98a),roughness:.25,clearcoat:.8,emissive:C(0xeaffb0),emissiveIntensity:.5});
/* a tepal along its centre line (r out, y up), width peaking at 40%, pointed; a trough near the base, edges rolling back and
   gently waved towards the tip */
const tepalGeo=o=>{const NU=44,NV=18,pos=[],uv=[],idx=[],cl=new THREE.CatmullRomCurve3(o.line.map(([r,y])=>V(0,y,r)));const pk=Math.log(.5)/Math.log(.4);
 for(let i=0;i<=NU;i++){const u=i/NU,p=cl.getPointAt(Math.min(.999,u)),t=cl.getTangentAt(Math.min(.999,u)),nr=-t.y,ny=t.z,w=o.w*Math.pow(Math.sin(Math.PI*Math.pow(Math.max(u,.001),pk)),.85)*(1-.2*u)+.0012*(1-u);
  for(let j=0;j<=NV;j++){const v=j/NV*2-1,cup=w*(o.c0*(1-u)+o.c1*u)*(1-v*v),ruf=o.ruf*Math.pow(Math.abs(v),3)*Math.sin(u*o.rf+v*2)*sstep(.3,.6,u)*(1-.75*sstep(.75,1,u)),h=cup+ruf;
   pos.push(v*w,p.y+ny*h,p.z+nr*h);uv.push(v*.5+.5,u)}}
 for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+1,c=a+NV+1,d=c+1;idx.push(a,c,b,b,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 g.userData.line=cl;return g};
const INNER=tepalGeo({w:.03,c0:-.35,c1:.18,ruf:.0035,rf:26,line:[[.004,0],[.022,.024],[.048,.038],[.074,.04],[.094,.03],[.106,.01],[.108,-.004]]});
const OUTER=tepalGeo({w:.022,c0:-.25,c1:.22,ruf:.002,rf:22,line:[[.004,-.003],[.024,.02],[.05,.032],[.077,.032],[.097,.02],[.106,.002],[.105,-.01]]});
/* one bloom: six tepals, six stamens, the pistil; built facing +y */
const bloom=()=>{const f=new THREE.Group();
 for(let k=0;k<6;k++){const inner=k%2===0,m=new THREE.Mesh(inner?INNER:OUTER,tepalM);m.rotation.y=k/6*Math.PI*2;m.position.y=inner?.002:0;m.castShadow=true;f.add(m)}
 for(let k=0;k<6;k++){const a=(k+.5)/6*Math.PI*2+.08*Math.sin(k*2.3),L=1+.08*Math.sin(k*3.1),d=V(Math.sin(a),0,Math.cos(a));
  const P=(r,y)=>V(d.x*r*L,y*L,d.z*r*L),c=new THREE.CatmullRomCurve3([P(.003,.004),P(.01,.03),P(.022,.052),P(.038,.064)]);
  f.add(new THREE.Mesh(organic(c,u=>.0011*(1-.3*u),20,6),paleM));
  const an=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),antherM);an.scale.set(.0028,.0022,.0095);an.position.copy(P(.04,.066));an.rotation.y=a+Math.PI/2;an.rotation.z=.25;f.add(an)}   /* rust anthers, crosswise */
 {const c=new THREE.CatmullRomCurve3([V(0,.004,0),V(.002,.035,.001),V(.008,.066,.004),V(.014,.08,.007)]);f.add(new THREE.Mesh(organic(c,u=>.0017*(1-.25*u),20,8),paleM));
  for(let k=0;k<3;k++){const s=new THREE.Mesh(new THREE.SphereGeometry(.0034,12,8),stigmaM);const a=k/3*6.283;s.position.set(.0145+Math.sin(a)*.0024,.0815,.0072+Math.cos(a)*.0024);f.add(s)}}
 {const th=new THREE.Mesh(new THREE.SphereGeometry(.009,16,10),greenM);th.scale.set(1,.7,1);th.position.y=.001;f.add(th)}   /* the green heart */
 return f};
/* a bud: a long closed egg, green at the foot, cream, flushed pink at the tip, with three soft seams */
const budGeo=(()=>{const pts=[];for(let i=0;i<=24;i++){const s=i/24;pts.push(new THREE.Vector2(.0125*Math.pow(Math.sin(Math.PI*Math.pow(s,.72)),.85)+.0006,s*.068))}
 const g=new THREE.LatheGeometry(pts,36);const p=g.attributes.position,col=[];const k=new THREE.Color(),G=C(0x8fb860),M=C(0xe2ebc6),P=C(0xeab3c6);
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i),a=Math.atan2(z,x),s=1-.07*Math.pow(Math.abs(Math.cos(a*1.5)),8);p.setX(i,x*s);p.setZ(i,z*s);
  const u=y/.068;k.copy(G).lerp(M,sstep(.05,.5,u)).lerp(P,sstep(.75,1,u)*.6);col.push(k.r,k.g,k.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();return g})();
const budM=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.45,sheen:.4,sheenColor:new THREE.Color(0xffffff)});
const UP=V(0,1,0),aim=(o,dir)=>o.quaternion.setFromUnitVectors(UP,dir.clone().normalize());
/* the plant: a stem, two blooms and a bud on short stalks, narrow leaves up the stem */
const leafGeo=(len,w)=>{const NU=26,NV=6,pos=[],col=[],idx=[],cl=new THREE.CatmullRomCurve3([V(0,0,0),V(0,.42,.22),V(0,.66,.6),V(0,.7,.86),V(0,.62,1.05)].map(p=>p.multiplyScalar(len)));
 const D=C(0x416d2e),L=C(0x7da55e),k=new THREE.Color();
 for(let i=0;i<=NU;i++){const u=i/NU,p=cl.getPointAt(u),ww=w*Math.pow(Math.sin(Math.PI*Math.pow(Math.max(u,.001),.62)),.9);
  for(let j=0;j<=NV;j++){const v=j/NV*2-1;pos.push(v*ww,p.y+Math.abs(v)*ww*.3,p.z);k.copy(L).lerp(D,Math.min(1,Math.abs(v)*1.4));col.push(k.r,k.g,k.b)}}   /* folded a little along the lighter midrib */
 for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+1,c=a+NV+1,d=c+1;idx.push(a,c,b,b,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g};
const leafM=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.4,clearcoat:.5,clearcoatRoughness:.35,side:THREE.DoubleSide});
/* a plant: a stem from the ground, blooms (and maybe a bud) on short stalks, narrow leaves up the stem. it stands in its own
   group at its foot, so the wind can lean it; each bloom also nods a little on its stalk */
const PLANTS=[],BLOOMS=[];
const plant=(x,z,o)=>{const P=new THREE.Group();P.position.set(x,0,z);root.add(P);const H=o.h-.04,[tx,tz]=o.top;
 /* the stem rises straight from the clump, then arcs out to where its bloom is */
 const stem=new THREE.CatmullRomCurve3([V(0,0,0),V(tx*.06,H*.3,tz*.06),V(tx*.42,H*.7,tz*.42),V(tx,H,tz)]);P.add(new THREE.Mesh(organic(stem,u=>.0046*o.k*(1-.3*u),40,10),greenM));
 const heads=o.fl.map(f=>{const at=stem.getPoint(f.at),base=V(tx+f.base[0],o.h+f.base[1],tz+f.base[2]),c=new THREE.CatmullRomCurve3([at,at.clone().lerp(base,.5).add(V(0,.008,0)),base]);
  P.add(new THREE.Mesh(organic(c,u=>.003*o.k*(1-.2*u),20,8),greenM));
  const m=f.bud?new THREE.Mesh(budGeo,budM):bloom();m.position.copy(base);aim(m,V(...f.dir));m.scale.setScalar(o.k);P.add(m);if(!f.bud&&o.main)BLOOMS.push(m);
  return {m,q:m.quaternion.clone(),ph:rnd()*6}});
 for(let i=0;i<o.leaves;i++){const u=.2+i*(.62/o.leaves),len=(.055+.02*Math.sin(i*1.7+x*9))*o.k;const m=new THREE.Mesh(leafGeo(len,.0072*o.k),leafM);
  m.position.copy(stem.getPoint(u));m.rotation.y=i*2.4+x*7;P.add(m)}
 P.userData.arr={k:'grow',o:PLANTS.length};P.traverse(m=>{if(m.isMesh)m.castShadow=true});PLANTS.push({P,heads,amp:o.amp,ph:rnd()*6});return P};
/* one clump: the stems all come out of the same spot and fan out — the tallest in the middle, five lower round it, their
   blooms turned outwards (so the butterflies' lanes stay clear above and outside them) */
plant(0,0,{h:IH,k:.8,main:true,amp:.35,leaves:5,top:[.012,.018],fl:[{at:.97,base:[.004,0,.01],dir:[.08,1,.36]},{at:.88,base:[.026,-.018,-.02],dir:[.5,1,-.45],bud:true}]});
[[.35,.15],[1.6,.19],[2.85,.16],[4.1,.2],[5.3,.17]].forEach(([a,h],i)=>{const d=V(Math.sin(a),0,Math.cos(a)),r=.12+.012*Math.sin(i*2.7);
 const fl=[{at:.97,base:[d.x*.008,0,d.z*.008],dir:[d.x*.85,1,d.z*.85]}];
 if(i%2===0)fl.push({at:.86,base:[-d.z*.025,-.02,d.x*.025],dir:[-d.z*.6+d.x*.3,1,d.x*.6+d.z*.3],bud:true});
 plant(d.x*.035,d.z*.035,{h,k:.66+.04*Math.sin(i*2.1),amp:1,leaves:3,top:[d.x*(r-.035),d.z*(r-.035)],fl})});
/* the clump's own leaves at the ground: long and arching, so it grows out of the meadow rather than standing on it */
for(let i=0;i<9;i++){const a=i/9*Math.PI*2+.3*Math.sin(i*3.1),m=new THREE.Mesh(leafGeo(.075+.025*Math.sin(i*2.3),.0075),leafM);m.position.set(Math.sin(a)*.012,0,Math.cos(a)*.012);
 m.rotation.set(0,a,0);m.scale.set(1,.55+.15*Math.sin(i*1.9),1.25);m.castShadow=true;m.userData.arr={k:'grow',o:i*.3};root.add(m)}
/* the wind: a soft breath that travels across the clump, with slower gusts; each plant leans and each bloom nods with it */
const AG={v:0,wt:0,lt:0};   /* moved in its sheet: the clump is shaken, and it settles again */
const wind=t=>{const dtw=Math.min(.05,Math.max(0,t-AG.lt));AG.lt=t;AG.wt+=dtw*(1+2.2*AG.v);const T0=t;t=AG.wt;const g=(.6+.4*Math.sin(t*.23)*Math.sin(t*.37+1))*(1+5*AG.v);PLANTS.forEach(pl=>{const x=pl.P.position.x,z=pl.P.position.z;
 const w=g*(.028*Math.sin(t*1.3-x*6+pl.ph*.2)+.012*Math.sin(t*2.7+z*5+pl.ph))*pl.amp;pl.P.rotation.set(.35*w,0,-w);
 pl.heads.forEach(h=>{h.m.quaternion.copy(h.q);h.m.rotateX(1.6*w*Math.sin(h.ph)+.015*pl.amp*Math.sin(t*1.9+h.ph));h.m.rotateZ(-1.2*w)})});t=T0};

/* ================= the butterflies ================= */
const SP={value:[...Array(12)].map(()=>new THREE.Vector4(0,-99,0,.1))},HT={value:new Array(12).fill(0)};
const BODY={cold:[0x0a0a1a,0x2a2a3a,0x6a6a80],hot:[0xfff27a,0xffc23a,0xff6a4a,0xff2a8a]};
/* the body (unit: about .045 long, facing +z): head with big eyes, a round furry thorax, a ringed tapering abdomen */
const bodyF=(x,y,z)=>{let d=ell(x,y,z,0,0,.006,.0055,.0055,.009);
 d=smin(d,cone(x,y,z,0,-.0005,-.002,0,-.002,-.03,.0042,.0012),.003);
 d+=.00016*Math.sin((z+.002)*900)*sstep(-.002,-.006,z);
 d=smin(d,sph(x,y,z,0,.0005,.017,.0042),.002);
 for(const s of [-1,1])d=smin(d,sph(x,y,z,s*.0032,.001,.0185,.0026),.001);
 return d};
const bodyG=heavy('mariposa3',()=>smoothMesh(surfaceNets((x,y,z)=>bodyF(x,y,z)*.5,[-.012,-.01,-.034],[.012,.01,.024],.00045),3));

/* the wings, in the wing's own frame: x out from the body (0..1 of the span), z forward. outlines as smooth closed curves */
const FORE=[[.03,.1],[.22,.2],[.5,.32],[.78,.42],[.93,.43],[.95,.33],[.88,.14],[.76,-.04],[.62,-.15],[.4,-.12],[.18,-.06],[.03,-.02]];
const HIND=[[.03,.03],[.25,.02],[.5,-.02],[.66,-.14],[.68,-.32],[.6,-.48],[.45,-.6],[.28,-.62],[.14,-.52],[.06,-.34],[.02,-.14]];
const ZT=.5,ZB=-.7,TW=1024,TH=1024;                                                               /* the canvas covers x 0..1, z -.7..5 */
const cx=x=>x*TW,cy=z=>(ZT-z)/(ZT-ZB)*TH;
const outline=(g,P)=>{g.beginPath();const n=P.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(P[n-1],P[0]);g.moveTo(cx(s[0]),cy(s[1]));
 for(let i=0;i<n;i++){const q=m(P[i],P[(i+1)%n]);g.quadraticCurveTo(cx(P[i][0]),cy(P[i][1]),cx(q[0]),cy(q[1]))}g.closePath()};
/* points along the outer edge of a wing (for veins and the dots): the smoothed outline sampled from index a to b */
const edge=(P,a,b,n)=>{const out=[],seg=[];for(let i=a;i<b;i++)seg.push([P[i],P[i+1]]);
 for(let k=0;k<=n;k++){const f=k/n*seg.length,i=Math.min(seg.length-1,f|0),t=f-i,[p,q]=seg[i];out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}return out};
const wingPaint=(P,o,fore)=>{const [cv,g]=canvas(TW,TH);g.save();outline(g,P);g.clip();
 /* the ground: deep at the body, the main colour, lighter through the middle */
 const gr=g.createRadialGradient(cx(0),cy(fore?.05:-.05),10,cx(0),cy(fore?.05:-.05),TW*(fore?.95:.72));
 gr.addColorStop(0,o.base);gr.addColorStop(.22,o.main);gr.addColorStop(.6,o.light);gr.addColorStop(1,o.main);g.fillStyle=gr;g.fillRect(0,0,TW,TH);
 /* the scales: a fine dusting of brighter flecks */
 for(let i=0;i<2200;i++){g.fillStyle=`rgba(255,255,255,${.04+rnd()*.12})`;g.fillRect(rnd()*TW,rnd()*TH,1.5+rnd()*1.5,1.5+rnd()*1.5)}
 /* the veins: from the cell, out to the edge, black and tapering; the cell itself outlined */
 const cell=fore?[[.04,.06],[.22,.13],[.46,.17],[.47,.07],[.3,.0],[.05,.0]]:[[.04,-.02],[.2,-.06],[.36,-.16],[.3,-.28],[.14,-.24],[.04,-.1]];
 const ends=fore?edge(FORE,2,9,9).slice(1):edge(HIND,2,9,8);
 const vein=(a,b,bend,w0,w1)=>{const mx=(a[0]+b[0])/2+bend[0],mz=(a[1]+b[1])/2+bend[1];for(let k=0;k<6;k++){const t0=k/6,t1=(k+1)/6,P2=t=>[(1-t)*(1-t)*a[0]+2*(1-t)*t*mx+t*t*b[0],(1-t)*(1-t)*a[1]+2*(1-t)*t*mz+t*t*b[1]];
  const p0=P2(t0),p1=P2(t1);g.lineWidth=w0+(w1-w0)*t0;g.beginPath();g.moveTo(cx(p0[0]),cy(p0[1]));g.lineTo(cx(p1[0]),cy(p1[1]));g.stroke()}};
 g.strokeStyle=o.dark;g.lineCap='round';
 ends.forEach((e,k)=>{const f=k/(ends.length-1),c=cell[Math.min(cell.length-1,Math.round(1+f*(cell.length-2)))];vein(c,e,[0,(fore?.02:-.02)*(1-f)],o.vw*1.15,o.vw*.75)});
 g.lineWidth=o.vw*1.3;g.beginPath();cell.forEach((p,i)=>i?g.lineTo(cx(p[0]),cy(p[1])):g.moveTo(cx(p[0]),cy(p[1])));g.closePath();g.stroke();
 vein(fore?[.03,.08]:[.03,0],fore?[.55,.34]:[.5,-.04],[0,.01],o.vw*1.6,o.vw);                                  /* along the leading edge */
 vein(fore?[.03,-.01]:[.03,-.12],fore?[.55,-.13]:[.3,-.6],[0,0],o.vw*1.4,o.vw*.8);                             /* the inner vein */
 /* the base: dark and furry by the body */
 const bs=g.createRadialGradient(cx(0),cy(fore?.04:-.04),0,cx(0),cy(fore?.04:-.04),TW*.2);bs.addColorStop(0,o.dark);bs.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=bs;g.fillRect(0,0,TW,TH);
 /* the black border, and the apex of the fore wing dark with pale spots */
 g.strokeStyle=o.dark;g.lineWidth=TW*.085;outline(g,P);g.stroke();
 if(fore){const ap=g.createRadialGradient(cx(.92),cy(.42),0,cx(.92),cy(.42),TW*.3);ap.addColorStop(0,o.dark);ap.addColorStop(.55,o.dark);ap.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=ap;g.fillRect(0,0,TW,TH);g.fillStyle=o.spot;[[.68,.33,.024],[.74,.3,.02],[.8,.28,.017],[.72,.38,.016],[.86,.35,.014]].forEach(([x,z,r])=>{g.beginPath();g.ellipse(cx(x),cy(z),r*TW,r*TW*.8,.5,0,7);g.fill()})}
 /* two rows of white dots inside the border, all along the outer edge */
 const C0=fore?[.42,.12]:[.32,-.3],dots=fore?edge(FORE,3,10,26):edge(HIND,2,10,26);
 dots.forEach((d,k)=>{const dx=C0[0]-d[0],dz=C0[1]-d[1],l=Math.hypot(dx,dz);[[.022,.011],[.05,.008]].forEach(([off,r],j)=>{if((k+j)%2&&j)return;
  g.fillStyle=j?'rgba(255,255,255,.85)':'rgba(255,255,255,.95)';g.beginPath();g.arc(cx(d[0]+dx/l*off),cy(d[1]+dz/l*off),r*TW*(j?.8:1),0,7);g.fill()})});
 g.restore();
 /* the alpha: exactly the outline, with a hair of soft edge */
 g.globalCompositeOperation='destination-in';g.fillStyle='#fff';outline(g,P);g.fill();
 return texOf(cv)};
/* a wing surface: a grid over the canvas rectangle, gently cupped; u, v map the canvas */
const wingGeo=(()=>{const NX=24,NZ=28,pos=[],uv=[],idx=[];
 for(let i=0;i<=NZ;i++)for(let j=0;j<=NX;j++){const x=j/NX,z=ZB+(ZT-ZB)*i/NZ;pos.push(x,-.05*x*x+.025*z*z*x,z);uv.push(x,(z-ZB)/(ZT-ZB))}
 for(let i=0;i<NZ;i++)for(let j=0;j<NX;j++){const a=i*(NX+1)+j,b=a+1,c=a+NX+1,d=c+1;idx.push(a,b,c,b,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g})();
const SPAN=.05;
const mkBF=(o,irid,i)=>{const T=thermalMat(BODY,{spots:12});T.m.uniforms.uS=SP;T.m.uniforms.uI=HT;
 const mat=tex=>new THREE.MeshPhysicalMaterial({map:tex,alphaTest:.5,side:THREE.DoubleSide,roughness:.6,sheen:.22,sheenColor:new THREE.Color(o.light),iridescence:irid,iridescenceIOR:1.5,
  emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.07});
 const fm=mat(wingPaint(FORE,o,true)),hm=mat(wingPaint(HIND,o,false));
 const g=new THREE.Group();g.add(tmesh(bodyG,T.m));
 /* each side: a flap pivot on the body's axis, a feather pivot (the stroke's twist) inside it; fore and hind ride together */
 const sides=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*.0035,.0025,.002);g.add(p);const q=new THREE.Group();p.add(q);
  const F=new THREE.Mesh(wingGeo,fm);F.scale.set(s*SPAN,SPAN,SPAN);F.position.z=.002;q.add(F);
  const Hn=new THREE.Mesh(wingGeo,hm);Hn.scale.set(s*SPAN,SPAN,SPAN);Hn.position.set(0,-.0004,-.001);Hn.rotation.z=-s*.07;q.add(Hn);   /* a hair below the fore: they never cross */
  F.castShadow=Hn.castShadow=true;return {p,q,s}});
 const dk=new THREE.MeshStandardMaterial({color:0x1a1820,roughness:.5});
 [-1,1].forEach(s=>{const c=new THREE.CatmullRomCurve3([V(s*.002,.003,.02),V(s*.005,.008,.027),V(s*.009,.011,.035)]);g.add(new THREE.Mesh(organic(c,u=>.0005+.0011*sstep(.82,1,u)*Math.sqrt(Math.max(0,1-u)/.18+.0001),24,6),dk))});
 [-1,1].forEach(s=>[.01,.005,0].forEach((z,k)=>{const c=new THREE.CatmullRomCurve3([V(s*.002,-.003,z),V(s*.0055,-.0055,z+.001),V(s*.006,-.0085,z-.003-.002*k)]);g.add(new THREE.Mesh(new THREE.TubeGeometry(c,8,.0004,4),dk))}));   /* fine legs, tucked */
 g.traverse(m=>{if(m.isMesh)m.castShadow=true});root.add(g);g.scale.setScalar(1.25);
 return {g,sides,i,head:0,bank:0,pitch:0,ph:rnd()*6,phr:0,glide:0,gv:0,gT:0}};
const B=[mkBF({base:'#0a1f66',main:'#1f5fe8',light:'#58a8ff',dark:'#070a18',spot:'#d8ecff',vw:7},.5,0),
         mkBF({base:'#5e0a0a',main:'#d4201a',light:'#ff5a36',dark:'#170606',spot:'#ffe2c2',vw:7},.15,1)];
B.forEach((b,i)=>b.g.userData.arr={k:'drop',o:7+i*1.5});   /* (arrival: the lilies grow, then the two butterflies drop in, one after the other) */

/* ================= flight: two lanes round the flower, smooth closed loops; they never meet ================= */
const lane=(r0,r1,h0,h1,seed)=>{let s=seed;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
 const pts=[...Array(9)].map((_,k)=>{const a=k/9*Math.PI*2,r=r0+(r1-r0)*rn(),h=h0+(h1-h0)*rn();return V(Math.cos(a)*r,h,Math.sin(a)*r)});
 return new THREE.CatmullRomCurve3(pts,true,'centripetal')};
const LANES=[lane(.19,.23,.34,.44,7),lane(.34,.4,.23,.42,19)];        /* the blue above the ring of lilies, the red outside it */
const SPEED=[.05,.04];                                                                            /* loops per second */
/* the landing: on an inner tepal of the top bloom, head towards its heart, standing on the petal's surface */
const RI=new THREE.Matrix4(),MM=new THREE.Matrix4(),mq=new THREE.Quaternion(),mp=V(),ms=V();
const landPose=k=>{const f=BLOOMS[0],a=k/6*Math.PI*2,cl=INNER.userData.line,u=.56,p=cl.getPointAt(u),t=cl.getTangentAt(u),d=V(Math.sin(a),0,Math.cos(a));
 root.updateMatrixWorld(true);RI.copy(root.matrixWorld).invert();MM.multiplyMatrices(RI,f.matrixWorld);MM.decompose(mp,mq,ms);   /* the bloom as it is now (the wind moves it) */
 const P=V(d.x*p.z,p.y+.002,d.z*p.z),N=V(-d.x*t.y,t.z,-d.z*t.y).normalize(),Fw=V(-d.x*t.z,-t.y,-d.z*t.z).normalize();
 P.applyMatrix4(MM);N.applyQuaternion(mq);Fw.applyQuaternion(mq);
 const X=new THREE.Vector3().crossVectors(N,Fw).normalize(),Fz=new THREE.Vector3().crossVectors(X,N);
 return {P:P.add(N.clone().multiplyScalar(.0125)),Q:new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,N,Fz))}};
const SPOTS=[0,2,4];
const ST={land:-99,next:9,spot:0,phase:[0,.5]};let lastT=0;
const W=new THREE.Vector3(),put=(i,local,r,I)=>{root.localToWorld(W.copy(local));SP.value[i].set(W.x,W.y,W.z,r);HT.value[i]=I};
const qF=new THREE.Quaternion(),eu=new THREE.Euler(),top=V(0,IH,0);
const PET={p:0,v:0,on:0,t0:-9};const ext={pet:0,play:0};
run({target:root,dist:1.25,height:.6,focusY:.22,yaw:.3,ext,update(t){
 const dt=Math.min(.05,t-lastT);lastT=t;
 PET.v+=(10.24*(ext.pet-PET.p)-6.4*PET.v)*dt;PET.p+=PET.v*dt;const pp=Math.max(0,Math.min(1,PET.p));if(ext.pet>.5&&!PET.on){PET.on=1;PET.t0=t}if(ext.pet<.2)PET.on=0;
 if(pp>.05&&t-ST.land>8)ST.next=Math.max(ST.next,t+4);   /* noticed: they flutter faster, and do not land */
 if(t>ST.next){ST.land=t;ST.next=t+16+rnd()*10;const p=LANES[0].getPointAt(ST.phase[0]),az=Math.atan2(p.x-top.x,p.z-top.z);   /* the tepal on its side */
  let best=0,bd=9;SPOTS.forEach((k,j)=>{const L=landPose(k),d=Math.abs(Math.atan2(Math.sin(Math.atan2(L.P.x-top.x,L.P.z-top.z)-az),Math.cos(Math.atan2(L.P.x-top.x,L.P.z-top.z)-az)));if(d<bd){bd=d;best=j}});ST.spot=best}
 AG.v=(ext.play||0)>.5?Math.min(1,AG.v+dt*3):AG.v*Math.exp(-dt*.6);const ag=AG.v;if(ag>.05)ST.next=Math.max(ST.next,t+3);if(ag>.3){const lt=t-ST.land;if(lt>0&&lt<5.6)ST.land=t-5.6}   /* (the one resting takes off) */
 wind(t);
 B.forEach((b,i)=>{ST.phase[i]=(ST.phase[i]+dt*SPEED[i]*(1+.12*Math.sin(t*.27+i*2))*(1+.7*pp+1.6*ag))%1;
  const u=ST.phase[i];let p=LANES[i].getPointAt(u).clone(),tan=LANES[i].getTangentAt(u);
  p.y+=.008*Math.sin(t*1.3+i*2);p.y+=ag*(.03*Math.sin(t*7.3+i*2)+.02*Math.sin(t*11.1+i));p.x+=ag*.015*Math.sin(t*9.7+i*3);   /* (stirred up: little startled jerks) */                                                                   /* a lazy rise and fall */
  /* the blue one lands: an arc in from its lane, over the bloom and down onto the tepal; rests; takes off again */
  let rest=0;if(i===0){const lt=t-ST.land;rest=lt<0||lt>8?0:lt<2.4?sstep(0,2.4,lt):lt<5.6?1:1-sstep(5.6,8,lt)}
  const L=i===0&&rest>0?landPose(SPOTS[ST.spot]):null;if(rest>0){const e=rest;p.lerp(L.P,e);p.y+=.07*Math.sin(Math.PI*e)*(1-e*.35)}
  /* heading follows the path, smoothly; it banks into the turn and pitches with the climb */
  const hd=Math.atan2(tan.x,tan.z);const dh=Math.atan2(Math.sin(hd-b.head),Math.cos(hd-b.head));b.head+=dh*Math.min(1,dt*4);
  b.bank+=((-dh*2.2)-b.bank)*Math.min(1,dt*3);b.pitch+=((-tan.y*1.1)-b.pitch)*Math.min(1,dt*3);
  /* the beat: full strokes, about five a second; now and then a glide on raised wings, faded in and out */
  b.gT-=dt;if(pp>.3||ag>.2)b.gT=0;else if(b.gT<=0&&rnd()<dt*.22)b.gT=.5+rnd()*.6;const gTarget=b.gT>0?1:0;b.gv+=((gTarget-b.glide)*40-b.gv*12)*dt;b.glide=Math.max(0,Math.min(1,b.glide+b.gv*dt));
  const land=sstep(.72,1,rest),fly=1-land;b.ph+=dt*31*(1-.45*b.glide)*(1+.75*pp+.9*ag);b.phr+=dt*1.5;
  const fl=(.42-.22*b.glide)+(.8-.72*b.glide)*Math.sin(b.ph),rs=.95+.38*Math.sin(b.phr);
  const ang=fly*fl+land*rs,feather=fly*(1-b.glide)*.22*Math.cos(b.ph);
  b.sides.forEach(w=>{w.p.rotation.z=w.s*ang;w.q.rotation.x=feather});
  const bob=fly*(1-b.glide)*.0035*Math.cos(b.ph);
  b.g.position.copy(p);b.g.position.y+=bob;
  eu.set(b.pitch*(1-land)+fly*(1-b.glide)*.06*Math.sin(b.ph),b.head,b.bank*(1-land),'YXZ');qF.setFromEuler(eu);
  if(L)b.g.quaternion.slerpQuaternions(qF,L.Q,sstep(.35,.95,rest));else b.g.quaternion.copy(qF);
  put(i*2,p,.012,.5);put(i*2+1,p,.005,.3)});
 for(let j=4;j<12;j++)SP.value[j].set(0,-99,0,.1);
 if(window.__mariposasHook)window.__mariposasHook(B,t,root);                                     /* (a hook for the study tools) */
}});

});

ECO.register('orquideas',function(K){
/* ===== prop: a few Phalaenopsis orchids in matte graphite (taken from the Tayna study), for the ecosystem =====
 the hummingbirds live by them. one module like a creature's, with no life of its own */
const {propsLook,relax,organic,tmesh,thermalMat,darkEye,smoothMesh,SD,surfaceNets,sstep,scene,C,V,run}=K;
const {ell,sph,cone,smin}=SD;
const PROPS=propsLook();
const DS=THREE.DoubleSide;

/* ================= the orchids (props): real Phalaenopsis shapes in matte graphite ================= */
function petal(o){const S=o.segS||28,T=o.segT||18,pos=[],idx=[];
 for(let i=0;i<=S;i++){const s=i/S;
  const w=o.wid*(Math.pow(Math.sin(Math.PI*Math.min(1,Math.pow(s,o.sk||.75))),o.tp||.6)*(1-o.claw)+o.claw*(1-s));
  for(let j=0;j<=T;j++){const t=j/T*2-1;
   pos.push(t*w,s*o.len,o.cup*t*t*w+o.curl*s*s*o.len+(o.wave||0)*Math.sin(t*Math.PI*1.5+s*7)*Math.pow(Math.abs(t),3)*w)}}
 for(let i=0;i<S;i++)for(let j=0;j<T;j++){const a=i*(T+1)+j,b=a+T+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g}
const G={dorsal:petal({len:.088,wid:.03,claw:.08,cup:.25,curl:-.12,wave:.04,tp:.7}),
 lateral:petal({len:.084,wid:.028,claw:.08,cup:.25,curl:-.1,wave:.03,tp:.7}),
 petal:petal({len:.084,wid:.05,claw:.06,cup:.18,curl:-.14,wave:.08,sk:.6,tp:.45}),
 mid:petal({len:.04,wid:.016,claw:.15,cup:.9,curl:.25,tp:.5}),
 side:petal({len:.03,wid:.014,claw:.2,cup:.7,curl:.5,tp:.6}),
 leaf:petal({len:.42,wid:.085,claw:.25,cup:.35,curl:-.55,wave:.015,tp:.45,segS:36})};
const Mpet=new THREE.MeshStandardMaterial({color:0x3a3a48,roughness:.9,metalness:0,side:DS});
const Mlip=new THREE.MeshStandardMaterial({color:0x26262f,roughness:.9,metalness:0,side:DS});
const Mleaf=new THREE.MeshStandardMaterial({color:0x17171f,roughness:.92,metalness:0,side:DS});
const Mstem=PROPS.mat();
const COL=organic(new THREE.CatmullRomCurve3([V(0,.002,0),V(0,.008,.012),V(0,.01,.022)]),u=>.0065*(1-.3*u)*Math.sqrt(Math.min(1,(1-u)/.2))+.001,20,12);
const TEN=[-1,1].map(s=>organic(new THREE.CatmullRomCurve3([V(0,-.04,.012),V(s*.006,-.05,.02),V(s*.014,-.054,.03),V(s*.016,-.046,.036)]),u=>.0018*(1-.5*u)+.0004,24,6));
function flower(sc){const g=new THREE.Group();
 const add=(geo,mat,ang,tilt,par=g)=>{const h=new THREE.Group();h.rotation.z=ang;par.add(h);const m=new THREE.Mesh(geo,mat);m.rotation.x=tilt;h.add(m)};
 add(G.dorsal,Mpet,0,-.05);[-1,1].forEach(s=>add(G.lateral,Mpet,s*2.35,-.05));[-1,1].forEach(s=>add(G.petal,Mpet,s*1.2,-.02));
 const lip=new THREE.Group();lip.position.z=.008;g.add(lip);
 add(G.mid,Mlip,Math.PI,-.35,lip);[-1,1].forEach(s=>add(G.side,Mlip,Math.PI+s*.65,-.9,lip));
 TEN.forEach(t=>lip.add(new THREE.Mesh(t,Mlip)));g.add(new THREE.Mesh(COL,Mpet));
 g.scale.setScalar(sc);return g}

/* the plants stand apart, and every spike arches outwards, away from the others — nothing crosses */
const field=new THREE.Group();scene.add(field);
const PLANTS=[{x:0,z:.05,h:.74,dir:-.35,n:4},{x:-.62,z:.22,h:.6,dir:2.75,n:3},{x:.5,z:-.42,h:.56,dir:.9,n:3}];
const flowerSpots=[],samples=[];
PLANTS.forEach((P,pi)=>{const g=new THREE.Group();g.position.set(P.x,0,P.z);field.add(g);
 [0,2.1,4.2].forEach((a,i)=>{const h=new THREE.Group();h.rotation.y=a+pi;g.add(h);const l=new THREE.Mesh(G.leaf,Mleaf);l.rotation.x=-1.2+.1*i;l.scale.setScalar(.75+.12*i);l.position.y=.02;h.add(l)});
 const d=V(Math.cos(P.dir),0,-Math.sin(P.dir)),A=.5;
 const c=new THREE.CatmullRomCurve3([V(0,.03,0),V(0,P.h*.5,0),d.clone().multiplyScalar(.04).add(V(0,P.h*.88,0)),d.clone().multiplyScalar(A*.4).add(V(0,P.h,0)),d.clone().multiplyScalar(A*.75).add(V(0,P.h*.96,0)),d.clone().multiplyScalar(A).add(V(0,P.h*.85,0))]);
 g.add(new THREE.Mesh(organic(c,u=>.008*(1-.4*u)+.001,160,10),Mstem));
 for(let k=0;k<P.n;k++){const u=.58+.38*k/P.n,p=c.getPointAt(u);
  const f=flower(1.2-.07*k);f.position.copy(p).add(V(0,-.065,0));f.lookAt(f.position.clone().add(V(-d.z,0,d.x).multiplyScalar(k%2?1:-1).add(V(0,-.1,0))));g.add(f);
  g.add(new THREE.Mesh(organic(new THREE.CatmullRomCurve3([p.clone(),p.clone().add(V(0,-.035,0)),p.clone().add(V(0,-.055,0))]),()=>.0032,10,6),Mstem));
  flowerSpots.push({g,local:f.position.clone(),pi})}
 for(let i=0;i<=40;i++)samples.push({pi,p:c.getPointAt(i/40).add(g.position)})});
/* a check that no two plants come closer than a hand's width (logged once) */
{let m=9;for(const a of samples)for(const b of samples)if(a.pi<b.pi)m=Math.min(m,a.p.distanceTo(b.p));console.log('closest spikes',m.toFixed(3))}
run({target:field,dist:3.6,height:1.7,focusY:.62,yaw:.3,update(){}});

});

/* ===== the world: a clearing in the dark — every element matte graphite =====
   one height field makes the land: a meadow with soft swells, two terraces with rounded, rocky edges and a path between
   them, a little lake on the high terrace with the stream that leaves it, the pond's soft bowl at the foot of the cliff and
   the sea's beach and bed in front on the left. the land has no edge: it fades into black away from the middle, and what
   shows it is the coloured light each creature throws on the graphite.
   water is never dug with walls: it is a flat sheet of its own, and the land only slopes gently below its level, so the
   shore draws itself. the water is half see-through, darker where it is deeper, so what lives in it shows from above.
   a thin cascade drops straight down the cliff into the pond, with a little foam where it lands; a lily pad on the pond
   (the axolotl hides under it); reeds by the water; the tree gets its leaves and the branch the hive hangs from. */
const WORLD=(()=>{
 const GR={value:1},RISE={value:1e4},WT={value:1};   /* WT: the blue of the beds under the water comes in with the water itself */   /* RISE: seconds into the arrival — the land comes up part by part (the high terrace, then the small one, the meadow, the sea) */    /* the ground's presence: 0 = all paper (the page), 1 = the land as it is (the arrival fades it in) */
 const scene=K.scene,V=K.V,P=ECO.sharedProps(),LT=typeof LIGHT!=='undefined'&&LIGHT;   /* LT: the white maquette (light mode) */
 const sst=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
 const graphite=P.mat(0x17171f);
 const L=LAND,FALLTO=LT?[LAND.lake.x,LAND.fallTo[1]]:LAND.fallTo,PO=L.pond,SE=LT?{x:-.6,z:3.5,rx:4.4,rz:1.7,level:L.sea.level,blob:true}:L.sea;   /* light mode: a wide sea along the whole front, higher on the left */
 const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*h*k/6};   /* cubic: smooth even in curvature, so the light shows no kink line (a kink draws teeth) */
 const ellD=(x,z,o)=>Math.hypot((x-o.x)/o.rx,(z-o.z)/o.rz);
 /* a terrace's outline: an irregular, rounded blob — a few slow lobes, no corners, no spikes. returns [how much it is up, metres outside] */
 const terraceK=(x,z,T)=>{const wd=.4+.62*T.h+.5*Math.max(0,T.h-1);   /* the face's width grows with its height: never steeper than ~62°, or the height field draws teeth */
 const dx=(x-T.x)/T.rx,dz=(z-T.z)/T.rz,a=Math.atan2(dz,dx),w=1+.15*Math.sin(2*a+T.ph)+.08*Math.sin(3*a+T.ph*2.3)+.04*Math.sin(5*a+T.ph);
  const d=(Math.hypot(dx,dz)/w-1)*Math.min(T.rx,T.rz);return [sst(wd*.45,-wd*.55,d),d]};          /* the face straddles the outline, so the terrace keeps its size */
 const segD=(x,z,a,b)=>{const vx=b[0]-a[0],vz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*vx+(z-a[1])*vz)/(vx*vx+vz*vz)));return Math.hypot(x-a[0]-vx*t,z-a[1]-vz*t)};
 /* the pond: how far inside its (slightly wobbly) outline a point is, 0 at the edge, 1 at the middle */
 const pondR=(x,z)=>{const a=Math.atan2(z-PO.z,x-PO.x),w=1+.07*Math.sin(3*a+.4)+.04*Math.sin(5*a+1.9);return ellD(x,z,PO)/w};
 /* the sea: metres out past the shoreline (negative = on land). the shore is a wide arc with slow wobbles, never ruled */
 const seaS=(x,z)=>{if(SE.blob){const a=Math.atan2((z-SE.z)/SE.rz,(x-SE.x)/SE.rx),w=1+.07*Math.sin(3*a+.5)+.045*Math.sin(5*a+2.1)+.025*Math.sin(9*a+.7);   /* light mode: the sea a soft, wobbly pool in front, melting into the page all round */
  return (1-Math.hypot((x-SE.x)/SE.rx,(z-SE.z)/SE.rz)/w)*SE.rz}const a=Math.atan2(z-SE.z,x-SE.x);return SE.r*(1+.025*Math.sin(5*a+1.3)+.012*Math.sin(11*a+.4))-Math.hypot(x-SE.x,z-SE.z)};
 const height=(x,z)=>{
  let y=.018*Math.sin(x*1.3+1)*Math.sin(z*1.1+2)+.01*Math.sin(x*3.1+z*2.3);
  for(const [cx,cz,r,h] of L.swells)y+=h*Math.exp(-((x-cx)**2+(z-cz)**2)/(r*r));
  const pa=L.path,pw=sst(pa.w,pa.w*.35,Math.abs(x-pa.x-.15*Math.sin(z*1.6)))*sst(pa.z0-.3,pa.z0+.2,z)*sst(pa.z1+.4,pa.z1-.1,z);   /* the narrow path between the terraces */
  y-=.03*pw;
  let kHi=0;
  L.terraces.forEach((T,ti)=>{let [k]=terraceK(x,z,T);k*=1-pw;if(ti===1)kHi=k;
   /* two soft steps on the way up, and a rocky grain on the slope */
   let kk=.88*k+.12*sst(.3,.7,k);
   const face=kk*(1-kk)*4;                                                     /* 1 on the slope, 0 on top and below */
   kk+=.015*face*Math.sin(kk*Math.PI*3);                                         /* ledges: the face breaks into a couple of rocky steps */
   y+=T.h*kk+face*(.06*Math.sin(x*2.3+z*1.1+T.ph)*Math.sin(z*1.9-x*.7)+.025*Math.sin(x*5.3+z*3.1))});   /* broad bulges of rock */
  /* the lake on the high terrace, and the stream from it to the edge */
  const lk=L.lake;
  y-=lk.depth*sst(1.05,.55,ellD(x,z,lk))*kHi;
  y-=.07*kHi*sst(.12,.03,segD(x,z,[lk.x,lk.z],FALLTO));                            /* the stream across the terrace, to its edge */
  /* the pond: a soft bowl. the land eases down to just above the water at the edge, then slopes gently under it. it never
     cuts the cliff: where the high terrace rises, the bowl gives way, and the shore runs along the cliff's foot */
  {const r=pondR(x,z),m=Math.min(PO.rx,PO.rz),bowl=PO.level+.035+.3*.5*((r-1)+Math.sqrt((r-1)**2+.012))*m-(PO.depth+.035)*sst(1,.15,r);
   y+=(smin(y,bowl,.08)-y)*(1-sst(0,.3,kHi))}
  /* the sea: the meadow slopes gently down to the shore, and on past it as a shallow shelf (sand ripples on its bed) that
     drops away further out, into the dark */
  {const s=seaS(x,z);
   if(s>-2.2)y-=.035*sst(-2.2,0,s);
   if(s>-.5){
    const bed=SE.level+.02-(LT?.45:.2)*s+2*Math.max(0,-s-.15)**2-.55*sst(.8,2.8,s)+.01*sst(.3,1,s)*Math.sin(x*3.1+z*2.3)*Math.sin(z*2.7-x*1.9);   /* a soft, uneven bed, no ridges */
    y=smin(y,bed,.08)}}
  return y};

 const riseAt=(x,z)=>{const kh=terraceK(x,z,L.terraces[1])[0],kl=terraceK(x,z,L.terraces[0])[0],sea=sst(-.9,.3,seaS(x,z));return .95*(1-kh)*(kl*.5+(1-kl)*(.82+.38*sea))};
 /* ---- the land itself: lit only where the creatures are; it fades to black away from the middle ---- */
 const W=16,D=12,NX=640,NZ=480;                                   /* 2.5 cm: the terraces' steep lips stay smooth */
 const top=new THREE.PlaneGeometry(W,D,NX,NZ);top.rotateX(-Math.PI/2);top.translate(L.centre.x,0,L.centre.z);
 {const p=top.attributes.position,col=[],fade=[];for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,height(x,z));
   const fe=1-sst(LT?.62:.72,1.05,LT&&z>L.centre.z?Math.hypot((x-L.centre.x)/L.centre.rx,(z-L.centre.z)/(L.centre.rz*1.12)):ellD(x,z,L.centre)),f=LT?(1-.07*sst(-.5,.1,seaS(x,z)))*(()=>{const e=.32,h0=height(x,z),lap=(height(x+e,z)+height(x-e,z)+height(x,z+e)+height(x,z-e)-4*h0)/(e*e);return 1-.09*sst(.1,1.4,lap)})():fe*(1-.25*sst(-.5,.1,seaS(x,z)));col.push(f,f,f);fade.push(fe)}   /* the wet sand of the shore a shade darker */
  {const rd=new Float32Array(p.count);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);
    rd[i]=riseAt(x,z)}top.setAttribute('aRD',new THREE.BufferAttribute(rd,1))}   /* (when each point starts to rise) */
  top.setAttribute('color',new THREE.Float32BufferAttribute(col,3));top.setAttribute('aFade',new THREE.Float32BufferAttribute(fade,1));
  /* how deep under water each point lies (0 on dry land): where the caustics play */
  const wet=new Float32Array(p.count);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=p.getY(i);wet[i]=pondR(x,z)<1.6?PO.level-h:seaS(x,z)>-.6?SE.level-h:-.1}   /* signed (negative on land): its edge never snaps to the mesh */
  top.setAttribute('aWet',new THREE.BufferAttribute(wet,1));
  /* normals from the land's own shape, not from the triangles: the light never draws the mesh */
  const nr=top.attributes.normal,e=.012;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),gx=(height(x+e,z)-height(x-e,z))/(2*e),gz=(height(x,z+e)-height(x,z-e))/(2*e),n=Math.hypot(gx,1,gz);nr.setXYZ(i,-gx/n,1/n,-gz/n)}}
 const SHC={p:{value:[...Array(24)].map(()=>new THREE.Vector4(0,-99,0,0))},c:{value:[...Array(24)].map(()=>new THREE.Color(0))},kd:{value:new THREE.Vector3(-4,8,5).normalize()}};let nSHC=0;
 /* a caster for the coloured shadows: its centre, its size, its colour (saturated, never dark) */
 const shadowCaster=(col,r)=>{if(nSHC>=24)return null;const i=nSHC++;const k=new THREE.Color(col),m=Math.max(k.r,k.g,k.b)||1;const br=k.r/m,bg=k.g/m,bb=k.b/m;SHC.c.value[i].setRGB(br,bg,bb);SHC.p.value[i].w=r;return (p,s=1)=>{SHC.p.value[i].set(p.x,p.y,p.z,r);SHC.c.value[i].setRGB(1+(br-1)*s,1+(bg-1)*s,1+(bb-1)*s)}};   /* s: how much of its colour the shadow carries */
 const groundMat=new THREE.MeshPhongMaterial({color:LT?0xf0eeea:0x16161f,vertexColors:true,specular:0x000000,shininess:1});   /* lit per pixel (Lambert here lights per vertex: saw-teeth on the steep faces) */
 /* caustics: under the water, the light the creatures throw on the bed ripples in soft moving veins — worked out per pixel, no texture */
 groundMat.onBeforeCompile=sh=>{sh.uniforms.uT=K.SU.uT;sh.uniforms.uCp=SHC.p;sh.uniforms.uGR=GR;sh.uniforms.uRise=RISE;sh.uniforms.uWT=WT;sh.uniforms.uCc=SHC.c;sh.uniforms.uKd=SHC.kd;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aWet;attribute float aFade;attribute float aRD;uniform float uRise;varying float vWet;varying float vFade;varying float vRf;varying vec3 vWp;').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nfloat rF=clamp((uRise-aRD)/.95,0.,1.);rF=1.-pow(1.-rF,3.);objectNormal=normalize(mix(vec3(0.,1.,0.),objectNormal,rF));').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.y*=max(rF,.002);').replace('#include <project_vertex>','#include <project_vertex>\nvWet=aWet;vFade=aFade;vRf=rF;vWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  if(LT)sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_begin>',THREE.ShaderChunk.lights_fragment_begin.replace(/\? getShadow\(([^;]*)\) : 1\.0;/g,'? shC(getShadow($1)) : vec3(1.);')).replace('#include <common>','#include <common>\nvarying float vFade;varying float vRf;float shW(float s){return mix(1.,s,1.-.6*smoothstep(0.,.05,vWet));}uniform float uGR;uniform float uWT;uniform vec4 uCp[24];uniform vec3 uCc[24];uniform vec3 uKd;\n/* coloured shadows: where a creature\'s shadow falls, the light that is blocked comes back faintly in its colour */\nvec3 shC(float s){float sw=shW(s);vec3 acc=vec3(0.);float ws=0.;for(int i=0;i<24;i++){vec4 c=uCp[i];if(c.w<=0.)continue;vec3 g=c.xyz-uKd*((c.y-vWp.y)/uKd.y);vec2 d=vWp.xz-g.xz;float w=exp(-dot(d,d)/(c.w*c.w));acc+=uCc[i]*w;ws+=w;}vec3 tint=ws>1e-3?acc/ws*clamp(ws*1.4,0.,1.):vec3(0.);return mix(tint*.5,vec3(1.),sw);}   /* under water a shadow is fainter */').replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.85,.9,.97),smoothstep(0.,.25,vWet)*.92*uWT);gl_FragColor.rgb=mix(vec3(.98,.98,.976),gl_FragColor.rgb,vFade*uGR*smoothstep(0.,.6,vRf));');   /* light mode: the land melts into the page */
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT;varying float vWet;varying vec3 vWp;').replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 {float w=smoothstep(0.,.05,vWet)*(1.-smoothstep(.8,1.6,vWet));vec2 p=vWp.xz*6.5;float t=uT*.55;
  vec2 q=p+vec2(sin(p.y*.8+t),cos(p.x*.7-t*.8))*.9;
  float c=sin(q.x+t*.7)*sin(q.y*1.1-t*.5)+.6*sin(q.x*1.7-q.y*1.3+t*1.1);
  c=pow(clamp(1.-abs(c)*.7,0.,1.),4.);
  reflectedLight.directDiffuse*=1.+${LT?'.05':'.16'}*w*c;}`)};
 {const gm=new THREE.Mesh(top,groundMat);gm.receiveShadow=LT;gm.userData.ground=1;scene.add(gm)}

 /* ---- water: a flat sheet, half see-through, darker the deeper it is. `mask` keeps each sheet to its own water ---- */
 /* reflections: each creature by the water leaves a soft, trembling streak of its light on the surface, stretched towards the viewer */
 const RF={uRp:{value:[...Array(8)].map(()=>new THREE.Vector4(0,0,0,.05))},uRc:{value:[...Array(8)].map(()=>new THREE.Color(0))},uCam:{value:K.cam.position}};let nRF=0;
 const addReflector=(x,z,col,str,wd)=>{if(nRF>=8)return -1;RF.uRp.value[nRF].set(x,z,str,wd);RF.uRc.value[nRF].set(col);return nRF++};
 const moveReflector=(i,x,z)=>{if(i>=0){RF.uRp.value[i].x=x;RF.uRp.value[i].y=z}};
 const water=(o)=>{const {x0,z0,x1,z1,level,deep,tint,op,mask}=o,w=x1-x0,d=z1-z0,res=o.res||28;
  const g=new THREE.PlaneGeometry(w,d,Math.round(w*res),Math.round(d*res));g.rotateX(-Math.PI/2);g.translate((x0+x1)/2,level,(z0+z1)/2);
  const p=g.attributes.position,dep=new Float32Array(p.count);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);dep[i]=mask(x,z)?level-height(x,z)-(o.edge?o.edge(x,z):0):-.05;   /* signed: the shore is where it crosses zero, smooth, not snapped to the mesh */
   if(o.drape&&mask(x,z)&&dep[i]<0&&dep[i]>-.12)p.setY(i,height(x,z)+.004)}   /* past the shore the sheet lies on the sand, so the wash can run up it */
  g.setAttribute('aDep',new THREE.BufferAttribute(dep,1));
  const sh=new Float32Array(p.count);if(o.shore)for(let i=0;i<p.count;i++)sh[i]=o.shore(p.getX(i),p.getZ(i));g.setAttribute('aS',new THREE.BufferAttribute(sh,1));
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:K.SU.uT,uRp:RF.uRp,uRc:RF.uRc,uCam:RF.uCam,uDeep:{value:deep},uOp:{value:LT?(o.shore?.5:.42):(op||.44)},uRim:{value:o.rim||1},uWave:{value:o.shore?1:0},uTint:{value:new THREE.Color(LT?(o.shore?0xa2bfe6:0xa7bfdf):(tint||0x0d1230))},uC:{value:new THREE.Vector4(L.centre.x,L.centre.z,L.centre.rx,L.centre.rz)}},polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4,
   vertexShader:`attribute float aDep;attribute float aS;varying float vD;varying float vS;varying vec3 vW;void main(){vD=aDep;vS=aS;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float uT;uniform float uDeep;uniform float uOp;uniform float uRim;uniform float uWave;uniform vec3 uTint;uniform vec4 uC;varying float vD;varying float vS;varying vec3 vW;uniform vec4 uRp[8];uniform vec3 uRc[8];uniform vec3 uCam;
float hh1(float n){return fract(n*.6180339+.31);}float hh2(float n){return fract(n*.7548777+.17);}float hh3(float n){return fract(n*.5698403+.73);}
void main(){float k=smoothstep(0.,uDeep,max(vD,0.));
 float sheen=.5+.5*sin(vW.x*5.+vW.z*3.+uT*.5)*sin(vW.z*6.-uT*.4);                          /* the faintest movement on the surface */
 float lap=.012*sin(uT*.7+vW.x*1.7+vW.z*1.1);                                               /* the line of the water laps the shore, slowly */
 float rim=(1.-smoothstep(0.,.05+lap,vD))*smoothstep(.0,.008,vD)*(1.-.6*uWave);                                /* a soft bright line where the water meets the land */
 vec3 c=${LT?'mix(vec3(.86,.91,.97),uTint,k)':'mix(uTint*1.8,uTint*.35,k)'}+vec3(.04,.045,.09)*sheen*.5*(1.-.6*k)+vec3(.05,.06,.12)*rim*uRim;
 /* waves: soft crests rolling in towards the shore, broken along their length; each one is its own: it breaks in its own
    places and its wash runs up the sand its own way — further here, shorter there — then slides back */
 float wv=0.,wash=0.;if(uWave>0.){float s=vS+.05*sin(vW.x*2.3+vW.z*1.7)+.03*sin(vW.x*5.1-vW.z*3.7);
  float ph=s*5.2+uT*.4,n=floor(ph/6.2832);float crest=pow(.5+.5*cos(ph),6.);
  float broken=smoothstep(.2,.7,.5+.5*sin(vW.x*(2.6+.9*hh1(n))-vW.z*2.1+n*1.7)*sin(vW.x*1.3+vW.z*(2.2+.8*hh2(n))+uT*.15));
  wv=crest*mix(.25,1.,broken)*(1.-smoothstep(1.4,3.,s))*smoothstep(-.02,.1,s)*(.75+.9*(1.-smoothstep(.1,.7,s)));
  /* the wash on the sand: wave k reaches the shore when uT*.9 = 2πk; how far it runs depends on the wave and on the place */
  float q=uT*.4/6.2832+.06*sin(vW.x*.7),k=floor(q),p=fract(q);
  float reach=(.05+.16*hh1(k))*(.55+.45*sin(vW.x*(1.1+hh2(k))+vW.z*.8+k*2.3))*(.8+.4*hh3(k));
  float front=reach*(p<.32?sin(p/.32*1.5708):1.-smoothstep(.32,1.,p));
  float into=vS+front;                                                                         /* > 0: the wash covers this sand now */
  if(vD<=0.&&into<=0.)discard;
  wash=(1.-smoothstep(0.,.05,into))*step(-.0001,into)*smoothstep(0.,.08,front)*(1.-step(0.,vD)*smoothstep(0.,.03,vD)*.7);   /* the foamy lip of the wash */
  wash+=step(vD,0.)*.25*smoothstep(0.,.03,into);}                                                 /* the thin film it spreads */
 else if(vD<=0.)discard;
 c+=vec3(.08,.09,.16)*wv*uWave+vec3(.1,.11,.2)*wash;
 vec3 refl=vec3(0.);for(int i=0;i<8;i++){vec4 r=uRp[i];if(r.z<=0.)continue;vec2 to=normalize(uCam.xz-r.xy),d=vW.xz-r.xy;
  float al=dot(d,to),ac=dot(d,vec2(-to.y,to.x))+.01*sin(al*36.-uT*2.4)+.005*sin(al*67.+uT*3.1);
  refl+=uRc[i]*r.z*exp(-ac*ac/(r.w*r.w))*smoothstep(-.03,.02,al)*exp(-max(al,0.)/(r.w*3.2));}
 c+=refl${LT?'*.35':''};
 float fade=1.-smoothstep(${LT?'.62,1.05':'.6,.98'},length((vW.xz-uC.xy)/uC.zw${LT?'*vec2(1.,vW.z>uC.y?.893:1.)':''}));                      /* it fades into the dark with the land */
 gl_FragColor=vec4(c*${LT?'1.':'fade'},(${LT?'(.24+(uOp-.24)*k)*smoothstep(0.,.015+.22*uWave,vD)':'.12+(uOp-.12)*k*k'}+.1*rim*uRim+.04*wv+.08*wash+.5*min(1.,dot(refl,vec3(.33))))*fade);}`}));m.renderOrder=8;scene.add(m);return m};
 /* the pond, and the sea (the bed shows through the shallows; out at sea it darkens and is gone) */
 const inPond=(x,z)=>pondR(x,z)<1.6,inSea=(x,z)=>seaS(x,z)>-.6;
 water({x0:PO.x-PO.rx*1.5,x1:PO.x+PO.rx*1.5,z0:PO.z-PO.rz*1.6,z1:PO.z+PO.rz*1.5,level:PO.level,deep:PO.depth*.9,tint:0x0f1236,op:.36,mask:inPond});
 {const c=L.centre,x0=c.x-8,z0=c.z-6,x1=c.x+8,z1=c.z+6;let a=[x1,z1],b=[x0,z0];
  for(let x=x0;x<=x1;x+=.1)for(let z=z0;z<=z1;z+=.1)if(seaS(x,z)>-.3){a=[Math.min(a[0],x),Math.min(a[1],z)];b=[Math.max(b[0],x),Math.max(b[1],z)]}
  water({x0:a[0]-.1,z0:a[1]-.1,x1:Math.min(x1,b[0]+.1),z1:Math.min(z1,b[1]+.1),level:SE.level,deep:LT?.32:1.1,tint:0x0d1234,op:.86,rim:2.2,mask:inSea,shore:seaS,drape:true,res:22})}
 /* the lake's level: just under the lowest point of its rim (away from the stream's mouth), so its own banks hold it and draw its edge */
 const lakeLevel=(()=>{const lk=L.lake,sd=Math.atan2(FALLTO[1]-lk.z,FALLTO[0]-lk.x);let mn=9;
  for(let i=0;i<96;i++){const a=i/96*6.2832;if(Math.abs(Math.atan2(Math.sin(a-sd),Math.cos(a-sd)))<.5)continue;mn=Math.min(mn,height(lk.x+Math.cos(a)*lk.rx*1.1,lk.z+Math.sin(a)*lk.rz*1.1))}
  if(LT){mn=9;for(let i=0;i<96;i++){const a=i/96*6.2832;if(Math.abs(Math.atan2(Math.sin(a-sd),Math.cos(a-sd)))<.5)continue;mn=Math.min(mn,height(lk.x+Math.cos(a)*lk.rx*.97,lk.z+Math.sin(a)*lk.rz*.97))}return Math.min(L.terraces[1].h-.02,mn-.005)}   /* light mode: the lake brimming, close to its rim */
  return Math.min(L.terraces[1].h-.05,mn-.012)})();
 water({x0:L.lake.x-L.lake.rx*1.6,x1:L.lake.x+L.lake.rx*1.6,z0:L.lake.z-L.lake.rz*1.6,z1:L.lake.z+L.lake.rz*1.6,level:lakeLevel,deep:L.lake.depth*.8,tint:0x18205a,op:.44,mask:()=>true,edge:(x,z)=>{const e=ellD(x,z,L.lake);return .12*sst(1.05,1.5,e)+1.5*sst(1.12,1.4,e)}});   /* the stream's mouth closes just past the rim, under the top of the falls */   /* only the lake itself, with a soft edge (a hard mask draws a stepped rim) */
 /* the lake catches a little light of its own, so it reads as water from afar */
 {const l=P.glow(0x5a6aff,.9,1.3);l.position.set(L.lake.x,lakeLevel+.35,L.lake.z+.2);scene.add(l)}
 /* and the pond glows faintly from below, so what lives in it shows */
 {const l=P.glow(0x5a4aff,1.3,1.6);l.position.set(PO.x-.1,PO.level+.22,PO.z+.15);scene.add(l)}   /* above the water: a light below the banks grazes them and draws the mesh */

 /* ---- the cascade: from the lake's outlet along the stream to the cliff's lip, then straight down into the pond ---- */
 const FT=FALLTO,pts=[],dx=FT[0]-L.lake.x,dz=FT[1]-L.lake.z,dl=Math.hypot(dx,dz),ux=dx/dl,uz=dz/dl;
 let lip=null;for(let t=L.lake.rx*.9;t<dl;t+=.04){const x=L.lake.x+ux*t,z=L.lake.z+uz*t,h=height(x,z);if(h<lakeLevel-.14){lip=[x-ux*.04,z-uz*.04];break}pts.push(V(x,Math.max(h,lakeLevel-.07)+.012,z))}
 if(!lip)lip=[FT[0],FT[1]];
 /* the fall: it leaves the lip towards us (the way the eye reads "down" here) and drops in a natural arc — a parabola: it
    shoots out level, then falls ever faster — landing where the cliff's foot already lies under the pond. it never
    touches the rock: the reach grows until the whole arc clears the face */
 const fdx0=ux*.12,fdz0=1,fl0=Math.hypot(fdx0,fdz0),fx=fdx0/fl0,fz=fdz0/fl0,yTop=lakeLevel-.08,H=yTop-PO.level;
 const arcAt=(R,s)=>V(lip[0]+fx*R*s,yTop-H*s*s,lip[1]+fz*R*s);
 let reach=.24;for(;reach<1.6;reach+=.02){const e=arcAt(reach,1);if(height(e.x,e.z)>PO.level-.06)continue;let ok=true;
  for(let i=1;i<20;i++){const p=arcAt(reach,i/20);if(p.y<height(p.x,p.z)+.05){ok=false;break}}if(ok)break}
 const drop=(o,y)=>V(lip[0]+fx*o,y,lip[1]+fz*o);
 const fall=new THREE.CatmullRomCurve3([...pts.filter((_,i)=>i%2===0),...[...Array(13)].map((_,i)=>arcAt(reach,i/12))]);
 const AX=-fz,AZ=fx;                                                                              /* across the fall */
 const casc=(()=>{const n=90,pos=[],uv=[],idx=[];for(let i=0;i<=n;i++){const u=i/n,p=fall.getPointAt(u),w=.13*(1+.3*u);for(const s of [-1,1]){pos.push(p.x+s*w/2*AX,p.y,p.z+s*w/2*AZ);uv.push((s+1)/2,u)}}
  for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g})();
 const cascade=new THREE.Mesh(casc,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:LT?THREE.NormalBlending:THREE.AdditiveBlending,uniforms:{uT:K.SU.uT},
  vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float uT;varying vec2 vU;
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=vec2(vU.x*3.,vU.y*4.-uT*1.6);                                   /* soft veils of water sliding down, no hard streaks */
 float v=n2(q)*.6+n2(q*2.1+3.)*.3+n2(q*4.3+7.)*.1;
 float edge=smoothstep(0.,.3,vU.x)*smoothstep(1.,.7,vU.x)*smoothstep(0.,.1,vU.y)*smoothstep(1.,.97,vU.y);
 gl_FragColor=${LT?'vec4(vec3(.66,.74,.84),smoothstep(.3,.85,v)*edge*.6)':'vec4(vec3(.45,.52,.95)*smoothstep(.35,.85,v)*edge*.42,1.)'};}`}));cascade.renderOrder=9;scene.add(cascade);
 const foamAt=fall.getPointAt(1);
 {const l=P.glow(0x5a6ae0,2.0,1.2);l.position.set(foamAt.x+fx*.2,PO.level+.2,foamAt.z+fz*.2);scene.add(l)}   /* the plunge lights the water and the foot of the cliff */
 /* the falling water lights the rock face it runs down, so the relief of the terrace's front shows */
 {const m=fall.getPointAt(.75),l=P.glow(0x5a6ae0,1.3,1.9);l.position.set(m.x+fx*.4,m.y,m.z+fz*.4);scene.add(l)}
 /* and a faint, cold light from the viewer's side, just enough to read the shape of the land */
 {const d=new THREE.DirectionalLight(0x2c2c5a,.22);d.position.set(1,3,6);scene.add(d)}
 const soft=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
 const foam=[...Array(10)].map((_,i)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:0x6a78d8,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.renderOrder=10;scene.add(m);return {m,ph:i*.1,a:i*2.4}});   /* a soft mist where it lands */
 /* foam on the surface: soft rings that spread out from where the water lands and fade */
 const ringTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,30,64,64,62);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,'rgba(255,255,255,.9)');g.addColorStop(.75,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
 const rings=[...Array(4)].map((_,i)=>{const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:ringTex,color:0x7684e0,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));
  m.position.set(foamAt.x,PO.level+.004,foamAt.z);m.renderOrder=9;scene.add(m);return {m,ph:i/4}});
 const froth=new THREE.Mesh(new THREE.CircleGeometry(.09,24).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:soft,color:0x8a96f0,transparent:true,opacity:.35,depthWrite:false,blending:THREE.AdditiveBlending}));
 froth.position.set(foamAt.x,PO.level+.005,foamAt.z);froth.renderOrder=9;scene.add(froth);   /* the white heart of the plunge */
 /* ripples: faint rings that spread on the water and fade — the swan's wake, the axolotl ducking, a bubble popping */
 const ripples=[...Array(14)].map(()=>{const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:ringTex,color:0x7684e0,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.visible=false;m.renderOrder=9;scene.add(m);return {m,t0:-99,life:1}});
 let rpI=0,clock=0;
 const ripple=(x,z,r0=.04,r1=.3,life=3.5,op=.07)=>{const lv=levelAt(x,z);if(lv===null)return;const r=ripples[rpI++%ripples.length];r.m.position.set(x,lv+.004,z);Object.assign(r,{t0:clock,life,r0,r1,op});r.m.visible=true};
 /* bubbles: a few tiny ones rising through the water, wobbling, popping at the surface */
 const bubbles=[...Array(28)].map(()=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,color:0xc4b4ff,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));m.visible=false;m.renderOrder=10;scene.add(m);return {m,on:false}});
 let bbI=0;
 const bubble=p=>{const lv=levelAt(p.x,p.z);if(lv===null||p.y>lv-.02)return;const b=bubbles[bbI++%bubbles.length];Object.assign(b,{on:true,x:p.x,y:p.y,z:p.z,lv,vy:.045+Math.random()*.03,ph:Math.random()*6,s:.006+Math.random()*.005});b.m.visible=true};
 let lilyKick=0,lilyKickT=-99;const nudgeLily=()=>{lilyKick=1;lilyKickT=clock};
 /* flakes: wood chips from the woodpecker's beak, feathers from the goose. they fall (chips quickly, tumbling; feathers slowly,
    rocking from side to side), rest on the ground a few seconds and fade away. a fixed pool, so nothing ever piles up */
 const flakeGeo={chip:(()=>{const g=new THREE.PlaneGeometry(.014,.007,6,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,-x*x*12)}g.computeVertexNormals();return g})(),
  feather:(()=>{const sh=new THREE.Shape();sh.moveTo(0,-.016);sh.bezierCurveTo(.006,-.008,.006,.01,0,.017);sh.bezierCurveTo(-.0045,.01,-.005,-.008,0,-.016);
   const g=new THREE.ShapeGeometry(sh,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,x*x*18+.08*y*y)}g.computeVertexNormals();return g})()};
 const flakeMat={chip:()=>new THREE.MeshStandardMaterial({color:0x9a8670,roughness:.9,metalness:0,transparent:true,side:THREE.DoubleSide}),
  feather:()=>new THREE.MeshStandardMaterial({color:LT?0xf4f4f2:0xb4c4ff,emissive:LT?0x000000:0x1c2c70,roughness:.7,metalness:0,transparent:true,side:THREE.DoubleSide})};
 const flakes=[];let flI=0;
 const flake=(p,kind)=>{let f=flakes.find(f=>!f.on&&f.kind===kind);
  if(!f){if(flakes.filter(f=>f.kind===kind).length<18){f={kind,m:new THREE.Mesh(flakeGeo[kind],flakeMat[kind]())};scene.add(f.m);flakes.push(f)}
   else{f=flakes.filter(f=>f.kind===kind).sort((a,b)=>a.t0-b.t0)[0]}}
  const g=Math.max(height(p.x,p.z),levelAt(p.x,p.z)??-9)+.003;
  Object.assign(f,{on:true,t0:clock,x:p.x,y:p.y,z:p.z,g,land:-1,vx:(Math.random()-.5)*(kind==='chip'?.25:.06),vz:(Math.random()-.5)*(kind==='chip'?.25:.06),ph:Math.random()*6,spin:(Math.random()-.5)*14});
  f.m.visible=true;f.m.material.opacity=1};

 /* ---- the lily pad: a round leaf with its notch, floating flat, its rim curling up a hair; a smaller one beside it ---- */
 const LI=L.lily,lilyDir=V(LI.to[0],0,LI.to[1]).normalize(),lilyTurn=Math.atan2(-lilyDir.z,lilyDir.x);
 const pad=(r,notch)=>{const NR=30,NA=220,gap=.2,pos=[],nrm=[],idx=[],k=r/.13;   /* a fine radial mesh with normals from its own shape: no facets */
  const Y=(d,a)=>.011*k*sst(.78,1,d)+.0012*k*Math.sin(a*5)*d*d;
  for(let j=0;j<=NR;j++){const d=Math.max(.004,j/NR);for(let i=0;i<=NA;i++){const a=notch+gap+(Math.PI*2-2*gap)*i/NA,rr=r*d*(1+.012*Math.sin(a*7+1)*d*d);
   pos.push(Math.cos(a)*rr,Y(d,a),-Math.sin(a)*rr);
   const e=.004,dYd=(Y(Math.min(1,d+e),a)-Y(Math.max(0,d-e),a))/(2*e*r),dYa=(Y(d,a+e)-Y(d,a-e))/(2*e)/Math.max(rr,1e-4);
   const rx=Math.cos(a),rz=-Math.sin(a),tx=-Math.sin(a),tz=-Math.cos(a),n=V(-(dYd*rx+dYa*tx),1,-(dYd*rz+dYa*tz)).normalize();nrm.push(n.x,n.y,n.z)}}
  for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i,b=a+1,c=a+NA+1,e=c+1;idx.push(a,c,b,b,c,e)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nrm,3));g.setIndex(idx);
  const m=new THREE.Mesh(g,P.mat(0x1e1e2a));m.material.side=THREE.DoubleSide;return m};
 const lily=pad(LI.r,Math.PI*.15);lily.position.set(LI.x,PO.level+.014,LI.z);lily.rotation.y=lilyTurn+.4;lily.renderOrder=11;scene.add(lily);
 {const m=pad(LI.r*.62,2.1);m.position.set(LI.x-.2,PO.level+.014,LI.z-.12);m.rotation.y=1.3;scene.add(m)}
 const padMeshes=[];(L.pads||[]).forEach((d,i)=>{const m=pad(d.r,1+i*2.2);m.position.set(d.x,PO.level+.014,d.z);m.rotation.y=d.turn;m.userData.ph=i*1.7;scene.add(m);padMeshes.push(m);
  /* a closed lily flower: a smooth pointed bud on a short stalk, standing out of the water beside its pad */
  if(d.bud){const pr=[];for(let k=0;k<=24;k++){const u=k/24;pr.push(new THREE.Vector2(.028*Math.pow(Math.sin(Math.PI*Math.min(1,u*1.08)),.8)*(1-.35*u),u*.085))}
   const bud=new THREE.Mesh(new THREE.LatheGeometry(pr,40),P.mat(0x24242f));bud.position.set(d.x+d.r*.55,PO.level+.012,d.z+d.r*.2);bud.rotation.z=-.12;scene.add(bud);padMeshes.push(bud);bud.userData.ph=i*1.7+.4}});

 /* ---- motes: a few specks of pollen and spray hanging in the air, seen only near a creature's light (very faint) ---- */
 const LP=[...Array(16)].map(()=>new THREE.Vector4(0,-99,0,1)),LC=[...Array(16)].map(()=>new THREE.Color(0)),lights=[];
 const motes=(()=>{const N=420,pos=new Float32Array(N*3),sd=new Float32Array(N);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<N;i++){const x=L.centre.x+(rnd()-.5)*10,z=L.centre.z+(rnd()-.5)*7;pos.set([x,Math.max(height(x,z),PO.level)+.08+rnd()*1.1,z],i*3);sd[i]=rnd()*100}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aSd',new THREE.BufferAttribute(sd,1));
  const m=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:K.SU.uT,uLp:{value:LP},uLc:{value:LC},uPR:{value:Math.min(devicePixelRatio,2.5)}},
   vertexShader:`attribute float aSd;uniform float uT;uniform vec4 uLp[16];uniform vec3 uLc[16];uniform float uPR;varying vec3 vC;
void main(){vec3 p=position+vec3(sin(uT*.11+aSd)*.09,sin(uT*.17+aSd*1.3)*.05,cos(uT*.09+aSd*.7)*.09);vec3 c=vec3(0.);
 for(int i=0;i<16;i++){float d=distance(p,uLp[i].xyz)/uLp[i].w;c+=uLc[i]*pow(max(0.,1.-d),1.5);}
 vC=c*(.6+.4*sin(uT*.8+aSd*3.));vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uPR*clamp(24./-mv.z,1.6,3.6);gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*.85*(1.-smoothstep(.15,1.,r)),1.);}`}));
  m.renderOrder=12;m.visible=!LT;scene.add(m);return m})();
 /* ---- low mist: a faint veil hugging the meadow towards the edges, where the clearing melts into the dark, and a little
    more of it at the foot of the falls. it lies over the land (never cutting through it) and only on low ground ---- */
 const mist=(()=>{const g=new THREE.PlaneGeometry(W,D,320,240);g.rotateX(-Math.PI/2);g.translate(L.centre.x,0,L.centre.z);
  const p=g.attributes.position,lo=new Float32Array(p.count);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=height(x,z);p.setY(i,Math.max(h,PO.level,SE.level)+.09);lo[i]=1-sst(.08,.25,h)}
  g.setAttribute('aLo',new THREE.BufferAttribute(lo,1));
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:K.SU.uT,uC:{value:new THREE.Vector4(L.centre.x,L.centre.z,L.centre.rx,L.centre.rz)},uF:{value:new THREE.Vector2(0,0)}},
   vertexShader:`attribute float aLo;varying float vLo;varying vec3 vW;void main(){vLo=aLo;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float uT;uniform vec4 uC;uniform vec2 uF;varying float vLo;varying vec3 vW;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=vW.xz*.7+vec2(uT*.025,uT*.012);float n=n2(q)*.55+n2(q*2.3+4.)*.3+n2(q*5.1-uT*.03)*.15;
 float e=length((vW.xz-uC.xy)/uC.zw),ring=smoothstep(.5,.85,e)*(1.-smoothstep(.95,1.15,e));
 float falls=exp(-dot(vW.xz-uF,vW.xz-uF)/.18);
 float a=(ring*.022*vLo+falls*.08)*smoothstep(.3,.85,n);
 gl_FragColor=${LT?'vec4(vec3(1.),a*3.)':'vec4(mix(vec3(.13,.14,.22),vec3(.3,.34,.62),falls),a)'};}`}));m.renderOrder=7;scene.add(m);return m})();
 /* a faint, cold light from behind: it just traces the far rims of the terraces against the black */
 {const d=new THREE.DirectionalLight(0x24305e,.1);d.position.set(-1.5,2.2,-6);scene.add(d)}

 /* ---- reeds by the water ---- */
 const reedMeshes=[];
 L.reeds.forEach((cl,ci)=>{for(let i=0;i<cl.n;i++){const a=i*2.4+ci,r=.04+.12*((i*7)%5)/5,h=.3+.32*(((i*13+ci*5)%7)/7);
  const x=cl.x+Math.cos(a)*r,z=cl.z+Math.sin(a)*r*.7,lean=(((i*3+ci)%5)-2)*.06;if(height(x,z)<Math.max(PO.level,SE.level)+.015)continue;   /* never in the water */
  const c=new THREE.CatmullRomCurve3([V(0,0,0),V(lean*.3,h*.5,0),V(lean,h,lean*.4)]);
  const m=new THREE.Mesh(new THREE.TubeGeometry(c,20,.006,7,false),graphite);m.position.set(x,height(x,z)-.01,z);m.userData.ph=i+ci*3;scene.add(m);reedMeshes.push(m);
  /* a bulrush on every other stem of the pond's clumps: a soft brown spike just below the tip */
  if(cl.cat&&i%2===0){const sp=new THREE.Mesh(new THREE.CapsuleGeometry(.011,.06,8,16),P.mat(0x1d1a1c)),t=c.getPointAt(.86),tg=c.getTangentAt(.86);
   sp.position.copy(t);sp.quaternion.setFromUnitVectors(V(0,1,0),tg);m.add(sp)}}});
 /* ---- the tree: its leaves (hundreds of small graphite leaves gathered at the ends of the branches, with gaps between),
    and the branch the hive hangs from. all in the tree's own space; returns where the hive's stalk meets the branch ---- */
 let crownGroup=null;
 const tree=root=>{
  const anchors=[];
  root.traverse(o=>{if(!o.isMesh||!o.material||!o.material.isMeshStandardMaterial||!o.geometry.attributes.uv)return;
   const p=o.geometry.attributes.position,uv=o.geometry.attributes.uv,trunk=p.count>5000;
   for(let i=0;i<p.count;i+=5){const u=uv.getX(i);if(u>(trunk?.62:.3))anchors.push(V(p.getX(i),p.getY(i),p.getZ(i)))}});
  /* a leaf: a rounded oval with a soft tip, cupped across and curling a little along its length */
  const s=new THREE.Shape();s.moveTo(0,0);s.bezierCurveTo(.055,.03,.06,.11,0,.17);s.bezierCurveTo(-.06,.11,-.055,.03,0,0);
  const lg=new THREE.ShapeGeometry(s,10);{const p=lg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,x*x*4+.25*y*y)}}lg.computeVertexNormals();
  const N=1700,leaves=new THREE.InstancedMesh(lg,P.mat(0x1d1d29),N);leaves.material.side=THREE.DoubleSide;
  const M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),sc=V(),pos=V();let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<N;i++){const a=anchors[Math.floor(rnd()*anchors.length)];
   pos.copy(a).add(V((rnd()-.5)*.62,(rnd()-.25)*.46,(rnd()-.5)*.62));
   e.set(-.6+rnd()*1.2-1.2,rnd()*6.28,-.7+rnd()*1.4);q.setFromEuler(e);const k=.8+rnd()*.5;   /* leaves hang outwards and down, not at random */sc.set(k,k,k);M.compose(pos,q,sc);leaves.setMatrixAt(i,M)}
  crownGroup=new THREE.Group();crownGroup.add(leaves);root.add(crownGroup);leaves.userData.arr={k:'leaves',o:2};
  /* the hive's branch: out from the trunk, sagging a little under the weight; a knot of wax where the stalk holds it */
  const bc=new THREE.CatmullRomCurve3([V(0,2.02,0),V(.32,2.1,.06),V(.66,2.06,.12),V(.92,1.94,.15)]);
  {const U={value:1e4},br=new THREE.Mesh(K.growable(K.organic(bc,u=>.05*(1-.55*u)+.006,60,12),bc,0,.55),K.growMat(graphite.clone(),U));br.userData.grow=U;br.userData.growEnd=.75;br.userData.arr={k:'draw',o:5};root.add(br)}   /* (drawn out from the trunk, like the tree) */
  const end=bc.getPointAt(1);const knot=new THREE.Mesh(new THREE.SphereGeometry(.03,16,12),graphite);knot.position.copy(end);knot.scale.set(1,.8,1);knot.userData.arr={k:'pop',o:7};root.add(knot);
  root.updateMatrixWorld(true);return root.localToWorld(end.clone())};
 /* ---- each creature's light on the graphite ---- */
 /* the creatures' lights are made all at once, up front (dark, out of the way), and handed out as each creature arrives:
    the number of lights never changes while the page runs, so no shader in the scene has to be rebuilt each time one comes */
 const POOL=[];const prelight=n=>{for(let k=0;k<n;k++){const l=P.glow(0xffffff,0,1);l.position.set(0,-60,0);scene.add(l);POOL.push(l)}};
 const light=(x,y,z,col,range,i=1.6)=>{let l=POOL.shift();if(l){l.color.set(col);l.intensity=i;l.distance=range;l.decay=2}else{l=P.glow(col,i,range);scene.add(l)}l.position.set(x,y,z);
  if(lights.length<16){LP[lights.length].set(x,y,z,Math.max(.8,range*.9));LC[lights.length].set(col);lights.push(l)}return l};
 const update=t=>{reedMeshes.forEach(m=>{m.rotation.z=.04*Math.sin(t*.7+m.userData.ph);m.rotation.x=.03*Math.sin(t*.5+m.userData.ph*1.3)});
  if(crownGroup)crownGroup.rotation.set(.006*Math.sin(t*.6),0,.008*Math.sin(t*.45));
  const dtc=Math.min(.05,Math.max(0,t-clock));clock=t;
  ripples.forEach(r=>{if(!r.m.visible)return;const k=(t-r.t0)/r.life;if(k>=1){r.m.visible=false;return}r.m.scale.setScalar(r.r0+(r.r1-r.r0)*Math.sqrt(k));r.m.material.opacity=r.op*(1-k)*sst(0,.1,k)});
  bubbles.forEach(b=>{if(!b.on)return;b.y+=b.vy*dtc;const wx=.004*Math.sin(t*6+b.ph),wz=.004*Math.cos(t*5+b.ph);b.m.position.set(b.x+wx,b.y,b.z+wz);b.m.scale.setScalar(b.s);
   b.m.material.opacity=.32*sst(b.lv-.01,b.lv-.06,b.y)+.08;if(b.y>=b.lv-.006){b.on=false;b.m.visible=false;ripple(b.x,b.z,.01,.06,1.2,.05)}});
  flakes.forEach(f=>{if(!f.on)return;const ch=f.kind==='chip';
   if(f.land<0){const vy=ch?.45:.1;f.y-=vy*dtc;f.x+=f.vx*dtc;f.z+=f.vz*dtc;f.vx*=.995;f.vz*=.995;
    if(ch){f.m.rotation.set(t*f.spin,t*f.spin*.7,t*f.spin*.4)}
    else{const sw=Math.sin((t-f.t0)*2.2+f.ph);f.m.position.x=f.x+.03*sw;f.m.rotation.set(-Math.PI/2+.5*Math.cos((t-f.t0)*2.2+f.ph),f.ph,.6*sw)}
    if(f.y<=f.g){f.y=f.g;f.land=t;f.m.rotation.set(-Math.PI/2+(Math.random()-.5)*.2,f.ph,(Math.random()-.5)*.3)}}
   if(ch||f.land>=0)f.m.position.x=f.x;f.m.position.y=f.y;f.m.position.z=f.z;
   if(f.land>=0){const k=(t-f.land-(ch?3:4))/2.5;f.m.material.opacity=1-sst(0,1,k);if(k>=1){f.on=false;f.m.visible=false}}});
  const lk=lilyKick*Math.exp(-(t-lilyKickT)*1.6);
  lily.position.y=PO.level+.014+.002*Math.sin(t*.8)-.004*lk*Math.max(0,Math.cos((t-lilyKickT)*7));lily.rotation.x=.05*lk*Math.sin((t-lilyKickT)*7);lily.rotation.z=.04*lk*Math.sin((t-lilyKickT)*6+1);padMeshes.forEach(m=>{m.position.y+=(.0015*Math.sin(t*.7+m.userData.ph))-(m.userData.dy||0);m.userData.dy=.0015*Math.sin(t*.7+m.userData.ph)});lily.rotation.y=lilyTurn+.4+.03*Math.sin(t*.23);
  foam.forEach(f=>{const k=(t*.35+f.ph)%1;f.m.position.set(foamAt.x+Math.cos(f.a)*(.03+.12*k),PO.level+.03+.12*k,foamAt.z+Math.sin(f.a)*(.02+.08*k));f.m.material.opacity=.2*Math.sin(k*Math.PI);f.m.scale.setScalar(.1+.22*k)});
  rings.forEach(r=>{const k=(t*.13+r.ph)%1;r.m.scale.setScalar(.08+.38*k);r.m.material.opacity=.09*(1-k)*sst(0,.15,k)});
  froth.material.opacity=.3+.08*Math.sin(t*5.3)*Math.sin(t*3.1);
  lights.forEach((l,i)=>{LC[i].copy(l.color).multiplyScalar(Math.min(1.5,l.intensity/1.6))})};
 /* the water's level at a point (or null on dry land) — so the bench knows who lives under water */
 /* how much a wave's crest is over a point of the sea right now (0..1): the creatures under it catch the light */
 const waveAt=(x,z,t)=>{const s=seaS(x,z);if(s<0)return 0;const ph=s*5.2+t*.4;return Math.pow(.5+.5*Math.cos(ph),6)*(1-sst(1.4,3,s))};
 const levelAt=(x,z)=>{const h=height(x,z);if(pondR(x,z)<1.3&&h<PO.level)return PO.level;if(seaS(x,z)>-.2&&h<SE.level)return SE.level;return null};
 /* the wash on the sand, the same sum the water draws: is this point of the beach under it now (0..1)? */
 const fr=x=>x-Math.floor(x),hA=n=>fr(n*.6180339+.31),hB=n=>fr(n*.7548777+.17),hC=n=>fr(n*.5698403+.73);
 const washAt=(x,z,t)=>{const s=seaS(x,z),q=t*.4/6.2832+.06*Math.sin(x*.7),k=Math.floor(q),p=q-k;
  const reach=(.05+.16*hA(k))*(.55+.45*Math.sin(x*(1.1+hB(k))+z*.8+k*2.3))*(.8+.4*hC(k)),front=reach*(p<.32?Math.sin(p/.32*1.5708):1-sst(.32,1,p));return sst(0,.04,s+front)};
 const terraceUp=(x,z)=>Math.max(...L.terraces.map(T=>terraceK(x,z,T)[0]));
 const crownBox=()=>crownGroup?new THREE.Box3().setFromObject(crownGroup):null;
 /* light mode: the glowing specks (foam, rings, ripples, bubbles) are added light on black; on white they become soft grey-blue marks */
 if(LT)scene.traverse(o=>{if((o.isMesh||o.isInstancedMesh)&&o.material&&o.material.isMeshStandardMaterial&&!padMeshes.includes(o)&&Math.abs(o.getWorldPosition(V()).y-PO.level)>.05)o.castShadow=true;   /* (the pads lie on the water: no shadow on the bed below) */
const m=o.material;if(m&&!m.isShaderMaterial&&m.blending===THREE.AdditiveBlending){m.blending=THREE.NormalBlending;m.color&&m.color.set(0x93a5ba)}});
 return {prelight,wetTint:WT,landRise:RISE,riseAt,groundRise:GR,lakeLevel,shadowCaster,height,light,tree,update,levelAt,waveAt,washAt,seaS,pondR,terraceUp,addReflector,moveReflector,ripple,bubble,nudgeLily,flake,crownBox,foam:foamAt,pondLevel:PO.level,seaLevel:SE.level,
  lily:{pos:V(LI.x,PO.level,LI.z),dir:lilyDir,turn:lilyTurn}}})();

/* ===== the projects: ONE list drives everything — the list on the left, the bubbles, the creature sheets =====
   Order here = order on the page. In Framer this list becomes the component's property controls (an array of projects:
   it can be reordered by dragging, and every field edited from the panel).
   · creature  which creature stands for it (one of the modules: a new one has to be made first)
   · title     the project's name in the list            · role      under it, small
   · category  'commercial' | 'creative' (the filters)   · link      its project page
   · image     the still in its bubble ('' → a neutral placeholder). Any size: it always fills the bubble's 5:3 frame (cropped to fit)
   · latin, weight, height, description (+ description_es): the creature's sheet */
const PROJECTS=[
 {creature:'libelula',concept:'one shared nine for chery',concept_es:'un solo nueve para chery',  title:'chery x lewandowski',                 role:'edit, vfx',                          category:'commercial',link:'/projects/chery',            image:'',                         latin:'Libellula novem',        weight:'0,8 g',  height:'7 cm',  description:'They hang perfectly still in the air and, in an instant, appear somewhere else. Their bodies are made of nine segments and every one of them is essential to keep their speed.',description_es:'Permanecen inmóviles en el aire y, en un instante, aparecen en otro lugar. Sus cuerpos están formados por nueve segmentos y todos son imprescindibles para conservar su velocidad.'},
 {creature:'mariposas', title:'sia gia / arcàngel 10',               role:'creative direction, director, edit', category:'creative',  link:'/projects/arcangel-10',      image:'',                         latin:'Lepidoptera angelica',   weight:'0,5 g',  height:'9 cm',  description:'They are complete opposites. They spend the day drifting together and apart, yet you will never see one flying without the other.',description_es:'Son polos opuestos. Pasan el día acercándose y alejándose, pero jamás verás a una volar sin la otra.'},
 {creature:'flamenco',concept:'a new meeting spot for diputació de tarragona',concept_es:'un nou punt de trobada para diputació de tarragona',  title:'diputació de tarragona',              role:'edit',                               category:'commercial',link:'/projects/val-de-zafan',     image:'',                         latin:'Phoenicopterus viae',    weight:'3,1 kg', height:'1,2 m', description:'A calm species native to the south of Catalonia. They can spend hours on one leg, quietly watching the people who stroll past.',description_es:'Una especie tranquila propia del sur de Cataluña. Pueden pasar horas sobre una sola pata, observando en silencio a quienes pasean por su lado.'},
 {creature:'caballitos',concept:'anna andreu / live at paral·lel 62',concept_es:'anna andreu / directo en paral·lel 62',title:'anna andreu / live at paral·lel 62',  role:'creative direction, director, edit', category:'creative',  link:'/projects/anna-andreu',      image:'',                         latin:'Hippocampus concertans', weight:'12 g',   height:'14 cm', description:'They are shy and quiet on their own, but together they sing melodies that make every animal nearby stop and listen.',description_es:'Solos son tímidos y discretos, pero juntos componen melodías que hacen a todos los animales de alrededor parar a escucharlas.'},
 {creature:'gato',concept:'barça, yours forever for collectibol x fcb',concept_es:'barça, yours forever para collectibol x fcb',      title:'collectibol x fcb',                   role:'storytelling, edit',                 category:'commercial',link:'collectibol.html',      image:'media/collectibol2.webp',  latin:'Felis collectibilis',    weight:'4,2 kg', height:'46 cm', description:'Born collectors. They never let their cards out of sight and guard them like a treasure. They pick a favourite when they are young and hold it between their teeth for the rest of their lives.',description_es:'Coleccionistas natos. Nunca pierden de vista sus cromos y los guardan como un tesoro. Escogen un favorito y lo sujetan entre los dientes.'},
 {creature:'tortuga',   title:'flashy ice cream, 31fam / dorayakis', role:'vfx',                                category:'creative',  link:'/projects/flashy',           image:'',                         latin:'Testudo somnians',       weight:'2,6 kg', height:'21 cm', description:'They travel in a balloon held up by their childhood dreams. Slow but sweet, they are in no hurry to come back down to earth.',description_es:'Viajan en un globo sostenidas por los sueños de su infancia. Son lentas pero dulces, y no tienen ninguna prisa por volver a tierra.'},
 {creature:'ranas',concept:'la marató que parla neuro for 3cat',concept_es:'la marató que parla neuro para 3cat',     title:'3cat x la marató',                    role:'visual direction, typography',       category:'creative',  link:'/projects/la-marato',        image:'',                         latin:'Rana cantorum',          weight:'38 g',   height:'8 cm',  description:'They always stick together. Each one sings well on its own, but the real magic happens when they all harmonise.',description_es:'Siempre van en grupo. Cada una canta bien por sí sola, pero la verdadera magia ocurre cuando armonizan todas juntas.'},
 {creature:'pulpo',concept:'you can\'t be ibai, but... for revolut',concept_es:'no puedes ser ibai, pero... para revolut',     title:'revolut x ibai',                      role:'edit, vfx',                          category:'commercial',link:'/projects/revolut',          image:'',                         latin:'Octopus argentarius',    weight:'5,4 kg', height:'60 cm', description:'They use all eight arms to keep their payments up to date. The young ones look up to their parents and dream of being just like them.',description_es:'Usan sus ocho brazos para mantener sus pagos al día. Las crías admiran a sus padres y sueñan con llegar a ser como ellos.'},
 {creature:'colibries',concept:'so what i feel for omoda jaecoo',concept_es:'so what i feel para omoda jaecoo', title:'omoda jaecoo x szczęsny, marina',     role:'edit, vfx',                          category:'commercial',link:'/projects/omoda-jaecoo',     image:'',                         latin:'Trochilus gemini',       weight:'3 g',    height:'9 cm',  description:'They always fly in pairs. When two destined birds find each other, they stay in love for life, as passionately as on day one.',description_es:'Vuelan siempre en pareja, rápidos y precisos. Si dos ejemplares destinados se encuentran, se amarán toda la vida con la misma pasión del primer día.'},
 {creature:'cisne',     title:'tayna / genesis',                     role:'vfx',                                category:'creative',  link:'/projects/tayna-genesis',    image:'',                         latin:'Cygnus elegans',         weight:'9,8 kg', height:'1,1 m', description:'They are born with a natural elegance. They live life as a performance and use the pond as their stage.',description_es:'Tienen una elegancia innata. Viven la vida como una actuación y el estanque es su escenario.'},
 {creature:'oca',       title:'oques grasses / com està el pati',    role:'vfx',                                category:'creative',  link:'/projects/oques-grasses',    image:'',                         latin:'Anser grassus',          weight:'15 kg', height:'70 cm', description:'Loud, but loved by everyone. They try to fly again and again, flapping with all their might, only to land exactly where they started.',description_es:'Ruidosas, pero queridas por todo el mundo. Intentan volar una y otra vez, aleteando con todas sus fuerzas, pero aterrizan justo donde estaban.'},
 {creature:'erizos',concept:'selectos por naturaleza for enrique tomás',concept_es:'selectos por naturaleza para enrique tomás',    title:'enrique tomás',                       role:'visual direction, edit',             category:'commercial',link:'/projects/enrique-tomas',    image:'',                         latin:'Erinaceus familiaris',   weight:'0,9 kg', height:'15 cm', description:'They are always close as a family. They love to gather around a split tree trunk and spend hours passing an acorn back and forth.',description_es:'Viven siempre en familia. Les encanta reunirse alrededor de un tronco partido y pasar horas jugando a pasarse la bellota.'},
 {creature:'ajolote',concept:'real mexican taste for heinz',concept_es:'real mexican taste para heinz',   title:'heinz',                               role:'edit, vfx',                          category:'commercial',link:'/projects/heinz',            image:'',                         latin:'Ambystoma dahlia',       weight:'0,2 kg', height:'25 cm', description:'Cheerful by nature and proud of their Mexican roots, they bring their warm, genuine character wherever they go.',description_es:'Son alegres por naturaleza y orgullosos de sus raíces mexicanas. Llevan su carácter cálido y genuino allá donde van.'},
 {creature:'carpintero',concept:'sign smart, not hard for signaturit',concept_es:'sign smart, not hard para signaturit',title:'signaturit',                          role:'edit, vfx',                          category:'commercial',link:'/projects/signaturit',       image:'',                         latin:'Picus signator',         weight:'80 g',   height:'22 cm', description:'They sign every tree they land on with their beak. Precise, persistent and a little noisy. In the forest, nothing is official until they have left their mark.',description_es:'Firman con su pico cada árbol en el que se posan. Son precisos, constantes y algo ruidosos. En el bosque, nada es oficial hasta que dejan su marca.'},
 {creature:'abeja',concept:'prompt your next hire for mainder',concept_es:'prompt your next hire para mainder',     title:'mainder',                             role:'creative direction, motion',         category:'commercial',link:'/projects/mainder',          image:'',                         latin:'Vespa laborans',         weight:'0,1 g',  height:'2 cm',  description:'Every buzz is a signal and the whole nest understands it. They work as one, and the best results always come from all of them together.',description_es:'Cada zumbido es una señal que todo el nido entiende. Trabajan como uno solo, y los mejores resultados llegan siempre cuando lo hacen juntas.'},
];

/* ===== about me: shown over the home (the world stays behind, blurred). media: a photo or a video (.mp4/.webm); '' → a
   placeholder. A line can carry a link on one of its words: {text, link (the words to link), url}. In Framer: the same
   fields as property controls ===== */
const ABOUT={
 media:'',   /* (it always fills its 4:3 frame, cropped to fit) */
 lines:['Creative and video editor based in Barcelona.','Born and raised in el Baix Llobregat.',{text:'Was once famous on TikTok.',link:'TikTok',url:'https://www.tiktok.com/@goalsounds?_r=1&_t=ZN-96esbDruAVy'}],
 lines_es:['Creativo y editor de vídeo en Barcelona.','Nacido y criado en el Baix Llobregat.',{text:'Antes hacía Tiktoks.',link:'Tiktoks',url:'https://www.tiktok.com/@goalsounds?_r=1&_t=ZN-96esbDruAVy'}],
};
/* ===== contact: its own layer, in the middle of the page (and the top bar's instagram) ===== */
const CONTACT={
 email:'ivan@ivanmillan.com',
 linkedin:'https://www.linkedin.com/in/ivan-pedrajas?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
 instagram:'https://www.instagram.com/mmmmmmillan?igsh=dm1vb25hbnNrZTN5&utm_source=qr',
};

/* ===== the page's own words, in both languages (project names and roles are never translated) ===== */
const I18N={
 en:{menu:'menu',close:'close',all:'all',commercial:'commercial',creative:'creative',about:'about me',contact:'contact',explore:'discover a creature',explore2:'discover another creature',backS:'back',loading:'loading portfolio',
  view:'view project',soon:'soon',projects:'projects',hint1:'drag to explore, pinch to zoom',hint1d:'drag to explore the ecosystem, scroll to zoom',hint2:'tap an animal to discover its project',hint2d:'click an animal to discover its project',hint3:'this message will disappear when the ecosystem finishes loading',son:'sound on',soff:'sound off',info:'creature information',weight:'weight',height:'height',project:'project',back:'back to the ecosystem',media:'photo / video'},
 es:{menu:'menú',close:'cerrar',all:'todo',commercial:'commercial',creative:'creative',about:'sobre mí',contact:'contacto',explore:'descubrir una criatura',explore2:'descubrir otra criatura',backS:'volver',loading:'cargando portfolio',
  view:'ver proyecto',soon:'próximamente',projects:'proyectos',hint1:'arrastra para explorar, pellizca para hacer zoom',hint1d:'arrastra para explorar el ecosistema, usa la rueda para hacer zoom',hint2:'toca un animal para descubrir su proyecto',hint2d:'haz clic en un animal para descubrir su proyecto',hint3:'este mensaje desaparecerá cuando el ecosistema termine de cargar',son:'sonido on',soff:'sonido off',info:'ficha de la criatura',weight:'peso',height:'altura',project:'proyecto',back:'volver al ecosistema',media:'foto / vídeo'},
};


/* ---- the CMS drives the list: every project the Framer collection left on the page, in its order; a creature with no
   project there yet keeps its old words but leads nowhere ---- */
;(()=>{const cms=(window.__IMP||[]).filter(d=>d&&d.criatura&&d.slug);if(!cms.length)return;
 const base={};PROJECTS.forEach(p=>base[p.creature]=p);const seen=new Set(),out=[];
 cms.forEach(d=>{if(seen.has(d.criatura)||!base[d.criatura])return;seen.add(d.criatura);const b=base[d.criatura];
  out.push(Object.assign({},b,{creature:d.criatura,title:d.title||b.title,role:d.cargo||b.role,category:d.categoria||b.category,link:d.soon?'':'/project/'+d.slug,image:d.bocadillo?(/framerusercontent\.com/.test(d.bocadillo)?d.bocadillo.split('?')[0]+'?scale-down-to=512':d.bocadillo):'',
   latin:d.latin||b.latin,weight:d.peso||b.weight,height:d.altura||b.height,concept:d.conceptoEN||b.concept,concept_es:d.conceptoES||b.concept_es,
   description:d.criaturaEN||b.description,description_es:d.criaturaES||b.description_es}))});
 /* while some projects are still to come, each keeps its old place in the list; once all are in the CMS, its order rules */
 const by={};out.forEach(p=>by[p.creature]=p);
 const all=PROJECTS.every(p=>seen.has(p.creature)),fin=all?out:PROJECTS.map(p=>by[p.creature]||Object.assign({},p,{link:'',image:''}));
 PROJECTS.length=0;fin.forEach(p=>PROJECTS.push(p))})();

/* ===== the universe's sound: made in the browser (no files, no bandwidth), off until asked for =====
   SND.set(true|false) turns it on/off; SND.frog(i,dur) sings frog i (0 green, the lowest … 4 lilac, the highest).
   The ambience is a small forest, alive and never looping: leaves stirring in a soft breeze, a stream far off, birds near
   and far (chirps, trills, little songs), crickets, now and then a dove, a woodpecker drumming in the distance, a frog */
const SND=(()=>{
 let ctx=null,master=null,amb=null,on=false;
 const NOTES=[261.63,293.66,329.63,392.0,440.0];   /* C D E G A: a pentatonic, so any order sounds sweet */
 const R=Math.random,RR=(a,b)=>a+R()*(b-a);
 const init=()=>{if(ctx)return true;try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return false}
  master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);return true};
 const buf=(sec,kind)=>{const b=ctx.createBuffer(1,ctx.sampleRate*sec,ctx.sampleRate),d=b.getChannelData(0);let l=0,p0=0,p1=0,p2=0;
  for(let i=0;i<d.length;i++){const w=R()*2-1;if(kind==='brown'){l=(l+.02*w)/1.02;d[i]=l*3.5}else{p0=.997*p0+.029*w;p1=.985*p1+.032*w;p2=.95*p2+.048*w;d[i]=(p0+p1+p2+w*.05)*.9}}return b};   /* brown (water) and pink (leaves) noise */
 /* a place in the forest: how near (0 far … 1 near) and where (left … right) — far things are quieter and duller */
 const spot=(g,near,pan)=>{const out=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1800+6500*near;out.gain.value=.15+.85*near;lp.connect(out);
  if(ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=pan;out.connect(p).connect(g)}else out.connect(g);return lp};
 const tone=(dst,t,f0,f1,d,{type='sine',gain=1,att=.012,trill=0,depth=.5}={})=>{const o=ctx.createOscillator(),e=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);
  e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(gain,t+Math.min(att,d*.4));e.gain.setTargetAtTime(0,t+d*.55,d*.22);
  if(trill){const l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=trill;lg.gain.value=gain*depth;l.connect(lg).connect(e.gain);l.start(t);l.stop(t+d+.2)}
  o.connect(e).connect(dst);o.start(t);o.stop(t+d+.25)};
 /* —— the voices —— */
 /* small songbirds, as they really sound: quick falling 'tsip's and 'chip's, a soft two-syllable call, a short phrase of
    a few notes — never long held whistles, never a buzz */
 const bird=(g,t)=>{const near=RR(.2,.9),dst=spot(g,near,RR(-.85,.85)),k=R(),G=.075;
  const tsip=(t,f,d,gg)=>{tone(dst,t,f*1.18,f*.82,d,{gain:gg,att:.004});tone(dst,t,f*2.3,f*1.65,d*.8,{gain:gg*.12,att:.004})};   /* (a falling sweep with a faint overtone: a beak, not a whistle) */
  if(k<.45){const n=1+Math.floor(R()*3),f=RR(3800,6200);for(let i=0;i<n;i++){tsip(t,f*RR(.95,1.05),RR(.035,.06),G);t+=RR(.11,.2)}}                 /* tsip… tsip */
  else if(k<.7){const f=RR(2600,3600);tsip(t,f,.07,G*.9);tsip(t+.12,f*.82,.09,G*.8)}                                                        /* chi-wee: a soft two-syllable call */
  else{const n=4+Math.floor(R()*4);let f=RR(3000,4400);for(let i=0;i<n;i++){const d=RR(.05,.09);tsip(t,f,d,G*.85);t+=d+RR(.04,.08);f*=RR(.88,1.1);f=Math.max(2300,Math.min(5200,f))}}};   /* a short phrase */
 const dove=(g,t)=>{const dst=spot(g,RR(.1,.35),RR(-.7,.7)),f=RR(380,450),n=R()<.5?3:5;   /* far off: hoo — hoo-hoo, low and round */
  for(let i=0;i<n;i++){const d=i===0?.55:.32;tone(dst,t,f*(i===0?.96:1),f*(i===0?1:.94),d,{gain:.14,att:.08});t+=d+(i===0?.18:.12)}};
 const drum=(g,t)=>{const dst=spot(g,RR(.12,.3),RR(-.8,.8)),n=12+Math.floor(R()*10),rate=RR(15,20),f=RR(700,1000);   /* a woodpecker far away: a roll of knocks, slowing a little */
  let tt=t;for(let i=0;i<n;i++){const s=ctx.createBufferSource();s.buffer=KNOCK;const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=4;const e=ctx.createGain();e.gain.value=.9*(1-i/n*.5);
   s.connect(bp).connect(e).connect(dst);s.start(tt);tt+=1/(rate*(1-i/n*.25))}};
 const croak=(g,t)=>{const dst=spot(g,RR(.15,.4),RR(-.8,.8)),f=RR(95,140),n=R()<.6?1:2;   /* a frog by the water, far: a short throaty rrrup */
  for(let i=0;i<n;i++){const o=ctx.createOscillator();o.type='triangle';o.frequency.setValueAtTime(f*.85,t);o.frequency.exponentialRampToValueAtTime(f*1.08,t+.18);
   const am=ctx.createGain();am.gain.value=.5;const l=ctx.createOscillator();l.frequency.value=RR(30,42);const lg=ctx.createGain();lg.gain.value=.5;l.connect(lg).connect(am.gain);
   const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const e=ctx.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.5,t+.02);e.gain.setTargetAtTime(0,t+.16,.04);
   o.connect(am).connect(lp).connect(e).connect(dst);[o,l].forEach(x=>{x.start(t);x.stop(t+.4)});t+=RR(.3,.45)}};
 const cricket=(g,t,c)=>{for(let k=0;k<3;k++){tone(c.dst,t,c.f,c.f*.995,.022,{gain:.05,att:.004});t+=.045}};   /* chirp-chirp-chirp, high and tiny */
 let KNOCK=null;
 /* —— the bed: leaves in a soft, changing breeze + a stream far off —— */
 const startAmb=()=>{if(amb)return;const g=ctx.createGain();g.gain.value=0;g.connect(master);
  KNOCK=(()=>{const b=ctx.createBuffer(1,ctx.sampleRate*.03,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(R()*2-1)*Math.exp(-i/(ctx.sampleRate*.004));return b})();
  const water=ctx.createBufferSource();water.buffer=buf(7,'brown');water.loop=true;const wl=ctx.createBiquadFilter();wl.type='lowpass';wl.frequency.value=520;const wg=ctx.createGain();wg.gain.value=.09;water.connect(wl).connect(wg).connect(g);
  const leaves=ctx.createBufferSource();leaves.buffer=buf(9,'pink');leaves.loop=true;const lb=ctx.createBiquadFilter();lb.type='bandpass';lb.frequency.value=2600;lb.Q.value=.6;const lh=ctx.createBiquadFilter();lh.type='highpass';lh.frequency.value=900;
  const lgn=ctx.createGain();lgn.gain.value=.05;leaves.connect(lh).connect(lb).connect(lgn).connect(g);
  /* the breeze: two slow, unrelated swells, so the leaves rise and settle and never repeat */
  const sw=[.045,.071].map((f,i)=>{const o=ctx.createOscillator(),og=ctx.createGain();o.frequency.value=f;og.gain.value=i?.018:.028;o.connect(og).connect(lgn.gain);return o});
  const bw=ctx.createOscillator(),bwg=ctx.createGain();bw.frequency.value=.033;bwg.gain.value=900;bw.connect(bwg).connect(lb.frequency);
  [water,leaves,bw,...sw].forEach(n=>n.start());g.gain.linearRampToValueAtTime(.9,ctx.currentTime+3);
  /* two crickets, each with its own pitch, place and pace; they rest now and then */
  const crk=[0,1].map(i=>({dst:spot(g,RR(.3,.6),i?.55:-.5),f:RR(4200,5200),per:RR(.75,1.1),rest:0}));
  const tm=[];const loop=(fn,lo,hi,first)=>{const go=()=>{if(on)try{fn(ctx.currentTime+.05)}catch(e){}tm.push(setTimeout(go,RR(lo,hi)))};tm.push(setTimeout(go,first))};
  loop(t=>bird(g,t),700,4200,600);loop(t=>bird(g,t),2500,9000,2200);   /* two flocks' worth: a busy near one, a sparser far one */
  loop(t=>dove(g,t),14000,32000,7000);loop(t=>drum(g,t),18000,45000,11000);loop(t=>croak(g,t),6000,16000,4000);
  crk.forEach((c,i)=>{const go=()=>{if(on){const now=ctx.currentTime;if(now>c.rest){if(R()<.04)c.rest=now+RR(3,9);else cricket(g,now+.05,c)}}tm.push(setTimeout(go,c.per*1000*RR(.95,1.05)))};tm.push(setTimeout(go,1500+i*400))});
  amb={g,nodes:[water,leaves,bw,...sw],tm}};
 const set=v=>{if(v&&!init())return false;on=!!v;if(!ctx)return on;if(on){ctx.resume&&ctx.resume();startAmb()}
  const t=ctx.currentTime;master.gain.cancelScheduledValues(t);master.gain.setValueAtTime(master.gain.value,t);master.gain.linearRampToValueAtTime(on?1:0,t+(on?.6:.4));return on};
 /* a frog's note: a round, wet "bloop" on its pitch — it rises into the note the way a frog's call swells from its throat,
    with a soft hollow body (a gentle second voice an octave up) and a slow throb of the vocal sac; no buzz, no edges */
 const frog=(i,dur)=>{if(!on||!ctx)return;const f=NOTES[Math.max(0,Math.min(4,i))],t=ctx.currentTime,d=Math.max(.22,Math.min(.8,dur||.55));
  const out=ctx.createGain();out.gain.value=.55;const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1600;lp.Q.value=.7;lp.connect(out).connect(master);
  const sac=ctx.createGain();sac.gain.value=.8;const l=ctx.createOscillator();l.frequency.value=11+i;const lg=ctx.createGain();lg.gain.value=.2;l.connect(lg).connect(sac.gain);sac.connect(lp);   /* the throb */
  const e=ctx.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(1,t+.018);e.gain.setTargetAtTime(.72,t+.05,.08);e.gain.setTargetAtTime(0,t+d*.7,.07);e.connect(sac);
  const o=ctx.createOscillator();o.type='sine';o.frequency.setValueAtTime(f*.64,t);o.frequency.exponentialRampToValueAtTime(f,t+.07);o.frequency.setTargetAtTime(f*.97,t+d*.6,.15);o.connect(e);   /* the swell up into the note, a little sag at the end */
  const o2=ctx.createOscillator();o2.type='triangle';o2.frequency.setValueAtTime(f*1.28,t);o2.frequency.exponentialRampToValueAtTime(f*2,t+.07);o2.frequency.setTargetAtTime(f*1.94,t+d*.6,.15);const g2=ctx.createGain();g2.gain.value=.16;o2.connect(g2).connect(e);
  [o,o2,l].forEach(n=>{n.start(t);n.stop(t+d+.5)})};
 /* —— the games' little sounds: all quiet, short, real —— */
 const nz=(t,d,f,q,g,type='bandpass')=>{const s=ctx.createBufferSource();s.buffer=getNB();
  const bp=ctx.createBiquadFilter();bp.type=type;bp.frequency.value=f;bp.Q.value=q;const e=ctx.createGain();e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(bp).connect(e).connect(master);s.start(t,R()*.5);s.stop(t+d+.05);return {bp,e}};
 let NB=null;const getNB=()=>NB||(NB=(()=>{const b=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=R()*2-1;return b})());
 const sine=(t,f0,f1,d,g,type='sine')=>{const o=ctx.createOscillator(),e=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.003);e.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(e).connect(master);o.start(t);o.stop(t+d+.05)};
 /* a beak on bark: a dry little knock */
 const peck=()=>{if(!on||!ctx)return;const t=ctx.currentTime,f=RR(1700,2300);nz(t,.035,f,4,.16);sine(t,f*.42,f*.3,.03,.05)};
 /* a card turning: a short, soft, modern bop */
 const bop=()=>{if(!on||!ctx)return;const t=ctx.currentTime;sine(t,720,470,.085,.09);sine(t,1440,940,.05,.018,'triangle')};
 /* a foot on the ball: a round thud */
 const kick=()=>{if(!on||!ctx)return;const t=ctx.currentTime;sine(t,150,55,.12,.22);nz(t,.02,1400,.7,.06,'lowpass')};
 /* the net taking it: a soft swish with a thud of the ball in it */
 const net=k=>{if(!on||!ctx)return;const t=ctx.currentTime,g=.1+.1*Math.min(1,k||1);const a=nz(t,.55,3800,.5,g,'bandpass');a.e.gain.setValueAtTime(0,t);a.e.gain.linearRampToValueAtTime(g,t+.03);a.e.gain.exponentialRampToValueAtTime(.0001,t+.55);sine(t,95,60,.09,.12)};
 /* the post: a short metallic ring (the inharmonic partials of a hollow aluminium tube) */
 const post=k=>{if(!on||!ctx)return;const t=ctx.currentTime,g=.07*(.5+.5*Math.min(1,k||1));nz(t,.012,2500,1,.2);[[612,.9],[1468,.55],[2397,.35],[3530,.22]].forEach(([f,d],i)=>sine(t,f,f*.998,d,g/(1+i*.6)))};
 /* the aim: a faint riser while you hold the ball, held at its top, gone when you let go */
 let RIS=null;
 const riser=v=>{if(!ctx)return;const t=ctx.currentTime;
  if(v&&on&&!RIS){const s=ctx.createBufferSource();s.buffer=getNB();s.loop=true;const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.4;bp.frequency.setValueAtTime(280,t);bp.frequency.exponentialRampToValueAtTime(2200,t+1.8);
   const o=ctx.createOscillator();o.type='sine';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(330,t+1.8);const og=ctx.createGain();og.gain.value=.25;
   const e=ctx.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.045,t+1.8);s.connect(bp).connect(e);o.connect(og).connect(e);e.connect(master);s.start(t);o.start(t);RIS={s,o,e}}
  else if(!v&&RIS){const r=RIS;RIS=null;r.e.gain.cancelScheduledValues(t);r.e.gain.setValueAtTime(r.e.gain.value,t);r.e.gain.linearRampToValueAtTime(0,t+.12);r.s.stop(t+.15);r.o.stop(t+.15)}};
 /* while a project is open over the world: everything quiet, then back as it was */
 let held=false;const hold=v=>{if(v){if(on){held=true;set(false)}}else if(held){held=false;set(true)}};
 return {get on(){return on},set,frog,peck,bop,kick,net,post,riser,hold,toggle(){return set(!on)},get _out(){return master},get _ctx(){return ctx}}})();

/* ===== the test bench: every creature as a module in one scene =====
   ?solo=<name>  one creature alone, framed exactly like its own page (to check a module matches its page)
   (default)     the universe: every creature in its place (layout.js), one still camera slightly from above */
(()=>{
const q=new URLSearchParams(location.search),solo=q.get('solo'),record=q.get('record'),nobake=q.has('nobake');
/* ?debug: how long each step takes on this device (downloads, each creature, the shaders, the first seconds of the arrival) — a panel at the end, to read or copy */
const PERF=q.has('debug')?{c:[],f:[],t:{}}:null;
const optsOf=name=>((typeof LAYOUT!=='undefined'&&LAYOUT.find(l=>l.name===name))||{}).opts||{};
const get=name=>nobake?Promise.resolve(ECO.spawn(name,{opts:optsOf(name)})):ECO.load(name,optsOf(name));
const label=document.getElementById('label'),wait=document.getElementById('wait'),log=[];
const V=K.V,SU=K.SU,cam=K.cam,R=K.R,scene=K.scene,cv=R.domElement;

/* bake one creature: build it while recording, hand the file to whoever asked (the bake script) */
if(record){const c=ECO.spawn(record,{record:true});let s='';const b=c.bakeFile;for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode.apply(null,b.subarray(i,i+32768));
 window.__bake=btoa(s);window.__eco={log:[[record,Math.round(c.ms)]],ready:true};scene.add(c.root);K.run(c.view);return}
if(solo){get(solo).then(c=>{scene.add(c.root);log.push([solo,Math.round(c.ms),c.baked?'baked':'built']);window.__eco={log,ready:true};if(!ARR.on){document.body.classList.add('ui-in');WAITOFF()}label.textContent=solo;K.run(c.view)});return}

/* ---- universe mode: one single shot, a stage seen slightly from above ---- */
ECO.sharedProps();const LT=typeof LIGHT!=='undefined'&&LIGHT;scene.background=new THREE.Color(LT?0xfafaf9:0x000000);scene.fog=null;
/* ---- the arrival (light mode): the paper sheet lies flat, the land rises out of it, then the water fills in; the creatures
   come as their data arrives — the walkers drop in and land with a little squash, the fliers fly in, the swimmers surface,
   the tree grows. no progress counter: the arrivals are the progress ---- */
const ARR={on:LT&&!q.has('noarrive'),go:false,t0:null,rise:1.85,fill:.8,water:[],hid:[],q:[],last:-9};
if(ARR.on){ARR.g=new THREE.Group();scene.children.slice().forEach(o=>{if(o.isLight||(!o.isMesh&&!o.isSprite&&!o.isPoints&&!o.isLine&&!o.isGroup))return;ARR.g.add(o)});scene.add(ARR.g);ARR.g.scale.y=1;
 ARR.g.traverse(o=>{const u=o.material&&o.material.uniforms;if(u&&u.uOp){ARR.water.push([u.uOp,u.uOp.value,o]);u.uOp.value=0;return}
  if(!(o.renderOrder>=7&&o.visible))return;const h={o};o.visible=false;
  if(o.material&&o.material.isShaderMaterial){const m=o.material;h.u={value:0};m.uniforms.uArr=h.u;m.fragmentShader='uniform float uArr;\n'+m.fragmentShader.replace(/\}\s*$/,'gl_FragColor.a*=uArr;}');m.needsUpdate=true}   /* the falls, the foam: fade in */
  else if(o.isMesh)h.sc=o.scale.clone();                                                            /* the pads: they open out on the water */
  ARR.hid.push(h)});
 /* the rest of the land's furniture (grass, stones…) rises with the ground under it */
 ARR.rest=[];const hidS=new Set(ARR.hid.map(h=>h.o));const walk=o=>{if(o.userData.ground||o.userData.arr||hidS.has(o)||(o.material&&o.material.uniforms&&o.material.uniforms.uOp))return;
  if(o.isMesh||o.isLine||o.isPoints||o.isSprite){if(!o.visible)return;const W=o.getWorldPosition(new THREE.Vector3()),bb=new THREE.Box3().setFromObject(o),sz=bb.getSize(new THREE.Vector3());ARR.rest.push({o,y0:o.position.y,sc:o.scale.clone(),flat:sz.y<.25*Math.max(sz.x,sz.z),d:null,x:W.x,z:W.z});return}o.children.forEach(walk)};ARR.g.children.forEach(walk)}
/* (for now) a button to watch it again */
ARR.replay=()=>{if(!ARR.on)return;ARR.t0=null;WORLD.landRise.value=-9;ARR.last=-9;ARR.hid.forEach(h=>{h.o.visible=false;if(h.u)h.u.value=0});ARR.water.forEach(([u])=>u.value=0);document.body.classList.remove('ui-in');
 ARR.q.forEach(a=>{if(a.parts)a.parts.forEach(p=>{if(p.clip){p.clip.plane.constant=-1e4;p.clip.ok=0}if(p.U)p.U.value=-1});a.done=0;a.ts=undefined;a.hit=0;a.g.visible=false;a.c.arrK=0;if(a.parts)a.parts.forEach(p=>{p.w.visible=false;p.hit=0})})};
{const b=document.getElementById('replay');if(b)b.addEventListener('click',()=>ARR.replay())}
/* while it loads: a blank page and a quiet 'loading ecosystem' whose dots come one by one */
/* the language (en / es): remembered between visits; the page's words come from I18N, the descriptions from PROJECTS */
let LANG=(()=>{const nav=/^(es|ca|gl|eu)/i.test(navigator.language||'')?'es':'en';try{const v=localStorage.getItem('lang');return v==='es'||v==='en'?v:nav}catch(e){return nav}})();   /* (first visit: the browser's language; after that, the visitor's choice) */const TX=k=>(I18N[LANG]||I18N.en)[k]||k;document.documentElement.lang=LANG;
const WAITEL=document.getElementById('load')||document.getElementById('wait');let WAITI=null;
if(LT&&WAITEL){if(WAITEL.id==='load'){}else WAITEL.innerHTML='<span class="w">'+TX('loading')+'<span class="dots"><i>.</i><i>.</i><i>.</i></span></span>'}   /* (the loader is on screen from the first moment — the page's own, or the Framer component's: here it only gets its words in the right language) */
/* once loading is over and the loader has gone: how to move round the world (drag, pinch, the animals), on phones, for a few seconds */
const HINT={on:LT&&matchMedia('(max-width:760px)').matches,done:false,t:0};   /* (phones only: on a computer the world explains itself) */
const HINTOFF=()=>{if(HINT.done)return;HINT.done=true;document.body.classList.remove('hint')};
const HINTON=()=>{if(!HINT.on||HINT.t)return;HINT.t=performance.now();document.body.classList.add('hint');setTimeout(HINTOFF,11000);addEventListener('pointerdown',()=>{if(performance.now()-HINT.t>1500)HINTOFF()})};   /* (it also goes when you start moving, or after a while whatever happens) */
const WAITOFF=()=>{if(!WAITEL)return;clearInterval(WAITI);if(WAITEL.id==='load'&&window.__LOADDONE){window.__LOADDONE(()=>{ARR.go=true;setTimeout(HINTON,1300)})}else{WAITEL.style.transition='opacity .4s ease';WAITEL.style.opacity='0';setTimeout(()=>{WAITEL.remove();ARR.go=true;setTimeout(HINTON,1300)},450)}};   /* (the line runs to 100%, the loader fades, then the hint comes) */
const KIND=n=>['libelula','colibries','mariposas'].includes(n)&&n!=='mariposas'?'fly':['pulpo','caballitos','ajolote','cisne'].includes(n)?'splash':n==='carpintero'?'tree':['erizos','mariposas','ranas'].includes(n)?'parts':'drop';
const eob=f=>{const c=1.7;return 1+(c+1)*Math.pow(f-1,3)+c*Math.pow(f-1,2)};                     /* ease out, with a small overshoot */
/* a creature fades in as it comes (never popping out of the sky); its parts (the table, the cards, the lilies…) come in turn */
/* the first time it comes: its materials (to fade), its parts (each wrapped so its own arrival never fights the module) */
const PREP=a=>{const c=a.c,fm=[],seen=new Set();c.root.traverse(o=>{if(o.isInstancedMesh)return;[].concat(o.material||[]).forEach(m=>{if(seen.has(m))return;seen.add(m);
  if(m.uniforms&&m.uniforms.uA)fm.push([m,'uA',m.uniforms.uA.value,m.transparent]);else if(m.opacity!==undefined)fm.push([m,'op',m.opacity,m.transparent])})});a.fm=fm;   /* (not the leaves: they open out instead) */
 const parts=[];c.root.traverse(o=>{if(o.userData.arr)parts.push(o)});const sc=c.baseS;
 a.parts=parts.map(o=>{const t=o.userData.arr,w=new THREE.Group(),par=o.parent;par.add(w);
  if(t.k==='grow'||t.k==='pop'){w.position.copy(o.position);o.position.set(0,0,0)}w.add(o);const w0=w.position.clone();
  const ws=new THREE.Vector3();par.getWorldScale(ws);
  const p={o,w,w0,k:t.k,d:(a.kind==='drop'?.62:0)+t.o*.14,h:(t.small?.25:.42)/ws.y};w.visible=false;
  if(t.k==='leaves'){const n=o.count,L={n,p:[],q:[],s:[],del:[],M:new THREE.Matrix4(),sc:new THREE.Vector3()};let ymin=1e9,ymax=-1e9;
   for(let k=0;k<n;k++){const M=new THREE.Matrix4();o.getMatrixAt(k,M);const P=new THREE.Vector3(),Q=new THREE.Quaternion(),S=new THREE.Vector3();M.decompose(P,Q,S);L.p.push(P);L.q.push(Q);L.s.push(S);ymin=Math.min(ymin,P.y);ymax=Math.max(ymax,P.y)}
   L.p.forEach((P,k)=>L.del.push(.35+.9*(P.y-ymin)/(ymax-ymin+1e-6)+.25*Math.random()));p.L=L;p.d=1.15;   /* (once the trunk is drawn) */w.visible=true;   /* the leaves come out from the bottom of the crown up */
   for(let k=0;k<n;k++){L.M.compose(L.p[k],L.q[k],L.sc.set(.0001,.0001,.0001));o.setMatrixAt(k,L.M)}o.instanceMatrix.needsUpdate=true}
  if(t.k==='draw'){p.d=t.o*.14;p.U=o.userData.grow;p.ge=o.userData.growEnd||1.4;p.U.value=-1}
  if(t.k==='fade'){p.d=t.o*.14;p.clip={plane:new THREE.Plane(new THREE.Vector3(0,-1,0),-1e4),y0:0,y1:0,ok:0};R.localClippingEnabled=true;
   o.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh&&m.material){m.material.clippingPlanes=[p.clip.plane];m.material.needsUpdate=true}})}   /* the trunk is drawn upwards, as if sketched */
  return p});
 if(a.kind==='splash'){} const lastPart=Math.max(0,...a.parts.map(p=>p.d+(p.k==='leaves'?1.7:p.k==='grow'?.7:p.k==='draw'?p.ge:.4)));
 a.landT=Math.max(a.kind==='drop'||a.kind==='splash'?.46:a.kind==='fly'?1.0:.3,lastPart);a.end=Math.max(1.6,lastPart+.9,a.landT+1)};
const FADE=(a,k)=>{a.fm.forEach(([m,key,v,tr])=>{const want=k<1?true:tr;if(m.transparent!==want){m.transparent=want;if(key!=='uA')m.needsUpdate=true}   /* (an opaque standard material ignores its opacity until it is rebuilt) */
 if(key==='uA')m.uniforms.uA.value=k<1?v*k:v;else m.opacity=k<1?v*k:v})};
const PERFF=()=>{if(!PERF||!PERF.t.rise||PERF.done)return;const n=performance.now();if(PERF.lf)PERF.f.push(n-PERF.lf);PERF.lf=n;if(n-PERF.t.rise>6000){PERF.done=true;PERFSHOW()}};
const PERFSHOW=()=>{const T=PERF.t,r=x=>Math.round(x),nav=performance.getEntriesByType('navigation')[0]||{},L=[];
 let gpu='';try{const g=R.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');gpu=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):''}catch(x){}
 L.push('device  '+navigator.userAgent.replace(/^Mozilla\/5\.0 /,'').slice(0,90),'screen  '+innerWidth+'x'+innerHeight+' @'+devicePixelRatio+'  cores '+(navigator.hardwareConcurrency||'?')+'  gpu '+gpu,'');
 L.push('page html        '+r(nav.responseEnd||0)+' ms','page ready (dom) '+r(nav.domContentLoadedEventEnd||0)+' ms','');
 L.push('downloads (start → end, size)');performance.getEntriesByType('resource').filter(e=>/universo\.js|three|\/bake3?\//.test(e.name)).forEach(e=>L.push('  '+e.name.split('/').pop().padEnd(18)+String(r(e.startTime)).padStart(6)+' → '+String(r(e.responseEnd)).padStart(6)+'  '+(e.transferSize?r(e.transferSize/1024)+' KB':'—')));
 L.push('','creatures (waiting for it, building it)');let w=0,b=0;PERF.c.forEach(([n,a,c])=>{w+=a;b+=c;L.push('  '+n.padEnd(12)+String(r(a)).padStart(6)+String(r(c)).padStart(6)+' ms')});L.push('  total'.padEnd(14)+String(r(w)).padStart(6)+String(r(b)).padStart(6)+' ms');
 L.push('','world ready (no creatures yet) '+r(T.world||0)+' ms');L.push('all shaders at the end  '+r(T.pre||0)+' ms','arrival preparation     '+r(T.arr||0)+' ms','everything built at     '+r(T.built||0)+' ms','land starts rising at   '+r(T.rise||0)+' ms');
 const f=PERF.f.slice(1),avg=f.reduce((a,b)=>a+b,0)/Math.max(1,f.length);L.push('','first 6 s of the arrival  '+(avg?r(1000/avg):0)+' fps on average, worst frame '+r(Math.max(0,...f))+' ms, '+f.filter(x=>x>50).length+' frames over 50 ms');
 const txt=L.join('\n'),d=document.createElement('div');d.style.cssText='position:fixed;left:8px;right:8px;top:8px;max-height:80vh;overflow:auto;z-index:99;background:rgba(255,255,255,.96);border:1px solid #ddd;font:10px/1.35 ui-monospace,Menlo,monospace;color:#141414;padding:10px;white-space:pre;pointer-events:auto';
 const bt=document.createElement('button');bt.textContent='[copy]';bt.style.cssText='font:inherit;background:none;border:0;padding:0 10px 0 0;cursor:pointer;text-decoration:underline';bt.onclick=()=>{try{navigator.clipboard.writeText(txt);bt.textContent='[copied]'}catch(x){}};
 const bx=document.createElement('button');bx.textContent='[close]';bx.style.cssText=bt.style.cssText;bx.onclick=()=>d.remove();
 d.append(bt,bx,document.createElement('br'),document.createTextNode(txt));document.body.appendChild(d);console.log(txt)};
const ARRIVE=(t)=>{if(!ARR.on)return;PERFF();
 /* it starts only once everything is in and every shader is compiled — so nothing stops or stutters on the way */
 if(ARR.t0===null){WORLD.groundRise.value=0;ARR.g.visible=false;if(!(window.__eco&&window.__eco.ready))return;const _r=performance.now();ARR.g.visible=true;WAITOFF();size();WORLD.landRise.value=-9;WORLD.wetTint.value=0;ARR.water.forEach(w=>w[2].visible=false);ARR.rest.forEach(r=>{if(r.d===null)r.d=WORLD.riseAt(r.x,r.z);r.o.visible=false});
  ARR.q.forEach(a=>{if(!a.parts)PREP(a);a.g.visible=true});ARR.hid.forEach(h=>h.o.visible=true);
  const HIDN=[];ARR.q.forEach(a=>a.g.traverse(o=>{if(!o.visible){o.visible=true;HIDN.push(o)}}));   /* (and everything a creature keeps hidden for later — its parts, a card's face, a balloon's bits — so nothing is left to build when it first shows) */
  try{R.compile(scene,cam)}catch(e){}
  /* the see-through version of every material that fades in (as each creature arrives, and later when a sheet sets one aside)
     is built now too: switching a material to transparent asks for a new shader, and the hedgehogs have many */
  {const fl=[];ARR.q.forEach(a=>(a.fm||[]).forEach(f=>{if(!f[0].transparent&&!fl.includes(f[0]))fl.push(f[0])}));fl.forEach(m=>{m.transparent=true;m.needsUpdate=true});try{R.compile(scene,cam)}catch(e){}fl.forEach(m=>{m.transparent=false;m.needsUpdate=true})}
  /* and one unseen frame, drawn into a tiny target, with EVERYTHING in it: the land's furniture and the water too (they come up with the land),
     and nothing left out for being off camera — so every shape is already on the graphics card and every shader (shadows included) already built
     when the land rises; otherwise what was off camera was sent and built only as it came into view, a small jolt each time (the hedgehogs most) */
  {const SH=[],FC=[];const show=o=>{if(o&&!o.visible){o.visible=true;SH.push(o)}};
   ARR.rest.forEach(r=>show(r.o));ARR.water.forEach(w=>show(w[2]));
   const CS=[],TR=[];scene.traverse(o=>{if(o.isMesh&&!o.castShadow){o.castShadow=true;CS.push(o)}const m=o.material;if(m&&!Array.isArray(m)&&m.colorWrite===false&&!m.transparent&&!TR.includes(m)){m.transparent=true;m.needsUpdate=true;TR.push(m)}});   /* (and every shadow a creature casts later — while flying it casts none, its parts only once drawn) */
   const unc=o=>{if(o.frustumCulled){o.frustumCulled=false;FC.push(o)}};ARR.q.forEach(a=>a.g.traverse(unc));ARR.rest.forEach(r=>r.o.traverse(unc));ARR.water.forEach(w=>w[2]&&w[2].traverse(unc));scene.traverse(o=>{if(o.isMesh||o.isPoints||o.isLine)unc(o)});
   try{R.compile(scene,cam)}catch(e){}TR.forEach(m=>{m.transparent=false;m.needsUpdate=true});   /* (the depth-only twins, as they are when their creature fades in, then as they are the rest of the time) */
   try{R.compile(scene,cam)}catch(e){}
   try{const rt=new THREE.WebGLRenderTarget(16,16),was=R.getRenderTarget();R.shadowMap.needsUpdate=true;R.setRenderTarget(rt);R.render(scene,cam);R.setRenderTarget(was);rt.dispose();R.shadowMap.needsUpdate=true}catch(e){}
   FC.forEach(o=>o.frustumCulled=true);SH.forEach(o=>o.visible=false);CS.forEach(o=>o.castShadow=false)}
  HIDN.forEach(o=>o.visible=false);
  ARR.q.forEach(a=>a.g.visible=false);ARR.hid.forEach(h=>h.o.visible=false);ARR.t0=Infinity;if(PERF)PERF.t.arr=performance.now()-_r;return}   /* (all of this can take a while on a phone: the land waits for the loader to have finished and faded, and only then comes up — so it is seen rising) */
 if(ARR.t0===Infinity){if(ARR.go){ARR.t0=t+.12;if(PERF)PERF.t.rise=performance.now()}else{WORLD.landRise.value=-9;return}}
 if(t<ARR.t0){WORLD.landRise.value=-9;return}
 if(!document.body.classList.contains('ui-in')){document.body.classList.add('ui-in');}   /* the page's words come in, one after another, as the land starts to rise */
 const tr=t-ARR.t0;WORLD.landRise.value=tr;WORLD.groundRise.value=1;
 ARR.rest.forEach(r=>{const f0=Math.min(1,Math.max(0,(tr-r.d)/.95));r.o.visible=f0>0;if(!(f0>0))return;const f=1-Math.pow(1-f0,3);r.o.position.y=r.y0*f;
  if(r.flat){const k=Math.max(.001,eob(Math.min(1,f0*1.6)));r.o.scale.set(r.sc.x*k,r.sc.y,r.sc.z*k)}else r.o.scale.set(r.sc.x,r.sc.y*Math.max(.001,f),r.sc.z)});   /* (flat things — the pads, the lake's sheets — open out where they lie) */   /* part by part: the high terrace, the small one, the meadow, the sea */   /* the land fades out of the page as it rises (no shadows on a flat sheet) */
 /* the water fills one sheet after another; then the falls, the foam and the pads come in softly */
 ARR.water.forEach(([u,v,o],n)=>{const w=Math.min(1,Math.max(0,(t-ARR.t0-ARR.rise-n*.18)/ARR.fill));u.value=v*w*w*(3-2*w);o.visible=w>0});   /* (unseen until it starts to fill: even empty, its shore line showed) */
 WORLD.wetTint.value=Math.min(1,Math.max(0,(t-ARR.t0-ARR.rise)/ARR.fill));
 const wf=t-ARR.t0-ARR.rise-ARR.water.length*.18-ARR.fill*.6;
 ARR.hid.forEach((h,n)=>{const f=Math.min(1,Math.max(0,(wf-n*.03)/.7));h.o.visible=f>0;if(h.u)h.u.value=f*f*(3-2*f);else if(h.sc)h.o.scale.copy(h.sc).multiplyScalar(Math.max(.001,eob(f)))});
 const ready=ARR.t0+ARR.rise+ARR.fill*.5;let all=true;
 ARR.q.forEach(a=>{if(a.done)return;all=false;if(a.ts===undefined){if(t<ready)return;a.ts=Math.max(t,ARR.last+.16);ARR.last=a.ts;if(!a.parts)PREP(a)}
  const u=t-a.ts,c=a.c,s=c.baseS,g=a.g;if(u<0){g.visible=false;return}g.visible=true;let y=0,x=0,sq=0;
  FADE(a,Math.min(1,u/.22));
  if(a.kind==='drop'||a.kind==='splash'){const f=Math.min(1,u/.46);y=a.h*(1-f*f);if(f>=1){const v=Math.min(1,(u-.46)/.38);sq=Math.sin(Math.PI*v)*(1-v)*.16}
   if(a.kind==='splash'){if(f>=1){const v=u-.46,A=c.name==='ajolote'?.16:.07;y-=A*Math.sin(v*7)*Math.exp(-v*3.2)}   /* it bobs after going in (the axolotl more) */
    if(!a.hit&&a.lv!==null&&a.y0+y<=a.lv+.03){a.hit=1;const X=c.root.position.x,Z=c.root.position.z;WORLD.ripple(X,Z,.06,.9,2.6,.32);WORLD.ripple(X,Z,.04,.55,2,.28);setTimeout(()=>WORLD.ripple(X,Z,.03,.4,1.6,.22),180)}}}   /* a splash: rings out from where it went in */   /* a splash where it goes in */
  else if(a.kind==='fly'){const f=Math.min(1,u/1.1),e=1-Math.pow(1-f,3);x=.12*Math.sin(f*Math.PI*2)*(1-e);y=1.3*(1-e)}
  const kx=1+sq*.5,ky=1-sq,r=c.root.position,pv=a.pv;
  g.position.set(x+(pv.x-r.x)*(1-kx),y+(pv.y-r.y)*(1-ky),(pv.z-r.z)*(1-kx));c.root.scale.set(s*kx,s*ky,s*kx);
  const air=(a.kind==='drop'||a.kind==='splash')?u<.46:a.kind==='fly'?u<.9:false;if(air!==a.air){a.air=air;c.root.traverse(o=>{if(o.isMesh)o.castShadow=!air})}
  /* its parts, in turn */
  a.parts.forEach(p=>{const up=u-p.d;p.w.visible=up>0;if(up<=0)return;
   if(p.k==='drop'){const f=Math.min(1,up/.36);p.w.position.y=p.h*(1-f*f);if(f>=1&&p.splash&&!p.hit){p.hit=1;const W=p.w.getWorldPosition(new THREE.Vector3());WORLD.ripple(W.x,W.z,.03,.3,2.4,.09)}}
   else if(p.k==='grow'){const f=Math.min(1,up/.7);p.w.scale.set(1,Math.max(.001,eob(f)),1)}
   else if(p.k==='fade'&&p.clip){if(!p.clip.ok){p.o.updateWorldMatrix(true,true);const bb=new THREE.Box3().setFromObject(p.o);p.clip.y0=bb.min.y-.02;p.clip.y1=bb.max.y+.12;p.clip.ok=1}   /* (measured now, with the world fully risen: so it is drawn right to the tips) */const f=Math.min(1,up/1.1),e=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;p.clip.plane.constant=p.clip.y0+(p.clip.y1-p.clip.y0)*e;const cs=f>=1;if(p.cs!==cs){p.cs=cs;p.o.traverse(m=>{if(m.isMesh)m.castShadow=cs})}}   /* (its shadow once it is drawn) */
   else if(p.k==='draw'){p.U.value=up;const cs=up>=p.ge;if(p.cs!==cs){p.cs=cs;p.o.traverse(m=>{if(m.isMesh&&m.userData.arr===undefined)m.castShadow=cs})}}   /* the tree is drawn upwards, branch by branch (its shadow once it is whole) */
   else if(p.k==='pop'){const f=Math.min(1,up/.45);p.w.scale.setScalar(Math.max(.001,eob(f)))}
   else if(p.k==='leaves'){const L=p.L;for(let n=0;n<L.n;n++){const f=Math.min(1,Math.max(0,(up-L.del[n])/.32));L.sc.copy(L.s[n]).multiplyScalar(Math.max(.0001,eob(f)));L.M.compose(L.p[n],L.q[n],L.sc);p.o.setMatrixAt(n,L.M)}p.o.instanceMatrix.needsUpdate=true}});
  c.arrK=Math.min(1,u/.5);
  /* it comes in its full colour; once it is in its place it cools to paper (the colour runs back into its warm spots) */
  if(c.cold){const lt=a.landT;c.cold.value=a.kind==='tree'?1:u<lt?0:Math.min(1,(u-lt)/.9)}   /* (the tree and its leaves stay paper) */
  if(c.view.ext&&'quiet' in c.view.ext)c.view.ext.quiet=!a.parts.some(p=>p.k==='pop'&&u>p.d+.45);
  if(u>a.end){a.done=1;a.parts.forEach(p=>{if(p.clip)p.clip.plane.constant=1e4;if(p.U)p.U.value=1e4});if(c.cold)c.cold.value=1;c.arrDone=1;if(c.view.ext&&'quiet' in c.view.ext)c.view.ext.quiet=false;c.hbox=null;g.position.set(0,0,0);c.root.scale.setScalar(s);c.arrK=1;FADE(a,1);if(c.arrMats)c.arrMats.forEach(m=>m.uniforms.uGlow.value=0);
   a.parts.forEach(p=>{p.w.visible=true;p.w.position.set(p.w0.x,p.w0.y,p.w0.z);p.w.scale.set(1,1,1);if(p.k==='leaves'){p.L.done&&0;for(let n=0;n<p.L.n;n++){p.L.M.compose(p.L.p[n],p.L.q[n],p.L.s[n]);p.o.setMatrixAt(n,p.L.M)}p.o.instanceMatrix.needsUpdate=true}})}});
 if(all&&ARR.q.length&&window.__eco&&window.__eco.ready&&!document.body.classList.contains('ui-in'))document.body.classList.add('ui-in');
 if(HINT.on&&HINT.t&&!HINT.done&&all&&ARR.q.length>=list.length&&window.__eco&&window.__eco.ready){HINT.done=true;setTimeout(()=>document.body.classList.remove('hint'),Math.max(1200,6500-(performance.now()-HINT.t)))}};   /* (every creature in place, and the hint has been read for a while: it goes) */   /* (every creature in its place: the hint goes) */   /* the names and the filters come last */
const names=(q.get('only')||'').split(',').filter(Boolean),list=(names.length?LAYOUT.filter(l=>names.includes(l.name)):LAYOUT).map(l=>l.name);
const live=[];TESTH.__live=live;
const SIGNS=[],SIGNQ=[],SIGNS_ON=false;   /* the museum signs: off for now (with many creatures they crowd the scene) */
/* where a sign may stand: never on a creature (nor on what it has round it: the cat's cards…), never in the falls or the
   lakes, never under the tree; the sea creatures' signs stand in the sea beside them */
const segDist=(px,pz,a,b)=>{const vx=b.x-a.x,vz=b.z-a.z,t=Math.max(0,Math.min(1,((px-a.x)*vx+(pz-a.z)*vz)/(vx*vx+vz*vz)));return Math.hypot(px-a.x-vx*t,pz-a.z-vz*t)};
const SIGN=(name,x,z,L)=>{const lk=LAND.lake;let best=null,wet=false,r0=Math.max(.22,(L.size||.3)*.6);
 const obs=live.filter(c=>c.name!=='carpintero'&&!c.L.lake).map(c=>({x:c.root.position.x,z:c.root.position.z,r:Math.max(.32,(c.L.size||.3)*1.05)})).concat(SIGNS.map(sg=>({x:sg.position.x,z:sg.position.z,r:['carpintero','abeja','colibries'].includes(name)?.34:.25})));
 const tree=live.find(c=>c.name==='carpintero');if(tree)obs.push({x:tree.root.position.x,z:tree.root.position.z,r:.45});
 if(tree&&['carpintero','abeja','colibries'].includes(name)){x=tree.root.position.x;z=tree.root.position.z;r0=.5}   /* the tree's three: in a ring round its foot */
 const lip=V(lk.x,0,lk.z+lk.rz),F=WORLD.foam;
 const free=(px,pz)=>obs.every(o=>Math.hypot(px-o.x,pz-o.z)>o.r)&&segDist(px,pz,lip,F)>.32&&Math.hypot((px-lk.x)/(lk.rx*1.35),(pz-lk.z)/(lk.rz*1.35))>1;
 const dry=(px,pz)=>WORLD.levelAt(px,pz)===null&&WORLD.pondR(px,pz)>1.12&&WORLD.seaS(px,pz)<-.12&&free(px,pz);
 if(L.bottom){for(const [ox,oz] of [[-.5,.05],[.45,.1],[0,.45],[-.3,-.35]]){const px=x+ox,pz=z+oz;if(WORLD.seaS(px,pz)>.15&&free(px,pz)){best={x:px,z:pz};wet=true;break}}}
 for(let r=r0;r<r0+2.4&&!best;r+=.1)for(let i=0;i<24;i++){const a=i/24*6.283,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;if(!dry(px,pz))continue;
  const score=pz-Math.abs(px-x)*.3+(px>x?.15:0);if(!best||score>best.s)best={x:px,z:pz,s:score}}
 if(!best)return;
 const cv=document.createElement('canvas');cv.width=512;cv.height=200;const g=cv.getContext('2d');g.fillStyle='#f3f2ee';g.fillRect(0,0,512,200);
 g.strokeStyle='#c9c7c0';g.lineWidth=4;g.strokeRect(14,14,484,172);g.fillStyle='#55534e';g.font='italic 52px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(LATIN[name]||'',256,92);
 g.font='22px Georgia,serif';g.fillStyle='#8d8b85';g.fillText((LAYOUT.find(l=>l.name===name)||{}).project||'',256,148);
 const tex=new THREE.CanvasTexture(cv);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=8;
 const paper=new THREE.MeshStandardMaterial({color:0xdedcd6,roughness:.9}),face=new THREE.MeshStandardMaterial({map:tex,roughness:.85});
 const s=new THREE.Group();const plate=new THREE.Mesh(new THREE.BoxGeometry(.13,.051,.006),[paper,paper,paper,paper,face,paper]);plate.position.y=.085;plate.rotation.x=-.45;
 const post=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,.085,8),paper);post.position.y=.042;s.add(plate,post);
 s.position.set(best.x,wet?WORLD.seaLevel-.025:WORLD.height(best.x,best.z),best.z);s.traverse(o=>{if(o.isMesh)o.castShadow=true});s.userData.name=name;scene.add(s);SIGNS.push(s)};
const LATIN=Object.fromEntries(PROJECTS.map(p=>[p.creature,p.latin]));
{const ul=document.querySelector('.proj');if(ul){const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
 ul.innerHTML=PROJECTS.map((p,i)=>`<li style="--i:${i}"${p.link?'':' class="soon"'} data-a="${esc(p.creature)}" data-cat="${esc(p.category)}"><b>${esc(p.title)}</b><span>${esc(p.role)}</span></li>`).join('')}}   /* the list, in PROJECTS' order */;TESTH.__cam=cam;TESTH.__W=WORLD;
/* every creature in its place on the stage, scaled to its size, turned a little away from facing us */
let treeEnd=null;
const place=c=>{const L=LAYOUT.find(l=>l.name===c.name),v=c.view,s=L.size/L.h;
 let x=L.x,z=L.z,y;
 if(L.hangFromTree&&treeEnd){x=treeEnd.x;z=treeEnd.z;y=treeEnd.y-1.54*s}                 /* the hive's stalk meets the branch */
 else if(L.lily){const p=WORLD.lily;x=p.pos.x-p.dir.x*.02;z=p.pos.z-p.dir.z*.02;y=p.pos.y-.115}      /* under its lily pad, peeking out towards us */
 else y=L.y!==undefined?L.y:L.lake?WORLD.lakeLevel:L.water?(WORLD.levelAt(x,z)??WORLD.pondLevel):WORLD.height(x,z)+(L.bottom?.02+(L.float||0):0)+(L.lift||0);
 c.root.scale.setScalar(s);c.root.position.set(x,y,z);
 if(LT){c.root.traverse(o=>{if(o.isMesh)o.castShadow=true});
  c.shc=WORLD.shadowCaster(L.glow||0xffffff,Math.max(.12,L.size*.5));                         /* its shadow, faintly in its colour */
  /* a museum sign: a small plaque on a stake, on dry ground beside it, turned to us. an extra, not text on the screen:
     it is read up close (when the camera goes to the creature) */
  SIGNQ.push([c.name,x,z,L])}
 c.root.rotation.y=L.lily?WORLD.lily.turn:L.rot!==undefined?L.rot*Math.PI/180:-(v.yaw??.6)+(L.face||0)*Math.PI/180;c.L=L;
 if(ARR.on){const g=new THREE.Group();g.visible=false;scene.add(g);g.add(c.root);c.baseS=s;c.arrK=0;c.arrMats=[];c.root.traverse(o=>[].concat(o.material||[]).forEach(m=>{if(m.uniforms&&m.uniforms.uGlow)c.arrMats.push(m)}));
  const bb=new THREE.Box3().setFromObject(c.root),pv=new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.min.y,(bb.min.z+bb.max.z)/2);
  const kind=KIND(c.name),lv=WORLD.levelAt(c.root.position.x,c.root.position.z);
  ARR.q.push({c,g,pv,kind,lv,y0:c.root.position.y,h:kind==='splash'&&lv!==null?Math.max(.55,lv-c.root.position.y+.6):.55+L.size*.5,parts:null})}else scene.add(c.root);
 if(L.name==='carpintero')treeEnd=WORLD.tree(c.root);
 if(L.glow){const tree=L.name==='carpintero';const lv=WORLD.levelAt(x,z),under=lv!==null&&y<lv-.02;const o=L.lily?WORLD.lily.dir.clone().multiplyScalar(.16):V();
  const flying=!tree&&L.y!==undefined&&!under&&y-WORLD.height(x,z)>.25;                      /* a flier's light stays with it, small and soft: no patch far below it */
  c.light=WORLD.light(x+o.x,tree?y+1.2:under?Math.max(y+L.size*.55,lv+.22):flying?y+L.size*.2:y+L.size*.55,z+o.z+(tree?.35:0),L.glow,tree?1.8:flying?.95:Math.max(under?1.6:1.2,L.size*2.6),under?4.5:flying?1.1:1.6);
  c.baseI=c.light.intensity;c.breath=[.45+((c.name.length*37)%11)/20,(c.name.length*1.7)%6.28];if(under&&lv===WORLD.seaLevel)c.seaLight=true;
  /* its light on the water: the swan on the pond, the axolotl at the edge of its pad */
  if(L.water)c.refl=WORLD.addReflector(x,z,L.glow,.32,L.size*.32);if(L.lily)WORLD.addReflector(x+o.x*.8,z+o.z*.8,L.glow,.22,.05)}
 /* heat spots are placed in world space but sized in the creature's own units: scale their size with the creature */
 c.root.traverse(o=>{const ms=o.material?[].concat(o.material):[];for(const m of ms){if(!m.isShaderMaterial||!m.fragmentShader.includes('uS[i].w*uS[i].w'))continue;
  if(LT&&m.fragmentShader.includes('mix(1.,.66,fr)*uA')){m.fragmentShader=m.fragmentShader.replace('mix(1.,.66,fr)*uA','uA').replace('col+=mix(uC1,uC2,.5)*fr*.18;','col+=mix(uC1,uC2,.5)*fr*.06;').replace('gl_FragColor=vec4(col,','col=mix(vec3(dot(col,vec3(.299,.587,.114))),col,1.05)*1.045;gl_FragColor=vec4(col,')}   /* (and a touch brighter, more vivid: they glowed before) */   /* light mode: solid, no glowing rim */
  m.uniforms.uSc={value:s};if(!m.fragmentShader.includes('uniform float uSc;'))m.fragmentShader='uniform float uSc;\n'+m.fragmentShader.replace(/uS\[i\]\.w\*uS\[i\]\.w/g,'uS[i].w*uS[i].w*uSc*uSc');m.needsUpdate=true}});
 /* light mode: at rest the creature is paper with only its warm spots in colour (see PAPER_T); it warms up to its full
    colour when we come to it. the props it carries (cards, balloon, lilies, wings…) go with it */
 if(LT){c.cold={value:1};c.off={value:0};if(c.view.ext&&'glowK' in c.view.ext)c.view.ext.glowK=0;if(c.view.ext&&'flash' in c.view.ext)c.view.ext.flash=.12;c.root.traverse(o=>{for(const m of [].concat(o.material||[])){if(m.userData.cold)continue;m.userData.cold=c.cold;
  if(m.isShaderMaterial){if(m.fragmentShader.includes('gl_FragColor=vec4(col,')){m.uniforms.uCold=c.cold;m.uniforms.uOff=c.off;m.uniforms.uHB={value:c.name!=='caballitos'&&SMALL.includes(c.name)?.42:1};m.uniforms.uHK={value:c.name==='caballitos'?.68:1};   /* (uHK: the seahorses are so small that their warmth covers them whole: at rest it is turned down) */m.fragmentShader='uniform float uCold;uniform float uOff;uniform float uHB;uniform float uHK;\n'+m.fragmentShader.replace('gl_FragColor=vec4(col,',(m.fragmentShader.includes('varying vec3 vO')?PAPER_T:PAPER_T.replace(/vO/g,'(vW*3.)'))+'gl_FragColor=vec4(col,');m.needsUpdate=true}}
  else{const prev=m.onBeforeCompile.bind(m);m.onBeforeCompile=(sh,r)=>{prev(sh,r);sh.uniforms.uCold=c.cold;sh.fragmentShader='uniform float uCold;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n{vec3 col=gl_FragColor.rgb;'+PAPER_S+'gl_FragColor.rgb=col;}')};m.needsUpdate=true}}})}};
/* paper with heat: at rest the body is the world's own paper (shaded softly), and only its warm spots show, in their heat
   colours — a thermal camera on a white maquette. when it warms up, the colour spreads out from those spots over it all.
   props keep their darks (eyes, veins, borders) and turn to paper too */
const FILT={f:'all',cat:Object.fromEntries(PROJECTS.map(p=>[p.creature,p.category]))};   /* the active filter, and each creature's category */
const PAPER_T=`{float nz=sin(vO.x*7.3+vO.y*2.1)*sin(vO.y*6.1-vO.z*3.7+1.3)*sin(vO.z*5.9+vO.x*1.7+2.1);float hk=h*uHK;
 float F=hk*1.5+nz*.2,thr=uCold*1.32-.36+uOff*1.6,pe=1.-smoothstep(thr-.035,thr+.035,F);
 float sil=1.-smoothstep(.04,.34,ndv);                                                            /* a soft pencil line round its outline: white never melts into white */
 vec3 pap=mix(vec3(.79,.785,.77),vec3(.985,.98,.965),smoothstep(.12,1.,b))*(1.-.2*sil),rest=mix(pap,col,smoothstep(.1*uHB,.52*uHB,hk)*(1.-uOff));
 float edge=exp(-pow((F-thr)/.05,2.))*smoothstep(0.,.12,uCold)*smoothstep(1.,.9,uCold);
 col=mix(mix(col,rest,pe),hot(.92),edge*.75);}`;   /* warming up: the colour runs out from its warm spots over the body, a bright thermal front on its leading edge */   /* warming up: the colour runs out from its warm spots over the body, a bright thermal front on its leading edge */
const SMALL=['ranas','caballitos','colibries','abeja','libelula','ajolote','mariposas','carpintero'];   /* the small ones keep more of their warmth at rest, so they never vanish */
const PAPER_S=`{float l_=dot(col,vec3(.299,.587,.114)),k_=smoothstep(.07,.22,l_)*smoothstep(.05,.16,max(col.r,max(col.g,col.b))-min(col.r,min(col.g,col.b)));col=mix(col,mix(col,vec3(.8+.18*smoothstep(.1,.9,l_))*vec3(1.,.995,.98),k_),uCold);}`;
/* grow the creatures one by one, so the page shows progress instead of freezing */
let i=0;const t0=performance.now();if(PERF)PERF.t.world=t0;if(LT&&WORLD.prelight)WORLD.prelight(LAYOUT.filter(l=>l.glow&&list.includes(l.name)).length);
/* once every creature is in (and every light), all their shaders are built in one go, while the page still says it is loading:
   no creature then stalls the screen the moment it first appears */
const PRECOMPILE=()=>{try{const hid=ARR.q.filter(a=>!a.g.visible);hid.forEach(a=>a.g.visible=true);R.compile(scene,cam);hid.forEach(a=>a.g.visible=false)}catch(e){console.warn('ECO precompile',e.message)}};
const next=()=>{if(i>=list.length){if(LT&&SIGNS_ON)SIGNQ.forEach(q=>SIGN(...q));{const _p=performance.now();PRECOMPILE();if(PERF){PERF.t.pre=performance.now()-_p;PERF.t.built=performance.now()}}const total=performance.now()-t0;log.push(['total',total]);window.__eco={log,ready:true};(LT?(ARR.on?0:(WAITOFF(),document.body.classList.add('ui-in'))):wait.remove());console.log('ECO ready',JSON.stringify(log));return}
 if(!LT)wait.textContent=`growing ${list[i]} · ${i+1}/${list.length}`;
 requestAnimationFrame(()=>setTimeout(async()=>{const _a=performance.now();const c=await get(list[i]);const _b=performance.now();log.push([list[i],Math.round(c.ms),c.baked?'baked':'built']);place(c);live.push(c);if(window.__LOAD)window.__LOAD.build=(i+1)/list.length;
  if(LT&&ARR.on){const a=ARR.q.find(q=>q.c===c);if(a){a.g.visible=true;try{R.compile(scene,cam);if(R.initTexture)c.root.traverse(o=>[].concat(o.material||[]).forEach(m=>{for(const k of ['map','alphaMap','matcap','normalMap','emissiveMap'])if(m[k]&&m[k].isTexture)R.initTexture(m[k])}))}catch(e){}a.g.visible=false}}if(PERF)PERF.c.push([list[i],_b-_a,performance.now()-_b]);   /* (and its pictures sent to the graphics card) */   /* (its shaders built now, one creature at a time, while it is still hidden) */
  i++;next()},0))};
next();

/* ---- bloom: a soft glow around what is bright (the creatures), so they seem to give off light. desktop only (a phone
   keeps the plain render: lighter, and its dense screen needs no help). the scene goes into a multisampled target (no
   jagged edges), its bright parts are blurred at ½, ¼ and ⅛ size and added back. it costs no download at all ---- */
const BLOOM=(()=>{if(LT||q.has('nobloom')||matchMedia('(pointer:coarse)').matches||!R.capabilities.isWebGL2)return null;
 const HF={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
 const main=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4,encoding:THREE.sRGBEncoding,stencilBuffer:true});   /* stencil → a 24-bit depth buffer (the default 16 bits let tucked-in feet and eyes in their sockets show through) */main.isXRRenderTarget=true;   /* drawn exactly as on screen (same colours), then the glow is added */
 const lv=[2,4,8].map(()=>[new THREE.WebGLRenderTarget(4,4,HF),new THREE.WebGLRenderTarget(4,4,HF)]);
 const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),oc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qs=new THREE.Scene();qs.add(quad);
 const vs=`varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`;
 const mk=(fs,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,toneMapped:false,depthTest:false,depthWrite:false});
 const bright=mk(`uniform sampler2D t;varying vec2 vU;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.55,1.,l),1.);}`,{t:{value:null}});
 const blur=mk(`uniform sampler2D t;uniform vec2 d;varying vec2 vU;void main(){vec3 c=texture2D(t,vU).rgb*.227;
  c+=(texture2D(t,vU+d*1.385).rgb+texture2D(t,vU-d*1.385).rgb)*.316;c+=(texture2D(t,vU+d*3.231).rgb+texture2D(t,vU-d*3.231).rgb)*.07;gl_FragColor=vec4(c,1.);}`,{t:{value:null},d:{value:new THREE.Vector2()}});
 const comp=mk(`uniform sampler2D s,b0,b1,b2;uniform float k;varying vec2 vU;void main(){vec3 c=texture2D(s,vU).rgb+k*(texture2D(b0,vU).rgb*.5+texture2D(b1,vU).rgb*.35+texture2D(b2,vU).rgb*.3);
  gl_FragColor=vec4(c,1.);
 }`,{s:{value:main.texture},b0:{value:lv[0][0].texture},b1:{value:lv[1][0].texture},b2:{value:lv[2][0].texture},k:{value:.2}});
 let w=0,h=0;const pass=(m,rt)=>{quad.material=m;R.setRenderTarget(rt);R.render(qs,oc)};
 return (sc,c)=>{const sz=R.getDrawingBufferSize(V2);if(sz.x!==w||sz.y!==h){w=sz.x;h=sz.y;main.setSize(w,h);lv.forEach(([a,b2],i)=>{const f=[2,4,8][i];a.setSize(Math.ceil(w/f),Math.ceil(h/f));b2.setSize(Math.ceil(w/f),Math.ceil(h/f))})}
  R.setRenderTarget(main);R.render(sc,c);
  let src=main.texture;lv.forEach(([a,b2],i)=>{if(i===0){bright.uniforms.t.value=src;pass(bright,a)}else{blur.uniforms.t.value=lv[i-1][0].texture;blur.uniforms.d.value.set(0,0);pass(blur,a)}
   blur.uniforms.t.value=a.texture;blur.uniforms.d.value.set(1/a.width,0);pass(blur,b2);blur.uniforms.t.value=b2.texture;blur.uniforms.d.value.set(0,1/a.height);pass(blur,a)});
  pass(comp,null)}})();
const V2=new THREE.Vector2();
/* ---- the director: what the creatures do together, in the universe ----
   · the swan glides slowly round the pond on a smooth loop (clear of the falls and of the axolotl's pad), easing to a stop
     now and then; only when it is still does it make its gestures. it leans a touch into its turns, its head leads the turn,
     and it leaves a faint wake of rings
   · the axolotl, peeking from under its pad, turns its head to watch the swan now and then
   · bubbles the seahorses let out rise to the surface */
const live_=n=>live.find(c=>c.name===n);
const SW={s:0,v:0,h:null,stopUntil:0,nextStop:18,lastRing:0,lastT:0,path:null,len:1};
const AX={on:false,next:6};TESTH.__SW=SW;   /* for the probes */
const DIRECT=t=>{const dt=Math.min(.05,Math.max(0,t-SW.lastT));SW.lastT=t;
 const sw=live_('cisne'),ax=live_('ajolote');
 if(sw&&sw.view.ext){
  if(!SW.path){const P=LAND.pond,F=WORLD.foam,li=WORLD.lily.pos;
   const axo=live_('ajolote');
   let pts=[[1.95,-.2],[2.15,-.42],[2.05,-.68],[1.8,-.8],[1.55,-.72],[1.42,-.5],[1.5,-.28],[1.7,-.15]].map(([x,z])=>{const p=V(x+P.x-1.35,P.level,z);   /* the right half of the pond: the axolotl has the left */
    for(const [o,r] of [[F,.52],[li,.36],...(axo?[[axo.root.position,.55]]:[])]){const d=V(p.x-o.x,0,p.z-o.z),l=d.length();if(l<r)p.addScaledVector(d.normalize(),r-l)}return p});
   SW.path=new THREE.CatmullRomCurve3(pts,true,'centripetal');SW.len=SW.path.getLength();
   const p0=sw.root.position;let best=0,bd=9;for(let i=0;i<200;i++){const q=SW.path.getPointAt(i/200);const d=q.distanceTo(p0);if(d<bd){bd=d;best=i/200}}SW.s=best}
  const E=sw.view.ext,still=t<SW.stopUntil;
  if(!still&&t>SW.nextStop){SW.stopUntil=t+9+Math.random()*5;SW.nextStop=SW.stopUntil+22+Math.random()*14}
  const want=((t<SW.stopUntil||E.busy())?0:.045)*(FOC.c===sw?0:1-.8*Math.min(1,sw.hov||0));   /* (it slows right down while we look at it) */                                    /* metres a second: a slow glide */
  SW.v+=(want-SW.v)*(1-Math.exp(-dt*.7));SW.s=(SW.s+SW.v*dt/SW.len)%1;
  E.allow=SW.v<.006;
  const p=SW.path.getPointAt(SW.s),tg=SW.path.getTangentAt(SW.s),hh=Math.atan2(tg.x,tg.z);
  if(SW.h===null)SW.h=hh;let dh=hh-SW.h;dh=Math.atan2(Math.sin(dh),Math.cos(dh));const turn=dh*(1-Math.exp(-dt*1.6));SW.h+=turn;
  const rate=dt>0?turn/dt:0,mv=Math.min(1,SW.v/.045);
  E.bank+=((-.5*rate*mv)-E.bank)*(1-Math.exp(-dt*2));E.bank=Math.max(-.05,Math.min(.05,E.bank));
  E.steer+=((-.9*rate*mv)-E.steer)*(1-Math.exp(-dt*2));E.steer=Math.max(-.25,Math.min(.25,E.steer));
  if(FOC.c===sw){const w=Math.atan2(cam.position.x-p.x,cam.position.z-p.z);let d=w-(SW.fh??SW.h);d=Math.atan2(Math.sin(d),Math.cos(d));SW.fh=(SW.fh??SW.h)+d*(1-Math.exp(-dt*1.25))}else if(SW.fh!==undefined){let d=SW.fh-SW.h;d=Math.atan2(Math.sin(d),Math.cos(d));SW.fh=Math.abs(d)<.01?undefined:SW.h+d*Math.exp(-dt*.9)}   /* (on show it turns slowly round to face us, and back) */
  sw.root.position.set(p.x,sw.root.position.y,p.z);sw.root.rotation.y=SW.fh??SW.h;
  if(sw.light)sw.light.position.set(p.x,sw.light.position.y,p.z);WORLD.moveReflector(sw.refl,p.x,p.z);
  if(SW.v>.012&&t-SW.lastRing>1.5){SW.lastRing=t;WORLD.ripple(p.x-Math.sin(SW.h)*.16,p.z-Math.cos(SW.h)*.16,.06,.34,4.5,.06)}
  /* the axolotl: hides while the swan is near */
  if(ax&&ax.view.ext){const d=Math.hypot(p.x-ax.root.position.x,p.z-ax.root.position.z);
   /* the axolotl watches the swan now and then: a few seconds at a time, more often when it comes close */
   if(t>AX.next){AX.on=!AX.on;AX.next=t+(AX.on?3+Math.random()*3:(d<.9?5:10)+Math.random()*8)}
   ax.view.ext.target=AX.on?V(p.x,WORLD.pondLevel+.2,p.z):null}}
 /* things let go: bubbles (seahorses), wood chips (woodpecker), feathers (goose) */
 for(const c of live){const em=c.view.ext&&c.view.ext.emit;if(em&&em.length){const kind=c.name==='carpintero'?'chip':c.name==='oca'?'feather':'bubble';
  em.forEach(p=>kind==='bubble'?WORLD.bubble(p):WORLD.flake(p,kind));em.length=0}}
 TERRACE(t,dt);TURTLE(t,dt);DRAGONFLY(t,dt)};

/* ---- the terrace and the tree: the woodpecker's hammering upsets the wasps (some bursts, not all); the hummingbirds fly loose
   but never into the crown, the trunk, the hive or the woodpecker; the cat follows the turtle's balloon with its eyes ---- */
const TR={burst:false,angry:false,setup:false,crown:null,catOn:false,catNext:3};
const TERRACE=(t,dt)=>{const wp=live_('carpintero'),ab=live_('abeja'),co=live_('colibries'),ga=live_('gato'),to=live_('tortuga');
 if(wp&&ab&&ab.view.ext){const pk=wp.view.ext&&wp.view.ext.pecking;if(pk&&!TR.burst){TR.burst=true;TR.angry=Math.random()<.55}if(!pk)TR.burst=false;
  ab.view.ext.agit=pk&&TR.angry?1:0}
 if(co&&co.view.ext&&!co.view.ext.ok&&wp){const cb=WORLD.crownBox();if(cb){cb.expandByScalar(.12);
   const trunk=wp.root.position.clone(),hive=ab?new THREE.Box3().setFromObject(ab.root).expandByScalar(.1):null;
   const ray=new THREE.Ray(),hit=V(),cbo=cb.clone().expandByScalar(-.05);
   co.view.ext.ok=p=>{if(cb.containsPoint(p)||Math.hypot(p.x-trunk.x,p.z-trunk.z)<.35||(hive&&hive.containsPoint(p))||p.y<WORLD.height(p.x,p.z)+.5)return false;
    ray.set(cam.position,p.clone().sub(cam.position).normalize());if(ray.intersectBox(cbo,hit)&&hit.distanceTo(cam.position)<p.distanceTo(cam.position))return false;   /* the crown would hide it */
    return true}}}
 if(ga&&ga.view.ext&&to&&to.view.ext){const bp=to.view.ext.balloon.getWorldPosition(V()),d=bp.distanceTo(ga.root.position.clone().add(V(0,.3,0)));
  if(t>TR.catNext){TR.catOn=!TR.catOn;TR.catNext=t+(TR.catOn?4+Math.random()*5:6+Math.random()*8)}   /* it watches in spells, not all the time */
  ga.view.ext.target=(TR.catOn||d<1.6)&&d<3.4?bp:null;ga.view.ext.near+=((1-THREE.MathUtils.smoothstep(d,.9,2.2))-ga.view.ext.near)*(1-Math.exp(-dt*2))}};

/* ---- the turtle drifts up and down the narrow path between the terraces under its balloon, slowly, rising and sinking ---- */
const TT={base:null};
const TURTLE=(t,dt)=>{const to=live_('tortuga');if(!to)return;if(!TT.base)TT.base={lift:to.L.lift||0,y0:to.root.position.y-WORLD.height(to.root.position.x,to.root.position.z)};
 TT.tt=(TT.tt??t)+dt*(FOC.c===to?Math.max(0,1-FOC.u*1.2):1);const tq=TT.tt;   /* (its own clock: it stops on the path while it is on show) */
 const pa=LAND.path,u=.5-.5*Math.cos(tq*2*Math.PI/96),z=pa.z0+.65+u*(pa.z1-pa.z0-1.05),x=pa.x+.15*Math.sin(z*1.6);
 const y=WORLD.height(x,z)+TT.base.y0+.16*Math.sin(tq*2*Math.PI/37)+.06*Math.sin(t*.9);
 to.root.position.set(x,y,z);if(to.light)to.light.position.set(x,to.light.position.y-to.light.position.y+y+(to.L.size*.55),z)};

/* ---- the dragonfly: hovers, then darts somewhere else in the clearing, banking into its turns. every flight is checked first,
   so it never goes through a creature, the tree or the ground; the turtle (which moves too) it only passes well below, or far
   from. if the turtle drifts close anyway, it darts away ---- */
const DF={p:null,mode:'hover',until:2,from:V(),to:V(),dur:1,t0:0,head:0,roll:0,cands:null,obs:null};
const DRAGONFLY=(t,dt)=>{const df=live_('libelula');if(!df)return;const s=df.root.scale.x,LIFT=1.6*s;
 {const G=df.view.ext&&df.view.ext.game;if(G&&G.active){const r=df.root.rotation;r.x+=(0-r.x)*Math.min(1,dt*4);r.z+=(0-r.z)*Math.min(1,dt*4);DF.mode='hover';DF.until=t+2;return}}   /* (in goal: it stays where it is, level) */
 if(!DF.p){DF.p=df.root.position.clone().add(V(0,LIFT,0));df.root.rotation.order='YXZ';DF.head=df.root.rotation.y}
 if(!DF.obs&&window.__eco&&window.__eco.ready){                                 /* still things: a sphere round each creature, the trunk, the crown */
  DF.obs=[];for(const c of live){if(['libelula','tortuga','cisne','colibries','abeja','pulpo','caballitos','ajolote'].includes(c.name))continue;
   if(c.name==='carpintero'){const p=c.root.position;for(let y=0;y<2.6;y+=.3)DF.obs.push([V(p.x,p.y+y,p.z),.35])}
   else{const bb=new THREE.Box3().setFromObject(c.root),sp=bb.getBoundingSphere(new THREE.Sphere());DF.obs.push([sp.center,sp.radius+.22])}}
  const cb=WORLD.crownBox();if(cb){const sp=cb.getBoundingSphere(new THREE.Sphere());DF.obs.push([sp.center,sp.radius+.25])}
  const ab=live_('abeja');if(ab){const sp=new THREE.Box3().setFromObject(ab.root).getBoundingSphere(new THREE.Sphere());DF.obs.push([sp.center,sp.radius+.3])}
  const co=live_('colibries');if(co)DF.obs.push([co.root.position.clone().add(V(0,.4,0)),1.1]);
  DF.cands=[];const HM=V(-.55,0,.55);for(let i=0;i<900&&DF.cands.length<70;i++){const a=Math.random()*6.283,rr=Math.sqrt(Math.random())*.85,x=HM.x+Math.cos(a)*rr,z=HM.z+Math.sin(a)*rr*.8;   /* its own small patch of air, between the pond and the sea: easy for the camera to follow */
   if(WORLD.terraceUp(x,z)>.4)continue;
   const g=Math.max(WORLD.height(x,z),WORLD.levelAt(x,z)??-9),p=V(x,g+.38+Math.random()*.42,z);if(DF.obs.every(([c,r])=>c.distanceTo(p)>r))DF.cands.push(p)}}
 if(!DF.obs)return;
 /* the turtle and its balloon: a tall capsule; the swan: a sphere on the water */
 const to=live_('tortuga'),sw=live_('cisne');
 const tbox=to?new THREE.Box3().setFromObject(to.root):null,tb=tbox?tbox.getCenter(V()).setY(tbox.min.y):null,tt=tbox?tbox.max:null;   /* the turtle, its string and its balloon */
 const bad=q=>{if(DF.obs.some(([c,r])=>c.distanceTo(q)<r))return true;if(q.y<Math.max(WORLD.height(q.x,q.z),WORLD.levelAt(q.x,q.z)??-9)+.2)return true;
  if(tbox){const h=Math.hypot(q.x-tb.x,q.z-tb.z),r=Math.max(tbox.max.x-tbox.min.x,tbox.max.z-tbox.min.z)*.5+.55;if(h<r&&q.y>tb.y-.45)return true}   /* only well below it, or well away */
  if(sw&&q.distanceTo(sw.root.position.clone().add(V(0,.25,0)))<.5)return true;return false};
 const arc=(a,b2,u)=>{const e=u<=0?0:u>=1?1:u*u*u*(u*(u*6-15)+10);   /* smootherstep: no jolt at the start or at the stop */const q=a.clone().lerp(b2,e);q.y+=.08*Math.sin(Math.PI*u)*a.distanceTo(b2);return q};
 const plan=(away)=>{let best=null,bs=-1;for(let k=0;k<40;k++){const c=DF.cands[Math.floor(Math.random()*DF.cands.length)],d=c.distanceTo(DF.p);if(d<.3||d>1.3)continue;
   let ok=true;for(let i=1;i<=14;i++)if(bad(arc(DF.p,c,i/14))){ok=false;break}if(!ok)continue;
   const sc=away&&tb?Math.hypot(c.x-tb.x,c.z-tb.z):Math.random();if(sc>bs){bs=sc;best=c}if(!away)break}return best};
 const go=c=>{DF.mode='dart';DF.from.copy(DF.p);DF.to.copy(c);DF.t0=t;DF.dur=Math.max(1.3,Math.min(2.8,DF.from.distanceTo(c)/.42))};
 const dfPet=HV.over===df||(df.hov||0)>.15||FOC.c===df;   /* looked at: it stays where it is, in the air, and turns to us */
 if(DF.mode==='hover'){if(!DF.hb){DF.hb=DF.p.clone();DF.arr=t;DF.hv=0}if(dfPet)DF.until=Math.max(DF.until,t+1.2);
  if(!DF.next&&t>DF.arr+.5)DF.next=plan(false);                                   /* it chooses where to go next while it hovers, and turns to face it */
  const amp=THREE.MathUtils.smoothstep(t-DF.arr,0,.9)*(1-THREE.MathUtils.smoothstep(t,DF.until-.5,DF.until));   /* the hover's bob fades in on arrival and out before it leaves */
  DF.p.copy(DF.hb).add(V(.006*Math.sin(t*1.3)*amp,.012*Math.sin(t*2.1)*amp,.006*Math.cos(t*1.7)*amp));
  if(t>DF.until){if(DF.next){const n=DF.next,dd=n.clone().sub(DF.p),w=Math.atan2(dd.x,dd.z);let e=w-DF.head;e=Math.atan2(Math.sin(e),Math.cos(e));if(Math.abs(e)<.08&&Math.abs(DF.hv||0)<.15){DF.p.copy(DF.hb);go(n);DF.next=null}}else{DF.next=plan(false);if(!DF.next)DF.until=t+.5}}}
 else{const u=(t-DF.t0)/DF.dur;DF.p.copy(arc(DF.from,DF.to,Math.min(1,u)));
  if(u>=1){DF.mode='hover';DF.hb=DF.to.clone();DF.arr=t;DF.next=null;DF.until=t+3+Math.random()*3.5}}
 if(DF.mode==='hover'&&tb&&Math.hypot(DF.p.x-tb.x,DF.p.z-tb.z)<.85&&DF.p.y>tb.y-.4&&!DF.flee){const c=plan(true);if(c){DF.next=c;DF.flee=true;DF.until=Math.min(DF.until,t+.4)}}
 if(DF.mode==='dart')DF.flee=false;
 /* heading: along the dart; while hovering it turns towards where it will go next */
 const dir=DF.mode==='dart'?DF.to.clone().sub(DF.from):dfPet?cam.position.clone().sub(DF.p):DF.next?DF.next.clone().sub(DF.p):null;const want=dir?Math.atan2(dir.x,dir.z):DF.head;
 let dh=want-DF.head;dh=Math.atan2(Math.sin(dh),Math.cos(dh));const kS=DF.mode==='dart'?16:5;DF.hv=(DF.hv||0)+(kS*dh-2*Math.sqrt(kS)*(DF.hv||0))*dt;const turn=DF.hv*dt;DF.head+=turn;   /* a damped spring: turns ease in and out, never snap */
 DF.roll+=((-Math.max(-.5,Math.min(.5,(dt>0?turn/dt:0)*.12)))-DF.roll)*(1-Math.exp(-dt*4));
 const u=DF.mode==='dart'?Math.min(1,(t-DF.t0)/DF.dur):1,pitch=DF.mode==='dart'?.1*Math.sin(2*Math.PI*u):0;   /* nose down as it sets off, up as it brakes: smooth, no jump */
 df.root.position.copy(DF.p).sub(V(0,LIFT,0));df.root.rotation.set(pitch,DF.head,DF.roll+.04*Math.sin(t*1.3));
 if(df.light)df.light.position.set(DF.p.x,DF.p.y-.05,DF.p.z)};
TESTH.__DF=DF;
/* ---- the camera: still, slightly from above, framing the whole stage ---- */
const PITCH=32*Math.PI/180,FOV=30;let dist=12;const C0=V(0,0,-1);
/* frame the clearing: the camera backs off (at a fixed angle) until the whole lit ground, the tree's crown and the balloon fit */
const KEYPTS=FRAME.map(p=>V(...p));
const tcam=new THREE.PerspectiveCamera();
const fit=()=>{tcam.fov=FOV;tcam.aspect=cam.aspect;tcam.updateProjectionMatrix();
 const bb=new THREE.Box3().setFromPoints(KEYPTS);bb.getCenter(C0);
 for(let d=5;d<60;d+=.1){tcam.position.set(C0.x,C0.y+Math.sin(PITCH)*d,C0.z+Math.cos(PITCH)*d);tcam.lookAt(C0);tcam.updateMatrixWorld();
  let lo=9,hi=-9,ok=true;for(const p of KEYPTS){const q=p.clone().project(tcam);if(Math.abs(q.x)>(MOB?2.1:.94-SHIFT*.6))ok=false;lo=Math.min(lo,q.y);hi=Math.max(hi,q.y)}   /* (phone: the world about twice the screen's width — the rest is reached by dragging) */
  if(ok&&hi-lo<(MOB?1.5:LT?1.62:1.8)){dist=d;C0.y+=0;/* centre it vertically */const mid=(hi+lo)/2;
   if(LT&&MOB){const want=-.6+(hi-lo)/2;C0.y+=(mid-want)*Math.tan(FOV*Math.PI/360)*d*.9}   /* (phone: the world fills the height, a little low; the sides are reached by dragging) */
   else if(LT){const want=-.95+(hi-lo)/2;C0.y+=(mid-want)*Math.tan(FOV*Math.PI/360)*d*.9}   /* light mode: a little further, and the world sits low: the top of the page is free for text */
   else C0.y+=mid*Math.tan(FOV*Math.PI/360)*d*.9;break}}};
let SHIFT=0;   /* light mode, wide screens: the world slides right, the project list has the left */
let MOB=false,FRAMES=0;const PAN={x:0,tx:0,max:0,lo:0,hi:0,x0:0,x1:0,y:0,ty:0},ZM={k:1,tk:1};const PCY=v=>MOB?Math.max(-.35,Math.min(2.6,v)):0;   /* (phones: the world can also be moved up and down a little) */TESTH.__PAN=PAN;   /* ZM: the phone's own zoom (pinch), .5 closer … 1.35 further */
const PCL=v=>{if(!MOB)return 0;const hw=Math.tan(FOV*Math.PI/360)*dist*ZM.tk*cam.aspect,lo=Math.min(0,PAN.x0-C0.x+hw*.45),hi=Math.max(0,PAN.x1-C0.x-hw*.45);return Math.max(lo,Math.min(hi,v))};   /* phones: the shot is closer and can be dragged sideways (PAN, clamped to the world's width) */
/* how sharp the world is drawn: the screen's own density, but never more than about a 4K picture in all (a 5K display drawn
   at full density is twice the work for no visible gain); and if this computer cannot keep up, a little less (RES.k, below) */
const RES={k:1,acc:0,n:0,last:0,from:0,frozen:false,up:0};
const PRBASE=()=>Math.min(devicePixelRatio||1,innerWidth<=760?1.75:2.5,Math.sqrt(8.3e6/Math.max(1,innerWidth*innerHeight)));
const APPLYRES=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.max(.75,PRBASE()*RES.k));R.setSize(w,h,false)};
const size=()=>{PAN.cx=null;const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.max(.75,PRBASE()*RES.k));R.setSize(w,h,false);cam.aspect=w/h;cam.fov=FOV;MOB=LT&&w<=760;document.body.classList.toggle('mob',MOB);SHIFT=LT&&w>760?.14*Math.min(1,Math.pow(1600/w,2)):0;   /* (the world steps right to leave the list room; on very wide screens the list is a sliver, so the world comes back towards the centre) */cam.updateProjectionMatrix();fit();
 {let x0=9,x1=-9;KEYPTS.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x)});const hw=Math.tan(FOV*Math.PI/360)*dist*cam.aspect;live.forEach(c=>{x0=Math.min(x0,c.root.position.x);x1=Math.max(x1,c.root.position.x)});PAN.x0=x0;PAN.x1=x1;PAN.lo=MOB?Math.min(0,x0-C0.x+hw*.45):0;PAN.hi=MOB?Math.max(0,x1-C0.x-hw*.45):0;PAN.max=Math.max(-PAN.lo,PAN.hi);if(!MOB){ZM.k=ZM.tk=1}PAN.tx=PCL(PAN.tx)}   /* (from the leftmost creature to the rightmost, each can come near the middle) */
 if(SHIFT)cam.setViewOffset(w,h,-SHIFT/2*w,0,w,h);else cam.clearViewOffset();
 try{if(FOC.c&&FOC.dir>0){FOCPOSE(FOC.c);FOC.off=FOC.ct.clone().sub(FOC.c.root.position)}}catch(x){}};   /* (a sheet open while the window changes shape: the close shot is worked out again) */
addEventListener('resize',size);new ResizeObserver(size).observe(cv);size();
/* ---- hover: the creature warms up and reacts in its own way; a speech bubble opens over its head with a picture
   of its project (the cat first; the rest once its look and timing are settled) ---- */
/* each project: six pictures that take turns (coloured placeholders for now), and the role under them */
const PH=['#d9d4cb','#c7d0d6','#dccbc3','#cfd3c4','#d5cbd8','#e0d8c4'];
const HOVER=Object.fromEntries(PROJECTS.map((p,i)=>[p.creature,{alt:p.title,link:p.link,pics:[p.image||['#dcd8cf','#d3d8da','#dfd3cc','#d4d8cc','#dad2dc','#e2dccb'][i%6]]}]));   /* (the stills come from PROJECTS: '' → a neutral placeholder) */   /* every creature: a placeholder still for now (the cat has its own) */                                     /* (a placeholder for now; the real still: media/collectibol.webp) */   /* (bubbles parked: the ball below shows the projects) */                          /* one still for now (the deck still works with more) */          /* (under the pictures: the creature's latin name) */
let pickAt=()=>null;const MH={c:null,t:0},TCHR={on:false};TESTH.__MH=MH;TESTH.__pick=(x,y)=>pickAt(x,y);const BUB=document.getElementById('bub'),HV={b:null,bc:null,st:'closed',cand:null,candAt:0,built:null,over:null,src:null,my:null,lm:undefined,ray:new THREE.Raycaster(),m:new THREE.Vector2()};TESTH.__HV=HV;
if(BUB&&LT){
 const pick=pickAt=(x,y)=>{const r=cv.getBoundingClientRect();HV.m.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);HV.ray.setFromCamera(HV.m,cam);
  let best=null,bd=1e9;for(const c of live){if(!HOVER[c.name])continue;if(!c.hbox||performance.now()-(c.hboxT||0)>400){c.hbox=new THREE.Box3().setFromObject(c.root).expandByScalar(.03);c.hboxT=performance.now()}   /* (refreshed: some of them move) */
   const hit=HV.ray.ray.intersectBox(c.hbox,V());if(hit){const d=hit.distanceTo(cam.position);if(d<bd){bd=d;best=c}}}return best};
 /* on the creature: the bubble opens with its two buttons; leaving the creature, a short grace lets the pointer reach them */
 const CORR=(x,y)=>{if(HV.st!=='open'||!HV.b||!BUB.classList.contains('cv')||HV.ay===undefined)return false;const r=CARD.getBoundingClientRect();return x>r.left-12&&x<r.right+12&&y>r.top-8&&y<HV.ay-6};   /* (only the strip above it, up to its bubble: a neighbour beside it can always be reached directly) */   /* (the way up from the creature to its bubble) */
 cv.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||FOC.c||(TCH.on&&TCH.moved))return;let p=pick(e.clientX,e.clientY);
  if(MOB){if(p!==MH.c){MH.c=p;MH.t=performance.now()}return}   /* (phone width with a mouse: it has to rest on a creature a moment; see HOVTICK) */   /* (phone width with a mouse: it slides to the creature; the bubble stays) */if(p!==HV.b&&CORR(e.clientX,e.clientY)){p=null;if(HV.src==='cv'){HV.leaveAt=0;return}}
  if(p){HV.over=p;HV.src='cv';HV.leaveAt=0}else if(HV.src==='cv'&&!HV.leaveAt)HV.leaveAt=performance.now()+450});
 cv.addEventListener('pointerleave',()=>{MH.c=null;if(!MOB&&HV.src==='cv'&&!HV.leaveAt)HV.leaveAt=performance.now()+450});
 const CARD=BUB.querySelector('.card');
 CARD.addEventListener('pointerenter',()=>{if(HV.b&&BUB.classList.contains('cv')){HV.over=HV.b;HV.src='bub';HV.leaveAt=0}});
 CARD.addEventListener('pointerleave',()=>{if(HV.src==='bub'){HV.src='cv';HV.leaveAt=performance.now()+250}});
 BUB.querySelectorAll('.btns button').forEach((b,i)=>b.addEventListener('click',e=>{e.preventDefault();if(i===1&&HV.b)FOCUS.open(HV.b);if(i===0&&HV.b&&INFO[HV.b.name]&&window.__GO)window.__GO(INFO[HV.b.name].link)}));   /* view project: nothing yet; creature information: the camera goes to it */
 /* the project list: a name warms its creature up (and opens its picture, where it has one) */
 document.querySelectorAll('.proj li').forEach(li=>{li.addEventListener('click',()=>{const I=INFO[li.dataset.a];if(I&&window.__GO)window.__GO(I.link)});   /* (three ways into a project: its name in the list, view project in the bubble, its name in the sheet) */
  li.addEventListener('pointerenter',()=>{const c=live.find(c=>c.name===li.dataset.a);if(c){HV.over=c;HV.src='list'}});
  li.addEventListener('pointerleave',()=>{if(HV.src==='list'){HV.over=null}})});
 /* the filters ride the same wave, leftwards */
 const FL=[...document.querySelectorAll('.filt a')],fw=y=>FL.forEach(a=>{const r=a.getBoundingClientRect(),p=y===null?0:Math.exp(-Math.pow((y-(r.top+r.height/2))/16,2));a.style.transform=`translateX(${(-p*8).toFixed(2)}px)`});
 document.querySelector('.filt').addEventListener('pointermove',e=>fw(e.clientY));document.querySelector('.filt').addEventListener('pointerleave',()=>fw(null));
 const PL=document.querySelector('.proj');PL.addEventListener('pointermove',e=>{HV.my=e.clientY;HV.src='list'});PL.addEventListener('pointerleave',()=>{HV.my=null;HV.over=null;HV.src=null});
 /* the filters: all, commercial, creative */
 document.querySelectorAll('.filt a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.querySelectorAll('.filt a').forEach(b=>b.classList.toggle('on',b===a));
  const f=a.dataset.f,PJ=document.querySelector('.proj');FILT.f=f;{const t0=performance.now();let k=0;PROJECTS.forEach(p=>{if(f!=='all'&&p.category!==f)return;const c=live.find(c=>c.name===p.creature);if(c&&!c.hv)c.pulse={t0:t0+120+k*70,i:.45,d:1.6};k++})}   /* (one after another, in the list's order) */
  PJ.classList.add('swap');clearTimeout(PJ._t);
  PJ._t=setTimeout(()=>{let k=0;document.querySelectorAll('.proj li').forEach(li=>{const off=f!=='all'&&li.dataset.cat!==f;li.classList.toggle('off',off);if(!off)li.style.setProperty('--i',k++)});void PJ.offsetWidth;PJ.classList.remove('swap')},240)}));   /* the list fades, changes while unseen, and comes back one by one: nothing jumps */
 const TCH=TCHR;
 cv.addEventListener('wheel',e=>{if(!MOB||FOC.c)return;if(e.ctrlKey){e.preventDefault();ZOOMAT(e.clientX,e.clientY,ZM.tk*Math.exp(e.deltaY*.01));return}const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!d)return;e.preventDefault();if(HV.over){HV.over=null;HV.src=null}MH.c=null;const hw=Math.tan(FOV*Math.PI/360)*dist*cam.aspect;PAN.tx=PCL(PAN.tx+d*2*hw/cv.clientWidth*.6)},{passive:false});   /* (phone width, trackpad or wheel: it scrolls the world sideways too) */
 const DRAGP=e=>e.pointerType==='touch'||(MOB&&e.button===0);   /* (phone width: a finger, or the mouse held down) */
 /* zoom towards a point of the screen (between the fingers, or under the cursor): what is there stays there */
 const ZOOMAT=(x,y,k)=>{k=Math.max(.5,Math.min(1.35,k));const r=cv.getBoundingClientRect(),nx=(x-r.left)/r.width*2-1,ny=-((y-r.top)/r.height*2-1),t=Math.tan(FOV*Math.PI/360);
  const hh0=t*dist*ZM.tk,hh1=t*dist*k;PAN.tx=PCL(PAN.tx+nx*(hh0-hh1)*cam.aspect);PAN.ty=PCY(PAN.ty+ny*(hh0-hh1)*1.4);ZM.tk=k;PAN.tx=PCL(PAN.tx)};
 const PTS=new Map(),PIN={on:false,d0:1,k0:1};const pd=()=>{const [a,b]=[...PTS.values()];return Math.hypot(a.x-b.x,a.y-b.y)||1};
 cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;PTS.set(e.pointerId,{x:e.clientX,y:e.clientY});if(PTS.size===2&&!FOC.c){PIN.on=true;PIN.d0=pd();PIN.k0=ZM.tk;TCH.on=false;if(HV.over){HV.over=null;HV.src=null}}});
 cv.addEventListener('pointermove',e=>{if(!PTS.has(e.pointerId))return;PTS.set(e.pointerId,{x:e.clientX,y:e.clientY});if(PIN.on&&PTS.size===2){const [a,b]=[...PTS.values()];ZOOMAT((a.x+b.x)/2,(a.y+b.y)/2,PIN.k0*PIN.d0/pd())}});
 const pup=e=>{PTS.delete(e.pointerId);if(PTS.size<2&&PIN.on){PIN.on=false;TCH.on=false;TCH.pin=performance.now()}};cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);   /* (phones: pinch to come closer or step back, as with a photo) */
 /* with a mouse: a click on a creature opens its sheet (a drag is not a click) */
 {let d0=null;cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0)d0=[e.clientX,e.clientY]});
  cv.addEventListener('click',e=>{if(FOC.c||!d0||DRAGP(e)&&e.pointerType!=='mouse')return;const m=Math.hypot(e.clientX-d0[0],e.clientY-d0[1]);d0=null;if(m>6)return;const p=pick(e.clientX,e.clientY);if(p&&INFO[p.name])FOCUS.open(p)})}
 cv.addEventListener('pointerdown',e=>{if(!DRAGP(e)||PIN.on||PTS.size>1)return;Object.assign(TCH,{on:true,x:e.clientX,y:e.clientY,t:performance.now(),p0:PAN.tx,q0:PAN.ty,moved:false,onc:FOC.c?ONC(e.clientX,e.clientY):false})});
 cv.addEventListener('pointermove',e=>{if(!TCH.on||!(e.pointerType==='touch'||(e.buttons&1)))return;const dx=e.clientX-TCH.x,dy=e.clientY-TCH.y;if(Math.hypot(dx,dy)>9)TCH.moved=true;
  if(!FOC.c&&TCH.moved){if(HV.over){HV.over=null;HV.src=null}MH.c=null;const hh=Math.tan(FOV*Math.PI/360)*dist*ZM.k,hw=hh*cam.aspect;PAN.tx=PCL(TCH.p0-dx*2*hw/cv.clientWidth);PAN.ty=PCY(TCH.q0+dy*2*hh/cv.clientHeight*1.4)}});
 cv.addEventListener('pointerup',e=>{if(!TCH.on||performance.now()-(TCH.pin||0)<250)return;TCH.on=false;const dx=e.clientX-TCH.x,dy=e.clientY-TCH.y;
  if(FOC.c){if(!TCH.onc&&TCH.moved&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3)FOCUS.step(dx<0?1:-1);return}   /* (in a sheet: swipe to the next one; strokes on the creature are pats) */
  if(TCH.moved)return;const p=pick(e.clientX,e.clientY);
  if(p&&INFO[p.name]){FOCUS.open(p);return}   /* a click or a tap on a creature: straight to its sheet */
  HV.over=p||null;HV.src=p?'cv':null;HV.leaveAt=0;if(p&&MOB)PAN.tx=PCL(p.root.position.x-C0.x)})}   /* (and the world slides to bring it to the middle, room for its bubble) */   /* on a phone: a tap warms it and opens its bubble; a tap elsewhere closes it */
/* the list, as on the old site: the names nearest the pointer slide out a little and come forward, like a wave following it */
const LISTFX=()=>{const lis=[...document.querySelectorAll('.proj li')];lis.forEach(li=>{const r=li.getBoundingClientRect();let p=0;
 if(HV.my!==null&&HV.src==='list')p=Math.exp(-Math.pow((HV.my-(r.top+r.height/2))/22,2));
 else if(HV.over)p=li.dataset.a===HV.over.name?1:0;
 li.style.transform=`translateX(${(p*9).toFixed(2)}px)`;li.style.opacity=(HV.over||HV.my!==null?.42+.58*p:1).toFixed(3);li.classList.toggle('hot',!!HV.over&&li.dataset.a===HV.over.name)})};
/* the slides: each new one wipes in over the last from its left edge; a quiet counter beside the role */
const PIC=BUB&&BUB.querySelector('.pic');let SL=[],SI=0;
/* where each card of the deck sits: d = its place after the front one (0 front, 1-2 to the right, -1,-2 to the left, the rest hidden behind) */
const DECK=()=>{const n=SL.length;SL.forEach((e,i)=>{let d=(i-SI+n)%n;if(d>n/2)d-=n;const a=Math.abs(d),g=Math.sign(d),st=e.style;
 st.setProperty('--x',`${g*(26+(a-1)*15)}%`);st.setProperty('--z',`${-a*70}px`);st.setProperty('--r',`${-g*16}deg`);st.setProperty('--s',a?String(1-.06*a):'1');
 st.setProperty('--o',a>2?'0':a===2?'.85':'1');st.setProperty('--dl',a?`${.42+.08*a}s`:'.3s')})};   /* the front one first, the others unfold after it */
/* the still first shows as a thermal image (its light mapped onto an ironbow ramp), then the real picture comes through it
   from the bottom up, as the creature warms */
const THERM={},RAMP=[[8,6,40],[60,10,120],[150,20,140],[220,50,90],[250,120,30],[255,200,40],[255,250,210]];
const thermal=src=>THERM[src]||(THERM[src]=new Promise(res=>{const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{const w=320,h=Math.round(320*im.height/im.width),c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d');g.drawImage(im,0,0,w,h);const d=g.getImageData(0,0,w,h),p=d.data;
 for(let i=0;i<p.length;i+=4){const l=(p[i]*.299+p[i+1]*.587+p[i+2]*.114)/255,f=Math.min(.999,Math.pow(l,.9))*(RAMP.length-1),k=f|0,u=f-k,a=RAMP[k],b=RAMP[k+1];
  p[i]=a[0]+(b[0]-a[0])*u;p[i+1]=a[1]+(b[1]-a[1])*u;p[i+2]=a[2]+(b[2]-a[2])*u}
 g.putImageData(d,0,0);res(c.toDataURL('image/jpeg',.85))}catch(x){res(null)}};im.onerror=()=>res(null);im.src=src}));
/* every bubble's picture (and its thermal version) is made ready once the world is in, one after another, so no bubble opens empty */
{const pre=()=>{if(!(live.length&&live.every(c=>c.arrDone)))return setTimeout(pre,800);PROJECTS.filter(p=>p.image).forEach((p,i)=>setTimeout(()=>thermal(p.image),300+i*180))};setTimeout(pre,1500)}
/* every still is loaded and decoded ahead, as a real <img> kept in memory: the bubble shows that very element, and only
   once it is ready — so a picture never pops in half-painted */
const DECODED={},IMG={};Object.values(HOVER).forEach(o=>o.pics.forEach(p=>{if(p[0]==='#'||IMG[p])return;const im=new Image();im.decoding='async';im.alt='';im.src=p;IMG[p]=im;
 DECODED[p]=(im.decode?im.decode():new Promise(r=>{im.onload=r})).then(()=>{im.ok=1}).catch(()=>{im.ok=1})}));
const PICREADY=o=>o.pics.every(p=>p[0]==='#'||(IMG[p]&&IMG[p].ok));
const SLIDES=(o,name)=>{PIC.textContent='';o.pics.forEach(p=>{const d=document.createElement('div');d.className='sl';if(p[0]==='#')d.style.backgroundColor=p;else d.appendChild(IMG[p]);PIC.appendChild(d)});
 SL=[...PIC.children];SI=0;DECK();{const tg=BUB.querySelector('.tag span');if(tg)tg.textContent=(LATIN[name]||'').toLowerCase()}PIC.setAttribute('aria-label',o.alt)};
const NEXTSLIDE=()=>{if(!SL.length)return;SI=(SI+1)%SL.length;DECK()};
const HOVTICK=(t,dt)=>{if(!BUB||!LT)return;
 /* the bubble, as a small state machine so fast sweeps never stutter: a target must hold for a moment before it opens;
    a bubble that is open for someone else closes first (fully), then the new one opens; coming back while it closes
    simply reopens it */
 if(FOC.c){HV.over=null;HV.src=null;HV.my=null}   /* a sheet is open: no bubbles, no hover */
 if(MOB&&MH.c&&MH.c!==HV.over&&performance.now()-MH.t>480&&!(TCHR.on)){HV.over=MH.c;HV.src='cv';HV.leaveAt=0;PAN.tx=PCL(MH.c.root.position.x-C0.x)}
 const now=performance.now(),raw=HV.over&&HOVER[HV.over.name]&&HV.over.arrDone&&HV.over.arrF&&FRAMES-HV.over.arrF>30?HV.over:null;   /* (no bubble for a creature until it has really been on screen: some thirty frames drawn since it arrived — while the page is still busy loading, frames stall and the bubble waits) */
 if(raw!==HV.cand){HV.cand=raw;HV.candAt=now}
 const want=raw&&(now-HV.candAt>90||HV.st==='open'&&raw===HV.b)?raw:null;
 if(HV.st==='open'&&want!==HV.b){BUB.classList.remove('on');HV.st='closing';HV.closeEnd=now+340}   /* (long enough for its line to rub itself out before the next is drawn) */
 else if(HV.st==='closing'){if(want&&want===HV.b){BUB.classList.add('on');HV.st='open'}else if(now>HV.closeEnd){HV.st='closed';HV.b=null}}
 if(HV.st==='closed'&&want){const o=HOVER[want.name];if(HV.built!==want){SLIDES(o,want.name);HV.built=want}
  BUB.classList.toggle('cv',HV.src==='cv'||HV.src==='bub');BUB.classList.remove('on');BUB.classList.toggle('rdy',PICREADY(o));HV.bc=want;HV.bA=null;BUBPOS(now);void BUB.offsetWidth;BUB.classList.toggle('soon',!(INFO[want.name]&&INFO[want.name].link));BUB.classList.add('on');HV.st='open';HV.b=want}
 if(HV.st==='open'&&HV.b&&!BUB.classList.contains('rdy')&&PICREADY(HOVER[HV.b.name]))BUB.classList.add('rdy');   /* the still comes in only once it is decoded */
 if(HV.mark!==HV.over||HV.my!==HV.lm){HV.mark=HV.over;HV.lm=HV.my;LISTFX()}
 if(HV.leaveAt&&performance.now()>HV.leaveAt){HV.leaveAt=0;if(HV.src==='cv'){HV.over=null;HV.src=null}}
 if(HV.st==='open'&&HV.over===HV.b&&HV.over)BUB.classList.toggle('cv',HV.src==='cv'||HV.src==='bub');   /* the buttons: only when we came by the creature */
 if(!FOC.c)cv.style.cursor=HV.over&&HV.src==='cv'?'pointer':'';
 /* every creature warms and cools on its own: running down the list, one fades as the next lights up */
 const HV0=c=>({h:0,v:0,r:c.cold?1-Math.cbrt(Math.max(0,Math.min(1,c.cold.value))):0});   /* (a creature still warm from a filter flare picks up from where it is) */
 if(HV.over&&!HV.over.hv){HV.over.hv=HV0(HV.over);HV.over.pulse=null}
 if(FOC.c&&!FOC.c.hv){FOC.c.hv=HV0(FOC.c);FOC.c.pulse=null}
 if(FOC.c){const c=FOC.c,E=c.view.ext||{},hd=FOC.ct.clone();FM.rub=Math.max(0,FM.rub-dt*.55);
  /* where the pointer is, on a plane through the creature facing us (until the camera has arrived: the camera itself) */
  let P=cam.position.clone();if(FM.x!==null&&FOC.u>.9){const r=cv.getBoundingClientRect();FM.m.set((FM.x-r.left)/r.width*2-1,-(FM.y-r.top)/r.height*2+1);FM.ray.setFromCamera(FM.m,cam);
   const n=cam.position.clone().sub(hd).normalize(),pl=new THREE.Plane().setFromNormalAndCoplanarPoint(n,hd),q=new THREE.Vector3();if(FM.ray.ray.intersectPlane(pl,q))P=q.addScaledVector(n,FOC.d*.3)}
  /* it follows the pointer with its eyes and head — never its whole body (the axolotl and the turtle first turn to face us) */
  if(c.name==='gato')E.target=P;if('cam' in E)E.cam=P;if('look' in E)E.look=P;if('face' in E)E.face=cam.position.clone();if('eye' in E)E.eye=cam.position.clone();
  /* stroked (the pointer back and forth over it): its own little reaction — the cat rubs its head, the rest do their hover gesture */
  if('rub' in E)E.rub=Math.min(1,Math.max(0,FM.rub-.25)*1.6);
  FM.pet=FM.pet?FM.rub>.2:FM.rub>.55;
  if('hold' in E)E.hold=true;   /* (the ones that roam stay where they are) */
  {const k=ACTK(c),T=ACTX[LANG]||ACTX.en;let lab=null;
   if(k&&FOC.u>.9&&FM.x!==null&&!MOB){const r=cv.getBoundingClientRect();FM.m.set((FM.x-r.left)/r.width*2-1,-(FM.y-r.top)/r.height*2+1);FM.ray.setFromCamera(FM.m,cam);
    if(k==='game'&&E.game&&c.name==='carpintero'){const G=E.game,on=(G.mode==='ready'||G.mode==='run')&&G.hit(FM.ray.ray);lab=on?GX(c.name).tag:null}
    else if(k==='game'&&E.game&&c.name==='libelula'){const G=E.game,on=G.mode==='ready'&&G.hit(FM.ray.ray);lab=LAIM.on?null:on?GX(c.name).tag:null}
    else if(k==='game'&&E.game&&c.name==='pulpo'){const G=E.game,on=(G.mode==='turn'||G.mode==='pair')&&G.hit(FM.ray.ray)>=0;lab=on?GX(c.name).tag:null}
    else if(k==='game'&&E.game){const G=E.game,i=G.hit(FM.ray.ray),on=G.mode==='turn'&&i>=0;G.hot=on?i:-1;lab=on?GX(c.name).tag:null}
    else if(E.hot){const h=E.hot(FM.ray.ray);lab=h==='hold'?T[k][3]:h?T[k][2]:null}else if(ONC(FM.x,FM.y))lab=T[k][2]}   /* (some only answer over one part of them: the balloon, an acorn) */
   if(FM.grab)lab=T[k]&&T[k][3]||null;
   CTAG.show(lab,FM.x,FM.y);ACTLINE.place(c);ACTLINE.tick();cv.style.cursor=FM.grab?'grabbing':lab?(STROKE(k)?'grab':'pointer'):''}}   /* (a hand over the cat: it can be stroked) */
 else CTAG.show(null)
 for(const c of live)if(c!==FOC.c&&c.view.ext){const E=c.view.ext;if(E.hold)E.hold=false;if(E.look)E.look=null;if(E.face)E.face=null}
 /* the filters: the creatures left out cool to blank paper; the chosen ones flare up to their full warmth and cool back to rest, as when they arrived */
 for(const c of live){if(!c.off)continue;const tgo=FILT.f!=='all'&&FILT.cat[c.name]!==FILT.f&&!c.hv?1:0;   /* (one you point at still warms up) */c.off.value+=Math.max(-dt/.9,Math.min(dt/.9,tgo-c.off.value));
  const P=c.pulse;if(!P||c.hv||!c.arrDone)continue;const u=(now-P.t0)/1000;if(u<0)continue;
  if(u>=P.d){c.cold.value=1;c.pulse=null}else{const x=u<P.i?u/P.i:1-(u-P.i)/(P.d-P.i);c.cold.value=1-x*x*(3-2*x)}}
 for(const c of live){const s=c.hv;if(!s)continue;const tg=c===HV.over||c===FOC.c?1:0;   /* (the one on show stays in full colour) */
  s.v+=((tg-s.h)*60-s.v*14)*dt;s.h=Math.max(0,Math.min(1.1,s.h+s.v*dt));s.r+=Math.max(-dt*1.1,Math.min(dt*.75,tg-s.r));c.hov=s.h;
  if(!c.glowMats){c.glowMats=[];c.root.traverse(o=>[].concat(o.material||[]).forEach(m=>{if(m.uniforms&&m.uniforms.uGlow)c.glowMats.push(m)}))}
  {const k=c===FOC.c&&STROKE(ACTK(c))&&FM.pet?1:0;c.pk=(c.pk||0)+(k-(c.pk||0))*(1-Math.exp(-dt*(k?1.8:.9)));}   /* stroked in its sheet: it warms up, slowly (dancing seahorses the most) */
  c.glowMats.forEach(m=>m.uniforms.uGlow.value=.12*s.h+(c.name==='caballitos'?.5:.3)*(c.pk||0));c.cold.value=1-(1-(1-s.r)*(1-s.r)*(1-s.r));       /* the colour starts at once and spreads over ~1.3 s, easing out */
  if(c.view.ext&&'pet' in c.view.ext){{const E=c.view.ext,me=c===FOC.c,k=me&&ACTK(c),P=me&&STROKE(k)&&FM.pet;if(me&&'play' in E){E.play=P?1:0;E.pet=0;E.at=FM.at}else{if('play' in E)E.play=0;E.pet=me?(c.name==='gato'?0:(P?1:0)):tg}}if(c.name==='gato'&&c!==FOC.c&&(tg||s.h>.05))c.view.ext.target=null;if('cam' in c.view.ext)c.view.ext.cam=cam.position}   /* its own reaction (in its module): the cat lifts its head, blinks slowly, raises its tail */
  if(!tg&&s.h<.01&&s.r<=0){c.hov=0;c.cold.value=1;delete c.hv}}
 BUBPOS(now)};
/* where the bubble points: a little above the creature's head — for the choir, just above the frogs (not their lake); for
   the bees, over the hive; for the woodpecker, over the bird itself (not over its tree) */
const BUBAT={ranas:'top',abeja:'lift',carpintero:'bird',colibries:'meet'};
let CW0=0;const CARDW=()=>CW0||(CW0=(BUB.querySelector('.card')||{offsetWidth:260}).offsetWidth||260);addEventListener('resize',()=>{CW0=0});
const BUBPOS=now=>{const c=HV.bc;if(!c)return;let P;const how=BUBAT[c.name];
 if(how==='lift')P=c.root.position.clone().add(V(0,c.L.size*.92+.2,0));
 else if(how==='meet'&&c.view.ext&&c.view.ext.meet)P=c.view.ext.meet.clone().add(V(0,.1,0));   /* the hummingbirds: just above where they meet */
 else if(how==='meet')P=c.root.position.clone().add(V(0,c.L.size*.92,0));   /* (the bees: a little higher than the rest) */
 else if(how){if(!HV.bA||HV.bA.c!==c||now-HV.bA.t>400){let o=c.root;if(how==='bird')c.root.traverse(x=>{if(x.userData.arr&&x.userData.arr.k==='pop'&&x.userData.arr.o===12)o=x});
   const bb=new THREE.Box3().setFromObject(o),ctr=bb.getCenter(V());HV.bA={c,t:now,p:how==='bird'?V(ctr.x,bb.max.y-.01,ctr.z):V(c.root.position.x,bb.max.y+.06,c.root.position.z)}}P=HV.bA.p.clone()}
 else P=c.root.position.clone().add(V(0,c.L.size*.92,0));
 const q=P.project(cam),r=cv.getBoundingClientRect();let sx=(q.x*.5+.5)*r.width+r.left;
 if(MOB&&HV.over===c&&Math.abs(PAN.tx-PAN.x)<.04&&(sx<r.left-10||sx>r.right+10)){HV.over=null;HV.src=null}   /* (its creature has gone off the screen: the bubble goes too, never left behind at the edge) */
 HV.ay=(-q.y*.5+.5)*r.height+r.top;
 if(MOB&&HV.over===c&&HV.st!=='closed'){const ch=(BUB.querySelector('.card')||{offsetHeight:220}).offsetHeight,need=ch+96;if(HV.ay<need){const hh=Math.tan(FOV*Math.PI/360)*dist*ZM.k;PAN.ty=PCY(PAN.y+(need-HV.ay)/r.height*2*hh*1.25)}}   /* (phones: a bubble never hides under the top bar — the world comes down to make room) */
 {const cw=CARDW();sx=Math.max(r.left+cw/2+12,Math.min(r.right-cw/2-12,sx))}   /* (never off the screen) */
 BUB.style.transform=`translate3d(${Math.round(sx)}px,${Math.round(HV.ay-10)}px,0)`};                  /* the dot sits a little above the head: some air */
/* ---- the creature's sheet (first test: the cat). "creature information" sends the camera to it: a slow move in, the
   creature in full colour on the right, its sheet on the left; whoever stands close by and would get in the way fades
   back. Esc, "back", or a click on the world brings us back out ---- */
/* a fading creature's shadow fades with it: its shadow is drawn through a stipple that thins out (a 4×4 ordered dither,
   softened by the shadow's own filtering) — a shadow is never switched off at once */
const SHADOWK=(c,k)=>{if(!c.sdm){c.sdm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking});c.sdK={value:1};
  c.sdm.onBeforeCompile=sh=>{sh.uniforms.uSK=c.sdK;sh.fragmentShader='uniform float uSK;\n'+sh.fragmentShader.replace('void main() {','void main() {\n{vec2 q=mod(floor(gl_FragCoord.xy),4.);int i=int(q.x+q.y*4.);float b=0.;\nif(i==0)b=0.;else if(i==1)b=8.;else if(i==2)b=2.;else if(i==3)b=10.;else if(i==4)b=12.;else if(i==5)b=4.;else if(i==6)b=14.;else if(i==7)b=6.;else if(i==8)b=3.;else if(i==9)b=11.;else if(i==10)b=1.;else if(i==11)b=9.;else if(i==12)b=15.;else if(i==13)b=7.;else if(i==14)b=13.;else b=5.;\nif((b+.5)/16.>uSK)discard;}')}}
 c.sdK.value=k;c.root.traverse(m=>{if(m.isMesh&&m.castShadow!==undefined){if(k<1){if(m.customDepthMaterial!==c.sdm){m.userData.cdm0=m.customDepthMaterial;m.customDepthMaterial=c.sdm}}else if(m.customDepthMaterial===c.sdm)m.customDepthMaterial=m.userData.cdm0}})};
const INFO=Object.fromEntries(PROJECTS.map(p=>[p.creature,p]));
const FOC={c:null,u:0,dir:0,t0:0,from:0,dur:1.7,fade:new Map(),P:V(),T:V(),ct:V(),d:2,yaw0:0,yo:0};
const SHEET=document.getElementById('sheet');
const ease3=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
/* what the camera frames: the creature itself (for the woodpecker, the bird, not its tree; for the turtle, the turtle,
   not its balloon) */
const FOCBOX=c=>{let o=c.root;if(c.name==='carpintero')c.root.traverse(x=>{if(x.userData.arr&&x.userData.arr.k==='pop'&&x.userData.arr.o===12)o=x});
 const bb=new THREE.Box3();o.updateWorldMatrix(true,true);o.traverse(m=>{if(!m.isMesh||!m.visible)return;if(c.name==='tortuga'&&m.getWorldPosition(V()).y>c.root.position.y+.9)return;const b=new THREE.Box3().setFromObject(m);if(!b.isEmpty())bb.union(b)});
 if(c.name==='carpintero'){const ct=bb.getCenter(V());bb.setFromCenterAndSize(ct,V(.3,.34,.3))}   /* (the bird is small on its trunk: a bird-sized frame) */
 if(c.name==='colibries'&&c.view.ext&&c.view.ext.meet)bb.setFromCenterAndSize(c.view.ext.meet,V(.5,.3,.5));
 if(c.name==='mariposas')bb.setFromCenterAndSize(c.root.position.clone().add(V(0,.28,0)),V(.62,.56,.5));   /* (the irises, not wherever a butterfly has wandered off to) */
 if(c.name==='abeja')bb.setFromCenterAndSize(c.root.position.clone().add(V(0,.3,0)),V(.75,.7,.75));   /* (the hive and its three, not the whole tree) */
 return bb};
const POSEOF=bb=>{const ct=bb.getCenter(V()),sz=bb.getSize(V());const r=Math.max(sz.y,Math.max(sz.x,sz.z)*.75,.12);
 let d=Math.max(.75,r/Math.tan(FOV*Math.PI/360)/.82);if(MOB)d=Math.max(d,Math.max(sz.x,sz.z,.15)/(Math.tan(FOV*Math.PI/360)*cam.aspect)/.92);return {ct,d}};   /* (on a phone the creature fills a little more of the width) */
const MOBZ={erizos:.72};   /* (on a phone, a few small creatures framed a little closer) */
const FOCPOSE=(c)=>{const p=POSEOF(FOCBOX(c));if(MOB&&MOBZ[c.name])p.d=Math.max(.6,p.d*MOBZ[c.name]);FOC.ct.copy(p.ct);FOC.d=p.d};
/* a game that needs more room (the octopus's table, the dragonfly's goal): the shot widens to hold it, smoothly, and comes back after */
const GFRAME=c=>{const G=c&&ACTK(c)==='game'&&c.view.ext&&c.view.ext.game;return G&&G.frame?G.frame():null};
const FOCT=(ct,d)=>MOB?ct.clone().add(V(0,-.56*Math.tan(FOV*Math.PI/360)*d,0)):ct.clone().add(V(-.3*Math.tan(FOV*Math.PI/360)*d*cam.aspect,0,0));   /* where the close shot looks: wide screens, the creature on the right; phones, the creature up top */
/* where the camera stands for a close shot: a little above, in front — and never under the water (it rises and looks down more) */
const CAMAT=(ct,d)=>{const pt=(MOB?36:20)*Math.PI/180,   /* (phones: from higher up — below the creature, its own ground, not the far shore) */P=ct.clone().add(V(0,Math.sin(pt)*d,Math.cos(pt)*d)),lv=WORLD.levelAt(P.x,P.z);if(lv!==null&&lv!==undefined&&P.y<lv+.18){const dy=lv+.18-P.y;P.y+=dy;P.z-=dy*.35}return P};
const FOCUS={
 open(c){if(!INFO[c.name]||!LT||(FOC.c===c&&FOC.dir>0))return;if(!document.body.classList.contains('ui-in'))return;

  const was=FOC.c;if(was&&was!==c){GSTOP(was);FOC.gp=null;FOC.g0=null;FOC.gmov=false;FOC.gon=false}FOC.c=c;FOC.from=FOC.u;   /* (leaving a game for another creature: its wide shot is dropped, the new creature is framed as usual) */FOC.dir=1;FOC.t0=(FOC.vt||0);FOC.dur=was?2.1:1.7;FOC.P0=was?cam.position.clone():null;FOC.T0=was?FOC.T.clone():null;FOC.from=was?0:FOC.u;
  FOCPOSE(c);FOC.off=FOC.ct.clone().sub(c.root.position);
  const I=INFO[c.name];SHEET.classList.remove('on');
  const tk=FOC.tk=(FOC.tk||0)+1;setTimeout(()=>{if(FOC.c!==c||FOC.tk!==tk||FOC.dir<=0)return;   /* (a sheet closed before its words came: they never come) */SHEET.querySelector('.lt').textContent=(I.latin||'').toLowerCase();SHEET.querySelector('.wt').textContent=I.weight;SHEET.querySelector('.ht').textContent=I.height;SHEET.querySelector('.ds').textContent=(LANG==='es'&&I.description_es)||I.description;
   SHEET.querySelector('.pj span').textContent=(LANG==='es'&&I.concept_es)||I.concept||I.title;SHEET.querySelector('.pj').setAttribute('href',I.link||'#');SHUNLOCK();SHEET.classList.toggle('soon',!I.link);SHEET.classList.add('on');ACTLINE.set(c)},was?900:650);if(was)ACTLINE.set(null);
  document.body.classList.add('foc');
  /* who would get in the way of the shot (in front of it, or under the sheet) fades back — never the tree */
  const tc=new THREE.PerspectiveCamera(FOV,cam.aspect,.05,100);const P=CAMAT(FOC.ct,FOC.d),hw=Math.tan(FOV*Math.PI/360)*FOC.d*cam.aspect;
  tc.position.copy(P);tc.lookAt(FOCT(FOC.ct,FOC.d));tc.updateMatrixWorld();
  const rect=b=>{let x0=9,x1=-9,y0=9,y1=-9,front=false;for(let k=0;k<8;k++){const q=V(k&1?b.max.x:b.min.x,k&2?b.max.y:b.min.y,k&4?b.max.z:b.min.z).project(tc);if(q.z<1)front=true;x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)}return {x0,x1,y0,y1,front}};
  const me=rect(FOCBOX(c)),dc=P.distanceTo(FOC.ct);const want=new Set();
  for(const o of live){if(o===c||o.name==='carpintero')continue;const b=new THREE.Box3().setFromObject(o.root),r=rect(b);if(!r.front||r.x1<-1.05||r.x0>1.05||r.y1<-1.05||r.y0>1.05)continue;
   const under=MOB?r.y0<-.05:r.x0<-.15,over=!(r.x1<me.x0-.05||r.x0>me.x1+.05||r.y1<me.y0-.05||r.y0>me.y1+.05)&&b.getCenter(V()).distanceTo(P)<dc+.3;
   if(under||over)want.add(o)}
  FOC.fade.forEach((f,o)=>{f.from=f.k;f.to=want.has(o)?0:1});want.forEach(o=>{if(!FOC.fade.has(o))FOC.fade.set(o,{k:1,from:1,to:0})})},
 step(k){if(!FOC.c)return;const order=PROJECTS.map(p=>p.creature).filter(n=>live.some(c=>c.name===n));const i=order.indexOf(FOC.c.name);const n=order[(i+k+order.length)%order.length];const c=live.find(c=>c.name===n);if(c)FOCUS.open(c)},
 close(){if(!FOC.c)return;GSTOP(FOC.c);FOC.gp=null;FOC.g0=null;FOC.gmov=false;FOC.gon=false;   /* (leaving a game: the camera goes out from where it is, the wide shot, with no snap back to the close one) */FOC.tk=(FOC.tk||0)+1;SHEET.classList.remove('on');ACTLINE.set(null);if(FM.grab){FM.grab=false;const E=FOC.c.view.ext;E&&E.release&&E.release()}FOC.fade.forEach(f=>{f.from=f.k;f.to=1});FOC.from=FOC.u;FOC.dir=-1;FOC.t0=(FOC.vt||0)+.25;FOC.dur=1.5;FOC.P0=null;document.body.classList.remove('foc')},
 tick(t){FOC.dt=Math.min(.05,Math.max(0,t-(FOC.lt??t)));FOC.lt=t;FOC.vt=(FOC.vt||0)+FOC.dt;   /* (its own clock: a slow frame slows the move, never skips it) */if(!FOC.c&&FOC.u<=0)return;
  const k=Math.min(1,Math.max(0,(FOC.vt-FOC.t0)/FOC.dur)),e=ease3(k);FOC.k=k;
  FOC.u=FOC.dir>0?(FOC.P0?1:FOC.from+(1-FOC.from)*e):FOC.from*(1-e);
  const c=FOC.c,u=FOC.u;if(!c)return;
  {const gb=FOC.dir>0&&FOC.k>=1?GFRAME(c):null,kk=1-Math.exp(-(FOC.dt||.016)*1.4);let mv=false;
   if(gb){if(!FOC.g0)FOC.g0={ct:FOC.ct.clone(),d:FOC.d};if(!FOC.gp){FOC.gp=POSEOF(gb);FOC.gb=gb.clone()}const p=FOC.gp;   /* (taken once: the octopus's arms keep moving, the shot does not) */mv=FOC.ct.distanceTo(p.ct)>.004||Math.abs(FOC.d-p.d)>.004;FOC.ct.lerp(p.ct,kk);FOC.d+=(p.d-FOC.d)*kk}
   else if(FOC.g0&&FOC.dir>0){FOC.gp=null;mv=FOC.ct.distanceTo(FOC.g0.ct)>.004||Math.abs(FOC.d-FOC.g0.d)>.004;FOC.ct.lerp(FOC.g0.ct,kk);FOC.d+=(FOC.g0.d-FOC.d)*kk;if(!mv)FOC.g0=null}
   if(mv!==!!FOC.gmov){FOC.gmov=mv;ACTLINE.relock()}FOC.gon=!!gb}
  if(FOC.off&&!FOC.gon&&['libelula','colibries','cisne','tortuga','ajolote','caballitos'].includes(c.name)){const want=c.root.position.clone().add(FOC.off);FOC.ct.lerp(want,1-Math.exp(-(FOC.dt||.016)*1.5))}   /* (the ones that were moving: the shot follows their place, slowly — never their size, or wings and tails would pump the zoom) */
  /* the close shot: a little lower than the wide one, the creature at about two thirds of the width */
  const d=FOC.d,P=CAMAT(FOC.ct,d),hw=Math.tan(FOV*Math.PI/360)*d*cam.aspect;
  const T=FOCT(FOC.ct,d);FOC.T.copy(T);
  if(FOC.P0&&FOC.dir>0){cam.position.lerpVectors(FOC.P0,P,e);cam.lookAt(FOC.T0.clone().lerp(T,e))}   /* from one creature to the next */
  else{const wp=cam.position.clone(),wt=C0.clone();cam.position.lerpVectors(wp,P,u);cam.lookAt(wt.lerp(T,u))}
  const w=cv.clientWidth,h=cv.clientHeight;if(SHIFT){cam.setViewOffset(w,h,-SHIFT/2*w*(1-u),0,w,h)}
  FOC.fade.forEach((f,o)=>{const a=ARR.q.find(q=>q.c===o);const kk=f.from+(f.to-f.from)*e;if(a&&a.fm&&Math.abs(kk-f.k)>.002){FADE(a,kk);f.k=kk;SHADOWK(o,kk);o.root.visible=kk>.02}});
  if(k>=1)FOC.fade.forEach((f,o)=>{if(f.to===1&&f.k>=.999)FOC.fade.delete(o)});
  if(FOC.dir<0&&k>=1){FOC.fade.forEach((f,o)=>{const a=ARR.q.find(q=>q.c===o);if(a&&a.fm)FADE(a,1);SHADOWK(o,1);o.root.visible=true});FOC.fade.clear();FOC.c=null;FOC.u=0}}};
/* ---- about me and contact: layers over the home (no page change): the world blurs behind them. Their link in the top bar
   opens one (or closes it, clicked again); Esc or a click on the empty layer closes it; the signature always brings us
   back to the whole ecosystem ---- */
{const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
 const A=document.getElementById('about'),C=document.getElementById('contact');
 if(A&&typeof ABOUT!=='undefined'){const m=window.__IMP_ABOUT||ABOUT.media;A.querySelector('.am').innerHTML=!m?'<span>photo / video</span>':/\.(mp4|webm|mov)(\?|$)/i.test(m)?`<video src="${esc(m)}" muted loop playsinline preload="none"></video>`:`<img src="${esc(m)}" alt="Ivan Millán">`;
  A.querySelector('.am').style.setProperty('--d',80);
  ABOUT.render=()=>{A.querySelector('.am span')&&(A.querySelector('.am span').textContent=TX('media'));A.querySelector('.al').innerHTML=((LANG==='es'&&ABOUT.lines_es)||ABOUT.lines).map((l,i)=>{let h;if(typeof l==='string')h=esc(l);else{const k=l.text.indexOf(l.link);h=k<0?esc(l.text):esc(l.text.slice(0,k))+`<a class="ul" href="${esc(l.url)}" target="_blank" rel="noopener"><span>${esc(l.link)}</span></a>`+esc(l.text.slice(k+l.link.length))}return `<p style="--d:${220+i*70}">${h}</p>`}).join('')};ABOUT.render()}
 if(C&&typeof CONTACT!=='undefined'){C.querySelector('.cc').innerHTML=[[`mailto:${CONTACT.email}`,CONTACT.email,0],[CONTACT.linkedin,'LinkedIn',1],[CONTACT.instagram,'Instagram',1]].map(([u,t,ext],i)=>`<a class="ul" href="${esc(u)}"${ext?' target="_blank" rel="noopener"':''} style="--d:${120+i*80}"><span>${esc(t)}</span></a>`).join('');
  const ig=document.querySelector('.top a[href*="instagram"]');if(ig)ig.href=CONTACT.instagram}
 const LAY={about:'ab',contact:'ct',plist:'pl',menu:'mn'};
 {const PLV=document.getElementById('plist');if(PLV){PLV.querySelector('.pl').innerHTML=PROJECTS.map((p,i)=>`<a href="#" data-a="${esc(p.creature)}" style="--d:${80+i*35}"><b>${esc(p.title)}</b><span>${esc(p.role)}</span></a>`).join('');
  {const L=PLV.querySelector('.pl'),wave=y=>L.querySelectorAll('a').forEach(a=>{const r=a.getBoundingClientRect(),p=y===null?0:Math.exp(-Math.pow((y-(r.top+r.height/2))/26,2));a.style.transform=`translateX(${(p*9).toFixed(2)}px)`});
   L.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')wave(e.clientY)});L.addEventListener('pointerleave',()=>wave(null))}   /* (the same wave as the list on wide screens) */
  PLV.querySelectorAll('.pl a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const I=INFO[a.dataset.a],c=live.find(c=>c.name===a.dataset.a);set(null);
   if(I&&I.link&&window.__GO){window.__GO(I.link)}else if(c)setTimeout(()=>FOCUS.open(c),250)}))}   /* (a project in the phone's list: straight to the project; one still to come: its creature) */
  const fp=document.querySelector('.foot .fp');if(fp)fp.addEventListener('click',e=>{e.preventDefault();set(open()==='plist'?null:'plist')})}
 const set=k=>{{const v=A&&A.querySelector('.am video');if(v){if(k==='about'){v.muted=true;const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}else setTimeout(()=>{if(!document.body.classList.contains('ab'))v.pause()},400)}}   /* (the about video only downloads and plays once about me is opened; it rests when it closes) */
 Object.entries(LAY).forEach(([n,cl])=>{document.body.classList.toggle(cl,n===k);const el=document.getElementById(n);if(el)el.setAttribute('aria-hidden',n===k?'false':'true')});
  document.querySelectorAll('.top a[data-k]').forEach(a=>a.classList.toggle('on',a.dataset.k===k));document.querySelectorAll('.mr [data-go]').forEach(a=>a.classList.toggle('on',a.dataset.go===k));document.body.classList.toggle('lay-on',!!k);if(k){HV.over=null;HV.src=null;HV.my=null}};
 const open=()=>Object.keys(LAY).find(n=>document.body.classList.contains(LAY[n]))||null;
 document.querySelectorAll('.top a[data-k]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();set(open()===a.dataset.k?null:a.dataset.k)}));
 {const M=document.getElementById('menu'),bg=document.querySelector('.burger');if(bg)bg.addEventListener('click',e=>{e.preventDefault();set(open()?null:'menu')});
  if(M)M.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();set(a.dataset.go)}))}
 /* phones (trial): the menu's contents straight on the right, one under the other — each one opens its page, and closes it if it is already open */
 document.querySelectorAll('.mr [data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();set(open()===a.dataset.go?null:a.dataset.go)}));   /* (phones: the menu leads to the projects, about, contact, and the language) */
 [A,C,document.getElementById('plist'),document.getElementById('menu')].forEach(L=>L&&L.addEventListener('click',e=>{if(!e.target.closest('a'))set(null)}));addEventListener('keydown',e=>{if(e.key==='Escape')set(null)});
 const sg=document.querySelector('.sigl');if(sg)sg.addEventListener('click',e=>{e.preventDefault();set(null);FOCUS.close()})}   /* the signature: home */
/* ---- en / es: the words fade out, change while unseen, and come back (in their usual order) ---- */
const APPLYLANG=()=>{document.documentElement.lang=LANG;document.querySelectorAll('[data-i18n]').forEach(e=>{e.textContent=TX(e.dataset.i18n)});
 document.querySelectorAll('.lang a,#menu .ml a,.mr .ml a').forEach(a=>a.classList.toggle('on',a.dataset.l===LANG));if(typeof ABOUT!=='undefined'&&ABOUT.render)ABOUT.render();
 if(FOC.c&&INFO[FOC.c.name]){const I=INFO[FOC.c.name];SHEET.querySelector('.ds').textContent=(LANG==='es'&&I.description_es)||I.description;SHEET.querySelector('.pj span').textContent=(LANG==='es'&&I.concept_es)||I.concept||I.title}};
APPLYLANG();
/* changing language with a sheet open: the sheet stays exactly where it is (it is centred, so new words of another length would
   move its name); the other lines grow or shrink below it while they are unseen. a new sheet is centred again */
const SHLOCK=()=>{if(!SHEET.classList.contains('on'))return;const r=SHEET.getBoundingClientRect();SHEET.style.transition='none';SHEET.style.top=r.top+'px';SHEET.style.bottom='auto';SHEET.style.transform='none';
 requestAnimationFrame(()=>{const q=SHEET.getBoundingClientRect();if(q.bottom>innerHeight-(MOB?96:24))SHUNLOCK()})};
const SHUNLOCK=()=>{SHEET.style.top=SHEET.style.bottom=SHEET.style.transform=SHEET.style.transition=''};
document.querySelectorAll('.lang a,#menu .ml a,.mr .ml a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const l=a.dataset.l;if(l===LANG||document.body.classList.contains('lx'))return;
 document.body.classList.add('lx');setTimeout(()=>{SHLOCK();LANG=l;try{localStorage.setItem('lang',l)}catch(e){}APPLYLANG();if(FOC.c&&FOC.dir>0)ACTLINE.set(FOC.c);void document.body.offsetWidth;setTimeout(()=>document.body.classList.remove('lx'),40)},320)}));
TESTH.__FOCUS=FOCUS;TESTH.__FOC=FOC;addEventListener('keydown',e=>{if(e.key==='Escape')FOCUS.close()});
/* between the ecosystem and a project page: a black veil (out of it when we come back, and the creature's sheet opens again) */
{const V=document.createElement('div');V.style.cssText='position:fixed;inset:0;z-index:50;background:#000;pointer-events:none;opacity:0;transition:opacity .55s ease';document.body.appendChild(V);
 const back=location.hash.slice(1);if(back){V.style.transition='none';V.style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{V.style.transition='opacity .9s ease';V.style.opacity=0}))}
 window.__GO=h=>{if(!h||h==='#'||/^(https?:)?\/\//.test(h))return false;V.style.opacity=1;SND.hold(true);try{sessionStorage.setItem('impHops','1')}catch(x){}setTimeout(()=>{location.href=h},560);return true};
 /* coming back with the browser's back (or the project's "back to the ecosystem", which uses it): the page was kept whole in
    memory — the world, the camera, the filter — so it only has to come out of the veil, paper-white as the project left it */
 addEventListener('pageshow',e=>{if(!e.persisted)return;SND.hold(false);V.style.transition='none';V.style.background='#fafaf9';V.style.opacity=1;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{V.style.transition='opacity .9s ease';V.style.opacity=0;setTimeout(()=>{V.style.background='#000'},950)}))});   /* (only the pages that already exist; the rest keep their old link) */
 SHEET.querySelector('.pj').addEventListener('click',e=>{if(window.__GO(e.currentTarget.getAttribute('href')))e.preventDefault()});
 if(back){const iv=setInterval(()=>{const c=live.find(c=>c.name===back);if(!c){if(live.length>=PROJECTS.length)clearInterval(iv);return}if(c.arrDone&&document.body.classList.contains('ui-in')){clearInterval(iv);setTimeout(()=>{FOCUS.open(c);try{history.replaceState(null,'',location.pathname+location.search)}catch(x){}},500)}},300)}}
{const fb=document.querySelector('.foot .fb');if(fb)fb.addEventListener('click',e=>{e.preventDefault();FOCUS.close()});
 /* the two buttons are centred together: their widths, kept up to date (language, size) */
 const fw=()=>{const f=document.querySelector('.foot .fm'),b=document.querySelector('.foot .fb');if(f&&f.offsetWidth)document.documentElement.style.setProperty('--fmw',f.offsetWidth+'px');if(b&&b.offsetWidth)document.documentElement.style.setProperty('--fbw',b.offsetWidth+'px')};
 /* in or out of a creature: the pair fades, changes words and places while unseen, then fades back */
 const B=document.body,sp=document.querySelector('.foot .fm span');let fq=0,tgt=B.classList.contains('foc');
 const sync=()=>{const want=B.classList.contains('foc');if(want===tgt)return;tgt=want;const q=++fq;B.classList.add('fx');
  setTimeout(()=>{if(q!==fq)return;const w=B.classList.contains('foc');B.classList.toggle('fl',w);if(sp){const k=w?'explore2':'explore';sp.setAttribute('data-i18n',k);sp.textContent=(I18N[LANG]||I18N.en)[k]||sp.textContent}fw();requestAnimationFrame(()=>{if(q===fq)B.classList.remove('fx')})},280)};
 new MutationObserver(sync).observe(B,{attributes:true,attributeFilter:['class']});
 fw();addEventListener('resize',fw);const ft=document.querySelector('.foot');if(ft)new MutationObserver(fw).observe(ft,{subtree:true,childList:true,characterData:true});setTimeout(fw,800)}
{const ex=document.querySelector('.foot .fm');if(ex)ex.addEventListener('click',e=>{e.preventDefault();const pool=live.filter(c=>INFO[c.name]&&c!==FOC.c);if(pool.length)FOCUS.open(pool[Math.floor(Math.random()*pool.length)])})}   /* (for now only the cat has its sheet) */
/* in its sheet the creature follows the pointer with its head; stroke it (move over it back and forth) and it reacts */
/* each creature's own interaction in its sheet: a label in [UPPERCASE] follows the pointer over it (the gestures and
   games themselves plug in here later: ACT[name] = {en, es, …}; for now the cat's petting) */
let LASTT=null;
/* sound: off until asked for (the cascade and a little air; the frogs' notes in their game). the choice is remembered on this browser */
let SNDSHOW=()=>{};window.__SND=SND;
{const b=document.querySelector('.snd');if(b){const show=SNDSHOW=()=>{const sp=b.querySelector('span');sp.setAttribute('data-i18n',SND.on?'son':'soff');sp.textContent=(I18N[LANG]||I18N.en)[SND.on?'son':'soff'];b.setAttribute('aria-pressed',SND.on)};
 b.addEventListener('click',e=>{e.preventDefault();ACTLINE.manual();SND.toggle();try{localStorage.setItem('snd',SND.on?'1':'0')}catch(x){}show()});
 try{if(localStorage.getItem('snd')==='1'){const go=()=>{SND.set(true);show();removeEventListener('pointerdown',go)};addEventListener('pointerdown',go)}}catch(x){}   /* (a browser only lets sound start after a touch or a click) */
 show()}}   /* the previous frame's time (hover warmth, phone panning) */
/* how each one is played with in its sheet. k: pet / dance / shake (stroke it: move the pointer over it), pop / kiss (a click),
   acorn (grab and throw). the long line sits low in the middle of the screen; the short verb follows the pointer over it */
const ACT={ranas:'game',carpintero:'game',pulpo:'game',libelula:'game',gato:'pet',flamenco:'pet',oca:'pet',cisne:'pet',ajolote:'pet',caballitos:'dance',mariposas:'shakeF',abeja:'shakeN',tortuga:'pop',colibries:'kiss',erizos:'acorn'};
const ACTX={en:{pet:['move your mouse to pet it','slide your finger to pet it','pet'],dance:['move your mouse to see them dance','slide your finger to see them dance','dance'],
  shakeF:['move your mouse to shake the flowers','slide your finger to shake the flowers','shake'],shakeN:['move your mouse to shake the nest','slide your finger to shake the nest','shake'],
  pop:['pop the balloon','tap the balloon to pop it','pop'],kiss:['click to bring them together','tap to bring them together','kiss'],acorn:['grab an acorn and throw it','grab an acorn and throw it','grab acorn','throw acorn'],game:['','','']},
 es:{pet:['mueve el ratón para acariciarlo','desliza el dedo para acariciarlo','acariciar'],dance:['mueve el ratón para ver el baile','desliza el dedo para ver el baile','bailar'],
  shakeF:['mueve el ratón para agitar las flores','desliza el dedo para agitar las flores','agitar'],shakeN:['mueve el ratón para agitar el nido','desliza el dedo para agitar el nido','agitar'],
  pop:['pincha el globo','toca el globo para pincharlo','pinchar'],kiss:['haz clic para que estén juntos','toca para que estén juntos','beso'],acorn:['coge una bellota y lánzala','coge una bellota y lánzala','agarrar bellota','lanzar bellota'],game:['','','']}};
/* ===== the games in the sheets: where the line would be, the game's words and its [PLAY] ===== */
const GAMEX={en:{play:'play',next:'next round',retry:'try again',again:'play again',
  ranas:{intro:'listen to the order they sing in, then repeat it',listen:(l,n)=>`listen, round ${l} / ${n}`,turn:(s,L)=>`now you, ${s} / ${L}`,win:(l,n)=>`perfect, round ${l} / ${n}`,top:'perfect, all five rounds',lose:'not quite',tag:'sing'},
  carpintero:{intro:'ten seconds, click the tree as fast as you can',ready:'the clock starts with your first click',run:(n,s)=>`${n} pecks, ${s} s`,done:(n,b,r)=>r?`${n} pecks, a new record`:`${n} pecks, record ${b}`,tag:'peck'},
  libelula:{intro:'five penalties against the dragonfly',setup:'the goal is going up',ready:'press the ball, hold and drag to the goal, let go to shoot',readyT:'hold the ball and pull back to aim, let go to shoot',score:(s,g,n)=>`shots ${s} / ${n}, goals ${g}`,goal:'goal!',saved:'saved!',wide:'wide',over:'over the bar',done:(g,n,b)=>`${g} goals / ${n}, best ${b}`,tag:'aim'},
  pulpo:{intro:'find the pairs in as few turns as you can',deal:'dealing the cards',turn:t=>`find the pairs, turns ${t}`,pair:t=>`a pair! turns ${t}`,won:(t,b)=>`done in ${t} turns, best ${b}`,tag:'turn over'}},
 es:{play:'jugar',next:'siguiente ronda',retry:'reintentar',again:'jugar otra vez',
  ranas:{intro:'escucha en qué orden cantan y repítelo',listen:(l,n)=>`escucha, ronda ${l} / ${n}`,turn:(s,L)=>`ahora tú, ${s} / ${L}`,win:(l,n)=>`perfecto, ronda ${l} / ${n}`,top:'perfecto, las cinco rondas',lose:'casi',tag:'cantar'},
  carpintero:{intro:'diez segundos, haz clic en el árbol lo más rápido que puedas',ready:'el tiempo empieza con tu primer clic',run:(n,s)=>`${n} picotazos, ${s} s`,done:(n,b,r)=>r?`${n} picotazos, nuevo récord`:`${n} picotazos, récord ${b}`,tag:'picar'},
  libelula:{intro:'cinco penaltis contra la libélula',setup:'montando la portería',ready:'pulsa la pelota y, sin soltar, arrastra hacia la portería, suelta para chutar',readyT:'mantén la pelota y tira hacia atrás para apuntar, suelta para chutar',score:(s,g,n)=>`tiros ${s} / ${n}, goles ${g}`,goal:'¡gol!',saved:'¡parada!',wide:'fuera',over:'por encima',done:(g,n,b)=>`${g} goles / ${n}, récord ${b}`,tag:'apuntar'},
  pulpo:{intro:'encuentra las parejas en el mínimo de turnos',deal:'repartiendo las cartas',turn:t=>`encuentra las parejas, turnos ${t}`,pair:t=>`¡pareja! turnos ${t}`,won:(t,b)=>`hecho en ${t} turnos, récord ${b}`,tag:'girar'}}};
const TOUCH=()=>MOB||matchMedia('(hover:none)').matches;
const GX=n=>(GAMEX[LANG]||GAMEX.en)[n]||GAMEX.en[n];
const ACTK=c=>c&&ACT[c.name];const STROKE=k=>k==='pet'||k==='dance'||k==='shakeF'||k==='shakeN';
const ACTLINE=(()=>{const el=document.createElement('div');el.id='actl';el.style.cssText="position:fixed;left:0;top:0;z-index:6;transform:translateX(-50%);pointer-events:none;font-size:12px;line-height:1.3;color:var(--ink,#141413);text-align:center;opacity:0;transition:opacity .5s ease;max-width:86vw;display:flex;flex-direction:column;align-items:center";
 {const st=document.createElement('style');st.textContent="#actl .pl{display:inline-block;padding:2px 5px;border-radius:0;background:rgba(226,225,221,.88);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:var(--ink,#141413);white-space:normal}#actl .pl:empty{display:none}body.lay-on #actl,body.pl #actl{opacity:0!important;pointer-events:none!important;visibility:hidden}@media (max-width:760px){#actl{font-size:13px}}";document.head.appendChild(st)}   /* (how to play, said clearly: dark words on a soft grey) */;document.body.appendChild(el);
 let lock=null,want=null;addEventListener('resize',()=>{if(lock){want=lock;lock=null;el.style.transition='none';el.style.opacity=0;requestAnimationFrame(()=>el.style.transition='opacity .5s ease')}});
 /* it appears only once the camera has stopped, already in its place — just under the creature, centred on it — and from then on
    it does not move at all (not with the seahorses, the turtle, an acorn) */
 const GS={c:null,st:'idle',i:{}};
 const gameUI=()=>{const c=GS.c;if(!c)return;const G=c.view.ext.game,T=GX(c.name),W=(GAMEX[LANG]||GAMEX.en),m=GS.st==='hold'?'idle':GS.st,i=GS.i||{};let msg='',btn=null;
  if(c.name==='ranas'){const n=G.levels;msg=m==='listen'?T.listen((i.level||0)+1,n):m==='turn'?T.turn(i.step||0,G.length):m==='wait'?el.querySelector('.m').textContent:m==='win'?(i.top?T.top:T.win((i.next||0)+1,n)):m==='lose'?T.lose:T.intro;
   btn=m==='idle'?W.play:m==='win'?(i.top?W.again:W.next):m==='lose'?W.retry:null}
  else if(c.name==='libelula'){const n=i.rounds||5,sc=T.score(i.shots??G.shots,i.goals??G.goals,n);if(m==='goal'||m==='saved')GS.ev=m;else if(m==='miss')GS.ev=i.why==='over'?'over':'wide';else if(m==='ready'||m==='setup'||m==='idle')GS.ev=null;
   msg=m==='idle'?T.intro:m==='done'?T.done(i.goals??G.goals,n,i.best??G.best):m==='setup'?T.setup:GS.ev?`${T[GS.ev]}${/[!?]$/.test(T[GS.ev])?'':','} ${sc}`:m==='ready'||m==='aim'?`${TOUCH()?T.readyT:T.ready}, ${sc}`:sc;btn=m==='idle'?W.play:m==='done'?W.again:null}
  else if(c.name==='pulpo'){const t=G.turns;msg=m==='deal'?T.deal:m==='turn'?T.turn(t):m==='pair'?T.pair(t):m==='won'?T.won(i.turns??t,i.best??G.best):T.intro;btn=m==='idle'?W.play:m==='won'?W.again:null}
  else if(c.name==='carpintero'){msg=m==='ready'?T.ready:m==='run'||m==='tap'?T.run(G.count,Math.ceil(G.left)):m==='done'?T.done(G.count,G.best,i.record):T.intro;btn=m==='idle'?W.play:m==='done'?W.again:null}
  el.querySelector('.m').textContent=msg;const b=el.querySelector('button');b.style.visibility=btn?'visible':'hidden';if(btn)b.textContent='['+btn+']'};
 return {set(c){lock=null;want=null;const k=ACTK(c);el.style.opacity=0;if(!k)return;
   if(k==='game'){if(GS.c!==c){GS.st='idle';GS.i={};GS.ev=null}GS.c=c;el.innerHTML='<div class="m pl"></div><button type="button"></button>';const b=el.querySelector('button');b.style.cssText="pointer-events:auto;margin-top:8px;font:inherit;font-size:12px;letter-spacing:.02em;text-transform:uppercase;color:var(--ink,#141413);background:none;border:0;padding:4px 6px;cursor:pointer";
    const G=c.view.ext.game;if(G.mode==='idle'||G.mode==='hold'||G.mode==='home'){GS.st='idle';GS.i={}}
    G.on=(m,i)=>{if(m==='done')G._end=performance.now();if(m==='tap')SND.peck();else{GS.st=m;GS.i=i||{}}gameUI()};if(c.name==='ranas')c.view.ext.onNote=(n,d)=>{if(SND.on)SND.frog(n,d)};c.view.ext.onSound=(k,v)=>{if(k==='aim')SND.riser(!!v);else if(SND[k])SND[k](v)};
    b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(!SND.on){SND.set(true);GS.auto=true;SNDSHOW()}GPREP(c);G.start()});gameUI()}
   else{GS.c=null;el.innerHTML='<span class="pl"></span>';el.firstChild.textContent=ACTX[LANG]?.[k]?.[MOB?1:0]||ACTX.en[k][MOB?1:0]}want=c},
  game(){return GS.c},
  reset(){GS.st='idle';GS.i={};GS.ev=null},   /* (a game left behind starts from the beginning next time) */
  unauto(){if(GS.auto){GS.auto=false;if(SND.on){SND.riser(false);SND.set(false);SNDSHOW()}}},manual(){GS.auto=false},   /* (a sound the game turned on goes off with it; one you turned on yourself stays) */
  tick(){if(GS.c&&GS.c.name==='carpintero'&&GS.st==='run'&&lock===GS.c)gameUI()},   /* (the woodpecker's clock, every frame) */
  relock(){if(!want)return;lock=null;el.style.transition='opacity .25s ease';el.style.opacity=0;setTimeout(()=>el.style.transition='opacity .5s ease',260)},   /* (the shot is widening or coming back: the line steps out, and comes back in its new place once the camera rests) */
  place(c){if(!c||c!==want||lock===c||!(FOC.dir>0&&FOC.k>=1)||FOC.gmov)return;const b=(FOC.gon&&FOC.gb)||FOCBOX(c);let x0=1e9,x1=-1e9,y1=-1e9;const r=cv.getBoundingClientRect();
   for(let k=0;k<8;k++){const q=V(k&1?b.max.x:b.min.x,k&2?b.max.y:b.min.y,k&4?b.max.z:b.min.z).project(cam);const sx=r.left+(q.x+1)/2*r.width,sy=r.top+(1-q.y)/2*r.height;x0=Math.min(x0,sx);x1=Math.max(x1,sx);y1=Math.max(y1,sy)}
   const w=el.offsetWidth||200,x=Math.max(w/2+16,Math.min(innerWidth-w/2-16,(x0+x1)/2));let y=Math.max(90,Math.min(innerHeight-(MOB?120:90)-Math.max(0,el.offsetHeight-18),y1+22));if(MOB&&SHEET){const st=SHEET.getBoundingClientRect().top;if(st>0)y=Math.max(80,Math.min(y,st-el.offsetHeight-14))}   /* (on a phone, always above the sheet's words) */el.style.left=Math.round(x)+'px';el.style.top=Math.round(y)+'px';lock=c;el.style.opacity=1}}})();
TESTH.__ACTL=ACTLINE;
/* before a game starts: the dragonfly's pitch goes on the ground right under it, level, facing the camera */
function GPREP(c){if(c.name!=='libelula')return;const G=c.view.ext.game,r=c.root;c.view.ext.stage=true;c.view.ext.pull=TOUCH();r.updateMatrixWorld(true);const p=r.position,gy=Math.max(WORLD.height(p.x,p.z),WORLD.levelAt(p.x,p.z)??-9);
 const f=V(0,0,1).applyQuaternion(r.getWorldQuaternion(new THREE.Quaternion())),yaw=-Math.atan2(f.x,f.z);G.center=V(0,0,0);G.yaw=yaw;
 let top=gy;const X=G.extent;if(X){for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){const lx=-X.x+2*X.x*i/8,lz=X.z0+(X.z1-X.z0)*j/8,q=V(lx,0,lz).applyAxisAngle(V(0,1,0),yaw),w=r.localToWorld(q);top=Math.max(top,WORLD.height(w.x,w.z),WORLD.levelAt(w.x,w.z)??-9)}}
 const ly=(Math.min(top,gy+.25)+.005-p.y)/r.scale.y;G.ground=()=>ly}   /* (the paper floor sits on the highest ground under the pitch, so no land pokes through it) */   /* (the world's +z, where the camera stands, in its own frame) */
function GSTOP(c){const G=c&&ACTK(c)==='game'&&c.view.ext&&c.view.ext.game;if(G){G.on=null;G.stop&&G.stop();ACTLINE.unauto();ACTLINE.reset()}}
const CTAG=(()=>{const el=document.createElement('div');el.style.cssText="position:fixed;left:0;top:0;z-index:7;pointer-events:none;font-size:12px;line-height:1;letter-spacing:.02em;text-transform:uppercase;color:var(--ink,#141413);opacity:0;transition:opacity .25s ease;white-space:nowrap";document.body.appendChild(el);let cur=null;
 return {show:(t,x,y)=>{if(t!==cur){cur=t;if(t)el.textContent='['+t+']';el.style.opacity=t?1:0}if(t&&x!=null)el.style.transform=`translate(${Math.round(x+16)}px,${Math.round(y+14)}px)`}}})();
const FM={x:null,y:null,rub:0,lx:0,ly:0,ray:new THREE.Raycaster(),m:new THREE.Vector2(),kick:-1e9,at:null,grab:false,justThrew:false};
const ONC=(x,y)=>{if(!FOC.c)return false;const r=cv.getBoundingClientRect();FM.m.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);FM.ray.setFromCamera(FM.m,cam);return !!FM.ray.ray.intersectBox(FOCBOX(FOC.c).expandByScalar(.02),V())};   /* (on the creature itself: the woodpecker's bird, not its tree) */
cv.addEventListener('pointermove',e=>{FM.x=e.clientX;FM.y=e.clientY;if(!FOC.c||FOC.u<.9)return;const p=ONC(e.clientX,e.clientY)?FOC.c:null;if(p===FOC.c){FM.rub=Math.min(1.6,FM.rub+Math.hypot(e.clientX-FM.lx,e.clientY-FM.ly)/700);FM.at=FM.ray.ray.intersectBox(FOCBOX(FOC.c).expandByScalar(.02),V())}FM.lx=e.clientX;FM.ly=e.clientY;FM.on=p===FOC.c});
if(SHEET)SHEET.querySelector('.back').addEventListener('click',e=>{e.preventDefault();FOCUS.close()});
const FRAY=(x,y)=>{const r=cv.getBoundingClientRect();FM.m.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);FM.ray.setFromCamera(FM.m,cam);return FM.ray.ray};
cv.addEventListener('click',e=>{if(!(FOC.c&&FOC.u>.9))return;if(FM.justThrew){FM.justThrew=false;return}const E=FOC.c.view.ext||{},k=ACTK(FOC.c),ray=FRAY(e.clientX,e.clientY);
 if(k==='game'&&E.game&&FOC.c.name==='carpintero'){const G=E.game,on=G.mode==='ready'||G.mode==='run',hp=G.hit(ray);if(hp){if(on)G.tap(hp);return}if(on||performance.now()-(G._end||0)<1500)return}   /* (the tree is never a way out; nor is anywhere while the clock runs, or just after) */
 else if(k==='game'&&E.game&&FOC.c.name==='libelula'){if(FOC.gon&&FOC.gb&&ray.intersectsBox(FOC.gb.clone().expandByScalar(.05)))return}   /* (inside the pitch: never a way out; outside it, as anywhere else) */
 else if(k==='game'&&E.game&&FOC.c.name==='pulpo'){const G=E.game;if(G.mode!=='idle'&&G.mode!=='won'){const i=G.hit(ray);if(i>=0){G.pick(i);return}if(FOC.gb&&ray.intersectsBox(FOC.gb))return}}   /* (while the cards are out, a click is never a way out) */
 else if(k==='game'&&E.game&&FOC.c.name==='ranas'){const i=E.game.hit(ray);if(i>=0){if(E.game.mode==='turn')E.game.pick(i);return}}
 const onHot=E.hot?!!E.hot(ray):false;if(!onHot&&!ONC(e.clientX,e.clientY)){FOCUS.close();return}
 if((k==='pop'||k==='kiss')&&(!E.hot||onHot)){E.tap=(E.tap||0)+1;FM.at=FM.ray.ray.intersectBox(FOCBOX(FOC.c).expandByScalar(.02),V())}});   /* (a click on the creature itself is never a way out) */
/* the ones you take something from (the hedgehogs' acorns): press on it, carry it, let go to throw */
/* the dragonfly's penalty: press on the ball, aim (a dotted line shows the flight), let go */
const LAIM={on:false,x:0,y:0};
cv.addEventListener('pointerdown',e=>{if(!(FOC.c&&FOC.u>.9)||FOC.c.name!=='libelula')return;const G=FOC.c.view.ext.game;if(G&&G.hit(FRAY(e.clientX,e.clientY))&&G.grab()){LAIM.on=true;LAIM.x=e.clientX;LAIM.y=e.clientY;LAIM.touch=e.pointerType!=='mouse';{const v=G.ball().project(cam),r=cv.getBoundingClientRect();LAIM.bx=r.left+(v.x+1)/2*r.width;LAIM.by=r.top+(1-v.y)/2*r.height}try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()}});
cv.addEventListener('pointermove',e=>{if(!LAIM.on||!FOC.c)return;if(Math.hypot(e.clientX-LAIM.x,e.clientY-LAIM.y)<=24)return;
 if(LAIM.touch){const k=2.6,mx=LAIM.bx+(LAIM.bx-e.clientX)*k,my=LAIM.by+(LAIM.by-e.clientY)*k;FOC.c.view.ext.game.aim(FRAY(mx,my))}   /* (touch: pull back, it aims the other way) */
 else FOC.c.view.ext.game.aim(FRAY(e.clientX,e.clientY))});
const LUP=e=>{if(!LAIM.on)return;LAIM.on=false;FM.justThrew=true;setTimeout(()=>FM.justThrew=false,50);const G=FOC.c&&FOC.c.view.ext.game;G&&G.release(e.type==='pointerup'&&Math.hypot(e.clientX-LAIM.x,e.clientY-LAIM.y)>24)};cv.addEventListener('pointerup',LUP);cv.addEventListener('pointercancel',LUP);
cv.addEventListener('pointerdown',e=>{if(!(FOC.c&&FOC.u>.9))return;const E=FOC.c.view.ext||{};if(!E.grab)return;if(E.grab(FRAY(e.clientX,e.clientY))){FM.grab=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()}});
cv.addEventListener('pointermove',e=>{if(!FM.grab||!FOC.c)return;const E=FOC.c.view.ext;E.drag&&E.drag(FRAY(e.clientX,e.clientY))});
const FMUP=()=>{if(!FM.grab)return;FM.grab=false;FM.justThrew=true;setTimeout(()=>FM.justThrew=false,50);const E=FOC.c&&FOC.c.view.ext;E&&E.release&&E.release()};cv.addEventListener('pointerup',FMUP);cv.addEventListener('pointercancel',FMUP);   /* (a click on the creature: its reaction; the cat: as if stroked) */   /* (a click on the creature itself is a pat, not a way out) */
const KEYW=V(3,6,4).normalize(),ck=new THREE.Clock(),DBG=q.get('cam')&&q.get('cam').split(',').map(Number);
/* ---- rough draft: the ball of projects. a huge ball far behind the world, wrapped in tiles like a ball of wool; one tile
   per project (placeholders for now). it turns slowly by itself; when we come to a creature (or its name), it rolls round
   until that project's tile faces us ---- */
const BALL=null;   /* (the ball of projects: tried, parked — see bench_t27.js) */
/* ---- the screen: an open-air cinema at the back of the maquette, made of the same paper as the world. at rest it is a
   blank sheet; when we come to a creature (or its name), its project lights up on it — a soft fade, as if projected — and
   its light falls on the ground in front. one picture at a time ---- */
const SCREEN_ON=false;   /* (the open-air screen: tried, parked) */
const SCREEN=LT&&SCREEN_ON?(()=>{const g=new THREE.Group(),W=5.3,H=W*9/16,X=.05,Z=-5.3,Y=WORLD.height(X,Z)+.42;g.position.set(X,Y,Z);g.rotation.y=-.04;scene.add(g);
 const paper=new THREE.MeshStandardMaterial({color:0xecebe6,roughness:.95});
 const frame=new THREE.Mesh(new THREE.BoxGeometry(W+.12,H+.12,.05),paper);frame.position.set(0,H/2,-.03);frame.castShadow=true;g.add(frame);
 [-1,1].forEach(sx=>{const leg=new THREE.Mesh(new THREE.CylinderGeometry(.022,.026,.75,10),paper);leg.position.set(sx*W*.38,-.2,-.05);leg.castShadow=true;g.add(leg)});
 const blank=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);blank.needsUpdate=true;
 const U={uA:{value:blank},uB:{value:blank},uMix:{value:1},uShow:{value:0},uPaper:{value:new THREE.Color(.955,.952,.94)}};
 const face=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.ShaderMaterial({uniforms:U,
  vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D uA;uniform sampler2D uB;uniform float uMix;uniform float uShow;uniform vec3 uPaper;varying vec2 vU;
   void main(){vec3 im=mix(texture2D(uA,vU).rgb,texture2D(uB,vU).rgb,uMix);
    float e=smoothstep(0.,.035,vU.x)*smoothstep(1.,.965,vU.x)*smoothstep(0.,.05,vU.y)*smoothstep(1.,.95,vU.y);   /* a projected picture: its edges soften into the sheet */
    gl_FragColor=vec4(mix(uPaper,im,uShow*(.25+.75*e)),1.);}`}));
 face.position.set(0,H/2,0);g.add(face);
 const glow=new THREE.PointLight(0xffffff,0,6,2);glow.position.set(0,.3,1.4);g.add(glow);   /* its light on the ground in front */
 const PROJ={gato:'media/collectibol.webp'},PH=['#d9d4cb','#c7d0d6','#dccbc3','#cfd3c4','#d5cbd8','#e0d8c4','#c9d6d2','#d8c9c9'],cache={},avg={};
 const texFor=name=>{if(cache[name])return cache[name];const cv=document.createElement('canvas');cv.width=640;cv.height=360;const c=cv.getContext('2d');
  const k=LAYOUT.findIndex(l=>l.name===name);c.fillStyle=PH[(k+8)%PH.length];c.fillRect(0,0,640,360);c.fillStyle='rgba(20,20,20,.3)';c.font='18px Helvetica,Arial';c.fillText('lorem ipsum',28,44);
  const tex=new THREE.CanvasTexture(cv);cache[name]=tex;avg[name]=new THREE.Color(PH[(k+8)%PH.length]);
  if(PROJ[name]){const im=new Image();im.onload=()=>{const r=Math.max(640/im.width,360/im.height),w=im.width*r,h=im.height*r;c.drawImage(im,(640-w)/2,(360-h)/2,w,h);tex.needsUpdate=true;
   const d=c.getImageData(0,0,640,360).data;let R=0,G=0,B=0,n=0;for(let i=0;i<d.length;i+=4*97){R+=d[i];G+=d[i+1];B+=d[i+2];n++}avg[name]=new THREE.Color(R/n/255,G/n/255,B/n/255)};im.src=PROJ[name]}
  return tex};
 let cur=null,show=0;
 return {update(dt,over){const want=over?over.name:null;
  if(want&&want!==cur){U.uA.value=U.uMix.value<.5?U.uA.value:U.uB.value;U.uB.value=texFor(want);U.uMix.value=show>.05?0:1;cur=want}   /* crossfade from the last one */
  U.uMix.value=Math.min(1,U.uMix.value+dt*2.2);show+=((want?1:0)-show)*(1-Math.exp(-dt*(want?3.2:2.4)));U.uShow.value=show;
  if(cur&&avg[cur])glow.color.copy(avg[cur]);glow.intensity=show*.5;
  if(!want&&show<.01)cur=null}}})():null;
(function tick(){if(window.__IMP_PAUSE){requestAnimationFrame(tick);return}FRAMES++;TESTH.__FR=FRAMES;for(const c of live)if(c.arrDone&&!c.arrF)c.arrF=FRAMES;
 {const pn=performance.now(),fd=pn-(RES.last||pn);RES.last=pn;   /* (adaptive sharpness: measured only once the world is in and the page is in view; stalls are not counted) */
  if(!RES.frozen&&!document.hidden&&fd>0&&fd<250&&FRAMES>150&&live.length&&live.every(c=>c.arrDone)){RES.acc+=fd;RES.n++;
   if(RES.acc>1600){const ms=RES.acc/RES.n;RES.acc=RES.n=0;
    if(RES.from&&ms>RES.from*.9&&RES.k<1){RES.k=Math.min(1,RES.k/.85);RES.frozen=true;APPLYRES()}   /* (drawing smaller did not help: the limit is elsewhere, e.g. a 30-frame energy saver; back up and stop) */
    else if(ms>21&&RES.k>.5){RES.from=ms;RES.k=Math.max(.5,RES.k*.85);APPLYRES()}
    else{RES.from=0;if(ms<17.5&&RES.k<1&&pn-RES.up>8000){RES.up=pn;RES.k=Math.min(1,RES.k/.9);APPLYRES()}}}}}   /* (a project open over the world: it rests underneath) */
 const t=ck.getElapsedTime(),now=performance.now();SU.uT.value=t;ARRIVE(t);
 {const dd=Math.min(.05,t-(LASTT??t));PAN.x+=(PAN.tx-PAN.x)*(1-Math.exp(-dd*7));PAN.y+=(PAN.ty-PAN.y)*(1-Math.exp(-dd*6));ZM.k+=(ZM.tk-ZM.k)*(1-Math.exp(-dd*9))}C0.x+=PAN.x;C0.y+=PAN.y;const dist0=dist;dist*=ZM.k;   /* (phone: where the world has been dragged to) */
 if(DBG){cam.position.set(DBG[0],DBG[1],DBG[2]);cam.lookAt(DBG[3],DBG[4],DBG[5])}else{cam.position.set(C0.x,C0.y+Math.sin(PITCH)*dist,C0.z+Math.cos(PITCH)*dist);cam.lookAt(C0);FOCUS.tick(t)}C0.x-=PAN.x;C0.y-=PAN.y;dist=dist0;cam.updateMatrixWorld();   /* a still camera (?cam=… only to inspect a spot) */
 SU.uL.value.copy(KEYW).transformDirection(cam.matrixWorldInverse);SU.uB.value.copy(V(0,.35,-1).normalize()).transformDirection(cam.matrixWorldInverse);
 DIRECT(t);HOVTICK(t,Math.min(.05,t-(LASTT??t)));if(SCREEN)SCREEN.update(Math.min(.05,t-(LASTT??t)),HV.over);LASTT=t;
 const W2=cv.clientWidth,H2=cv.clientHeight,pv=V();
 for(const c of live){c.view.update(t,now);
  if(c.shc){c.root.getWorldPosition(pv);pv.y+=c.L.size*.45;c.shc(pv,c.cold?.3+.7*(1-c.cold.value):1)}   /* a cold creature's shadow is nearly grey */
  
  if(c.light){let k=1+.12*Math.sin(t*c.breath[0]+c.breath[1]);                              /* each light breathes, slowly, at its own pace */
   if(c.seaLight)k*=1+.9*WORLD.waveAt(c.root.position.x,c.root.position.z,t);                 /* a wave passing overhead flashes on the creatures below */
   c.light.intensity=c.baseI*k*(c.arrK??1)*(LT?.45+2.4*(c.hov||0):1)}}                       /* (light mode: a cold creature's light is faint) */
 SIGNS.forEach(sg=>{sg.rotation.y=Math.atan2(cam.position.x-sg.position.x,cam.position.z-sg.position.z)});   /* the signs face us */
 WORLD.update(t);
 BLOOM?BLOOM(scene,cam):R.render(scene,cam);requestAnimationFrame(tick)})();
})();


/* ---- a project opens OVER the ecosystem (a full-screen layer holding its page), so the world never leaves: going back is
   instant, with the camera and the filter as they were. The address still changes to /project/…, so it can be shared;
   the browser's back and forward open and close the layer. Opened on its own (a shared link), a project is a normal page ---- */
;(()=>{const L=document.createElement('div');L.id='imp-ovl';
 L.style.cssText='position:fixed;inset:0;z-index:60;background:#000;opacity:0;pointer-events:none;transition:opacity .55s ease';document.body.appendChild(L);
 let fr=null,on=false,busy=0;const HOME=location.pathname+location.search;
 const show=(href)=>{on=true;L.style.transition='opacity .55s ease';L.style.background='#000';L.style.pointerEvents='auto';L.style.opacity=1;const k=++busy;
  try{window.__SND&&window.__SND.hold(true)}catch(x){}   /* (the world's sound stops while a project is open) */
  BARS(true);   /* (the phone's bars go black with the project) */
  setTimeout(()=>{if(k!==busy)return;window.__IMP_PAUSE=true;document.body.classList.remove('foc-hold');
   if(!fr){fr=document.createElement('iframe');fr.title='project';fr.allow='autoplay; fullscreen; picture-in-picture';
    fr.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000;opacity:0;transition:opacity .35s ease';L.appendChild(fr)}
   fr.style.opacity=0;fr.onload=()=>{if(k===busy)fr.style.opacity=1};fr.src=href+(href.includes('?')?'&':'?')+'in=1'},560)};   /* (?in=1: a page may not hold a frame of its own address) */
 const BARS=v=>{try{const de=document.documentElement;let tc=document.querySelector('meta[name="theme-color"]');if(!tc){tc=document.createElement('meta');tc.name='theme-color';tc.content='#fafaf9';document.head.appendChild(tc)}if(BARS.w==null)BARS.w=[de.style.background,document.body.style.background,tc.content];if(v){de.style.background='#000';document.body.style.background='#000';tc.content='#000'}else{de.style.background=BARS.w[0];document.body.style.background=BARS.w[1];tc.content=BARS.w[2]}}catch(x){}};
const hide=()=>{if(!on)return;on=false;const k=++busy;window.__IMP_PAUSE=false;try{window.__SND&&window.__SND.hold(false)}catch(x){}BARS(false);   /* (the project already went paper-white: the world comes out of it) */
  L.style.transition='none';L.style.background='#fafaf9';L.style.opacity=1;if(fr){fr.style.opacity=0}
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(k!==busy)return;L.style.transition='opacity .9s ease';L.style.opacity=0;L.style.pointerEvents='none';
   setTimeout(()=>{if(k!==busy||on)return;if(fr){fr.remove();fr=null}L.style.background='#000'},950)}))};
 window.__GO=h=>{if(!h||h==='#'||/^(https?:)?\/\//.test(h))return false;try{history.pushState({impOvl:h},'',h)}catch(x){location.href=h;return true}show(h);return true};
 window.__IMP_CLOSE=()=>{if(history.state&&history.state.impOvl)history.back();else{try{history.replaceState(null,'',HOME)}catch(x){}hide()}};   /* (asked by the project inside) */
 window.__IMP_URL=h=>{try{history.replaceState({impOvl:h},'',h)}catch(x){}};   /* (the project inside moved on to another one) */
 addEventListener('popstate',e=>{const s=e.state&&e.state.impOvl;if(s){e.stopImmediatePropagation();show(s)}else if(on){e.stopImmediatePropagation();hide()}},true);   /* (ours: Framer's own router never sees these) */
})();

}
})();
