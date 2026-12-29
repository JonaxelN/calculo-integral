// Motor de los juegos del módulo 2. Cada juego define JUEGO en su datos.js.
{const m=document.getElementById('m'),top_=document.getElementById('top'),$=i=>document.getElementById(i);
const K=s=>window.katex?katex.renderToString(s,{throwOnError:false,trust:true,strict:'ignore'}):s,KD=s=>/^\\text\{[^{}]*\}$/.test(s)?s.slice(6,-1):K('\\displaystyle '+s);
const txt=s=>s.replace(/\$([^$]+)\$/g,(_,x)=>K(x));
const J=JUEGO,{guia:G,nuevos:N}=J,RO=J.ronda,PAS=G.reduce((a,e)=>a+e.p.length,0);
const final=e=>e.fin||e.p[e.p.length-1][1][0][0];
J.escena($('esc'));const sube=t=>J.mueve(Math.max(0,Math.min(1,t)));
let S={v:'ini'},B={};try{B=JSON.parse(localStorage.getItem(J.id)||'{}')}catch{}
const guarda=()=>{try{localStorage.setItem(J.id,JSON.stringify(B))}catch{}};
const mez=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let reloj=0;const para=()=>{clearInterval(reloj);reloj=0};
const ve=s=>{S=s;pinta();scrollTo(0,0)};
const barra=(a,b)=>{top_.innerHTML=a?`<span>${a}</span><span>${b}</span><button id="salir">Salir</button>`:'';if(a)$('salir').onclick=()=>ve({v:'ini'})};
const pinta=()=>{para();({ini,ronda,guia,fin,lista,sol})[S.v]()};
const hechos=()=>B.n||[];
const iniRonda=()=>{const c=Object.entries(RO.toma).flatMap(([g,k])=>mez(RO[g]).slice(0,k).map(q=>[g,...q]));S={v:'ronda',cola:mez(c),hechas:0,bien:0,racha:0,fallos:[],r:null};nueva();scrollTo(0,0)};
const iniGuia=()=>{S={v:'guia',e:0,p:0,h:0,bien:0};paso();scrollTo(0,0)};
function ini(){barra();sube(0);m.innerHTML=`<h1>${J.titulo}</h1><p>${J.intro}</p>${J.antes||''}
<button class="nivel uno" id="b1"><b>Ronda rápida</b><span>${RO.que}</span>${B.r!=null?`<i>Tu récord: ${B.r} de ${RO.n} a la primera</i>`:''}</button>
<button class="nivel" id="b2"><b>Paso a paso</b><span>Ejercicios ${G.map(e=>e.n).join(', ').replace(/, (\d+)$/,' y $1')} de la guía, con pistas.</span>${B.g!=null?`<i>Tu récord: ${B.g} de ${PAS} pasos a la primera</i>`:''}</button>
<button class="nivel" id="b3"><b>Soluciones</b><span>Los ${G.length} ejercicios de la guía explicados. Piensa cada paso y luego destápalo.</span></button>
<button class="nivel" id="b4"><b>${N.length} ejercicios nuevos</b><span>Resuélvelos en papel y compara con la solución.</span>${hechos().length?`<i>Te han salido ${hechos().length} de ${N.length}</i>`:''}</button>
<label for="cr"><input type="checkbox" id="cr" ${B.sin?'':'checked'}> Jugar la ronda con reloj (${RO.seg} segundos)</label>
<a class="volver" href="https://jonaxeln.github.io/calculo-integral/#tema-2">Volver al curso</a>`;
 $('cr').onchange=e=>{B.sin=!e.target.checked;guarda()};
 $('b1').onclick=iniRonda;$('b2').onclick=iniGuia;$('b3').onclick=()=>ve({v:'lista'});$('b4').onclick=()=>ve({v:'lista',b:1})}
// --- Ronda rápida
function nueva(){S.r=null;S.ops=mez(S.cola[0][2].map((_,i)=>i));S.t=RO.seg;pinta()}
const expr=q=>q[0]==='d'||q[1].startsWith('\\int')?q[1]:R`\int ${q[1]}\,dx`;
// Los tipos en RO.tocar se contestan tocando un pedazo de la fórmula, marcado con \htmlData{i=n}{...}
const toca=q=>RO.tocar?.includes(q[0]);
function ronda(){const q=S.cola[0],o=q[2],ya=S.r!=null;sube(S.hechas/RO.n);barra(`${S.hechas} de ${RO.n}`,S.racha>1?`Racha: ${S.racha}`:'');
 m.innerHTML=`<div class="q"><p>${RO.texto[q[0]]}</p><div class="f ${toca(q)?'tocar':''}">${K(expr(q))}</div></div>${B.sin?'':'<div id="t"><div></div></div>'}
 ${toca(q)?'':`<div class="ops ${RO.ancha?.includes(q[0])?'ancha':''}">${S.ops.map(i=>`<button data-i="${i}" ${ya?'disabled':''} class="${ya?(i===0?'ok':i===S.r?'no':''):''}">${KD(o[i])}</button>`).join('')}</div>`}
 ${ya?`<div id="fb" class="${S.r===0?'':'mal'}" role="status"><b>${S.r===0?'¡Bien!':S.r<0?'Se acabó el tiempo':'Todavía no'}</b>${q[3]}${S.r===0?'':' Te la vuelvo a preguntar al final.'}${S.r!==0&&RO.repaso?.[q[0]]?`<br><a class="rep-l" href="${RO.repaso[q[0]]}" target="_blank">Repasar esto</a>`:''}<br><button id="sig">Siguiente</button></div>`:''}`;
 if(toca(q))m.querySelectorAll('.tocar [data-i]').forEach(x=>{const i=+x.dataset.i;if(ya){x.classList.add(i===0?'ok':i===S.r?'no':'nada');return}x.setAttribute('role','button');x.tabIndex=0;x.setAttribute('aria-label','Pedazo '+(i+1));x.onclick=()=>resp(i);x.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();resp(i)}}});
 if(ya){$('sig').onclick=()=>{S.cola.shift();if(S.r!==0)S.cola.push(q);S.cola.length?nueva():acaba('r',S.bien,RO.n)};$('sig').focus({preventScroll:true});$('fb').scrollIntoView({block:'nearest'});return}
 m.querySelectorAll('.ops button').forEach(b=>b.onclick=()=>resp(+b.dataset.i));
 if(!B.sin){const ba=$('t').firstChild,ver=()=>ba.style.width=S.t/RO.seg*100+'%';ver();reloj=setInterval(()=>{if(document.hidden)return;S.t-=.1;ver();if(S.t<=0)resp(-1)},100)}}
