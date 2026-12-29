{const m=document.getElementById('m'),top_=document.getElementById('top'),$=i=>document.getElementById(i);
const K=s=>window.katex?katex.renderToString(s,{throwOnError:false}):s,KD=s=>K('\\displaystyle '+s),META=5,NV=TR.niveles;
let S={v:'ini'},B={};try{B=JSON.parse(localStorage.getItem(TR.id)||'{}')}catch{}
const guarda=()=>{try{localStorage.setItem(TR.id,JSON.stringify(B))}catch{}};
const mez=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sube=TR.escena($('esc'));
const ve=s=>{S=s;pinta();scrollTo(0,0)},barra=(a,b)=>{top_.innerHTML=a?`<span>${a}</span><span>${b}</span><button id="salir">Salir</button>`:'';if(a)$('salir').onclick=()=>ve({v:'ini'})};
const pinta=()=>({ini,jugar,logro,papel})[S.v]();
const reglas=`<div class="reglas">${TR.reglas.map(([t,p,f])=>`<div><b>${t}</b><p>${p}</p><span class="k">${K(f)}</span></div>`).join('')}</div>`;
const listos=()=>B.nivel||[];
const nivel=n=>{S={v:'jugar',n,k:0,ult:''};otra();scrollTo(0,0)};
function otra(){let q;do q=NV[S.n].q();while(q.f===S.ult);Object.assign(S,{q,ult:q.f,ops:mez([0,1,2,3]),mal:[],ok:0,ver:0});pinta()}
function ini(){barra();sube(listos().length*5);m.innerHTML=`<h1>${TR.titulo}</h1><p>${TR.intro} Junta ${META} aciertos para pasar cada nivel.</p>${reglas}
${NV.map((x,i)=>`<button class="nivel ${i===[0,1,2,3].find(j=>!listos().includes(j))?'uno':''}" data-n="${i}"><b>Nivel ${i+1}: ${x.t}</b><span>${x.d}</span>${listos().includes(i)?'<i>✓ Listo</i>':''}</button>`).join('')}
<button class="nivel" id="pa"><b>En papel</b><span>12 ejercicios al azar, con respuesta para destapar.</span></button><a class="volver" href="https://jonaxeln.github.io/calculo-integral/#modulo-0">Volver al curso</a>`;
 m.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>nivel(+b.dataset.n));$('pa').onclick=nuevoPapel}
const pasos=q=>`<div class="paso"><b>Un paso a la vez</b><div class="g">${KD(q.f)}</div>${q.s.map(([t,f])=>`<p>${t}</p><div class="g">${KD(f)}</div>`).join('')}</div>`;
function jugar(){const {q,n,k,ok,mal}=S;sube(n*5+k);barra(`Nivel ${n+1}`,`${k} de ${META}`);
 m.innerHTML=`<div class="q"><p>${NV[n].p}</p><div class="f">${K(q.f)}</div></div><div class="pel" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=k?'y':''}"></i>`).join('')}</div>
 <div class="ops ${TR.ancha?'ancha':''}">${S.ops.map(i=>`<button data-i="${i}" ${ok||mal.includes(i)?'disabled':''} class="${ok&&!i?'ok':mal.includes(i)?'no':''}">${KD(q.o[i][0])}</button>`).join('')}</div>
 ${ok?`<div id="fb" role="status"><b>${mal.length||S.ver?'¡Eso es!':'¡Bien, a la primera!'}</b>${mal.length||S.ver?'Este no sube escalón, pero ya sabes cómo. Va otro parecido.':''}<br><button id="sig">Siguiente</button></div>`:mal.length?`<div id="fb" class="mal" role="status"><b>Pista</b>${q.o[mal.at(-1)][1]}</div>`:''}
 ${S.ver?pasos(q):ok?'':'<div class="fila"><button id="ay">Ver los pasos</button></div>'}`;
 m.querySelectorAll('.ops button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i)S.mal.push(i);else{S.ok=1;if(!S.mal.length&&!S.ver)S.k++}pinta()});
 if($('ay'))$('ay').onclick=()=>{S.ver=1;pinta();m.querySelector('.paso').scrollIntoView({block:'nearest'})};
 if($('fb'))$('fb').scrollIntoView({block:'nearest'});
 if(ok){$('sig').focus({preventScroll:true});$('sig').onclick=()=>{if(S.k<META){otra();scrollTo(0,0);return}if(!listos().includes(n)){B.nivel=[...listos(),n];guarda()}ve({v:'logro',n})}}}
function logro(){const n=S.n,u=n===NV.length-1;sube((n+1)*5);barra();m.innerHTML=`<div class="fin">Nivel ${n+1}</div><h1>${u?TR.logro||'¡Llegaste hasta arriba!':'¡Listo!'}</h1><p>${u?TR.fin:'Sigue: '+NV[n+1].t.toLowerCase()+'. '+NV[n+1].d}</p><div class="fila">${u?TR.ir||'':`<button class="uno" id="a">Ir al nivel ${n+2}</button>`}<button id="r">Repetir este nivel</button><button id="b">Volver al inicio</button></div>`;
 if($('a'))$('a').onclick=()=>nivel(n+1);$('r').onclick=()=>nivel(n);$('b').onclick=()=>ve({v:'ini'})}
function nuevoPapel(){const L=[],ya=new Set;while(L.length<12){const q=NV[Math.floor(L.length/3)].q();if(!ya.has(q.f)&&!(q.no&&L.some(x=>x.no))){ya.add(q.f);L.push(q)}}ve({v:'papel',L,ab:[]})}
function papel(){sube(S.ab.length/12*20|0);barra('En papel',`${S.ab.length} de 12`);m.innerHTML=`<h1>En papel</h1><p>${TR.papel}</p><ol class="papel">${S.L.map((q,i)=>`<li><span>${KD(q.f)}</span>${S.ab.includes(i)?`<span class="r">${KD(q.o[0][0])}</span>`:`<button data-p="${i}">Ver</button>`}</li>`).join('')}</ol><div class="fila"><button class="uno" id="ot">Otros 12</button><button id="b">Volver al inicio</button></div>`;
 m.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{S.ab.push(+b.dataset.p);pinta()});$('ot').onclick=nuevoPapel;$('b').onclick=()=>ve({v:'ini'})}
addEventListener('keydown',e=>{if(e.key>='1'&&e.key<='4'){const b=m.querySelectorAll('.ops button')[e.key-1];if(b&&!b.disabled)b.click()}});
pinta()}
