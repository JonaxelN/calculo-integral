const R=String.raw,U=s=>`\\htmlClass{caja}{${s}}`;
const IG=R`\text{Igualita, sin dividir}`,LN=R`\text{Igualita, y divides entre ln}`,PO=R`\text{Suma 1 y divide}`,NU=R`\text{Es un número: gana una x}`;
// Ronda: f = ¿de qué familia es?; h = número de adelante; d = quitar el disfraz; i = integral.
// En "h", el cuarto dato es para comprobar: [u, función de afuera].
const JUEGO={id:'c2-exp',titulo:'¿Igualita o no?',
intro:'eˣ se queda igualita al integrar. Descubre cuáles también, cuáles no, y entre qué divides.',
ronda:{n:10,seg:20,que:'Distingue gemelas, quita disfraces y decide entre qué divides.',ancha:'fi',
 toma:{f:3,h:2,d:2,i:3},texto:{f:'¿Qué le pasa al integrar?',h:'La caja está en amarillo. ¿Qué número lleva adelante el resultado?',d:'¿Cómo se ve sin disfraz?',i:'¿Cuál es la integral?'},
 f:[
 [R`e^x`,[IG,LN,PO,NU],'La base es e y el exponente es solo x: se queda igualita.'],
 [R`5^x`,[LN,IG,PO,NU],'La x está arriba, así que se queda igualita. Pero la base es 5: divides entre ln 5.'],
 [R`x^5`,[PO,IG,LN,NU],'La x está abajo: es una potencia, no una exponencial.'],
 [R`2^x`,[LN,IG,PO,NU],'La x está arriba y la base no es e: divides entre ln 2.'],
 [R`x^2`,[PO,LN,IG,NU],'La x está abajo: es una potencia. Suma 1 y divide.'],
 [R`e^2`,[NU,IG,PO,LN],'¡Trampa! No hay ninguna x: e² es un número, como 7. Su integral es e²x + C.'],
 [R`10^x`,[LN,IG,PO,NU],'La x está arriba y la base es 10: divides entre ln 10.'],
 [R`x^{10}`,[PO,LN,IG,NU],'La x está abajo: es una potencia. Queda x¹¹/11 + C.']],
 h:[
 [R`\int e^{${U('5x')}}\,dx`,[R`\frac15`,'5','1',R`\frac16`],'La huella es 5 dx y falta el 5: adelante va ⅕.',['5x','e^x']],
 [R`\int e^{${U(R`\frac{x}{4}`)}}\,dx`,['4',R`\frac14`,'1','-4'],'La huella es ¼ dx. Dividir entre ¼ es multiplicar por 4.',[R`\frac{x}{4}`,'e^x']],
 [R`\int e^{${U('-x')}}\,dx`,['-1','1',R`\frac12`,'-2'],'La huella es −1 dx: solo le pones un menos.',['-x','e^x']],
 [R`\int 3e^{${U('6x')}}\,dx`,[R`\frac12`,'18',R`\frac16`,'2'],'El 3 ya estaba, y divides entre 6: 3/6 = ½.',['6x','e^x']],
 [R`\int x\,e^{${U('x^2')}}\,dx`,[R`\frac12`,'2','1',R`\frac13`],'La huella es 2x dx. Ya está la x y falta el 2.',['x^2','e^x']],
 [R`\int 2^{${U('3x')}}\,dx`,[R`\frac{1}{3\ln2}`,R`\frac13`,R`\frac{\ln2}{3}`,R`\frac{3}{\ln2}`],'Son dos cosas: entre 3 por la huella, y entre ln 2 porque la base no es e.',['3x',R`2^x\ln2`]],
 [R`\int e^{${U('4x-7')}}\,dx`,[R`\frac14`,'4',R`-\frac17`,R`\frac{1}{4x-7}`],'La huella es 4 dx: el −7 no cuenta, porque su derivada es cero.',['4x-7','e^x']]],
 d:[
 [R`\dfrac{1}{e^{2x}}`,[R`e^{-2x}`,R`e^{2x}`,R`e^{\frac{1}{2x}}`,R`-e^{2x}`],'Está abajo: súbela y el exponente cambia de signo.'],
 [R`\sqrt{e^{x}}`,[R`e^{\frac{x}{2}}`,R`e^{2x}`,R`e^{-x}`,R`e^{x+\frac12}`],'La raíz cuadrada divide el exponente entre 2.'],
 [R`\sqrt[3]{e^{6x}}`,[R`e^{2x}`,R`e^{18x}`,R`e^{3x}`,R`e^{6x-3}`],'La raíz cúbica divide el exponente entre 3: 6x entre 3 es 2x.'],
 [R`e^{x}\cdot e^{2x}`,[R`e^{3x}`,R`e^{2x^2}`,R`2e^{3x}`,R`e^{2x}`],'Al multiplicar con la misma base, los exponentes se suman.'],
 [R`(e^{x})^4`,[R`e^{4x}`,R`e^{x^4}`,R`4e^{x}`,R`e^{x+4}`],'Potencia de potencia: los exponentes se multiplican.'],
 [R`\dfrac{e^{5x}}{e^{2x}}`,[R`e^{3x}`,R`e^{7x}`,R`e^{\frac52}`,R`e^{10x}`],'Al dividir, los exponentes se restan: 5x − 2x.'],
 [R`\dfrac{1}{\sqrt{e^{4x}}}`,[R`e^{-2x}`,R`e^{2x}`,R`e^{-8x}`,R`e^{-4x}`],'Son dos disfraces: la raíz deja 2x, y como está abajo lleva menos.']],
 i:[
 [R`e^{7x}`,[R`\frac17e^{7x}+C`,R`7e^{7x}+C`,R`e^{7x}+C`,R`\frac{e^{7x+1}}{7x+1}+C`],'Igualita, y divides entre el 7 del exponente.'],
 [R`4^x`,[R`\frac{4^x}{\ln4}+C`,R`4^x+C`,R`4^x\ln4+C`,R`\frac{4^{x+1}}{x+1}+C`],'Igualita y entre ln 4. Multiplicar por ln 4 es para derivar.'],
 [R`e^{-2x}`,[R`-\frac12e^{-2x}+C`,R`\frac12e^{-2x}+C`,R`-2e^{-2x}+C`,R`-\frac12e^{2x}+C`],'Divides entre −2, y el exponente no cambia.'],
 [R`6e^{3x}`,[R`2e^{3x}+C`,R`18e^{3x}+C`,R`6e^{3x}+C`,R`\frac13e^{3x}+C`],'6 entre 3 es 2. La exponencial, igualita.'],
 [R`3^{2x}`,[R`\frac{3^{2x}}{2\ln3}+C`,R`\frac{3^{2x}}{2}+C`,R`\frac{2\cdot3^{2x}}{\ln3}+C`,R`\frac{3^{2x}}{\ln3}+C`],'Entre 2 por la huella y entre ln 3 por la base.'],
 [R`e^{\frac{x}{2}}`,[R`2e^{\frac{x}{2}}+C`,R`\frac12e^{\frac{x}{2}}+C`,R`e^{\frac{x}{2}}+C`,R`-2e^{\frac{x}{2}}+C`],'Dividir entre ½ es multiplicar por 2.'],
 [R`3x^2e^{x^3}`,[R`e^{x^3}+C`,R`3e^{x^3}+C`,R`x^3e^{x^3}+C`,R`\frac13e^{x^3}+C`],'3x² dx es la huella completa: se vuelve du y desaparece.'],
 [R`e^{x}+x^2`,[R`e^{x}+\frac{x^3}{3}+C`,R`e^{x}+2x+C`,R`e^{x}+\frac{x^2}{\ln x}+C`,R`\frac{e^{x+1}}{x+1}+\frac{x^3}{3}+C`],'Cada una con su regla: eˣ igualita, y a x² le sumas 1 y divides.']]},
guia:[
{n:34,u:'3x+2',f:R`\int 2e^{3x+2}\,dx`,p:[
 ['¿Quién es la caja y cuál es su huella?',[[R`u=3x+2,\quad du=3\,dx`],[R`u=e^{3x+2}`,'La caja es solo el exponente, no toda la exponencial.'],[R`u=3x+2,\quad du=5\,dx`,'La derivada de 3x es 3, y la del 2 es cero.']]],
 ['¿Cómo queda con u?',[[R`\frac23\int e^u\,du`],[R`6\int e^u\,du`,'El 3 de la huella va adentro. Afuera va ⅓, por el 2 que ya estaba.'],[R`2\int e^u\,du`,'du trae un 3 que no está en la integral.']]],
 ['Integra y regresa a x. ¿Cuál es el resultado?',[[R`\frac23e^{3x+2}+C`],[R`\frac23e^{3x+3}+C`,'A la exponencial no se le suma 1: se queda igualita.'],[R`\frac{2e^{3x+2}}{3x+2}+C`,'Divides entre el número de la huella, que es 3, no entre todo el exponente.']]]],
 s:[['¿Quién es la caja y cuál es su huella?',R`u=3x+2\qquad du=3\,dx`,'En las exponenciales, la caja es todo el exponente.'],
 ['¿Qué número falta y qué pones afuera?',R`\frac23\int e^u\,du`,'Falta un 3, así que va ⅓ afuera. El 2 también espera ahí: 2 · ⅓ = ⅔.'],
 ['Integra. ¿Qué le pasa a la exponencial?',R`\frac23e^u+C`,'Nada: se queda igualita.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'El exponente vuelve completo.']]},
{n:42,u:'2x-3',f:R`\int 8^{2x-3}\,dx`,p:[
 ['¿Quién es la caja y cuál es su huella?',[[R`u=2x-3,\quad du=2\,dx`],[R`u=2x-3,\quad du=2x\,dx`,'La derivada de 2x es 2, ya sin x.'],[R`u=8^{2x-3}`,'La caja es solo el exponente.']]],
 ['¿Cómo queda con u?',[[R`\frac12\int 8^u\,du`],[R`2\int 8^u\,du`,'El 2 va adentro. Afuera va su contrario.'],[R`\int 8^u\,du`,'du trae un 2 que no está en la integral.']]],
 ['Integra y regresa a x. ¿Cuál es el resultado?',[[R`\frac{8^{2x-3}}{2\ln8}+C`],[R`\frac{8^{2x-3}}{2}+C`,'La base no es e: falta dividir entre ln 8.'],[R`\frac{8^{2x-2}}{2x-2}+C`,'Eso es de las potencias. Aquí la x está arriba: se queda igualita.']]]],
 nota:'Ojo: la guía impresa trae otra respuesta en el 42, pero es una errata. Esta es la correcta.',
 s:[['¿Quién es la caja y cuál es su huella?',R`u=2x-3\qquad du=2\,dx`,'La caja es todo el exponente.'],
 ['¿Qué número falta y qué pones afuera?',R`\frac12\int 8^u\,du`,'Falta un 2: afuera va ½.'],
 ['La base es 8. ¿Cómo se integra?',R`\frac12\cdot\frac{8^u}{\ln8}+C`,'Igualita, y como la base no es e, divides entre ln 8.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'Los dos divisores se juntan abajo: 2 por ln 8.']]},
{n:41,u:'-3x',f:R`\int\dfrac{dx}{8^{3x}}`,p:[
 ['Primero quita el disfraz. ¿Cómo queda?',[[R`\int 8^{-3x}\,dx`],[R`\int 8^{3x}\,dx`,'Al subirla, el exponente cambia de signo.'],[R`\int -8^{3x}\,dx`,'El menos va en el exponente, no adelante.']]],
 ['La caja es −3x. ¿Cómo queda con u?',[[R`-\frac13\int 8^u\,du`],[R`\frac13\int 8^u\,du`,'La huella es −3 dx: el menos también cuenta.'],[R`-3\int 8^u\,du`,'El −3 va adentro. Afuera va su contrario.']]],
 ['Integra y regresa la exponencial abajo. ¿Cuál es el resultado?',[[R`-\frac{1}{3\ln8\cdot8^{3x}}+C`],[R`-\frac{1}{3\cdot8^{3x}}+C`,'La base no es e: falta dividir entre ln 8.'],[R`\frac{1}{3\ln8\cdot8^{3x}}+C`,'Se perdió el menos de la huella.']]]],
 s:[['La exponencial está abajo. ¿Cómo se ve sin disfraz?',R`\int 8^{-3x}\,dx`,'Súbela y cambia el signo del exponente.'],
 ['¿Quién es la caja y cuál es su huella?',R`u=-3x\qquad du=-3\,dx`,'El menos es parte de la caja.'],
 ['Cambia todo a u e integra.',R`-\frac13\cdot\frac{8^u}{\ln8}+C`,'Afuera va −⅓, y entre ln 8 porque la base no es e.'],
 ['Regresa a x y baja la exponencial. ¿Cuál es el resultado?',0,'8 a la −3x vuelve abajo como 8 a la 3x.']]},
{n:44,f:R`\int\dfrac{e^{4x}-5}{e^{2x}}\,dx`,p:[
 ['Abajo hay un solo término: separa. ¿Cómo queda?',[[R`\int(e^{2x}-5e^{-2x})\,dx`],[R`\int(e^{2x}-5)\,dx`,'El 5 también se divide entre la exponencial de abajo.'],[R`\int(e^{2}-5e^{-2x})\,dx`,'Los exponentes se restan: 4x − 2x = 2x. La x no se va.']]],
 [R`¿Cuál es la integral de $-5e^{-2x}$?`,[[R`\frac52e^{-2x}`],[R`-\frac52e^{-2x}`,'Divides −5 entre −2: menos entre menos da más.'],[R`10e^{-2x}`,'Esa es la derivada. Al integrar se divide.']]],
 ['Junta los dos términos. ¿Cuál es el resultado?',[[R`\frac12e^{2x}+\frac52e^{-2x}+C`],[R`2e^{2x}+\frac52e^{-2x}+C`,'En el primero también divides entre 2.'],[R`\frac12e^{2x}+\frac52e^{2x}+C`,'El segundo exponente es −2x, y se queda igualito.']]]],
 nota:'La guía lo escribe con el ½ afuera de un paréntesis. Es lo mismo.',
 s:[['Abajo hay un solo término. ¿Cómo separas la fracción?',R`\int\left(\frac{e^{4x}}{e^{2x}}-\frac{5}{e^{2x}}\right)dx`,'Cada término de arriba se lleva su propia exponencial abajo.'],
 ['Quita los disfraces. ¿Qué queda?',R`\int(e^{2x}-5e^{-2x})\,dx`,'En el primero se restan los exponentes, y en el segundo la exponencial sube.'],
 ['Integra cada una: igualita, entre su número.',R`\frac{e^{2x}}{2}-\frac{5e^{-2x}}{-2}+C`,'La primera entre 2 y la segunda entre −2.'],
 ['Acomoda los signos. ¿Cuál es el resultado?',0,'Menos entre menos da más.']]},
{n:43,u:'x^{-2}',f:R`\int\dfrac{e^{\frac{1}{x^2}}}{x^3}\,dx`,p:[
 ['El exponente es 1/x², o sea x⁻². ¿Cuál es su huella?',[[R`du=-2x^{-3}\,dx`],[R`du=2x^{-3}\,dx`,'El −2 baja con todo y su signo.'],[R`du=-2x^{-1}\,dx`,'Al derivar restas 1: −2 − 1 = −3.']]],
 ['x⁻³ es 1/x³, y ya está ahí. ¿Cómo queda con u?',[[R`-\frac12\int e^u\,du`],[R`-2\int e^u\,du`,'El −2 va adentro. Afuera va su contrario.'],[R`\frac12\int e^u\,du`,'Falta un −2: el menos también cuenta.']]],
 ['Integra y regresa a x. ¿Cuál es el resultado?',[[R`-\frac12e^{\frac{1}{x^2}}+C`],[R`-\frac12e^{-\frac{2}{x^3}}+C`,'El exponente se queda igualito: no se deriva.'],[R`-\frac{1}{2x^3}e^{\frac{1}{x^2}}+C`,'El 1/x³ era parte de la huella: se fue con du.']]]],
 s:[['El exponente está disfrazado. ¿Cómo se ve la caja?',R`u=x^{-2}`,'1/x² es x a la −2.'],
 ['¿Cuál es su huella?',R`du=-2x^{-3}\,dx`,'El −2 baja, y −2 − 1 = −3. Eso es −2/x³.'],
 ['¿Qué número falta? Cambia todo a u.',R`-\frac12\int e^u\,du`,'Ya está 1/x³ y falta el −2: afuera va −½.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'Igualita, con su exponente 1/x².']]}],
nuevos:[
{n:1,u:'2x',f:R`\int 5e^{2x}\,dx`,fin:R`\frac52e^{2x}+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=2x\qquad du=2\,dx`,'La caja es el exponente.'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac52\int e^u\,du`,'El 5 espera afuera, y divides entre 2.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'La exponencial, igualita.']]},
{n:2,u:'1-4x',f:R`\int e^{1-4x}\,dx`,fin:R`-\frac14e^{1-4x}+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=1-4x\qquad du=-4\,dx`,'La derivada del 1 es cero, y la de −4x es −4.'],
 ['¿Qué número falta? Cambia todo a u.',R`-\frac14\int e^u\,du`,'El menos también cuenta.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'El exponente vuelve completo.']]},
{n:3,u:'5x+1',f:R`\int 3^{5x+1}\,dx`,fin:R`\frac{3^{5x+1}}{5\ln3}+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=5x+1\qquad du=5\,dx`,'La caja es todo el exponente.'],
 ['La base es 3. Cambia a u e integra.',R`\frac15\cdot\frac{3^u}{\ln3}+C`,'Entre 5 por la huella, y entre ln 3 por la base.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'Los dos divisores se juntan abajo.']]},
{n:4,u:'x^3+1',f:R`\int x^2e^{x^3+1}\,dx`,fin:R`\frac13e^{x^3+1}+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=x^3+1\qquad du=3x^2\,dx`,'La x² de afuera es parte de la huella.'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac13\int e^u\,du`,'Ya está x² y falta el 3.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'La x² no aparece: se fue con du.']]},
{n:5,f:R`\int\dfrac{e^{3x}+2}{e^{x}}\,dx`,fin:R`\frac12e^{2x}-2e^{-x}+C`,s:[
 ['Abajo hay un solo término. ¿Cómo queda al separar?',R`\int(e^{2x}+2e^{-x})\,dx`,'3x − x = 2x, y la segunda sube con signo menos.'],
 ['Integra cada una: igualita, entre su número.',R`\frac{e^{2x}}{2}+\frac{2e^{-x}}{-1}+C`,'La primera entre 2 y la segunda entre −1.'],
 ['Acomoda. ¿Cuál es el resultado?',0,'2 entre −1 es −2.']]},
{n:6,u:'e^{2x}+7',f:R`\int\dfrac{e^{2x}}{e^{2x}+7}\,dx`,fin:R`\frac12\ln|e^{2x}+7|+C`,s:[
 ['¡Cuidado! ¿Quién es la caja esta vez?',R`u=e^{2x}+7\qquad du=2e^{2x}\,dx`,'¡Trampa! La caja es todo lo de abajo, y arriba está su huella.'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac12\int\frac{du}{u}`,'Falta un 2: afuera va ½.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'1/u da logaritmo, no exponencial.']]}],
// Dibujo: 10 casas que crecen como eˣ, con su reflejo igualito en el lago
escena(svg){const col=['#FF6B4A','#FFF1D6','#2F8791','#FFBE73','#C8584A'],te=['#8E2F22','#C8584A','#0B4F5C','#A8542E','#5E211B'];
 let s='';for(let i=-14;i<26;i++)s+=`<circle cx="${i*83+((i*37)%50)}" cy="${8+((i*i*29)%62)}" r="${1.5+(i&1)}" fill="#FFF1D6"/>`;
 s+='<circle cx="120" cy="62" r="34" fill="#FFF1D6"/><circle cx="110" cy="54" r="6" fill="#E6D3AF"/><circle cx="130" cy="72" r="9" fill="#E6D3AF"/><path d="M-2000 150Q-900 60 -200 146Q120 84 420 150Q760 70 1100 140T3000 120V200H-2000Z" fill="#2A4468"/><path d="M-2000 196H3000V300H-2000Z" fill="#0B4F5C"/>';
 let ca='',re='';for(let i=0;i<10;i++){const x=70+i*70,a=30*Math.exp(i*.14),n=Math.floor((a-8)/20);let v='';for(let k=0;k<n;k++)for(const c of[-15,5])v+=`<rect class="luz" x="${c}" y="${-a+9+k*20}" width="10" height="12" rx="2"/>`;
  const g=`<path d="M-24 0V${-a}H24V0Z" fill="${col[i%5]}"/><path d="M10 0V${-a}H24V0Z" fill="#17324F" opacity=".14"/><path d="M-30 ${-a}L0 ${-a-24}L30 ${-a}Z" fill="${te[i%5]}"/>${v}`;
  ca+=`<g class="casa" transform="translate(${x} 192)">${g}</g>`;re+=`<g class="casa refl" transform="translate(${x} 200) scale(1 -.55)">${g}</g>`}
 s+=re+'<path d="M-2000 190H3000V200H-2000Z" fill="#E07A3F"/><path d="M-2000 199H3000" stroke="#8E2F22" stroke-width="3"/>'+ca;
 for(const [x,y,w] of[[-300,222,120],[-90,246,90],[90,232,70],[300,252,110],[470,226,60],[640,264,120],[860,230,100],[1080,250,140]])s+=`<path d="M${x} ${y}h${w}" stroke="#2F8791" stroke-width="3" stroke-linecap="round"/>`;
 svg.innerHTML=s},
mueve(t){const k=Math.round(t*10);for(const q of['.casa:not(.refl)','.refl'])document.querySelectorAll(q).forEach((e,i)=>e.classList.toggle('on',i<k))}};