function resp(i){const q=S.cola[0],f=S.fallos.includes(q);S.r=i;if(i===0){S.hechas++;S.racha++;if(!f)S.bien++}else{S.racha=0;if(!f)S.fallos.push(q)}pinta()}
// --- Paso a paso
function paso(){S.r=null;S.mal=[];S.ops=mez(G[S.e].p[S.p][1].map((_,i)=>i));pinta()}
function guia(){const e=G[S.e],[t,o]=e.p[S.p],n=e.p.length,ult=S.p===n-1,ok=S.r===0;sube((S.h+(ok?1:0))/PAS);barra(`Ejercicio ${e.n} de la guía`,`${S.e+1} de ${G.length}`);
 m.innerHTML=`<div class="pasos" aria-hidden="true">${e.p.map((_,i)=>`<i class="${i<S.p||(i===S.p&&ok)?'y':''}"></i>`).join('')}</div><div class="q"><div class="f">${K(e.f)}</div><p>${txt(t)}</p></div>
 <div class="ops una">${S.ops.map(i=>`<button data-i="${i}" ${ok||S.mal.includes(i)?'disabled':''} class="${ok&&i===0?'ok':S.mal.includes(i)?'no':''}">${KD(o[i][0])}</button>`).join('')}</div>
 ${S.r==null?'':ok?`<div id="fb" role="status"><b>${ult?'¡Ejercicio resuelto!':'¡Bien!'}</b>${ult&&e.nota?txt(e.nota)+'<br>':''}<button id="sig">${!ult?'Siguiente paso':S.e<G.length-1?'Siguiente ejercicio':'Ver resultado'}</button></div>`:`<div id="fb" class="mal" role="status"><b>Pista</b>${txt(o[S.r][1])}</div>`}<div class="fila"><button id="ayu">No me sale: ver la solución</button></div>`;
 $('ayu').onclick=()=>ve({v:'sol',e:S.e,k:0,de:S});
 m.querySelectorAll('.ops button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;S.r=i;if(i)S.mal.push(i);else if(!S.mal.length)S.bien++;pinta()});
 if($('fb'))$('fb').scrollIntoView({block:'nearest'});
 if(ok){$('sig').focus({preventScroll:true});$('sig').onclick=()=>{S.h++;if(!ult)S.p++;else{S.p=0;S.e++}S.e<G.length?paso():acaba('g',S.bien,PAS);if(ult)scrollTo(0,0)}}}
// --- Soluciones (guía) y ejercicios nuevos (S.b)
function lista(){const b=S.b,L=b?N:G;sube(b?hechos().length/N.length:0);barra(b?'Ejercicios nuevos':'Soluciones',b?`${hechos().length} de ${N.length}`:'');
 m.innerHTML=`<h1>${b?'Ejercicios nuevos':'Soluciones'}</h1><p>${b?'Hazlo completo en papel. Luego compara.':'Elige el ejercicio que quieras ver paso a paso.'}</p>${L.map((e,i)=>`<button class="nivel" data-e="${i}"><b>${b?'Nuevo':'Ejercicio'} ${e.n}</b><span class="h">${K(e.f)}</span>${b&&hechos().includes(e.n)?'<i>✓ Me salió</i>':''}</button>`).join('')}`;
 m.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>ve({v:'sol',b,e:+x.dataset.e,k:0}))}
