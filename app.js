const $=q=>document.querySelector(q);
const P={up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',shred:'<path d="M6 3h12v8H6zM8 14v7M12 14v6M16 14v7"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
kbd:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M7 10h.01M10.5 10h.01M14 10h.01M17.5 10h.01M8 14h8"/>',
kbd2:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M7 10h.01M10.5 10h.01M14 10h.01M8 14h5M15 14h3m-1.5-1.5L18 14l-1.5 1.5"/>',
touch:'<path d="M9 11V6a2 2 0 0 1 4 0v5M13 10.5h2.2a2 2 0 0 1 2 2V16a5 5 0 0 1-5 5h-2a5 5 0 0 1-4.2-2.3L4.3 16a1.6 1.6 0 0 1 2.2-2.2L9 15.2"/>',
palette:'<path d="M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4c2.5 0 4.6-2 4.6-4.5C22 6.2 17.5 3 12 3Z"/><path d="M8 10.5h.01M11.5 7.5h.01M15.5 9h.01"/>',
size:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7 9h3M7 9v3M17 15h-3M17 15v-3"/>',
rows:'<rect x="4" y="6" width="16" height="4.5" rx="1.2"/><rect x="4" y="13.5" width="16" height="4.5" rx="1.2"/>',
emoji:'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.5 14.2c1 1.6 6 1.6 7 0"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
clip:'<rect x="6" y="5" width="12" height="15" rx="2"/><path d="M9 5V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1"/>',
doc:'<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>',
spark:'<path d="M10 4l1.8 4.7 4.7 1.8-4.7 1.8L10 17l-1.8-4.7L3.500 10.500l4.700-1.800zM18 14l.8 2.200 2.200.8-2.200.8L18 20l-.8-2.200L15 17l2.200-.8z"/>',
tools:'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/><path d="M16.700 3.500l3.300 3.300-3.300 3.300-3.300-3.300z"/>',
puzzle:'<path d="M5 8h4a2.500 2.500 0 1 1 5 0h5v4.500a2.500 2.500 0 1 0 0 5V21H5v-4.500a2.500 2.500 0 1 0 0-5z"/>',
person:'<circle cx="12" cy="5" r="1.800"/><path d="M5 9l7 1.500L19 9M12 10.500V15l-3 5M12 15l3 5"/>',
shield:'<path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z"/><path d="M12 3v18"/>',
save:'<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',
sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9M13 5v4M7 15v4"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.350-4.350"/>',
back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',chev:'<path d="m9 6 6 6-6 6"/>',caret:'<path d="m7 10 5 5 5-5" fill="currentColor"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.600 9.500a2.500 2.500 0 1 1 3.400 2.300c-.7.300-1 .8-1 1.500M12 17h.01"/>',
hist:'<path d="M4 12a8 8 0 1 0 2.500-5.800L4 8.500M4 4v4.500h4.500M12 8v4l3 2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
drag:'<path d="M5 9h14M5 15h14"/>',pen:'<path d="M4 20l1-4L16 5a2 2 0 0 1 3 3L8 19z"/>',
home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',ban:'<circle cx="12" cy="12" r="8"/><path d="M6 6l12 12"/>',
tr:'<path d="M4 6h9M8.500 4v2M6 6c1 4 3 6 6 8M12 6c-1 4-4 7-8 9M14 20l4-9 4 9M15.500 17h5"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100"/>',
dots9:'<path stroke-width="2.800" d="M7 7h.01M12 7h.01M17 7h.01M7 12h.01M12 12h.01M17 12h.01M7 17h.01M12 17h.01M17 17h.01"/>',
abc:'<rect x="3" y="7" width="18" height="10" rx="2"/><text x="12" y="14.500" text-anchor="middle" font-size="6.500" font-weight="800" fill="currentColor" stroke="none" font-family="sans-serif">ABC</text>',
n123:'<rect x="3" y="7" width="18" height="10" rx="2"/><text x="12" y="14.500" text-anchor="middle" font-size="6.500" font-weight="800" fill="currentColor" stroke="none" font-family="sans-serif">123</text>',
bolt:'<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',timer:'<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 2M10 3h4"/>',
key:'<circle cx="8" cy="12" r="3.500"/><path d="M11.500 12H21M17 12v3M20 12v2.500"/>',
net:'<path d="M3 9c5-5 13-5 18 0M6 12.500c3.500-3.200 8.500-3.200 12 0M9 16c1.800-1.500 4.200-1.500 6 0M5 20L19 6"/>',
finger:'<path d="M6 10a6 6 0 0 1 12 0M9 20c-1-2-1-4-1-6a4 4 0 0 1 8 0c0 2 .3 4 1 6M12 11v4c0 2 .5 3.500 1.500 5M4 14c0-2 .3-3 1-4"/>',
cap:'<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c3 2.500 9 2.500 12 0v-4.500"/>',
book:'<path d="M12 6c-2-1.500-5-2-8-1.500V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500C17 4 14 4.500 12 6zM12 6v13.500"/>',
phone:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',abc2:'<path d="M5 9h14M5 15h9"/>',
eyeoff:'<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6zM4 4l16 16"/><circle cx="12" cy="12" r="2.500"/>',
cloud:'<path d="M7 18a4.500 4.500 0 0 1-.8-8.900A6 6 0 0 1 17.800 10 4 4 0 0 1 17 18zM12 16v-5M9.500 13l2.500-2.500 2.500 2.500"/>',
cloudd:'<path d="M7 18a4.500 4.500 0 0 1-.8-8.900A6 6 0 0 1 17.800 10 4 4 0 0 1 17 18zM12 11v5M9.500 13.500l2.500 2.500 2.500-2.500"/>',
verified:'<circle cx="12" cy="12" r="8.500"/><path d="m8.500 12 2.500 2.500 4.500-5"/>',circp:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>',
link:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
enter:'<path d="M20 6v6a2 2 0 0 1-2 2H5M9 10l-4 4 4 4"/>',vol:'<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6"/>',
note:'<path d="M9 18V5l10-2v13M9 18a2.500 2.500 0 1 1-2.500-2.500M19 16a2.500 2.500 0 1 1-2.500-2.500"/>',
bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3z"/>',
squig:'<path d="M4 17c3-9 5-9 5-4s3 5 5 0 3-3 6-6"/>',dots3:'<path d="M5 10h.01M9 10h.01M13 10h.01M17 10h.01M5 15h14"/>',
autoc:'<path d="M4 17l4-11 4 11M5.500 13h5M13 15l2.500 2.500L20 12"/>',tlist:'<path d="M5 7h14M5 12h8M5 17h6M16 15l3 3M16 18l3-3"/>',
check:'<circle cx="10" cy="10" r="7.500"/><path d="m6.800 10.200 2.100 2.100 4.400-4.500"/>'};
const ic=(n,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${(P[n]||P.gear).replace(/(\d)\.(\d)00/g,'$1.$2')}</svg>`;
const HOME=[['Typing',[['globe','Languages & layouts','বাংলা, English','g'],['kbd','Typing','Autocorrect, suggestions, gestures','b'],['touch','Key press','Haptics, sounds, key popup','p']]],
['Keyboard',[['palette','Appearance','Themes and how the keys look','r'],['size','Layout & size','Key size, rows, one-handed','i'],['rows','Rows & bars','Symbol row, bars, row order','t']]],
['Features',[['emoji','Emoji','Suggestions, emoji row, skin tone','a'],['mic','Voice typing','Engines, mic, punctuation','p'],['clip','Clipboard','History, paste chip, privacy','b'],['doc','Text expansion','Snippets, triggers, patterns','t'],['spark','AI','Writing tools, replies, chat','p'],['tools','Tools','Every tool and its options','o'],['puzzle','Extensions','Extras most keyboards never had, on or off as one thing','t']]],
['Accessibility',[['person','Accessibility','Contrast, TalkBack, motion','c']]],
['Data',[['shield','Privacy','Learning, incognito, app lock','d'],['save','Backup & restore','Export, restore, sync','s'],['sliders','Advanced','Add-ons, data saver, notifications','s']]],
['About',[['info','About','Version, licence, notices','s']]]];
const PG={
'Languages & layouts':[
['Your languages','?p',[['','','','O'],['','বাংলা · Bangla','mayabi','>'],['','English','QWERTY','>'],['plus','Add language','Type in any of 1556 languages','>']]],
['Language data','',[['cloudd','Download data automatically','Get emoji keywords and prediction data for the languages that you use','F,?,~'],['circp','Downloads on mobile data','Set in Data saver, along with the other downloads','>'],['link','Link romanized languages automatically','Pair a romanized language with the languages it is typed alongside','F,?,~']]],
['Switching language','',[['tr','Carry the word over','Switch to a phonetic layout mid-word and the letters that you typed convert too','T,?'],['gear','Extra stop in the switcher','After your languages, holding or swiping the spacebar can reach the language settings or your other keyboards','N,?']]],
['Per-app language','?',[['dots9','Remember language per app','Open each app with the layout that you used there last','F,?'],['plus','Set the language for an app','','']]],
['System language switcher','',[['globe','List languages in the Android switcher','Add each language to the input method switcher of the system','F,?'],['dots9','Show app name first','The label reads "WM Keyboard · &lt;language&gt;"','F,?,D'],['gear','Select languages in the system settings','Android 13 and older: select each language here, or the switcher shows only one','>,D']]]],
'Typing':[
['','',[['autoc','Automatic corrections','Autocorrect and how it learns','>'],['abc','Capitals, punctuation and spacing','Capitals, double space, brackets, lists','>'],['bulb','Suggestions','The suggestion strip and your words','>'],['spark','Smart chips','Sums, units, dates, lookups','>'],['dots3','One-time codes','Codes from messages','>'],['squig','Gestures','Glide, spacebar, flicks','>'],['kbd2','Physical keyboard','Shortcuts and hotkeys','>']]],
['Enter key','',[['enter','Shift and Enter type a new line','Add a line break in a chat app instead of sending the message','F,?,~']]],
['Volume keys','',[['vol','Volume keys move the cursor','Volume up and volume down move the text cursor','F,?'],['note','Release the keys while audio plays','Keep the volume control while something plays','T,D']]]],
'Physical keyboard':[
['Physical keyboard','',[['kbd2','Process the physical keys','Transliterate, correct and suggest as you type on a physical keyboard','T,?'],['bolt','Tool shortcuts','Open tools from a physical keyboard without touching the screen','T,?'],['kbd','Tool shortcuts list','Which letter opens which tool','>,S:Press Ctrl two times'],['n123','Ctrl + number opens a toolbar tool','Ctrl+1 opens the toolbox, Ctrl+2 the first tool, and so on','T,?'],['abc','Write the modifier names','Show Ctrl and Shift on the keys instead of their symbols','T,?'],['timer','Time to press a key','How long the keys stay on the screen after they are pressed','?,W:800 ms']]]],
'Privacy':[
['','',[['key','Permissions','See what the keyboard can reach, and give or take back a permission','>'],['net','Network activity','Every request the keyboard makes, and where it went','>'],['finger','App lock','Ask for your fingerprint, a PIN, a password or a pattern before the screens and the delete buttons that you pick','V:Not available,>']]],
['Learning on this device','?',[['cap','Learn from typing','The keyboard adjusts the suggestions to your typing. Nothing leaves your device','T,?'],['book','Add words to the system dictionary','Share the learned words with the Android personal dictionary','T,?,~'],['phone','Use the Android dictionary','Treat the words in the Android personal dictionary as known words','T,?'],['abc2','Expand Android dictionary shortcuts','Type a shortcut from the Android personal dictionary to get its full phrase as a suggestion','T,?'],['eyeoff','Incognito mode','Pause learning and clipboard capture','F,?'],['globe','Follow private browsing','Turn incognito mode on by itself in private tabs and fields','T,?']]],
['Incognito by app','?',[['plus','Add an app','','']]],
['Android backup','',[['cloud','Back up with Android','Include the keyboard in the Android backup and in the device-to-device transfer','T,?,~']]],
['Other apps','',[['dots9','Let other apps control the keyboard','Accept commands from adb, Tasker and other automation apps','F,?']]],
['Downloads','',[['verified','Verify downloaded files','Check every download and import against its published checksum','T,?'],['puzzle','Feature libraries','See which libraries are missing, and download them in one place','>']]],
['Your data','',[['tlist','Learned words','Everything the keyboard picked up from your typing','B:Delete the learned words']]]]};
const NAV=[],NEWS=new Set(['AI','Extensions','Smart chips','One-time codes','Tool shortcuts list','Network activity','Feature libraries','Carry the word over','Global icons','Undo / restore']);let cfg={'g:undo':1,'g:restart':1,'u:u10':1,'u:rp':1,'u:sh':1,'f:recent':1,'f:n':5,'b:on':1,'b:max':3,'b:anc':3,'b:mode':1,'g:new':0,'n:on':0,'b:pos':0,'i:on':0,'i:pic':0,'f:lp':0,'f:page':'','f:show':1,'p:back':1,'p:undo':1,'p:new':1,'p:restart':0,'p:min':1,'p:close':1};try{Object.assign(cfg,JSON.parse(localStorage.wmcfg||'{}'))}catch(e){}
function row(r,a){const[i,t,s,f]=r,F=(f||'').split(','),h=x=>F.includes(x),g=p=>(F.find(x=>x.startsWith(p))||'').slice(p.length);
if(h('O'))return`<div class="row ord">${['<b>1.</b><em>বাংলা · Bangla (mayabi)</em>','<b>2.</b><em>en</em>'].map(x=>`<div class="ol">${x}${ic('trash')}${ic('drag')}</div>`).join('')}</div>`;
const Ls=F.find(x=>x.startsWith('L:'));
if(Ls){const lm=Ls.match(/^L:(.+):(-?\d+):(\d+)$/),lk=lm[1],a0=lm[2],a1=lm[3],n=+a1-+a0+1;return`<div class="row rg"${g('P:')?` data-dep="${g('P:')}"`:''}${g('FO:')?` data-fo="${g('FO:')}"`:''}><div class="rh"><span class="tl">${t}</span><b class="vl">${cfg[lk]}</b></div><div class="msl" data-k="${lk}" data-min="${a0}" data-max="${a1}"><div class="mtk"></div><div class="mf"></div><div class="md">${'<i></i>'.repeat(n)}</div><div class="mh"><span></span></div></div></div>`}
const sgk=['C','CP','CF'].find(x=>h(x));
if(sgk){const SG={C:['b:mode',['Open bubble','Ask me','Side tab']],CP:['b:pos',['Top','Bottom']],CF:['f:lp',['Recent pages','Force restart','Open a page']]}[sgk];return`<div class="row rg"${g('FO:')?` data-fo="${g('FO:')}"`:''}><div class="tl">${t}</div><div class="seg">${SG[1].map((x,v)=>`<button data-k="${SG[0]}" data-v="${v}">${x}</button>`).join('')}</div></div>`}
const tog=h('T')||h('F'),sel=h('N'),chip=g('W:'),val=g('V:'),btn=g('B:'),ctr=!(tog||sel||chip||val||btn),nv=h('>')&&!h('D')&&!g('R:'),k=g('K:'),rr=g('R:');
const mi=(h('?')?ic('help'):'')+(h('~')?ic('hist'):'');
const m=(mi?`<span class="mi">${mi}</span>`:'')+(tog?`<span class="sw${(k?cfg[k]:h('T'))?' on':''}"></span>`:'')+(sel?`<span class="sel">${ic('ban')}None${ic('caret')}</span>`:'')+(chip?`<span class="chip">${chip}</span>`:'')+(val?`<b class="vl">${val}</b>`:'')+(h('>')?ic('chev','cv'):'');
const s9=g('SV:')?(cfg[g('SV:')]||'Not set'):s,sb=s9?`<div class="sb">${s9}${g('S:')?`<br><b>${g('S:')}</b>`:''}${btn?`<br><button class="bt">${btn}</button>`:''}</div>`:'';
let d='';if(nv){NAV.push({t,i:i||'gear',a});d=` data-n="${NAV.length-1}"`}if(k)d+=` data-k="${k}"`;if(rr)d+=` data-r="${t}"`;if(g('FO:'))d+=` data-fo="${g('FO:')}"`;if(h('PK'))d+=` data-pk="${t}"`;if(h('PIC'))d+=' data-pic="1"';if(g('SV:'))d+=` data-sv="${g('SV:')}"`;
return`<div class="row t-${a}${i?'':' nt'}${ctr?' ctr':''}${s9?'':' ns'}${h('D')?' dis':''}${nv||rr||h('PK')||h('PIC')?' nv':''}"${d}>${i?`<span class="tile">${ic(i)}</span>`:''}<div class="tl">${t}${NEWS.has(t)?'<i class="nd"></i>':''}</div><div class="mt">${m}</div>${sb}</div>`}
const grp0=(l,lf,rows,a)=>(l?`<div class="gl"><span>${l}</span><span class="la">${lf.includes('?')?ic('help'):''}${lf.includes('p')?ic('pen'):''}</span></div>`:'')+`<div class="grp">${rows.map(r=>row(r,r[4]||a)).join('')}</div>`;
const grp=(l,lf,rows,a)=>{const d=(lf.match(/d:(\S+)/)||[])[1],x=grp0(l,lf,rows,a);return d?`<div class="dg" data-dep="${d}">${x}</div>`:x};
const dev=$('#dev'),tb=$('#top'),scr=$('#scr'),pagesEl=$('#pages'),menu=$('#menu'),badge=$('#badge'),htitle=$('#htitle'),hstat=$('#hstat'),giEl=$('#gi');
$('#back').innerHTML=ic('back');$('#sbtn').innerHTML=ic('search');$('#fab').innerHTML=ic('kbd');hstat.innerHTML=ic('check')+'<span class="hs1">Your active keyboard</span><span class="hs2">Activated</span>';
const home=document.createElement('section');home.className='page on';
home.innerHTML='<div class="hs"></div><div class="pc h">'+HOME.map(g=>grp(g[0],'',g[1].map(r=>[r[0],r[1],r[2],'>',r[3]]))).join('')+'</div>';
pagesEl.appendChild(home);
const stack=[{t:'Home',el:home}],pages={},cur=()=>stack[stack.length-1];
menu.innerHTML=`<button class="mar up" tabindex="-1">${ic('up')}</button><div class="mlist" id="mlist">`+HOME.flatMap(g=>g[1]).map((r,k)=>`<button class="mm" data-k="${k}">${ic(r[0])}${r[1]}</button>`).join('')+`</div><button class="mar dn" tabindex="-1">${ic('down')}</button>`;
const FLAT=HOME.flatMap(g=>g[1]);
function mk(t,i,a){if(pages[t])return pages[t];
const d=PG[t]||[['','',[['gear','Settings','Nothing to show here yet','']]]];
const el=document.createElement('section');el.className='page t-'+a;
el.innerHTML=`<div class="ph"><span class="tile">${ic(i)}</span><h1>${t}</h1></div><div class="bc"></div><div class="pc s">${d.map(g=>grp(g[0],g[1],g[2],a)).join('')}</div>`;
pagesEl.appendChild(el);syncSW();el.addEventListener('scroll',()=>{cur().el===el&&chrome()},{passive:true});
return pages[t]={t,i,a,el}}
const cl=v=>Math.min(1,Math.max(0,v)),ez=t=>1-Math.pow(1-t,3);let M;
function measure(){[badge,htitle].forEach(e=>e.style.transform='none');const a=scr.getBoundingClientRect(),b=badge.getBoundingClientRect(),t=htitle.getBoundingClientRect();
M={ks:21/parseFloat(getComputedStyle(htitle).fontSize),bx:b.left+b.width/2-a.left,by:b.top+b.height/2-a.top,bw:b.width,tx:t.left+t.width/2-a.left,ty:t.top+t.height/2-a.top,cx:(48+a.width-14-((giEl.children.length+1)*30+giEl.children.length*6+(giEl.children.length?8:0)))/2};M.cxi=60+t.width*M.ks/2;morph()}
function morph(){if(stack.length>1||!M)return;const s=home.scrollTop,r=cl(s/110),t=ez(r),f=1-t;tb.style.setProperty('--gs',(34-4*t).toFixed(1)+'px');
tb.style.backgroundColor=`rgba(15,13,21,${(r*.96).toFixed(3)})`;
badge.style.transform=`translate(${(32-M.bx)*t}px,${-s*f+(33-M.by)*t}px) scale(${1+(32/M.bw-1)*t})`;
const tcx=cfg['i:on']?M.cxi:M.cx;htitle.style.transform=`translate(${(tcx-M.tx)*t}px,${-s*f+(33-M.ty)*t}px) scale(${1+(M.ks-1)*t})`;
hstat.style.opacity=cl(1-s/38);hstat.style.transform=`translateY(${-s}px)`}
function chrome(){const p=cur(),h=stack.length==1;dev.classList.toggle('subp',!h);
tb.className='top '+(h?'hm':'sub t-'+p.a);$('#tt').textContent=p.t;
if(h){morph()}else{tb.style.backgroundColor='';tb.style.setProperty('--gs','34px');tb.classList.toggle('col',p.el.scrollTop>44)}
$('#q').value='';tb.removeAttribute('data-q');filt('');crumbs()}
function crumbs(){const p=cur();if(!p.el.querySelector('.bc'))return;const bc=p.el.querySelector('.bc'),pc=p.el.querySelector('.pc');
if(stack.length<3){bc.innerHTML='';pc.classList.remove('hb');return}
bc.innerHTML=stack.map((s,k)=>(k?ic('chev'):'')+`<button class="cc${k==stack.length-1?' cur':''}" data-k="${k}">${ic(k?s.i:'home')}${s.t}</button>`).join('');
pc.classList.add('hb');bc.scrollLeft=bc.scrollWidth}
function go(t,i,a){const p=mk(t,i,a),c=cur();stack.push(p);c.el.classList.remove('on');c.el.classList.add('l');
p.el.classList.remove('l');p.el.scrollTop=0;void p.el.offsetWidth;p.el.classList.add('on');chrome();addRec(t,i,a);if(t=='Show history')renderHist(p)}
function back(){if(stack.length<2)return;const c=stack.pop(),p=cur();c.el.classList.remove('on');p.el.classList.remove('l');p.el.classList.add('on');chrome()}
function jump(k){const r=FLAT[k];while(stack.length>2){stack.pop().el.classList.replace('on','l')}
const c=stack.pop();c.el.classList.remove('on');c.el.classList.add('l');go(r[1],r[0],r[3])}
function toHome(){while(stack.length>1)back()}
function filt(v){cur().el.querySelectorAll('.row').forEach(r=>r.style.display=!v||r.textContent.toLowerCase().includes(v)?'':'none')}
const rowClick=e=>{if(skipR)return;const sgb=e.target.closest('.seg button');if(sgb){const kk=sgb.dataset.k,o=cfg[kk];cfg[kk]=+sgb.dataset.v;saveCfg();syncSW();if(kk=='b:mode')modeChange(o,cfg[kk]);else if(kk[0]=='b')layoutB();return}const r=e.target.closest('.row');if(!r||r.classList.contains('dis'))return;
if(r.dataset.pic){$('#ifile').click();return}if(r.dataset.pk){cfg['f:page']=r.dataset.pk;saveCfg();syncSW();toast('Long-press opens '+r.dataset.pk);if(e.nav){act.st.pop();renderPanel()}else back();return}
if(r.dataset.r)return restorePt(PTS.findIndex(x=>x[0]==r.dataset.r));
const sw=r.querySelector('.sw');if(sw){const k=r.dataset.k;if(k)return setCfg(k,!cfg[k]);const on=!sw.classList.contains('on');sw.classList.toggle('on',on);hist.push({title:r.querySelector('.tl').textContent,on,t:Date.now(),sw,prev:!on});return}
if(r.dataset.n){const n=NAV[r.dataset.n];(e.nav||go)(n.t,n.i,n.a)}
};pagesEl.addEventListener('click',rowClick);
pagesEl.addEventListener('click',e=>{const c=e.target.closest('.cc');if(!c)return;e.stopPropagation();
if(skipC)return;{const k=+c.dataset.k;if(k==0)toHome();else while(stack.length-1>k)back()}});
menu.addEventListener('click',e=>{const b=e.target.closest('.mm');if(!b)return;menu.classList.remove('o');jump(+b.dataset.k)});
document.addEventListener('click',e=>{if(!skipR&&!e.composedPath().some(n=>n.matches&&n.matches('.menu,.cc,[data-g],[data-a],#fab')))document.querySelectorAll('.menu.o').forEach(m=>m.classList.remove('o'))});
$('#back').onclick=back;
$('#sbtn').onclick=()=>{if(tb.hasAttribute('data-q')){tb.removeAttribute('data-q');$('#q').value='';filt('')}else{tb.setAttribute('data-q','');$('#q').focus()}};
$('#q').oninput=e=>filt(e.target.value.trim().toLowerCase());
document.addEventListener('keydown',e=>{if(e.key=='Escape')back()});
home.addEventListener('scroll',morph,{passive:true});
addEventListener('resize',()=>stack.length==1&&measure());
(document.fonts?document.fonts.ready:Promise.resolve()).then(measure);measure();

Object.assign(P,{undo:'<path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',restart:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>',pin:'<path d="M12 21v-6M8 4h8l-1 6 3 3H6l3-3z"/>'});
const PTS=[['Before I touched everything','Today · 7:02 AM'],['It worked on my machine','Yesterday · 11:48 PM'],['Final_final_v2_REAL','Mon · 3:14 AM']];
const UOPT=[['hist','Undo last 10 minutes','Revert changes from the last 10 minutes','T,K:u:u10'],['save','Restore a point','Pick one of your saved points','T,K:u:rp'],['tlist','Show history','See every change you made','T,K:u:sh']];
const LNK=[['save','Restore points','Saved states you can go back to','>'],['hist','Show history','Every change you made','>']];
Object.assign(PG,{'About':[['','',[['pin','Global icons','Shortcuts shown beside search on every page','>'],['info','Version','WM Keyboard 1.0.0','']]]],
'Global icons':[['Shown beside search','',[['undo','Undo / restore','Undo changes, restore points, history','T,K:g:undo'],['restart','Force restart','Restart the keyboard right away','T,K:g:restart']]],['When you tap undo','',UOPT]],
'Backup & restore':[['','',[['undo','Undo / restore','Undo changes, restore points, history','>'],...LNK]]],
'Undo / restore':[['When you tap undo','',UOPT],['More','',LNK]],
'Restore points':[['Saved points','',PTS.map(p=>['save',p[0],p[1],'>,R:1'])]],'Show history':[]});
const hist=[],recents=[];let busy=0,tmr,lp=0;
const dlg=$('#dlg'),um=$('#um'),recEl=$('#rec'),toastEl=$('#toast'),splash=$('#splash'),kb=$('#kb'),fab=$('#fab');
function saveCfg(){try{localStorage.wmcfg=JSON.stringify(cfg)}catch(e){}}
function syncSW(){document.querySelectorAll('[data-sv]').forEach(r=>{const e=r.querySelector('.sb');if(e)e.textContent=cfg[r.dataset.sv]||'Not set'});document.querySelectorAll('[data-fo]').forEach(d=>d.classList.toggle('fold',!d.dataset.fo.split('+').every(cond)));
document.querySelectorAll('.grp').forEach(g=>{const v=[...g.children].filter(x=>!x.classList.contains('fold'));g.querySelectorAll('.lv').forEach(x=>x.classList.remove('lv'));v.length&&v[v.length-1].classList.add('lv')});document.querySelectorAll('.seg button').forEach(b=>b.classList.toggle('on',+b.dataset.v==cfg[b.dataset.k]));document.querySelectorAll('[data-dep]').forEach(d=>d.classList.toggle('dim',!cfg[d.dataset.dep]));document.querySelectorAll('.msl').forEach(s=>paint(s,cfg[s.dataset.k]));document.querySelectorAll('.row[data-k]').forEach(r=>r.querySelector('.sw').classList.toggle('on',!!cfg[r.dataset.k]))}
function setCfg(k,v){cfg[k]=v?1:0;if(k=='p:all')PK.forEach(x=>cfg[x]=cfg[k]);else if(k[0]=='p')cfg['p:all']=PK.every(x=>cfg[x])?1:0;saveCfg();syncSW();if(k[0]=='p')renderHdr();if(k[0]=='g')renderGI();if(k[0]=='b')layoutB();if(k=='i:on'||k=='i:pic')applyIntro();if(k=='f:show')applyFab()}
function toast(m){toastEl.textContent=m;toastEl.classList.add('o');clearTimeout(toastEl.t);toastEl.t=setTimeout(()=>toastEl.classList.remove('o'),2200)}
function ask(t,p,y,fn){$('#dt').textContent=t;$('#dp').textContent=p;$('#dy').textContent=y;dlg.classList.add('o');$('#dy').onclick=()=>{dlg.classList.remove('o');fn()}}
$('#dn').onclick=()=>dlg.classList.remove('o');dlg.onclick=e=>e.target==dlg&&dlg.classList.remove('o');
function path(l){while(stack.length>1){const c=stack.pop();c.el.classList.remove('on');c.el.classList.add('l')}l.forEach(x=>go(x[0],x[1],x[2]))}
function addRec(t,i,a){recents.unshift({t,i,a});const s=new Set();recents.splice(0,recents.length,...recents.filter(x=>!s.has(x.t)&&s.add(x.t)).slice(0,10))}
const GI=[['g:undo','undo','Undo / restore'],['g:restart','restart','Force restart'],['g:new','incog',"See what's new"]];
function renderGI(){const a=GI.filter(x=>cfg[x[0]]);giEl.innerHTML=a.map(x=>`<button class="ib${x[0]=='g:new'&&cfg['n:on']?' on':''}" data-g="${x[0]}" aria-label="${x[2]}">${ic(x[1])}</button>`).join('');tb.toggleAttribute('data-d',a.length>0);measure()}
giEl.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g=='g:undo')undoMenu();else if(b.dataset.g=='g:new'){cfg['n:on']=cfg['n:on']?0:1;saveCfg();applyNew();toast(cfg['n:on']?'Showing what\'s new':'Hidden')}else{b.classList.add('spin');setTimeout(()=>b.classList.remove('spin'),600);restart()}});
const OP=[['u10','hist','Undo last 10 minutes'],['rp','save','Restore a point'],['sh','tlist','Show history']];
function fillUM(){um.innerHTML=OP.filter(o=>cfg['u:'+o[0]]).map(o=>`<button class="mm" data-o="${o[0]}">${ic(o[1])}<span>${o[2]}</span>${o[0]=='rp'?ic('chev','cv'):''}</button>`).join('')}
function undoMenu(){if(!OP.some(o=>cfg['u:'+o[0]]))return path([['Backup & restore','save','s'],['Undo / restore','undo','s']]);if(um.classList.contains('o'))return um.classList.remove('o');fillUM();um.classList.add('o')}
um.addEventListener('click',e=>{if(umSkip)return;const b=e.target.closest('.mm');if(!b)return;const o=b.dataset.o,p=b.dataset.p;
if(o=='u10'){um.classList.remove('o');ask('Undo last 10 minutes?','Changes you made in the last 10 minutes will be reverted.','Undo',undo10)}
else if(o=='rp')um.innerHTML=`<button class="mm" data-o="bk">${ic('back')}<span>Restore a point</span></button>`+PTS.map((x,j)=>`<button class="mm" data-p="${j}">${ic('save')}<span>${x[0]}</span></button>`).join('');
else if(o=='bk')fillUM();else if(o=='sh'){um.classList.remove('o');openPage('Show history','hist','s')}
else if(p!=null){um.classList.remove('o');restorePt(+p)}});
function restorePt(j){const n=PTS[j][0];ask('Restore this point?',`“${n}” will replace your current settings.`,'Restore',()=>toast(`Restored “${n}”`))}
function undo10(){const lim=Date.now()-6e5;let n=0;for(let k=hist.length-1;k>=0;k--){const h=hist[k];if(!h.u&&h.t>lim){h.sw.classList.toggle('on',h.prev);h.u=1;n++}}toast(n?`Undid ${n} change${n>1?'s':''}`:'Nothing to undo from the last 10 minutes')}
function renderHist(p){const f=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const rows=hist.slice().reverse().map(h=>['hist',h.title,`Turned ${h.on?'on':'off'} · ${f(h.t)}${h.u?' · undone':''}`,'']);
p.el.querySelector('.pc').innerHTML=grp('Recent changes','',rows.length?rows:[['hist','No changes yet','Flip a setting and it will show up here','']],p.a)}
function restart(){if(busy)return;busy=1;const sc=$('#scr');sc.classList.add('rs');
setTimeout(()=>{while(stack.length>1){const c=stack.pop();c.el.classList.remove('on');c.el.classList.add('l')}home.classList.remove('l');home.classList.add('on');home.scrollTop=0;chrome();splash.classList.add('on')},220);
setTimeout(()=>{splash.classList.remove('on');sc.classList.remove('rs');sc.classList.add('ro')},1100);
setTimeout(()=>{sc.classList.remove('ro');busy=0;toast('Keyboard restarted')},1650)}
splash.innerHTML='<div class="si">'+badge.innerHTML+'</div>';
kb.innerHTML=`<div class="kh"><input id="kin" placeholder="Type to try the keyboard" readonly><button id="kx" aria-label="Close">✕</button></div>`+['qwertyuiop','asdfghjkl','zxcvbnm⌫'].map(r=>`<div class="kr">${[...r].map(c=>`<button class="k" data-c="${c}">${c}</button>`).join('')}</div>`).join('')+`<div class="kr"><button class="k" data-c=",">,</button><button class="k w" data-c=" ">English · QWERTY</button><button class="k" data-c=".">.</button></div>`;
function tkb(v){kb.classList.toggle('o',v);fab.classList.toggle('hide',v)}
kb.addEventListener('click',e=>{if(e.target.closest('#kx'))return tkb(0);const k=e.target.closest('.k');if(!k)return;const i=$('#kin'),c=k.dataset.c;i.value=c=='⌫'?i.value.slice(0,-1):i.value+c});
fab.innerHTML=ic('kbd');fab.oncontextmenu=e=>e.preventDefault();
fab.addEventListener('pointerdown',()=>{lp=0;tmr=setTimeout(()=>{lp=1;const fm=cfg['f:lp'];if(fm==1){restart();return}if(fm==2){const pg=cfg['f:page'];if(pg){const x=PAGEL.find(p=>p.t==pg)||{i:'gear',a:'s'};path([[pg,x.i,x.a]])}else toast('Choose a page in Floating keyboard button settings');return}recEl.innerHTML=recents.length?recents.slice(0,cfg['f:n']).map((x,j)=>`<button class="mm sm t-${x.a}" data-j="${j}"><span class="tile">${ic(x.i)}</span><span>${x.t}</span></button>`).join(''):'<div class="mm sm" style="opacity:.6">No recent pages yet</div>';recEl.classList.add('o');rsl=1},450)});
['pointerup','pointerleave','pointercancel'].forEach(v=>fab.addEventListener(v,()=>clearTimeout(tmr)));
fab.addEventListener('click',()=>{if(lp){lp=0;return}tkb(!kb.classList.contains('o'))});
recEl.addEventListener('click',e=>{const b=e.target.closest('[data-j]');if(!b)return;recEl.classList.remove('o');const x=recents[+b.dataset.j];path([[x.t,x.i,x.a]])});
renderGI();

PG['Global icons'][1][1]='d:g:undo';
PG['Global icons'].push(['Floating keyboard button','',[['tlist','Recent pages list','Long-press the button to jump back to pages you opened','T,K:f:recent'],['','Pages in the list','','L:f:n:1:10,P:f:recent']]]);
function paint(s,v){const mn=+s.dataset.min,mx=+s.dataset.max,f=(v-mn)/(mx-mn),c=`calc(8px + (100% - 16px)*${f})`;s.querySelector('.mh').style.left=`calc(${c} - 2px)`;s.querySelector('.mf').style.width=`calc(${c} - 4px)`;
s.querySelectorAll('.md i').forEach((d,k)=>d.classList.toggle('a',k<=v-mn));s.querySelector('.mh span').textContent=v;s.previousElementSibling.querySelector('.vl').textContent=v}
function mv(e,s){const mn=+s.dataset.min,mx=+s.dataset.max,k=s.dataset.k,r=s.getBoundingClientRect(),v=mn+Math.round(Math.min(1,Math.max(0,(e.clientX-r.left-8)/(r.width-16)))*(mx-mn));if(v!=cfg[k]){cfg[k]=v;paint(s,v);navigator.vibrate&&navigator.vibrate(4);if(k[0]=='b')layoutB()}}
document.addEventListener('pointerdown',e=>{const s=e.target.closest('.msl');if(!s)return;s.setPointerCapture(e.pointerId);s.classList.add('dr');mv(e,s)});
document.addEventListener('pointermove',e=>{const s=e.target.closest('.msl');if(s&&s.classList.contains('dr'))mv(e,s)});
['pointerup','pointercancel'].forEach(v=>document.addEventListener(v,e=>{const s=e.target.closest('.msl');if(s){s.classList.remove('dr');saveCfg()}}));
let skipC=0,gest=0,gt,hv=null;
pagesEl.addEventListener('pointerdown',e=>{const c=e.target.closest('.cc');if(!c||c.dataset.k==0)return;gt=setTimeout(()=>{gest=1;openMenu(c)},350)});
document.addEventListener('pointermove',e=>{if(!gest)return;gx=e.clientX;gy=e.clientY;if(!graf)graf=requestAnimationFrame(gloop)});
document.addEventListener('pointerup',()=>{clearTimeout(gt);if(!gest)return;gest=0;gv=0;skipC=1;setTimeout(()=>skipC=0,60);menu.querySelectorAll('.hv').forEach(x=>x.classList.remove('hv'));if(hv){const k=+hv.dataset.k;hv=null;menu.classList.remove('o');jump(k)}});
document.addEventListener('pointercancel',()=>{clearTimeout(gt);gest=0});
document.addEventListener('touchmove',e=>{if(gest||rg||rsl)e.preventDefault()},{passive:false});
syncSW();

Object.assign(P,{bub:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',incog:'<path d="M4 11l2.2-6h11.6L20 11M2.500 11h19M7 20a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17 20a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM10 16.500h4"/>'});
PG['Global icons'].push(['Parallel navigation','',[['bub','Long-press a row','Open a settings page as a bubble or side tab','T,K:b:on'],['','Long-press opens','','C,FO:b:on'],['','Max bubbles','','L:b:max:1:5,FO:b:on'],['','Anchors','','L:b:anc:0:5,FO:b:on']]]);
const bl=$('#bl'),pnl=$('#pnl'),pbd=$('#pbd'),b1=$('#b1'),b2=$('#b2'),b3=$('#b3'),b4=$('#b4'),shr=$('#shr'),rm=$('#rm');
let pdrag=0,hp=0,rsl=0,rh=null,umSkip=0,umT=0,items=[],anc=[],act=null,fan=0,px=0,py=72,pm=0,pend=null,rt=0,skipR=0,sx0=0,sy0=0,rg=0,rhv=null,ropts=[];
try{const s=JSON.parse(localStorage.wmbub||'{}');items=s.items||[];px=s.px??0;py=s.py??72;pm=s.pm||0}catch(e){}
const BS=44,AY=72,TY0=186,TS=44,cl2=(v,a,b)=>Math.min(b,Math.max(a,v));
const ap=k=>{const W=scr.clientWidth,H=scr.clientHeight,A=cfg['b:anc'],p=cfg['b:pos'],s=A*BS+(A-1)*12,o=k*56;return p==0?[(W-s)/2+o,AY]:p==1?[(W-s)/2+o,H-70]:p==2?[6,(H-s)/2+o]:[W-BS-6,(H-s)/2+o]};
let PB={t:124,l:0};
function placePanel(){const p=cfg['b:pos'],c=act&&act.st.length>1;const t=p==0?(c?100:124):80,b=p==1?(c?40:72):0,l=p==2?(c?36:56):0,r=p==3?(c?36:56):0;PB={t,l};Object.assign(pnl.style,{top:t+'px',bottom:b+'px',left:l+'px',right:r+'px'})}
const pileOf=()=>items.filter(x=>x.kind=='b'&&x.slot<0&&x!=act);
const saveB=()=>{try{localStorage.wmbub=JSON.stringify({items:items.map(({t,i,a,kind,slot})=>({t,i,a,kind,slot})),px,py,pm})}catch(e){}};
b1.innerHTML=b2.innerHTML=b3.innerHTML=b4.innerHTML=ic('trash');shr.innerHTML=ic('shred')+'<span>Release to shred</span>';
function mkEl(it,nw){const e=document.createElement('div');e.className='bub t-'+it.a+(it.kind=='t'?' tabk':'')+(nw?' nw':'');e.innerHTML=ic(it.i)+'<em></em>';e.addEventListener('pointerdown',ev=>down(ev,it));e.addEventListener('animationend',()=>e.classList.remove('nw'));bl.appendChild(e);it.el=e}
function put(it,x,y,z){it.x=x;it.y=y;it.el.style.translate=`${x}px ${y}px`;it.el.style.zIndex=z}
function placeItems(){const W=scr.clientWidth,H=scr.clientHeight,A=cfg['b:anc'];items.forEach(it=>{if(it.slot>=A)it.slot=-1});
const pile=pileOf(),n=pile.length;if(n<2)fan=0;if(!pm){const p=cfg['b:pos'],o=A?56:0;[px,py]=p==0?[(W-BS)/2,AY+o]:p==1?[(W-BS)/2,H-70-o]:p==2?[6+o,H/2-22]:[W-BS-6-o,H/2-22]}px=cl2(px,0,W-BS);py=cl2(py,0,H-BS);
const fx=px-(fan?(n-1)*26:0);
items.forEach(it=>{if(it.kind=='b'&&it.slot>=0&&it!=act){const q=ap(it.slot);put(it,q[0],q[1],1)}});
pile.forEach((it,k)=>fan?put(it,cl2(fx+k*52,0,W-BS),py,k+2):put(it,px+Math.min(k,3)*(pdrag?2:7),py,k+2));
items.filter(x=>x.kind=='t'&&x!=act).forEach((it,k)=>{if(it.el.classList.contains('dg'))return;put(it,0,TY0+k*TS,k+2)});
if(act){const t=PB.t,l=PB.l;act.kind=='b'?put(act,l+12,t+8,70):put(act,l,t+10,70)}
items.forEach(it=>{it.el.classList.toggle('cur',it==act);it.el.querySelector('em').textContent=(!fan&&n>1&&it==pile[n-1])?n:''})}
function layoutB(){const on=cfg['b:on'],A=cfg['b:anc'];bl.hidden=!on;if(!on){closeB(1);return}
while(anc.length<A){const d=document.createElement('div');d.className='anc';d.innerHTML=ic('plus');bl.prepend(d);anc.push(d)}
while(anc.length>A)anc.pop().remove();
const vis=items.some(x=>x.kind=='b');placePanel();bl.classList.toggle('cmp',!!(act&&act.st.length>1));['pb','pl','pr'].forEach((c,n)=>bl.classList.toggle(c,!!act&&cfg['b:pos']==n+1));anc.forEach((d,k)=>{const q=ap(k);d.style.translate=`${q[0]}px ${q[1]}px`;d.classList.toggle('on',vis)});placeItems()}
function closeB(q){act=null;pnl.classList.remove('o');if(hp){hp=0;history.back()}if(!q)layoutB()}
function openB(it){act=it;fan=0;if(!hp){history.pushState({wm:1},'');hp=1}renderPanel();layoutB()}
function renderPanel(){const it=act,c=it.st[it.st.length-1],d=PG[c.t]||[['','',[['gear','Settings','Nothing to show here yet','']]]];
pnl.className='pnl o t-'+c.a;$('#pt').textContent=c.t;$('#pi').innerHTML=ic(c.i);$('#pi').hidden=1;$('#bsp').hidden=0;renderHdr();
pbd.innerHTML='<div class="pc s">'+d.map(g=>grp(g[0],g[1],g[2],c.a)).join('')+'</div>';if(c.t=='Show history')renderHist({el:pbd,a:c.a});syncSW();pbd.scrollTop=0;placePanel();bl.classList.toggle('cmp',it.st.length>1);placeItems()}
const bnav=(t,i,a)=>{act.st.push({t,i,a});renderPanel()};
pbd.addEventListener('click',e=>{e.nav=bnav;rowClick(e)});

function rmItem(it){const sh=it.kind=='t';it.el.classList.add(sh?'sh':'rm');setTimeout(()=>it.el.remove(),sh?500:260);items=items.filter(x=>x!=it);if(act==it)closeB(1);saveB();layoutB();toast(it.kind=='t'?'Tab closed':'Bubble removed')}
function modeChange(o,n){const drop=n==0?'t':n==2?'b':null;if(!drop||o==n)return;const gone=items.filter(x=>x.kind==drop);if(!gone.length)return;const was=act&&gone.includes(act);if(was)closeB();
setTimeout(()=>{gone.forEach(it=>{it.el.classList.add('rm');setTimeout(()=>it.el.remove(),260)});items=items.filter(x=>!gone.includes(x));saveB();layoutB();toast(`Switched to ${n==0?'bubbles':'side tabs'} · closed ${gone.length}`)},was?320:0)}
function addItem(t,i,a,kind){if(!cfg['b:on'])return;const ex=items.find(x=>x.t==t);if(ex)return openB(ex);
if(items.length>=cfg['b:max'])return toast(`Max ${cfg['b:max']} bubbles`);
const it={t,i,a,kind,slot:-1,st:[{t,i,a}]};if(kind=='b')for(let k=0;k<cfg['b:anc'];k++)if(!items.some(x=>x.kind=='b'&&x.slot==k)){it.slot=k;break}
items.push(it);mkEl(it,1);it.el.style.transition='none';placeItems();void it.el.offsetWidth;it.el.style.transition='';saveB();openB(it)}
function tap(it){if(it.kind=='b'&&it.slot<0&&!fan&&it!=act&&pileOf().length>1){fan=1;placeItems();return}if(act==it)return closeB();openB(it)}
function down(ev,it){const el=it.el,x0=ev.clientX,y0=ev.clientY,sx=it.x,sy=it.y,ppx=px,ppy=py,W=scr.clientWidth,H=scr.clientHeight,
pileDrag=it.kind=='b'&&it.slot<0&&!fan&&it!=act,single=pileOf().length==1,isT=it.kind=='t',lock=it==act||(isT&&act&&act.kind=='t');
let mvd=0,tx=pileDrag?ppx:sx,ty=pileDrag?ppy:sy,cx=tx,cy=ty,raf=0;el.setPointerCapture(ev.pointerId);
const bins=()=>{if(isT){const by=it.y+20,L=H-130,r=cl2((by-L)/(H-L-35),0,1);shr.style.setProperty('--r',r.toFixed(3));shr.classList.toggle('hot',by>H-95);return}
const bx=it.x+22,by=it.y+22;[[b1,34,34],[b2,W-34,34],[b3,34,H-34],[b4,W-34,H-34]].forEach(([b,X,Y])=>{const d=Math.hypot(bx-X,by-Y),o=cl2(1-(d-50)/190,.12,1),hot=d<52;b.classList.toggle('hot',hot);b.style.opacity=o;b.style.transform=`scale(${hot?1.25:.65+.35*o})`})};
const pushO=()=>{if(isT)return;const bx=it.x+22,by=it.y+22;items.forEach(o=>{if(o===it||o.kind!='b'||o===act||(o.slot<0&&!fan))return;const dx=o.x+22-bx,dy=o.y+22-by,d=Math.hypot(dx,dy);if(d<54&&d>.1){const f=(54-d)/d;o.el.style.translate=`${o.x+dx*f}px ${o.y+dy*f}px`;o.pu=1}else if(o.pu){o.el.style.translate=`${o.x}px ${o.y}px`;o.pu=0}})};
const tick=()=>{cx+=(tx-cx)*.34;cy+=(ty-cy)*.34;
if(pileDrag){px=cx;py=cy;placeItems()}
else if(isT){it.y=cy;it.x=0;el.style.translate=`0px ${cy}px`;const tabs=items.filter(a=>a.kind=='t'),k=cl2(Math.round((cy-TY0)/TS),0,tabs.length-1),cur=tabs.indexOf(it);if(cur!=k){tabs.splice(cur,1);tabs.splice(k,0,it);items=items.filter(a=>a.kind!='t').concat(tabs);placeItems()}}
else{it.x=cx;it.y=cy;el.style.translate=`${cx}px ${cy}px`}
bins();pushO();raf=(Math.abs(tx-cx)+Math.abs(ty-cy)>.2)?requestAnimationFrame(tick):0};
const mvf=e=>{if(lock)return;const dx=e.clientX-x0,dy=e.clientY-y0;if(!mvd&&Math.hypot(dx,dy)<7)return;if(!mvd){mvd=1;el.classList.add('dg');if(!isT)bl.classList.add('drg');if(isT)shr.classList.add('on');if(pileDrag){pdrag=1;pileOf().forEach(x=>x.el.classList.add('fl'))}}
if(isT)ty=cl2(sy+dy,TY0-10,H-50);else if(pileDrag){tx=cl2(ppx+dx,0,W-BS);ty=cl2(ppy+dy,0,H-BS)}else{tx=sx+dx;ty=sy+dy}if(!raf)raf=requestAnimationFrame(tick)};
const up=()=>{cancelAnimationFrame(raf);['pointermove','pointerup','pointercancel'].forEach((v,k)=>el.removeEventListener(v,[mvf,up,up][k]));el.classList.remove('dg');bl.classList.remove('drg');if(pdrag){pdrag=0;items.forEach(x=>x.el.classList.remove('fl'))}
const hot=[b1,b2,b3,b4].some(b=>b.classList.contains('hot'))||shr.classList.contains('hot');[b1,b2,b3,b4].forEach(b=>{b.classList.remove('hot');b.style.opacity=0;b.style.transform='scale(.6)'});shr.classList.remove('on','hot');shr.style.setProperty('--r',0);
if(!mvd){tap(it);return}if(isT){if(hot)return rmItem(it);saveB();placeItems();return}
if(pileDrag){px=tx;py=ty}else{it.x=tx;it.y=ty}
if(pileDrag&&!single&&hot){const g=pileOf();g.forEach(x=>{x.el.classList.add('rm');setTimeout(()=>x.el.remove(),260)});items=items.filter(x=>!g.includes(x));saveB();layoutB();toast(`Removed ${g.length} bubbles`);return}
if(pileDrag&&!single){const A=cfg['b:anc'],cx2=tx+22,cy2=ty+22;let near=0;for(let k=0;k<A;k++){const q=ap(k);if(Math.hypot(cx2-q[0]-22,cy2-q[1]-22)<70)near=1}
if(near){const g=pileOf(),free=[];for(let k=0;k<A;k++)if(!items.some(x=>x.kind=='b'&&x.slot==k&&x!=act))free.push(k);g.forEach((x,n)=>{if(n<free.length)x.slot=free[n]})}}
if(it.kind=='b'&&(!pileDrag||single)){if(hot)return rmItem(it);const bx=tx+22,by=ty+22,A=cfg['b:anc'];let s=-1,bd=48;
for(let k=0;k<A;k++){const q=ap(k),d=Math.hypot(bx-q[0]-22,by-q[1]-22);if(d<bd){bd=d;s=k}}
if(s>=0){const o=items.find(x=>x!=it&&x.kind=='b'&&x.slot==s);if(o){let f=-1;if(it.slot>=0)f=it.slot;else{let m=9;for(let k=0;k<A;k++)if(k!=s&&!items.some(x=>x.kind=='b'&&x.slot==k&&x!=it)&&Math.abs(k-s)<m){m=Math.abs(k-s);f=k}}o.slot=f}it.slot=s}else if(!pileDrag)it.slot=it.slot>=0?-1:it.slot}
if(pileDrag)pm=1;saveB();layoutB()};
el.addEventListener('pointermove',mvf);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
function radial(n,x,y){const R=scr.getBoundingClientRect(),ox=x-R.left,up=ox<R.width-110,cx=cl2(ox,28,R.width-28),cy=cl2(y-R.top,92,R.height-92);pend=n;rg=1;rhv=null;
ropts=[['t','Side tab','rows',up?-38:142],['b','Bubble','bub',up?38:218]].map(o=>{const a=o[3]*Math.PI/180;return{k:o[0],l:o[1],i:o[2],dx:Math.cos(a)*88,dy:Math.sin(a)*88}});
rm.style.left=cx+'px';rm.style.top=cy+'px';rm.dataset.cx=cx;rm.dataset.cy=cy;
rm.innerHTML='<i class="rd"></i>'+ropts.map(o=>`<div class="rb" style="--dx:${o.dx}px;--dy:${o.dy}px">${ic(o.i)}<span>${o.l}</span></div>`).join('');
rm.classList.remove('o');void rm.offsetWidth;rm.classList.add('o')}
document.addEventListener('pointermove',e=>{if(!rg)return;const R=scr.getBoundingClientRect(),X=e.clientX-R.left,Y=e.clientY-R.top,cx=+rm.dataset.cx,cy=+rm.dataset.cy;let h=null,bd=46;
ropts.forEach((o,j)=>{const d=Math.hypot(X-(cx+o.dx),Y-(cy+o.dy));if(d<bd){bd=d;h=j}});rhv=h;rm.querySelectorAll('.rb').forEach((b,j)=>b.classList.toggle('hv',j==h))});
function rEnd(sel){if(!rg)return;rg=0;rm.classList.remove('o');if(sel&&rhv!=null)addItem(pend.t,pend.i,pend.a,ropts[rhv].k);rhv=null}
document.addEventListener('pointerup',()=>rEnd(1));document.addEventListener('pointercancel',()=>rEnd(0));
function fromRow(n,x,y){const m=cfg['b:mode'];if(m==0)return addItem(n.t,n.i,n.a,'b');if(m==2)return addItem(n.t,n.i,n.a,'t');radial(n,x,y)}
pagesEl.addEventListener('pointerdown',e=>{if(!cfg['b:on'])return;const r=e.target.closest('.row[data-n]');if(!r)return;sx0=e.clientX;sy0=e.clientY;rt=setTimeout(()=>{skipR=1;fromRow(NAV[r.dataset.n],sx0,sy0)},500)});
pagesEl.addEventListener('pointermove',e=>{if(rt&&Math.hypot(e.clientX-sx0,e.clientY-sy0)>9){clearTimeout(rt);rt=0}});
['pointerup','pointercancel'].forEach(v=>document.addEventListener(v,()=>{clearTimeout(rt);rt=0;if(skipR)setTimeout(()=>skipR=0,150)}));
document.addEventListener('pointerdown',e=>{if(fan&&!e.target.closest('.bub')){fan=0;placeItems()}});
addEventListener('resize',layoutB);
items.forEach(it=>{it.st=[{t:it.t,i:it.i,a:it.a}];mkEl(it,0)});layoutB();syncSW();

function applyNew(){dev.classList.toggle('shownew',!!cfg['n:on']);giEl.querySelectorAll('[data-g="g:new"]').forEach(b=>b.classList.toggle('on',!!cfg['n:on']))}
{const G=PG['Global icons'],[u,r]=G[0][2];G[0][2]=[u,...UOPT.map(x=>[x[0],x[1],x[2],x[3]+',FO:g:undo']),r,['incog',"See what's new",'Show a golden dot after menus added in the new version','T,K:g:new']];G.splice(1,1)}
const inInp=e=>{const t=e.target.nodeType==3?e.target.parentElement:e.target;return t&&t.closest&&t.closest('input')};
document.addEventListener('selectstart',e=>{if(!inInp(e))e.preventDefault()});
['copy','cut','contextmenu','dragstart'].forEach(v=>document.addEventListener(v,e=>{if(!inInp(e))e.preventDefault()}));
renderGI();applyNew();syncSW();

const PK=['p:back','p:undo','p:new','p:restart','p:min','p:close'];cfg['p:all']=PK.every(k=>cfg[k])?1:0;
const PBB=[['p:back','back','back'],['p:undo','undo','undo'],['p:new','incog','new'],['p:restart','restart','restart'],['p:min','caret','min'],['p:close','close','close']];
function renderHdr(){if(!act)return;const n=act.st.length>1;$('#pbt').innerHTML=PBB.filter(b=>cfg[b[0]]&&(b[2]!='back'||n)).map(b=>`<button class="ib${b[2]=='new'&&cfg['n:on']?' on':''}" data-a="${b[2]}" aria-label="${b[2]}">${ic(b[1])}</button>`).join('')}
$('#pbt').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a=='back'){act.st.pop();renderPanel()}else if(a=='undo')undoMenu();else if(a=='new'){cfg['n:on']=cfg['n:on']?0:1;saveCfg();applyNew();toast(cfg['n:on']?'Showing what\'s new':'Hidden')}else if(a=='restart')restart();else if(a=='min')closeB();else rmItem(act)});
const _an=applyNew;applyNew=function(){_an();renderHdr()};
function openPage(t,i,a){act&&pnl.classList.contains('o')?bnav(t,i,a):go(t,i,a)}
PG['Panel buttons']=[['Buttons at the top','',[['tools','All buttons','Show or hide every button together','T,K:p:all'],['back','Back','Go up a level inside the panel','T,K:p:back'],['undo','Undo / restore','The undo menu','T,K:p:undo'],['incog',"See what's new",'Golden dots on new menus','T,K:p:new'],['restart','Force restart','Restart the keyboard','T,K:p:restart'],['caret','Minimize','Collapse back to a bubble or tab','T,K:p:min'],['close','Close','Remove the bubble or tab','T,K:p:close']]]];
PG['Global icons'].find(g=>g[0]=='Parallel navigation')[2].push(['','Anchor position','','CP,FO:b:on'],['tools','Panel buttons','Choose which buttons show at the top of a bubble or tab','>,FO:b:on']);
um.addEventListener('pointerdown',e=>{if(!e.target.closest('[data-o="rp"]'))return;umT=setTimeout(()=>{umSkip=1;um.classList.remove('o');openPage('Restore points','save','s');setTimeout(()=>umSkip=0,500)},500)});
['pointerup','pointercancel','pointerleave'].forEach(v=>um.addEventListener(v,()=>clearTimeout(umT)));
document.addEventListener('pointermove',e=>{if(!rsl)return;const el=document.elementFromPoint(e.clientX,e.clientY),b=el&&el.closest('#rec [data-j]');recEl.querySelectorAll('.hv').forEach(x=>x.classList.remove('hv'));rh=b;b&&b.classList.add('hv')});
document.addEventListener('pointerup',()=>{if(!rsl)return;rsl=0;recEl.querySelectorAll('.hv').forEach(x=>x.classList.remove('hv'));if(rh){const x=recents[+rh.dataset.j];rh=null;recEl.classList.remove('o');path([[x.t,x.i,x.a]])}});
document.addEventListener('pointercancel',()=>{rsl=0});
addEventListener('popstate',()=>{if(hp){hp=0;if(act)closeB()}});
renderGI();syncSW();layoutB();

if(cfg['b:pos']>1)cfg['b:pos']=0;
function applyIntro(){dev.classList.toggle('intro',!!cfg['i:on']);applyPic();measure()}
{const P2=PG['Global icons'].find(g=>g[0]=='Parallel navigation')[2],ix=P2.findIndex(r=>r[1]=='Panel buttons');
P2.splice(ix,0,['rows','Drag a tab down to close','Drag a side tab to the bottom of the screen to remove it','T,K:b:tabclose,FO:b:on']);
PG['About'][0][2].splice(1,0,['size','Intro card','A banner with the logo and title on Home','T,K:i:on'],['palette','Custom intro picture','Use your own image behind the logo and icons','T,K:i:pic,FO:i:on'])}
applyIntro();syncSW();layoutB();

function cond(s){const m=s.match(/^(.+?)(!=|=)(.+)$/);return m?(m[2]=='='?String(cfg[m[1]])==m[3]:String(cfg[m[1]])!=m[3]):!!cfg[s]}
function applyFab(){fab.classList.toggle('off',!cfg['f:show'])}
function applyPic(){let u='';try{u=cfg['i:pic']?(localStorage.wmpic||''):''}catch(e){}dev.style.setProperty('--ibg',u?`url(${u})`:'url(intro.jpg)')}
const ifile=$('#ifile');
ifile.addEventListener('change',()=>{const f=ifile.files[0];if(!f)return;const img=new Image(),rd=new FileReader();
rd.onload=()=>{img.onload=()=>{const w=Math.min(1100,img.width),c=document.createElement('canvas');c.width=w;c.height=Math.round(img.height*w/img.width);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
try{localStorage.wmpic=c.toDataURL('image/jpeg',.8);applyPic();toast('Intro picture updated')}catch(e){toast('That picture is too large to save')}};img.src=rd.result};rd.readAsDataURL(f);ifile.value=''});
const mlist=$('#mlist');let gx=0,gy=0,gv=0,graf=0;
function arrows(){menu.classList.toggle('up',mlist.scrollTop>2);menu.classList.toggle('dn',mlist.scrollTop<mlist.scrollHeight-mlist.clientHeight-2)}
function openMenu(c){const R=scr.getBoundingClientRect(),r=c.getBoundingClientRect();menu.style.left=cl2(r.left-R.left,8,R.width-216)+'px';menu.style.top=(r.bottom-R.top+8)+'px';mlist.scrollTop=0;menu.classList.add('o');arrows()}
mlist.addEventListener('scroll',arrows,{passive:true});
menu.querySelectorAll('.mar').forEach(b=>b.addEventListener('click',()=>mlist.scrollBy({top:b.classList.contains('up')?-160:160,behavior:'smooth'})));
function hover(){const el=document.elementFromPoint(gx,gy),b=el&&el.closest('#menu .mm');menu.querySelectorAll('.hv').forEach(x=>x.classList.remove('hv'));hv=b;b&&b.classList.add('hv')}
function gloop(){if(!gest){graf=0;return}const r=mlist.getBoundingClientRect(),z=44;let tg=0;if(gy<r.top+z)tg=-cl2((r.top+z-gy)/z,0,1.6)*12;else if(gy>r.bottom-z)tg=cl2((gy-(r.bottom-z))/z,0,1.6)*12;gv+=(tg-gv)*.14;mlist.scrollTop+=gv;hover();graf=requestAnimationFrame(gloop)}
const PAGEL=[...HOME.flatMap(g=>g[1]).map(r=>({t:r[1],i:r[0],a:r[3]})),{t:'Physical keyboard',i:'kbd2',a:'b'},{t:'Global icons',i:'pin',a:'s'},{t:'Floating keyboard button',i:'kbd',a:'s'},{t:'Parallel navigation',i:'bub',a:'s'},{t:'Intro card',i:'size',a:'s'},{t:'Restore points',i:'save',a:'s'},{t:'Show history',i:'hist',a:'s'}];
PG['Page to open']=[['Settings pages','',PAGEL.map(p=>[p.i,p.t,'','PK',p.a])]];
PG['Global icons']=[PG['Global icons'][0]];
PG['Floating keyboard button']=[['','',[['kbd','Show floating button','The keyboard button that floats on every page','T,K:f:show'],['','Long-press does','','CF,FO:f:show'],['','Pages in the list','','L:f:n:1:10,FO:f:show+f:lp=0'],['tools','Page to open','','>,SV:f:page,FO:f:show+f:lp=2']]]];
PG['Parallel navigation']=[['','',[['bub','Long-press a row','Open a settings page as a bubble or side tab','T,K:b:on'],['','Long-press opens','','C,FO:b:on'],['','Max bubbles','','L:b:max:1:5,FO:b:on'],['','Bubble anchors','','L:b:anc:0:5,FO:b:on+b:mode!=2'],['','Bubble anchor position','','CP,FO:b:on+b:mode!=2'],['tools','Panel buttons','Choose which buttons show at the top of a bubble or tab','>,FO:b:on']]]];
PG['Intro card']=[['','',[['size','Intro card','Show a banner with the logo and title on Home','T,K:i:on'],['palette','Custom intro picture','Off uses the default banner. On lets you pick your own.','T,K:i:pic,FO:i:on'],['plus','Choose picture','Pick an image from your phone','PIC,FO:i:on+i:pic']]]];
PG['About']=[['','',[['pin','Global icons','Shortcuts shown beside search on every page','>'],['kbd','Floating keyboard button','Show it, and choose what a long press does','>'],['bub','Parallel navigation','Open settings pages as bubbles or side tabs','>'],['size','Intro card','A banner with the logo, title and your own picture','>'],['info','Version','WM Keyboard 1.0.0','']]]];
['Parallel navigation','Floating keyboard button','Intro card'].forEach(x=>NEWS.add(x));
applyFab();applyIntro();syncSW();layoutB();
