const R=String.raw,T=(i,s)=>`\\htmlData{i=${i}}{${s}}`,U=s=>`\\htmlClass{caja}{${s}}`;
const SI=R`\text{Sí, solo falta un número}`,NO=R`\text{No, las x no cuadran}`;
// Ronda: c = tocar la caja (el pedazo 0 es el correcto); h = número de afuera; s = ¿se puede?; i = integral.
// En "h", el cuarto dato es para comprobar: [u, función de afuera].
const JUEGO={id:'c2-huella',titulo:'Caza la huella',
intro:'Encuentra la caja, sigue su huella y decide qué número falta afuera.',
ronda:{n:10,seg:20,que:'Toca la caja, di qué número falta y descubre cuándo no se puede.',tocar:'c',ancha:'si',
 toma:{c:3,h:3,s:2,i:2},texto:{c:'Toca la caja (la u)',h:'La caja está en amarillo. ¿Qué número va afuera?',s:'¿Sale con la caja y su huella?',i:'¿Cuál es la integral?'},
 c:[
 [R`\int ${T(1,'x')}\,(${T(0,'2x^2-6')})^3\,${T(2,'dx')}`,['2x^2-6','x','dx'],'La caja es lo que está adentro del paréntesis. La x de afuera es parte de su huella: 4x dx.'],
 [R`\int\dfrac{${T(1,'x^3')}}{${T(0,'x^4+2')}}\,${T(2,'dx')}`,['x^4+2','x^3','dx'],'La caja está abajo. Su derivada es 4x³, y arriba ya está x³.'],
 [R`\int\dfrac{${T(1,'x')}}{\sqrt{${T(0,'x^2+9')}}}\,${T(2,'dx')}`,['x^2+9','x','dx'],'La caja está adentro de la raíz. Su huella es 2x dx.'],
 [R`\int ${T(1,'3x^2')}\,(${T(0,'x^3+4')})^5\,${T(2,'dx')}`,['x^3+4','3x^2','dx'],'3x² es justo la derivada de x³ + 4: caja y huella completas.'],
 [R`\int (${T(1,'2x+1')})\,(${T(0,'x^2+x')})^4\,${T(2,'dx')}`,['x^2+x','2x+1','dx'],'Hay dos paréntesis. La caja es el que tiene la potencia más grande de x: al derivarlo sale el otro.'],
 [R`\int ${T(1,'x^2')}\sqrt[3]{${T(0,'x^3+1')}}\;${T(2,'dx')}`,['x^3+1','x^2','dx'],'La caja está adentro de la raíz. Su huella es 3x² dx.'],
 [R`\int\dfrac{${T(1,'6x')}}{(${T(0,'3x^2+1')})^2}\,${T(2,'dx')}`,['3x^2+1','6x','dx'],'La caja es lo de adentro del paréntesis, y 6x es justo su derivada.'],
 [R`\int\dfrac{${T(1,'x-3')}}{${T(0,'x^2-6x')}}\,${T(2,'dx')}`,['x^2-6x','x-3','dx'],'La derivada de x² − 6x es 2x − 6, o sea, 2(x − 3). Arriba está la huella.']],
 h:[
 [R`\int(${U('3x-5')})^4\,dx`,[R`\frac13`,'3',R`\frac14`,R`\frac15`],'La huella es 3 dx y falta el 3. Afuera va su contrario: ⅓.',['3x-5','x^4']],
 [R`\int x\,(${U('x^2+1')})^3\,dx`,[R`\frac12`,'2',R`\frac13`,'1'],'La huella es 2x dx. Ya está la x y falta el 2: afuera va ½.',['x^2+1','x^3']],
 [R`\int\dfrac{x^3}{${U('x^4+2')}}\,dx`,[R`\frac14`,'4',R`\frac13`,R`\frac12`],'La huella es 4x³ dx. Ya está x³ y falta el 4: afuera va ¼.',['x^4+2',R`\frac{1}{x}`]],
 [R`\int\dfrac{x^2}{${U('5x^3-8')}}\,dx`,[R`\frac{1}{15}`,R`\frac13`,'15',R`\frac15`],'El 3 baja y multiplica al 5: la huella es 15x² dx. Falta un 15.',['5x^3-8',R`\frac{1}{x}`]],
 [R`\int 2x\,(${U('x^2+7')})^5\,dx`,['1','2',R`\frac12`,R`\frac15`],'La huella 2x dx ya está completa. No falta nada, así que va un 1.',['x^2+7','x^5']],
 [R`\int\dfrac{1}{\sqrt[3]{${U('7x-1')}}}\,dx`,[R`\frac17`,'7',R`\frac13`,R`-\frac13`],'La huella es 7 dx y falta el 7. La raíz no cambia eso.',['7x-1',R`\frac{1}{\sqrt[3]{x}}`]],
 [R`\int 6x^2\,(${U('x^3-4')})^2\,dx`,['2',R`\frac12`,'6','3'],'La huella es 3x² dx, y 6x² es el doble. El 2 que sobra se va afuera.',['x^3-4','x^2']],
 [R`\int\dfrac{x-4}{\sqrt{${U('x^2-8x')}}}\,dx`,[R`\frac12`,'2',R`\frac18`,'1'],'La huella es (2x − 8) dx = 2(x − 4) dx. Falta el 2: afuera va ½.',['x^2-8x',R`\frac{1}{\sqrt{x}}`]]],
 s:[
 [R`(5x+1)^6`,[SI,NO],'La huella es 5 dx: solo falta un 5.',['5x+1']],
 [R`x\sqrt{x^2+3}`,[SI,NO],'La huella es 2x dx: ya está la x y falta el 2.',['x^2+3']],
 [R`\dfrac{x^2}{x^3-2}`,[SI,NO],'La huella es 3x² dx: ya está x² y falta el 3.',['x^3-2']],
 [R`\dfrac{x}{(x^2+4)^3}`,[SI,NO],'La huella es 2x dx: ya está la x y falta el 2.',['x^2+4']],
 [R`(x^2+1)^4`,[NO,SI],'La huella es 2x dx, y afuera no hay ninguna x. Una x no se puede inventar: aquí toca multiplicar todo.',['x^2+1']],
 [R`x\,(x^3+1)^2`,[NO,SI],'La huella es 3x² dx, y afuera solo hay una x. Falta otra: toca multiplicar todo.',['x^3+1']],
 [R`x^2\,(x^2+5)^3`,[NO,SI],'La huella es 2x dx, y afuera hay x². Sobra una x: toca multiplicar todo.',['x^2+5']],
 [R`(2x^3-6)^2`,[NO,SI],'La huella es 6x² dx, y afuera no hay x². Toca multiplicar todo.',['2x^3-6']]],
 i:[
 [R`(2x+1)^4`,[R`\frac{(2x+1)^5}{10}+C`,R`\frac{(2x+1)^5}{5}+C`,R`\frac{(2x+1)^5}{2}+C`,R`8(2x+1)^3+C`],'½ por la huella y ⅕ por la potencia: ½ · ⅕ = 1/10.'],
 [R`\dfrac{x}{x^2+5}`,[R`\frac12\ln|x^2+5|+C`,R`\ln|x^2+5|+C`,R`2\ln|x^2+5|+C`,R`-\frac{1}{2(x^2+5)^2}+C`],'La caja está abajo y a la 1: logaritmo. Falta un 2, así que ½ afuera.'],
 [R`2x\,(x^2+1)^3`,[R`\frac{(x^2+1)^4}{4}+C`,R`(x^2+1)^4+C`,R`\frac{x^2(x^2+1)^4}{4}+C`,R`\frac{(x^2+1)^4}{8}+C`],'El 2x dx era la huella: se vuelve du y desaparece. Queda u³.'],
 [R`x\sqrt{x^2+4}`,[R`\frac13\sqrt{(x^2+4)^3}+C`,R`\frac23\sqrt{(x^2+4)^3}+C`,R`\frac12\sqrt{(x^2+4)^3}+C`,R`3\sqrt{(x^2+4)^3}+C`],'½ por la huella, y dividir entre 3/2 es por ⅔: ½ · ⅔ = ⅓.'],
 [R`\dfrac{1}{3x-2}`,[R`\frac13\ln|3x-2|+C`,R`\ln|3x-2|+C`,R`3\ln|3x-2|+C`,R`-\frac{1}{3(3x-2)^2}+C`],'La caja está abajo y a la 1: logaritmo. Falta un 3, así que ⅓ afuera.'],
 [R`(6x-1)^2`,[R`\frac{(6x-1)^3}{18}+C`,R`\frac{(6x-1)^3}{3}+C`,R`2(6x-1)^3+C`,R`12(6x-1)+C`],'⅙ por la huella y ⅓ por la potencia: ⅙ · ⅓ = 1/18.']]},
// u: para comprobar los pasos escritos con u
guia:[
{n:16,u:'4x+2',f:R`\int(4x+2)\,dx`,p:[
 ['¿Quién es la caja y cuál es su huella?',[[R`u=4x+2,\quad du=4\,dx`],[R`u=4x+2,\quad du=4x\,dx`,'La derivada de 4x es 4, ya sin x.'],[R`u=4x,\quad du=4\,dx`,'La caja es todo el paréntesis: también el + 2.']]],
 ['Falta un 4. ¿Cómo queda con u?',[[R`\frac14\int u\,du`],[R`4\int u\,du`,'El 4 va adentro, junto al dx. Afuera va su contrario.'],[R`\int u\,du`,'du trae un 4 que no está en la integral.']]],
 ['Integra y regresa a x. ¿Cuál es el resultado?',[[R`\frac{(4x+2)^2}{8}+C`],[R`\frac{(4x+2)^2}{4}+C`,'Falta el 2 de la potencia: u se vuelve u²/2.'],[R`\frac{u^2}{8}+C`,'Vas bien, pero hay que regresar a x.']]]],
 nota:'También sale término por término: 2x² + 2x + C. Se ve distinta, pero solo cambia la constante, y esa se la queda la C.',
 s:[['¿Quién es la caja y cuál es su huella?',R`u=4x+2\qquad du=4\,dx`,'La derivada de 4x es 4, y la del 2 es cero.'],
 ['¿Qué número falta y qué pones afuera?',R`\frac14\int(4x+2)\cdot4\,dx`,'Falta un 4. Lo metes, y afuera va ¼ para no cambiar nada.'],
 ['Cambia todo a u e integra.',R`\frac14\int u\,du=\frac14\cdot\frac{u^2}{2}+C`,'u es u¹: sumas 1 y divides entre 2.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'4 por 2 es 8.']]},
{n:23,u:'x^3+4',f:R`\int\dfrac{3x^2}{\sqrt{x^3+4}}\,dx`,p:[
 ['¿Quién es la caja y cuál es su huella?',[[R`u=x^3+4,\quad du=3x^2\,dx`],[R`u=\sqrt{x^3+4}`,'La raíz es lo de afuera. La caja es lo que está adentro.'],[R`u=3x^2,\quad du=6x\,dx`,'3x² es la huella. Busca de quién es derivada.']]],
 ['¿Cómo queda con u?',[[R`\int u^{-\frac12}\,du`],[R`\int u^{\frac12}\,du`,'La raíz está abajo: el exponente lleva menos.'],[R`\frac13\int u^{-\frac12}\,du`,'La huella 3x² dx ya está completa. No falta nada.']]],
 ['Integra y regresa a x. ¿Cuál es el resultado?',[[R`2\sqrt{x^3+4}+C`],[R`\frac12\sqrt{x^3+4}+C`,'Dividir entre ½ es multiplicar por 2.'],[R`\ln|\sqrt{x^3+4}|+C`,'El logaritmo solo sale con 1/u. Aquí es 1 entre raíz de u.']]]],
 s:[['¿Quién es la caja y cuál es su huella?',R`u=x^3+4\qquad du=3x^2\,dx`,'La caja está adentro de la raíz.'],
 ['¿Falta algún número?',R`\int\frac{du}{\sqrt{u}}`,'No: arriba ya está 3x² dx completo, y todo eso se vuelve du.'],
 ['Quita el disfraz de la raíz.',R`\int u^{-\frac12}\,du`,'La raíz es ½, y como está abajo lleva signo menos.'],
 ['Suma 1 y divide.',R`2u^{\frac12}+C`,'−½ + 1 = ½. Dividir entre ½ es multiplicar por 2.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'El exponente ½ vuelve a ser raíz.']]},
{n:25,u:'3x^3-8',f:R`\int\dfrac{x^2}{3x^3-8}\,dx`,p:[
 ['¿Quién es la caja y cuál es su huella?',[[R`u=3x^3-8,\quad du=9x^2\,dx`],[R`u=3x^3-8,\quad du=3x^2\,dx`,'El exponente 3 baja y multiplica al otro 3: da 9.'],[R`u=x^2,\quad du=2x\,dx`,'x² es parte de la huella. Busca de quién sale al derivar.']]],
 ['Falta un 9. ¿Cómo queda con u?',[[R`\frac19\int\frac{du}{u}`],[R`9\int\frac{du}{u}`,'El 9 va adentro. Afuera va su contrario: ⅑.'],[R`\frac13\int\frac{du}{u}`,'La huella es 9x² dx, así que falta un 9, no un 3.']]],
 ['Integra y regresa a x. ¿Cuál es el resultado?',[[R`\frac19\ln|3x^3-8|+C`],[R`-\frac{1}{9(3x^3-8)^2}+C`,'La caja está abajo y a la 1: es logaritmo.'],[R`\frac19\ln|x^2|+C`,'Al regresar, pon la caja completa: 3x³ − 8.']]]],
 s:[['¿Quién es la caja y cuál es su huella?',R`u=3x^3-8\qquad du=9x^2\,dx`,'La caja está abajo. El 3 baja: 3 por 3 es 9.'],
 ['¿Qué número falta y qué pones afuera?',R`\frac19\int\frac{9x^2}{3x^3-8}\,dx`,'Ya tienes x² y falta el 9. Afuera va ⅑.'],
 ['Cambia todo a u. ¿Qué fórmula es?',R`\frac19\int\frac{du}{u}=\frac19\ln|u|+C`,'1/u es la excepción: logaritmo.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'Dentro del valor absoluto va la caja completa.']]},
{n:18,u:'9x-1',f:R`\int\dfrac{dx}{\sqrt[3]{9x-1}}`,p:[
 ['¿Quién es la caja y cuál es su huella?',[[R`u=9x-1,\quad du=9\,dx`],[R`u=9x-1,\quad du=dx`,'La derivada de 9x − 1 es 9.'],[R`u=\sqrt[3]{9x-1}`,'La raíz es lo de afuera. La caja es lo que está adentro.']]],
 ['Falta un 9. ¿Cómo queda con u?',[[R`\frac19\int u^{-\frac13}\,du`],[R`\frac19\int u^{\frac13}\,du`,'La raíz está abajo: el exponente lleva menos.'],[R`9\int u^{-\frac13}\,du`,'El 9 va adentro. Afuera va su contrario.']]],
 ['Integra y regresa a x. ¿Cuál es el resultado?',[[R`\frac16\sqrt[3]{(9x-1)^2}+C`],[R`\frac{2}{27}\sqrt[3]{(9x-1)^2}+C`,'Dividir entre ⅔ es multiplicar por 3/2, no por ⅔.'],[R`\frac19\ln|9x-1|+C`,'Hay una raíz, así que no es 1/u. Usa la potencia.']]]],
 nota:'Ojo: la guía impresa pone 9x − 2 en el resultado, pero es una errata. La caja es 9x − 1 y así regresa.',
 s:[['¿Quién es la caja y cuál es su huella?',R`u=9x-1\qquad du=9\,dx`,'La caja está adentro de la raíz.'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac19\int\frac{du}{\sqrt[3]{u}}`,'Falta un 9, así que afuera va ⅑.'],
 ['Quita el disfraz de la raíz.',R`\frac19\int u^{-\frac13}\,du`,'La raíz cúbica es ⅓, y como está abajo lleva signo menos.'],
 ['Suma 1 y divide.',R`\frac19\cdot\frac32u^{\frac23}+C`,'−⅓ + 1 = ⅔. Dividir entre ⅔ es multiplicar por 3/2.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'⅑ por 3/2 es 3/18, o sea, ⅙.']]},
{n:30,u:'4x^2-32x-1',f:R`\int\dfrac{x-4}{\sqrt{4x^2-32x-1}}\,dx`,p:[
 ['¿Quién es la caja?',[[R`u=4x^2-32x-1`],[R`u=x-4`,'x − 4 es parte de la huella. La caja tiene la potencia más grande.'],[R`u=\sqrt{4x^2-32x-1}`,'La raíz es lo de afuera. La caja es lo que está adentro.']]],
 ['¿Cuál es su huella?',[[R`du=8(x-4)\,dx`],[R`du=4(x-4)\,dx`,'La derivada es 8x − 32. El número que se repite es 8.'],[R`du=8(x-32)\,dx`,'Al sacar el 8, el 32 también se divide: 32 entre 8 es 4.']]],
 ['Falta un 8. ¿Cómo queda con u?',[[R`\frac18\int u^{-\frac12}\,du`],[R`8\int u^{-\frac12}\,du`,'El 8 va adentro. Afuera va su contrario.'],[R`\frac18\int u^{\frac12}\,du`,'La raíz está abajo: el exponente lleva menos.']]],
 ['Integra y regresa a x. ¿Cuál es el resultado?',[[R`\frac14\sqrt{4x^2-32x-1}+C`],[R`\frac18\sqrt{4x^2-32x-1}+C`,'Falta un paso: dividir entre ½ es multiplicar por 2.'],[R`\frac{1}{16}\sqrt{4x^2-32x-1}+C`,'Dividir entre ½ es multiplicar por 2, no dividir entre 2.']]]],
 s:[['¿Quién es la caja?',R`u=4x^2-32x-1`,'Lo que está adentro de la raíz.'],
 ['Deriva la caja y saca factor común.',R`du=(8x-32)\,dx=8(x-4)\,dx`,'8x entre 8 es x, y 32 entre 8 es 4. ¡Ahí aparece el x − 4!'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac18\int u^{-\frac12}\,du`,'Ya tienes x − 4 y falta el 8: afuera va ⅛.'],
 ['Suma 1 y divide.',R`\frac18\cdot2u^{\frac12}+C`,'−½ + 1 = ½. Dividir entre ½ es multiplicar por 2.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'⅛ por 2 es ¼.']]}],
nuevos:[
{n:1,u:'5x-1',f:R`\int(5x-1)^4\,dx`,fin:R`\frac{(5x-1)^5}{25}+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=5x-1\qquad du=5\,dx`,'Lo de adentro del paréntesis.'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac15\int u^4\,du`,'Falta un 5: afuera va ⅕.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'⅕ de la huella por ⅕ de la potencia es 1/25.']]},
{n:2,u:'x^3+2',f:R`\int x^2(x^3+2)^4\,dx`,fin:R`\frac{(x^3+2)^5}{15}+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=x^3+2\qquad du=3x^2\,dx`,'La x² de afuera es parte de la huella.'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac13\int u^4\,du`,'Ya está x² y falta el 3: afuera va ⅓.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'⅓ por ⅕ es 1/15.']]},
{n:3,u:'x^2+9',f:R`\int\dfrac{x}{\sqrt{x^2+9}}\,dx`,fin:R`\sqrt{x^2+9}+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=x^2+9\qquad du=2x\,dx`,'Lo de adentro de la raíz.'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac12\int u^{-\frac12}\,du`,'Falta un 2, y la raíz de abajo es exponente −½.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'½ por 2 es 1: se cancelan.']]},
{n:4,u:'x^3-5',f:R`\int\dfrac{6x^2}{x^3-5}\,dx`,fin:R`2\ln|x^3-5|+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=x^3-5\qquad du=3x^2\,dx`,'La caja está abajo.'],
 ['Arriba hay 6x², no 3x². ¿Qué haces?',R`2\int\frac{du}{u}`,'6x² es 2 veces 3x². El 2 que sobra se va afuera.'],
 ['Integra y regresa a x. ¿Cuál es el resultado?',0,'1/u da logaritmo.']]},
{n:5,u:'x^2-2x',f:R`\int\dfrac{x-1}{\sqrt[3]{(x^2-2x)^2}}\,dx`,fin:R`\frac32\sqrt[3]{x^2-2x}+C`,s:[
 ['¿Quién es la caja y cuál es su huella?',R`u=x^2-2x\qquad du=2(x-1)\,dx`,'La derivada es 2x − 2, y al sacar el 2 aparece x − 1.'],
 ['¿Qué número falta? Cambia todo a u.',R`\frac12\int u^{-\frac23}\,du`,'Raíz cúbica de u² es ⅔, y como está abajo lleva signo menos.'],
 ['Suma 1 y divide.',R`\frac12\cdot3u^{\frac13}+C`,'−⅔ + 1 = ⅓. Dividir entre ⅓ es multiplicar por 3.'],
 ['Regresa a x. ¿Cuál es el resultado?',0,'½ por 3 es 3/2. Se parece al ejercicio 22 de tu guía.']]},
{n:6,f:R`\int(x^2+3)^2\,dx`,fin:R`\frac{x^5}{5}+2x^3+9x+C`,s:[
 ['Busca la caja y su huella. ¿Se puede?',R`u=x^2+3\qquad du=2x\,dx`,'¡Trampa! Afuera no hay ninguna x, y una x no se puede inventar.'],
 ['Entonces, multiplica el paréntesis. ¿Cómo queda?',R`\int(x^4+6x^2+9)\,dx`,'El primero al cuadrado, dos veces el primero por el segundo, y el segundo al cuadrado.'],
 ['Integra término por término. ¿Cuál es el resultado?',0,'6x³ entre 3 es 2x³, y el 9 solito gana una x.']]}],
// Dibujo: una exploradora sigue 10 huellas hasta la caja
escena(svg){const y=x=>214+Math.sin(x/95)*7;let h='';
 for(let i=0;i<10;i++){const x=118+i*56;h+=`<g class="hu" transform="translate(${x} ${y(x)+18+(i%2?9:-3)}) rotate(90) scale(.95)" fill="#8A3F24"><path d="M-7 -4Q-8 -16 0 -16Q8 -16 7 -4Q5 0 0 0Q-5 0 -7 -4Z"/><ellipse cy="7" rx="5" ry="5"/></g>`}
 const cac=(x,yy,s)=>`<g transform="translate(${x} ${yy}) scale(${s})" fill="none" stroke="#0E6070" stroke-width="17" stroke-linecap="round"><path d="M0 0V-88M0 -34H-27V-60M0 -48H26V-74"/><path d="M-3 -6V-86" stroke="#2F8791" stroke-width="4"/></g>`;
 svg.innerHTML=`<circle cx="600" cy="86" r="44" fill="#FFF6DC"/><path d="M-2000 170Q-900 90 -200 168Q60 92 330 166Q560 110 800 164Q1300 80 2000 160T3000 160V300H-2000Z" fill="#F6B98A"/><path d="M-2000 196Q-300 150 140 192Q420 158 700 190Q1100 150 3000 190V300H-2000Z" fill="#EE9A66"/>
 ${cac(34,208,.8)}${cac(-150,206,1.1)}${cac(560,186,.45)}${cac(960,204,1.1)}
 <path d="M-2000 206H3000V300H-2000Z" fill="#F3B277"/><path d="M-2000 258Q-600 246 200 258T1200 256T3000 258V300H-2000Z" fill="#0B4F5C"/>${h}
 <g id="cofre" transform="translate(724 238)"><path id="sale" d="M-20 -52L-34 -84M0 -56V-96M20 -52L34 -84" stroke="#FF6B4A" stroke-width="7" stroke-linecap="round"/><path d="M-32 0V-46H32V0Z" fill="#FFE14D"/><path d="M12 0V-46H32V0Z" fill="#EFC52C"/><path d="M-7 0V-46H7V0Z" fill="#B3261E"/><text x="-20" y="-14" text-anchor="middle" font-size="24" font-weight="800" font-style="italic" fill="#0B2F38">u</text><g id="tapa"><path d="M-37 -46V-60H37V-46Z" fill="#FFE14D"/><path d="M-7 -46V-60H7V-46Z" fill="#B3261E"/><path d="M0 -60Q-24 -82 -20 -64Q-16 -58 0 -60Q24 -82 20 -64Q16 -58 0 -60Z" fill="none" stroke="#B3261E" stroke-width="5"/></g></g>
 <g id="quien"><g transform="translate(66 236)"><path d="M-9 0V-26M9 0V-26" stroke="#0B2F38" stroke-width="10" stroke-linecap="round"/><path d="M-20 -22V-48Q-20 -66 0 -66Q20 -66 20 -48V-22Z" fill="#B3261E"/><path d="M6 -22V-65Q20 -62 20 -48V-22Z" fill="#8E1D17"/><path d="M-23 -58Q-34 -44 -26 -28H-18V-60Z" fill="#0E6070"/><circle cy="-82" r="19" fill="#C98B5E"/><path d="M-19 -84Q-24 -58 -12 -62L-12 -88Z" fill="#3B2417"/><circle cx="8" cy="-82" r="2.8" fill="#0B2F38"/><path d="M4 -73Q10 -69 14 -74" fill="none" stroke="#0B2F38" stroke-width="2.5" stroke-linecap="round"/><path d="M-30 -92Q0 -104 32 -90Q16 -94 15 -96Q14 -118 -2 -117Q-17 -116 -16 -97Z" fill="#FFF6DC" stroke="#0B2F38" stroke-width="2.5"/><path d="M-16 -100Q0 -106 15 -99" fill="none" stroke="#FF6B4A" stroke-width="5"/><path d="M12 -50L32 -40" stroke="#C98B5E" stroke-width="9" stroke-linecap="round"/><path d="M32 -40L40 -28" stroke="#0B2F38" stroke-width="6" stroke-linecap="round"/><circle cx="47" cy="-17" r="12" fill="#E9FBF8" fill-opacity=".7" stroke="#0B2F38" stroke-width="5"/></g></g>`},
mueve(t){document.getElementById('quien').style.transform=`translateX(${t*548}px)`;document.querySelectorAll('.hu').forEach((e,i)=>e.classList.toggle('si',i<Math.round(t*10)));document.getElementById('cofre').classList.toggle('abre',t>.99)}};