function sol(){const b=S.b,e=(b?N:G)[S.e],P=e.s,n=P.length,k=S.k;sube(k/n);barra(b?`Nuevo ${e.n}`:`Ejercicio ${e.n}`,`${k} de ${n} pasos`);
 m.innerHTML=`<div class="q"><p>Resuelve la integral:</p><div class="f">${K(e.f)}</div></div>
 ${P.slice(0,k).map(([t,f,x],i)=>`<div class="paso ${i===n-1?'ult':''}"><b>${i+1}. ${txt(t)}</b><div class="g">${KD(f||final(e))}</div><p>${txt(x)}</p></div>`).join('')}
 ${k<n?`<div class="paso pend" id="pend"><b>${k+1}. ${txt(P[k][0])}</b><p>Inténtalo en tu papel antes de destaparlo.</p><button id="ver">Ver este paso</button></div>`:e.nota?`<div class="paso"><p>${txt(e.nota)}</p></div>`:''}
 <div class="fila">${b&&k===n?`<button class="uno" id="sal">${hechos().includes(e.n)?'✓ Me salió (quitar)':'¡Me salió!'}</button>`:''}${S.de?'<button class="uno" id="reg">Regresar al ejercicio</button>':'<button id="lis">Ver otro ejercicio</button>'}${k===n?'<button id="otra">Tapar y repetir</button>':'<button id="todo">Destapar todo</button>'}</div>`;
 if($('sal'))$('sal').onclick=()=>{const ya=hechos().includes(e.n);B.n=ya?B.n.filter(x=>x!==e.n):[...hechos(),e.n];guarda();ya?pinta():ve({v:'lista',b:1})};
 if($('todo'))$('todo').onclick=()=>{S.k=n;pinta();$('otra').focus({preventScroll:true})};
 if($('ver'))$('ver').onclick=()=>{S.k++;pinta();($('ver')||$('otra')).focus({preventScroll:true});m.querySelectorAll('.paso')[k].scrollIntoView({block:'nearest'});$('pend')?.scrollIntoView({block:'nearest'})};
 if($('otra'))$('otra').onclick=()=>ve({...S,k:0});
 if(S.de)$('reg').onclick=()=>ve(S.de);else $('lis').onclick=()=>ve({v:'lista',b})}
function acaba(n,b,de){B[n]=Math.max(B[n]||0,b);guarda();ve({v:'fin',n,b,de,fallos:S.fallos||[]})}
function fin(){sube(1);barra();const {n,b,de,fallos}=S;m.innerHTML=`<div class="fin">${b} de ${de}</div><h1>${b===de?'¡Perfecto!':b>=de*.75?'¡Muy bien!':'Otra vuelta y sale mejor.'}</h1><p>Aciertos a la primera.${fallos.length?' Repasa estas:':''}</p>
 ${fallos.map(q=>`<div class="rep"><span>${K(expr(q))}</span><span>${KD((q[0]==='d'?'= ':q[2][0].startsWith('\\text')?'':'\\to ')+q[2][0])}</span></div>`).join('')}<div class="fila"><button class="uno" id="a">${n==='r'?'Ir a paso a paso':'Ir a los ejercicios nuevos'}</button><button id="o">Jugar otra vez</button><button id="b">Volver al inicio</button></div>`;
 $('a').onclick=n==='r'?iniGuia:()=>ve({v:'lista',b:1});$('o').onclick=n==='r'?iniRonda:iniGuia;$('b').onclick=()=>ve({v:'ini'})}
addEventListener('keydown',e=>{if(e.key>='1'&&e.key<='4'){const b=m.querySelectorAll('.ops button')[e.key-1];if(b&&!b.disabled)b.click()}});
pinta()}
