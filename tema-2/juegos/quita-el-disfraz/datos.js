const R=String.raw;
// Ronda: [expresión, [correcta, distractores...], explicación]. En "d" se busca una expresión igual; en "i" y "l", la integral.
const JUEGO={id:'c2-disfraz',titulo:'Quita el disfraz',
intro:'Raíces y fracciones son potencias disfrazadas. Quítales el disfraz, suma 1, divide y no olvides + C.',
antes:'<p>¿Se complican las raíces y las fracciones? Practica primero <a href="../../../modulo-0/juegos/transformar/">Transformar</a>, sin reloj.</p>',
ronda:{repaso:{d:'../../../modulo-0/juegos/transformar/'},n:10,seg:20,que:'Potencias, integrales y logaritmos mezclados. Lo que falles regresa al final.',
 toma:{d:5,i:3,l:2},texto:{d:'¿Cómo se ve sin disfraz?',i:'¿Cuál es la integral?',l:'¿Cuál es la integral?'},
 d:[
 [R`\dfrac{1}{x^4}`,[R`x^{-4}`,R`x^{4}`,R`x^{\frac14}`,R`-x^{4}`],'Si la x está abajo, súbela y el exponente cambia de signo.'],
 [R`\sqrt{x}`,[R`x^{\frac12}`,R`x^{2}`,R`x^{-2}`,R`x^{-\frac12}`],'La raíz cuadrada es el exponente ½.'],
 [R`\sqrt[3]{x^2}`,[R`x^{\frac23}`,R`x^{\frac32}`,R`x^{6}`,R`x^{-\frac23}`],'El 2 de la potencia va arriba y el 3 de la raíz va abajo.'],
 [R`\dfrac{1}{\sqrt{x}}`,[R`x^{-\frac12}`,R`x^{\frac12}`,R`x^{-2}`,R`x^{2}`],'Son dos disfraces: la raíz es ½, y como está abajo lleva signo menos.'],
 [R`\dfrac{1}{\sqrt[3]{x}}`,[R`x^{-\frac13}`,R`x^{\frac13}`,R`x^{-3}`,R`x^{3}`],'La raíz cúbica es ⅓, y como está abajo lleva signo menos.'],
 [R`\dfrac{5}{x^3}`,[R`5x^{-3}`,R`5x^{3}`,R`\frac15x^{-3}`,R`5x^{\frac13}`],'Solo sube la x. El 5 ya estaba arriba, así que se queda igual.'],
 [R`x\sqrt{x}`,[R`x^{\frac32}`,R`x^{\frac12}`,R`x^{2}`,R`x^{-\frac12}`],'Al multiplicar, los exponentes se suman: 1 + ½ = 3/2.'],
 [R`\sqrt{x^5}`,[R`x^{\frac52}`,R`x^{\frac25}`,R`x^{10}`,R`x^{-\frac52}`],'El 5 va arriba y el 2 de la raíz cuadrada va abajo.'],
 [R`\dfrac{1}{\sqrt{x^3}}`,[R`x^{-\frac32}`,R`x^{-\frac23}`,R`x^{\frac32}`,R`x^{-6}`],'La raíz da 3/2, y como está abajo lleva signo menos.'],
 [R`\dfrac{x^3+x}{x}`,[R`x^2+1`,R`x^3+1`,R`x^2+x`,R`x^2`],'Divide cada término entre x: x³/x = x² y x/x = 1.']],
 i:[
 [R`x^5`,[R`\frac{x^6}{6}+C`,R`5x^4+C`,R`\frac{x^6}{5}+C`,R`\frac{x^6}{6}`],'5 + 1 = 6, y divides entre ese 6. Siempre con + C.'],
 [R`x^{-3}`,[R`-\frac{1}{2x^2}+C`,R`-\frac{1}{4x^4}+C`,R`\frac{1}{2x^2}+C`,R`-\frac{1}{3x^2}+C`],'−3 + 1 = −2, y divides entre −2. Luego la x regresa abajo.'],
 [R`x^{\frac13}`,[R`\frac34x^{\frac43}+C`,R`\frac43x^{\frac43}+C`,R`\frac34x^{\frac13}+C`,R`\frac13x^{-\frac23}+C`],'⅓ + 1 = 4/3. Dividir entre 4/3 es multiplicar por ¾.'],
 [R`7`,[R`7x+C`,R`7+C`,R`C`,R`\frac{7x^2}{2}+C`],'Un número solito gana una x.'],
 [R`4x`,[R`2x^2+C`,R`4x^2+C`,R`4+C`,R`x^2+C`],'x se vuelve x²/2, y 4 entre 2 es 2.'],
 [R`x^{-\frac12}`,[R`2\sqrt{x}+C`,R`\frac12\sqrt{x}+C`,R`-2\sqrt{x}+C`,R`-\frac23x^{-\frac32}+C`],'−½ + 1 = ½. Dividir entre ½ es multiplicar por 2.'],
 [R`10x^4`,[R`2x^5+C`,R`10x^5+C`,R`40x^3+C`,R`2x^5`],'4 + 1 = 5, y 10 entre 5 es 2. Siempre con + C.']],
 l:[
 [R`\dfrac{1}{x}`,[R`\ln|x|+C`,R`-\frac{1}{x^2}+C`,R`\frac{1}{x}+C`,R`1+C`],'Es la excepción: con exponente −1 tendrías que dividir entre cero. Por eso sale logaritmo.'],
 [R`\dfrac{1}{x^2}`,[R`-\frac{1}{x}+C`,R`\ln|x^2|+C`,R`\frac{1}{x}+C`,R`-\frac{1}{3x^3}+C`],'Aquí no hay logaritmo: el exponente es −2, así que sumas 1 y divides entre −1.'],
 [R`\dfrac{3}{x}`,[R`3\ln|x|+C`,R`\ln|3x|+C`,R`-\frac{3}{x^2}+C`,R`\frac13\ln|x|+C`],'El 3 espera afuera, y 1/x da logaritmo.'],
 [R`x^{-1}`,[R`\ln|x|+C`,R`-x^{-2}+C`,R`x^{0}+C`,R`-\ln|x|+C`],'x⁻¹ es 1/x: la única potencia que da logaritmo.'],
 [R`\dfrac{1}{5x}`,[R`\frac15\ln|x|+C`,R`5\ln|x|+C`,R`\ln|5x|+C`,R`-\frac{1}{5x^2}+C`],'Es ⅕ por 1/x. El ⅕ espera afuera.']]},
// Ejercicios de la guía. En p, la primera opción es la correcta y las demás traen su pista. s = solución explicada (0 = respuesta final).
guia:[
{n:13,f:R`\int\dfrac{5}{x^3}\,dx`,p:[
 ['Primero quita el disfraz. ¿Cómo queda?',[[R`\int 5x^{-3}\,dx`],[R`\int 5x^{3}\,dx`,'Al subir la x, el exponente cambia de signo.'],[R`\int \frac15x^{-3}\,dx`,'El 5 ya estaba arriba, así que se queda igual.']]],
 ['Suma 1 y divide. ¿Cuál es?',[[R`5\cdot\frac{x^{-2}}{-2}+C`],[R`5\cdot\frac{x^{-4}}{-4}+C`,'Le restaste 1, y eso es para derivar. Aquí: −3 + 1 = −2.'],[R`5\cdot\frac{x^{-2}}{-3}+C`,'Divide entre el exponente nuevo, no entre el viejo.']]],
 ['Regresa la x abajo. ¿Cuál es el resultado?',[[R`-\frac{5}{2x^2}+C`],[R`-\frac{5x^2}{2}+C`,'El exponente −2 manda la x abajo.'],[R`-\frac{5}{2x^2}`,'¡Se te olvidó + C!']]]],
 s:[['La x está abajo. ¿Cómo se ve sin disfraz?',R`\int 5x^{-3}\,dx`,'Sube la x y cambia el signo del exponente. El 5 se queda.'],
 ['Suma 1 al exponente. ¿Cuánto da?',R`-3+1=-2`,'Con negativos: debes 3, pagas 1 y todavía debes 2.'],
 ['Divide entre ese número nuevo.',R`5\cdot\frac{x^{-2}}{-2}+C`,'El 5 solo espera al frente.'],
 ['Regresa la x abajo. ¿Cuál es el resultado?',0,'x⁻² es 1/x², y el menos pasa al frente.']]},
{n:5,f:R`\int\dfrac{x^3-4x^2+8}{x^2}\,dx`,p:[
 ['Abajo hay un solo término: divide cada uno de arriba entre x². ¿Cómo queda?',[[R`\int(x-4+8x^{-2})\,dx`],[R`\int(x-4+8)\,dx`,'El 8 también se divide entre x².'],[R`\int(x-4x^2+8)\,dx`,'Divide los tres términos, no solo el primero.']]],
 ['Integra término por término. ¿Cuál es?',[[R`\frac{x^2}{2}-4x+\frac{8x^{-1}}{-1}+C`],[R`\frac{x^2}{2}-4x+\frac{8x^{-3}}{-3}+C`,'Al último le restaste 1. Es −2 + 1 = −1.'],[R`\frac{x^2}{2}-4+\frac{8x^{-1}}{-1}+C`,'Un número solito gana una x.']]],
 ['Acomódalo. ¿Cuál es el resultado?',[[R`\frac{x^2}{2}-4x-\frac{8}{x}+C`],[R`\frac{x^2}{2}-4x+\frac{8}{x}+C`,'Dividir entre −1 cambia el signo.'],[R`\frac{x^2}{2}-4x-8x+C`,'x⁻¹ es 1/x, así que la x va abajo.']]]],
 s:[['Abajo hay un solo término. ¿Cómo separas la fracción?',R`\int\left(\frac{x^3}{x^2}-\frac{4x^2}{x^2}+\frac{8}{x^2}\right)dx`,'Cada término de arriba se lleva su propio x² abajo.'],
 ['Simplifica cada pedazo. ¿Qué queda?',R`\int(x-4+8x^{-2})\,dx`,'Al dividir, los exponentes se restan: 3 − 2 = 1 y 2 − 2 = 0.'],
 ['Integra término por término.',R`\frac{x^2}{2}-4x+\frac{8x^{-1}}{-1}+C`,'El −4 solito gana una x. En el último, −2 + 1 = −1.'],
 ['Acomódalo. ¿Cuál es el resultado?',0,'Dividir entre −1 cambia el signo, y x⁻¹ es 1/x.']]},
{n:12,f:R`\int\left(\dfrac{4}{\sqrt[3]{x}}-\dfrac{3}{\sqrt{x}}-x^5\right)dx`,p:[
 ['Quita los disfraces. ¿Cómo queda?',[[R`\int(4x^{-\frac13}-3x^{-\frac12}-x^5)\,dx`],[R`\int(4x^{\frac13}-3x^{\frac12}-x^5)\,dx`,'Las raíces están abajo: al subirlas, el exponente es negativo.'],[R`\int(4x^{-3}-3x^{-2}-x^5)\,dx`,'Una raíz es una fracción: la cúbica es ⅓ y la cuadrada es ½.']]],
 ['Suma 1 a cada exponente. ¿Cuáles quedan?',[[R`x^{\frac23},\;\; x^{\frac12},\;\; x^6`],[R`x^{-\frac43},\;\; x^{-\frac32},\;\; x^4`,'Les restaste 1, y eso es para derivar.'],[R`x^{\frac43},\;\; x^{\frac32},\;\; x^6`,'Cuidado con el signo: −⅓ + 1 = ⅔, y −½ + 1 = ½.']]],
 ['Divide y regresa a raíces. ¿Cuál es el resultado?',[[R`6\sqrt[3]{x^2}-6\sqrt{x}-\frac{x^6}{6}+C`],[R`\frac83\sqrt[3]{x^2}-\frac32\sqrt{x}-\frac{x^6}{6}+C`,'Dividir entre ⅔ es multiplicar por 3/2: 4 por 3/2 es 6. Con ½ pasa igual.'],[R`6\sqrt[3]{x^2}-6\sqrt{x}-5x^4+C`,'El último lo derivaste en vez de integrarlo.']]]],
 s:[['Hay dos raíces abajo. ¿Cómo se ven sin disfraz?',R`\int(4x^{-\frac13}-3x^{-\frac12}-x^5)\,dx`,'La raíz cúbica es ⅓, la cuadrada es ½, y las dos llevan menos porque estaban abajo.'],
 ['Suma 1 a cada exponente.',R`\begin{aligned}-\tfrac13+1&=\tfrac23\\-\tfrac12+1&=\tfrac12\\5+1&=6\end{aligned}`,'Truco: 1 es lo mismo que 3/3 o que 2/2.'],
 ['Divide cada uno entre su exponente nuevo.',R`4\cdot\frac32x^{\frac23}-3\cdot2x^{\frac12}-\frac{x^6}{6}+C`,'Dividir entre una fracción es multiplicar por ella volteada.'],
 ['Multiplica y regresa a raíces. ¿Cuál es el resultado?',0,'4 por 3/2 es 6, y 3 por 2 es 6.']]},
{n:21,f:R`\int\dfrac{x^2-8x+15}{x-3}\,dx`,p:[
 ['Abajo hay dos términos, así que no puedes separar. Factoriza arriba. ¿Cuál es?',[[R`(x-3)(x-5)`],[R`(x+3)(x+5)`,'Eso da +8x en medio, y aquí es −8x.'],[R`(x-1)(x-15)`,'Eso da −16x en medio. Busca dos números que sumen −8.']]],
 ['Cancela lo que se repite. ¿Qué queda?',[[R`\int(x-5)\,dx`],[R`\int(x-3)\,dx`,'El x − 3 es justo el que se cancela.'],[R`\int\frac{x-5}{x-3}\,dx`,'Al cancelar, el x − 3 de abajo también se va.']]],
 ['Ya no hay disfraz. ¿Cuál es el resultado?',[[R`\frac{x^2}{2}-5x+C`],[R`\frac{x^2}{2}-5+C`,'Un número solito gana una x.'],[R`x^2-5x+C`,'Al sumar 1 también divides: x²/2.']]]],
 s:[['Abajo hay dos términos y no se puede separar. ¿Qué dos números multiplican 15 y suman −8?',R`-3\;\text{ y }\;-5`,'(−3)(−5) = 15, y −3 − 5 = −8.'],
 ['Factoriza y cancela. ¿Qué queda?',R`\int\frac{(x-3)(x-5)}{x-3}\,dx=\int(x-5)\,dx`,'El x − 3 está arriba multiplicando y también abajo, así que se va.'],
 ['Integra. ¿Cuál es el resultado?',0,'x se vuelve x²/2, y el −5 solito gana una x.']]},
{n:6,f:R`\int\left(\dfrac{2}{x^3}-\dfrac{5x}{\sqrt[3]{x^2}}+3\right)dx`,p:[
 ['El de en medio trae x arriba y abajo. ¿A qué es igual?',[[R`5x^{\frac13}`],[R`5x^{\frac53}`,'Al dividir, los exponentes se restan: 1 − ⅔ = ⅓.'],[R`5x^{-\frac23}`,'Te faltó contar la x de arriba: 1 − ⅔ = ⅓.']]],
 [R`Ya es $\int(2x^{-3}-5x^{1/3}+3)\,dx$. ¿Cuál es la integral de $5x^{1/3}$?`,[[R`\frac{15}{4}x^{\frac43}`],[R`\frac{20}{3}x^{\frac43}`,'Dividir entre 4/3 es multiplicar por ¾, no por 4/3.'],[R`\frac53x^{-\frac23}`,'Esa es la derivada. Aquí se suma 1.']]],
 ['Junta los tres términos. ¿Cuál es el resultado?',[[R`-\frac{1}{x^2}-\frac{15}{4}\sqrt[3]{x^4}+3x+C`],[R`-\frac{1}{x^2}+\frac{15}{4}\sqrt[3]{x^4}+3x+C`,'El término de en medio iba restando, y sigue restando.'],[R`-\frac{1}{x^2}-\frac{15}{4}\sqrt[3]{x^4}+3+C`,'El 3 solito gana una x.']]]],
 nota:'Ojo: la guía impresa pone + en el término de en medio, pero es una errata. Lo correcto es con menos.',
 s:[['El primero tiene la x abajo. ¿Cómo queda?',R`\frac{2}{x^3}=2x^{-3}`,'Súbela y cambia el signo del exponente.'],
 ['El de en medio trae x arriba y abajo. ¿Cómo se simplifica?',R`\frac{5x}{x^{2/3}}=5x^{1-\frac23}=5x^{\frac13}`,'Al dividir, los exponentes se restan.'],
 ['Ya sin disfraces, ¿cuál es la integral que vas a resolver?',R`\int(2x^{-3}-5x^{\frac13}+3)\,dx`,'Ahora sí: término por término.'],
 ['Suma 1 y divide en cada uno.',R`2\cdot\frac{x^{-2}}{-2}-5\cdot\frac34x^{\frac43}+3x+C`,'−3 + 1 = −2, y ⅓ + 1 = 4/3. Dividir entre 4/3 es multiplicar por ¾.'],
 ['Acomódalo. ¿Cuál es el resultado?',0,'2 entre −2 es −1, y 5 por ¾ es 15/4.']]}],
// Ejercicios nuevos, parecidos a uno de la guía
nuevos:[
{n:1,f:R`\int(8x^3-6x^2+10x-3)\,dx`,fin:R`2x^4-2x^3+5x^2-3x+C`,s:[
 ['Hay sumas y restas. ¿Cómo empiezas?',R`\frac{8x^4}{4}-\frac{6x^3}{3}+\frac{10x^2}{2}-3x+C`,'Término por término: suma 1 y divide. El −3 solito gana una x.'],
 ['Simplifica. ¿Cuál es el resultado?',0,'8 entre 4, 6 entre 3 y 10 entre 2.']]},
{n:2,f:R`\int\dfrac{dx}{x^5}`,fin:R`-\frac{1}{4x^4}+C`,s:[
 ['La x está abajo. ¿Cómo se ve sin disfraz?',R`\int x^{-5}\,dx`,'El dx de arriba solo dice que ahí hay un 1.'],
 ['Suma 1 y divide.',R`\frac{x^{-4}}{-4}+C`,'−5 + 1 = −4.'],
 ['Regresa la x abajo. ¿Cuál es el resultado?',0,'x⁻⁴ es 1/x⁴, y el menos pasa al frente.']]},
{n:3,f:R`\int\sqrt[4]{x^3}\,dx`,fin:R`\frac47\sqrt[4]{x^7}+C`,s:[
 ['Es una raíz cuarta. ¿Cómo se ve sin disfraz?',R`\int x^{\frac34}\,dx`,'El 3 va arriba y el 4 de la raíz va abajo.'],
 ['Suma 1 al exponente. ¿Cuánto da?',R`\tfrac34+\tfrac44=\tfrac74`,'1 es lo mismo que 4/4.'],
 ['Divide y regresa a raíz. ¿Cuál es el resultado?',0,'Dividir entre 7/4 es multiplicar por 4/7.']]},
{n:4,f:R`\int\dfrac{x^4+3x^3-6}{x^2}\,dx`,fin:R`\frac{x^3}{3}+\frac{3x^2}{2}+\frac{6}{x}+C`,s:[
 ['Abajo hay un solo término. ¿Cómo queda al dividir cada uno?',R`\int(x^2+3x-6x^{-2})\,dx`,'Al dividir, los exponentes se restan.'],
 ['Integra término por término.',R`\frac{x^3}{3}+\frac{3x^2}{2}-\frac{6x^{-1}}{-1}+C`,'−2 + 1 = −1.'],
 ['Acomódalo. ¿Cuál es el resultado?',0,'Menos entre menos da más, y x⁻¹ es 1/x.']]},
{n:5,f:R`\int\dfrac{x^2+2x-15}{x-3}\,dx`,fin:R`\frac{x^2}{2}+5x+C`,s:[
 ['Abajo hay dos términos. ¿Cómo se factoriza arriba?',R`x^2+2x-15=(x-3)(x+5)`,'Dos números que multiplican −15 y suman 2: −3 y 5.'],
 ['Cancela. ¿Qué queda?',R`\int(x+5)\,dx`,'El x − 3 se va arriba y abajo.'],
 ['Integra. ¿Cuál es el resultado?',0,'x se vuelve x²/2, y el 5 solito gana una x.']]},
{n:6,f:R`\int\left(\dfrac{6}{x^3}-\dfrac{4}{\sqrt{x}}+\dfrac{5}{x}\right)dx`,fin:R`-\frac{3}{x^2}-8\sqrt{x}+5\ln|x|+C`,s:[
 ['Quita los disfraces. ¿Cómo queda?',R`\int\left(6x^{-3}-4x^{-\frac12}+\frac5x\right)dx`,'El último mejor déjalo como está: es la excepción.'],
 ['Integra los dos primeros: suma 1 y divide.',R`6\cdot\frac{x^{-2}}{-2}-4\cdot2x^{\frac12}`,'−3 + 1 = −2, y −½ + 1 = ½.'],
 ['¿Y el de 5/x?',R`5\ln|x|`,'Exponente −1: sale logaritmo, y el 5 espera afuera.'],
 ['Junta todo. ¿Cuál es el resultado?',0,'6 entre −2 es −3. Y un solo + C al final.']]}],
// Dibujo: 10 invitados con antifaz
escena(svg){const c=['#C8584A','#0B4F5C','#B3261E','#0E6070','#E07A3F'],p=['#8A4B2A','#F0C29A','#C98B5E'],a=['#FFE14D','#fff','#FF6B4A'];
 const g=['<path d="M-17 -98 L0 -138 L17 -98Z" fill="#0B2F38"/><circle cy="-138" r="5" fill="#FFE14D"/>','<path d="M-24 -98H24V-104H-24Z M-15 -104V-128H15V-104Z" fill="#0B2F38"/><path d="M-15 -106H15V-111H-15Z" fill="#FF6B4A"/>','<path d="M-17 -97V-120L-8 -109L0 -124L8 -109L17 -120V-97Z" fill="#FFE14D"/>'];
 let s='',o='M-1980 14';for(let i=-22;i<34;i++){const x=i*90;o+=`Q${x+45} 58 ${x+90} 14`;s+=`<path d="M${x+33} 35L${x+57} 35L${x+45} 62Z" fill="${['#B3261E','#fff','#0E6070'][(i+99)%3]}"/>`}s+=`<path d="${o}" fill="none" stroke="#0B2F38" stroke-width="3"/>`;
 s+='<path d="M-2000 236H3000V300H-2000Z" fill="#0B4F5C"/><path d="M-2000 236H3000" stroke="#FFE14D" stroke-width="5"/>';
 for(let i=0;i<10;i++)s+=`<g class="inv" transform="translate(${85+i*70} 236)"><path d="M-27 0V-32Q-27 -62 0 -62Q27 -62 27 -32V0Z" fill="${c[i%5]}"/><text y="-16" text-anchor="middle" font-size="30" font-weight="800" font-style="italic" fill="#fff">x</text><circle cy="-80" r="22" fill="${p[i%3]}"/>${g[i%3]}<circle cx="-8" cy="-83" r="3" fill="#0B2F38"/><circle cx="8" cy="-83" r="3" fill="#0B2F38"/><path class="serio" d="M-6 -69H6" stroke="#0B2F38" stroke-width="3" stroke-linecap="round"/><path class="feliz" d="M-9 -73Q0 -61 9 -73Z" fill="#fff" stroke="#0B2F38" stroke-width="2"/><g class="mk"><path d="M-25 -92Q-12 -97 0 -89Q12 -97 25 -92Q26 -71 11 -72Q3 -73 0 -79Q-3 -73 -11 -72Q-26 -71 -25 -92Z" fill="${a[i%3]}" stroke="#0B2F38" stroke-width="2.5"/><ellipse cx="-10" cy="-83" rx="5" ry="3.5" fill="#0B2F38"/><ellipse cx="10" cy="-83" rx="5" ry="3.5" fill="#0B2F38"/></g></g>`;
 svg.innerHTML=s},
mueve(t){document.querySelectorAll('.inv').forEach((e,i)=>e.classList.toggle('libre',i<Math.round(t*10)))}};
