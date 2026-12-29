// Preguntas al azar. Cada una: {f: expresión, o: [[opción, pista]...] (la primera es la correcta), s: [[paso, fórmula]...]}
const R=String.raw;
const TR=(()=>{const al=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),de=a=>a[al(0,a.length-1)],mcd=(a,b)=>b?mcd(b,a%b):Math.abs(a);
const c=(a,v)=>a===1?v:a===-1?'-'+v:a+v,mas=(a,v='')=>(a<0?'-':'+')+(v&&Math.abs(a)===1?v:Math.abs(a)+v); // coeficientes sin "1x"
const P=(r,a=1)=>`(${c(a,'x')}${mas(r)})`,tri=(s,p)=>'x^2'+(s?mas(s,'x'):'')+mas(p),n=a=>a<0?`(${a})`:a,NO=R`\text{No se puede}`;
// Toma la correcta y las 3 primeras distintas entre sí
const elige=(ok,m)=>{const L=[[ok]];for(const x of m)if(L.length<4&&!L.some(y=>y[0]===x[0]))L.push(x);return L};
const comun=()=>{const t=al(0,2);
 if(t===0){const b=al(2,9)*de([1,1,-1]);return{f:'x^2'+mas(b,'x'),o:elige('x'+P(b),[[`x(x${mas(b,'x')})`,`Al ${Math.abs(b)}x ya le sacaste la x: adentro solo queda ${Math.abs(b)}.`],['x'+P(-b),'Revisa el signo: el de adentro no cambia.'],[`x^2${P(b)}`,'Solo se repite una x, no x².']]),
  s:[['¿Qué se repite? La x.',`x\\cdot x${mas(b)}\\cdot x`],['Sácala y deja adentro lo que sobra.','x'+P(b)]]}}
 if(t===1){const b=al(2,9)*de([1,-1]);return{f:'x^3'+mas(b,'x^2'),o:elige('x^2'+P(b),[['x'+P(b),'Se repiten dos x: sale x².'],['x^2'+P(b).replace(')','x)'),`Al ${Math.abs(b)}x² ya le sacaste x²: adentro solo queda ${Math.abs(b)}.`],['x^2'+P(-b),'Revisa el signo: el de adentro no cambia.']]),
  s:[['¿Qué se repite? x².',`x^2\\cdot x${mas(b)}\\cdot x^2`],['Sácala y deja adentro lo que sobra.','x^2'+P(b)]]}}
 let g=al(2,6),p,q;do{p=al(1,5);q=al(1,7)}while(mcd(p,q)>1||p===q);q*=de([1,-1]);const Q=Math.abs(q);
 return{f:c(g*p,'x^2')+mas(g*q,'x'),o:elige(g+'x'+P(q,p),[[g+'x'+P(g*q,p),`Al ${g*Q}x también hay que dividirlo entre ${g}: queda ${Q}.`],[g+P(q,p),'La x también se repite: sácala.'],[g+'x'+P(-q,p),'Revisa el signo: el de adentro no cambia.']]),
  s:[[`¿Qué se repite? La x. Y ${g*p} y ${g*Q} se dividen entre ${g}.`,`${g}x\\cdot ${c(p,'x')}${mas(q)}\\cdot ${g}x`],[`Saca ${g}x y deja adentro lo que sobra.`,g+'x'+P(q,p)]]}};
const cuad=()=>{const t=al(0,5),a=al(2,10),A=a*a;
 if(t===0)return{no:1,f:'x^2+'+A,o:[[NO],[P(-a)+P(a),`Eso da x² − ${A}. Aquí los cuadrados se suman.`],[P(a)+P(a),`Al multiplicar aparece ${2*a}x, y aquí no hay.`],[P(-a)+P(-a),`Al multiplicar aparece −${2*a}x, y aquí no hay.`]],s:[['¿Son dos cuadrados? Sí. ¿Se restan? No, se suman.','x^2+'+A],['Entonces no se puede factorizar.',NO]]};
 let k=1,b=a;if(t===5){do{k=al(2,5);b=al(1,9)}while(mcd(k,b)>1)}const B=b*b,kk=k*k,f=c(kk,'x^2')+'-'+B;
 return{f,o:elige(P(-b,k)+P(b,k),[[P(-b,k)+P(-b,k),`Con los dos en menos aparece −${2*k*b}x en medio, y aquí no hay.`],k>1?[P(-b,kk)+P(b,kk),`Saca la raíz de ${kk}: es ${k}.`]:[P(-B)+P(B),`Saca la raíz de ${B}: es ${b}.`],[NO,'Sí se puede: son dos cuadrados restándose.']]),
  s:[['¿Son dos cuadrados restándose? Sí. Saca la raíz de cada uno.',`${k>1?`(${k}x)`:'x'}^2-${b}^2`],['Uno con menos y uno con más.',P(-b,k)+P(b,k)]]}};
const par=()=>{let r,s;do{r=al(1,9)*de([1,-1]);s=al(1,9)*de([1,-1])}while(r+s===0||Math.abs(r*s)>48||Math.abs(r*s)<2);return r<s?[r,s]:[s,r]};
const malas=(r,s,pre='')=>{const S=r+s,M=r*s,L=[],pon=(a,b)=>{if(!a||!b||(a+b===S&&a*b===M))return;if(a>b)[a,b]=[b,a];L.push([pre+P(a)+P(b),a*b===M?`${n(a)} y ${n(b)} sí multiplican ${M}, pero suman ${a+b}. Buscas ${S}.`:a+b===S?`${n(a)} y ${n(b)} sí suman ${S}, pero multiplican ${a*b}. Buscas ${M}.`:`${n(a)} y ${n(b)} multiplican ${a*b} y suman ${a+b}. Buscas ${M} y ${S}.`])};
 pon(-r,-s);for(let d=1;d<=9;d++)if(M%d===0&&Math.abs(M/d)<=12&&d!==Math.abs(r)&&d!==Math.abs(s)){pon(d,M/d);break}pon(r,-s);pon(r-1,s+1);pon(-r,s);pon(r+1,s-1);return L};
const trin=()=>{const[r,s]=par();return{f:tri(r+s,r*s),o:elige(P(r)+P(s),malas(r,s)),
  s:[[`Busca dos números que multiplicados den ${r*s} y sumados den ${r+s}. Son ${r} y ${s}.`,P(r)+P(s)],['Comprueba: multiplica de regreso.',`x^2${mas(s,'x')}${mas(r,'x')}${mas(r*s)}`]]}};
const dos=()=>{const g=de(['x','x','x',2,3]),en=(a,b)=>g==='x'?`x^3${a?mas(a,'x^2'):''}${mas(b,'x')}`:`${g}x^2${a?mas(g*a,'x'):''}${mas(g*b)}`,q=g==='x'?'La x se repite':`Todo se divide entre ${g}`;
 if(al(0,1)){const a=al(2,g==='x'?9:7),A=a*a;return{f:en(0,-A),o:elige(g+P(-a)+P(a),[[g+P(-a)+P(-a),'Son dos cuadrados restándose: uno con menos y uno con más.'],[P(-a)+P(a),`Falta algo: ¿dónde quedó ${g==='x'?'la x':'el '+g} que sacaste?`],[g+P(-A)+P(A),`Saca la raíz de ${A}: es ${a}.`]]),
  s:[[q+(g==='x'?': sácala primero.':': sácalo primero.'),`${g}(x^2-${A})`],['Adentro hay dos cuadrados restándose.',g+P(-a)+P(a)]]}}
 let r,s;do[r,s]=par();while(Math.abs(r*s)>24);const M=malas(r,s,g);return{f:en(r+s,r*s),o:elige(g+P(r)+P(s),[M[0],[P(r)+P(s),`Falta algo: ¿dónde quedó ${g==='x'?'la x':'el '+g} que sacaste?`],...M.slice(1)]),
  s:[[q+(g==='x'?': sácala primero.':': sácalo primero.'),`${g}(${tri(r+s,r*s)})`],[`Adentro hay un trinomio. Multiplican ${r*s} y suman ${r+s}: ${r} y ${s}.`,g+P(r)+P(s)]]}};
return{id:'m0-factorizar',titulo:'Factorizar',intro:'Encuentra qué se multiplicó. Sin reloj y sin prisa.',ancha:1,
reglas:[['1. ¿Algo se repite?','Sácalo y deja adentro lo que sobra.','x^2+6x=x(x+6)'],['2. ¿Dos cuadrados restándose?','Uno con menos y uno con más.','x^2-9=(x-3)(x+3)'],['3. ¿Es un trinomio?','Dos números que multiplicados den 6 y sumados den 5.','x^2+5x+6=(x+2)(x+3)']],
logro:'¡Muro terminado!',fin:'Ya sabes factorizar los tres tipos. Lo vas a usar en fracciones parciales.',papel:'Copia cada uno, factorízalo y luego destapa. El orden de los paréntesis no importa.',
escena(svg){ // Muro de 20 azulejos: 4 bloques de 5, uno por nivel
 const T=44,co=i=>Math.floor(i/5),pos=i=>{const b=co(i),j=i%5;return[104+b*150+(j%3)*T,j<3?116:116+T]};
 const az=(i)=>{const[x,y]=pos(i),A=['#1D4ED8','#C2410C','#0E7C66','#B3261E'][co(i)],w=i%5>2?66:T;return`<g class="az"><rect x="${x0(i)}" y="${y}" width="${w}" height="${T}" fill="#fff" stroke="#0B2F38" stroke-width="2"/><g transform="translate(${x0(i)+w/2} ${y+T/2})"><path d="M0-17Q9-8 0 0Q-9-8 0-17M0 17Q9 8 0 0Q-9 8 0 17M-17 0Q-8 9 0 0Q-8-9-17 0M17 0Q8 9 0 0Q8-9 17 0" fill="${A}"/><circle r="5" fill="#FFC93C"/>${[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>`<path d="M${a*w/2} ${b*T/2}h${-a*11}q0 ${-b*0} ${a*11} ${-b*11}z" fill="${A}"/>`).join('')}</g></g>`};
 const x0=i=>{const b=co(i),j=i%5;return 104+b*150+(j<3?j*T:(j-3)*66)};
 svg.innerHTML=`<circle cx="700" cy="70" r="34" fill="#FFF6D6"/><path d="M-2000 214Q-600 150 100 206Q500 150 900 200T3000 190V300H-2000Z" fill="#8CC7B0"/><rect x="84" y="98" width="622" height="154" fill="#FBEBD3"/><path d="M76 98h638" stroke="#C2603C" stroke-width="12" stroke-linecap="round"/>${[0,1,2,3].map(b=>`<rect x="${104+b*150}" y="116" width="132" height="88" fill="none" stroke="#C9A97C" stroke-width="2.5" stroke-dasharray="6 6"/>`).join('')}${Array.from({length:20},(_,i)=>az(i)).join('')}<path d="M-2000 252H3000V300H-2000Z" fill="#0B4F5C"/><path d="M-2000 252H3000" stroke="#FFE14D" stroke-width="3.5"/>
 <g id="quien"><path d="M-6 0V-18M6 0V-18" stroke="#0B2F38" stroke-width="7" stroke-linecap="round"/><path d="M-15-14L-11-46Q0-54 11-46L15-14Z" fill="#B3261E"/><path d="M-8-40V-14H8V-40Z" fill="#FFE14D"/><path d="M10-42L22-56" stroke="#B97A50" stroke-width="6.5" stroke-linecap="round"/><path d="M-14-62Q-16-82 0-82Q16-82 14-62L16-46H8L-8-46H-16Z" fill="#2A1A12"/><circle cy="-62" r="13" fill="#B97A50"/><path d="M-13-66Q-6-78 13-68Q12-80 0-80Q-13-79-13-66Z" fill="#2A1A12"/><circle cx="6" cy="-62" r="2.1" fill="#0B2F38"/><path d="M2-55Q6-52 10-56" fill="none" stroke="#0B2F38" stroke-width="2" stroke-linecap="round"/></g>`;
 return k=>{svg.querySelectorAll('.az').forEach((a,i)=>a.classList.toggle('si',i<k));document.getElementById('quien').style.transform=`translate(${k?k>=20?752:Math.min(752,x0(Math.min(19,k-1))+18):50}px,252px)`}},
niveles:[
 {t:'¿Algo se repite?',d:'Factor común. Sácalo de los dos.',q:comun,p:'¿Cómo se factoriza?'},
 {t:'Dos cuadrados',d:'Diferencia de cuadrados. Cuidado: alguno no se puede.',q:cuad,p:'¿Cómo se factoriza?'},
 {t:'¿Qué dos números?',d:'Trinomios. Multiplican el último y suman el de en medio.',q:trin,p:'¿Cómo se factoriza?'},
 {t:'Dos seguidos',d:'Primero saca lo que se repite, y luego sigue.',q:dos,p:'¿Cómo queda completo?'}]}})();
