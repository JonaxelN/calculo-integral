{const m=document.getElementById('m'),top_=document.getElementById('top'),$=i=>document.getElementById(i);
const K=s=>window.katex?katex.renderToString(s,{throwOnError:false}):s,KD=s=>K('\\displaystyle '+s),META=5,NV=TR.niveles;
let S={v:'ini'},B={};try{B=JSON.parse(localStorage.getItem('m0-transformar')||'{}')}catch{}
const guarda=()=>{try{localStorage.setItem('m0-transformar',JSON.stringify(B))}catch{}};
const mez=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// --- Dibujo: escalera de 20 escalones
const X=i=>70+i*33,Y=i=>246-i*8.4;let d='M-2000 300V252H53';for(let i=1;i<=20;i++)d+=`V${Y(i)}H${X(i)+(i===20?3000:16.5)}`;
let e='<circle cx="190" cy="92" r="46" fill="#FFF1D6"/><path d="M-2000 210Q-900 110 -200 200Q80 120 360 190Q700 90 1100 170T3000 150V300H-2000Z" fill="#F28C5E"/><path d="M-2000 236Q-300 190 200 226Q500 180 900 214T3000 200V300H-2000Z" fill="#D9694A"/>';
for(let n=1;n<=4;n++){const x=X(n*5)+(n===4?34:8);e+=`<path d="M${x} ${Y(n*5)}v-62" stroke="#0B2F38" stroke-width="4"/><path class="ban" d="M${x+1} ${Y(n*5)-62}l${n===4?38:28} 11l${n===4?-38:-28} 11z"/>`}
e+=`<path d="${d}V300Z" fill="#0B4F5C"/><path d="${d}" fill="none" stroke="#FFE14D" stroke-width="3.5"/>
<g id="quien"><path d="M-6 0V-20M7 0V-20" stroke="#0B2F38" stroke-width="8" stroke-linecap="round"/><path d="M-20 -46Q-28 -34 -20 -20H-10V-48Z" fill="#FFE14D"/><path d="M-14 -17V-38Q-14 -52 0 -52Q14 -52 14 -38V-17Z" fill="#0E6070"/><path d="M4 -40L20 -50" stroke="#C98B5E" stroke-width="7" stroke-linecap="round"/><circle cy="-65" r="15" fill="#C98B5E"/><path d="M-16 -64Q-19 -84 0 -83Q17 -83 15 -70Q4 -76 -8 -72Q-10 -64 -16 -64Z" fill="#3B2417"/><circle cx="7" cy="-65" r="2.3" fill="#0B2F38"/><path d="M3 -58Q8 -55 12 -59" fill="none" stroke="#0B2F38" stroke-width="2" stroke-linecap="round"/></g>`;
$('esc').innerHTML=e;const sube=k=>{$('quien').style.transform=`translate(${X(k)}px,${k?Y(k):252}px)`;document.querySelectorAll('.ban').forEach((b,i)=>b.classList.toggle('si',k>=(i+1)*5))};
const ve=s=>{S=s;pinta();scrollTo(0,0)},barra=(a,b)=>{top_.innerHTML=a?`<span>${a}</span><span>${b}</span><button id="salir">Salir</button>`:'';if(a)$('salir').onclick=()=>ve({v:'ini'})};
const pinta=()=>({ini,jugar,logro,papel})[S.v]();
const reglas=`<div class="reglas"><div><b>¿Hay raíz? Vuélvela fracción</b><p>Lo de adentro va arriba; el número de la raíz, abajo.</p><span class="k">${K('\\sqrt[3]{x^2}=x^{\\frac23}')}</span></div><div><b>¿Está abajo? Súbela</b><p>El exponente cambia de signo.</p><span class="k">${K('\\dfrac{1}{x^4}=x^{-4}')}</span></div></div>`;
const listos=()=>B.nivel||[];
const nivel=n=>{S={v:'jugar',n,k:0,ult:''};otra();scrollTo(0,0)};
function otra(){let q;do q=NV[S.n].q();while(q.f===S.ult);Object.assign(S,{q,ult:q.f,ops:mez([0,1,2,3]),mal:[],ok:0,ver:0});pinta()}
function ini(){barra();sube(listos().length*5);m.innerHTML=`<h1>Transformar</h1><p>Dos reglas, sin reloj y sin prisa. Junta ${META} aciertos para pasar cada nivel.</p>${reglas}
${NV.map((x,i)=>`<button class="nivel ${i===[0,1,2,3].find(j=>!listos().includes(j))?'uno':''}" data-n="${i}"><b>Nivel ${i+1}: ${x.t}</b><span>${x.d}</span>${listos().includes(i)?'<i>✓ Listo</i>':''}</button>`).join('')}
<button class="nivel" id="pa"><b>En papel</b><span>12 ejercicios al azar, con respuesta para destapar.</span></button><a class="volver" href="https://jonaxeln.github.io/calculo-integral/#modulo-0">Volver al curso</a>`;
 m.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>nivel(+b.dataset.n));$('pa').onclick=nuevoPapel}
const pasos=q=>`<div class="paso"><b>Un paso a la vez</b><div class="g">${KD(q.f)}</div>${q.s.map(([t,f])=>`<p>${t}</p><div class="g">${KD(f)}</div>`).join('')}</div>`;
function jugar(){const {q,n,k,ok,mal}=S;sube(n*5+k);barra(`Nivel ${n+1}`,`${k} de ${META}`);
 m.innerHTML=`<div class="q"><p>${NV[n].p}</p><div class="f">${K(q.f)}</div></div><div class="pel" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=k?'y':''}"></i>`).join('')}</div>
 <div class="ops">${S.ops.map(i=>`<button data-i="${i}" ${ok||mal.includes(i)?'disabled':''} class="${ok&&!i?'ok':mal.includes(i)?'no':''}">${KD(q.o[i][0])}</button>`).join('')}</div>
 ${ok?`<div id="fb" role="status"><b>${mal.length||S.ver?'¡Eso es!':'¡Bien, a la primera!'}</b>${mal.length||S.ver?'Este no sube escalón, pero ya sabes cómo. Va otro parecido.':''}<br><button id="sig">Siguiente</button></div>`:mal.length?`<div id="fb" class="mal" role="status"><b>Pista</b>${q.o[mal.at(-1)][1]}</div>`:''}
 ${S.ver?pasos(q):ok?'':'<div class="fila"><button id="ay">Ver los pasos</button></div>'}`;
 m.querySelectorAll('.ops button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i)S.mal.push(i);else{S.ok=1;if(!S.mal.length&&!S.ver)S.k++}pinta()});
 if($('ay'))$('ay').onclick=()=>{S.ver=1;pinta();m.querySelector('.paso').scrollIntoView({block:'nearest'})};
 if($('fb'))$('fb').scrollIntoView({block:'nearest'});
 if(ok){$('sig').focus({preventScroll:true});$('sig').onclick=()=>{if(S.k<META){otra();scrollTo(0,0);return}if(!listos().includes(n)){B.nivel=[...listos(),n];guarda()}ve({v:'logro',n})}}}
function logro(){const n=S.n,u=n===NV.length-1;sube((n+1)*5);barra();m.innerHTML=`<div class="fin">Nivel ${n+1}</div><h1>${u?'¡Llegaste hasta arriba!':'¡Listo!'}</h1><p>${u?'Ya sabes quitar el disfraz y volver a ponerlo. Ahora úsalo en las integrales.':'Sigue: '+NV[n+1].t.toLowerCase()+'. '+NV[n+1].d}</p><div class="fila">${u?'<a class="ir" href="../../../tema-2/juegos/quita-el-disfraz/">Ir a Quita el disfraz</a>':`<button class="uno" id="a">Ir al nivel ${n+2}</button>`}<button id="r">Repetir este nivel</button><button id="b">Volver al inicio</button></div>`;
 if($('a'))$('a').onclick=()=>nivel(n+1);$('r').onclick=()=>nivel(n);$('b').onclick=()=>ve({v:'ini'})}
function nuevoPapel(){const L=[],ya=new Set;while(L.length<12){const q=NV[Math.floor(L.length/3)].q();if(!ya.has(q.f)){ya.add(q.f);L.push(q)}}ve({v:'papel',L,ab:[]})}
function papel(){sube(S.ab.length/12*20|0);barra('En papel',`${S.ab.length} de 12`);m.innerHTML=`<h1>En papel</h1><p>Copia cada uno, transfórmalo y luego destapa. En los últimos tres vas al revés: de potencia a raíz o fracción.</p><ol class="papel">${S.L.map((q,i)=>`<li><span>${KD(q.f)}</span>${S.ab.includes(i)?`<span class="r">${KD(q.o[0][0])}</span>`:`<button data-p="${i}">Ver</button>`}</li>`).join('')}</ol><div class="fila"><button class="uno" id="ot">Otros 12</button><button id="b">Volver al inicio</button></div>`;
 m.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{S.ab.push(+b.dataset.p);pinta()});$('ot').onclick=nuevoPapel;$('b').onclick=()=>ve({v:'ini'})}
addEventListener('keydown',e=>{if(e.key>='1'&&e.key<='4'){const b=m.querySelectorAll('.ops button')[e.key-1];if(b&&!b.disabled)b.click()}});
pinta()}
