// Preguntas al azar. Cada una: {f: expresión, o: [[opción, pista]...] (la primera es la correcta), s: [[paso, fórmula]...]}
const R=String.raw;
const TR=(()=>{const al=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),de=a=>a[al(0,a.length-1)],mcd=(a,b)=>b?mcd(b,a%b):a;
const X=(n,m=1)=>n===m?'x':m===1?`x^{${n}}`:`x^{\\frac{${n}}{${m}}}`; // potencia positiva
const N=(n,m=1)=>m===1?`x^{-${n}}`:`x^{-\\frac{${n}}{${m}}}`;        // potencia negativa
const rt=(n,m)=>m===1?X(n):`\\sqrt${m===2?'':`[${m}]`}{${X(n)}}`,fr=(a,b)=>`\\dfrac{${a}}{${b}}`;
const raiz=()=>{let n,m;do{m=de([2,2,3,3,4,5]);n=al(1,5)}while(mcd(n,m)>1);return[n,m]};
const abajo=()=>{const n=al(2,9),k=al(2,9),t=al(0,2);
 if(t===0)return{f:fr(1,X(n)),o:[[N(n)],[X(n),'Al subir la x, el exponente cambia de signo.'],['-'+X(n),'El menos va en el exponente, no adelante.'],[X(1,n),'Ese exponente es de una raíz, y aquí no hay raíz.']],s:[['¿Hay raíz? No. ¿Está abajo? Sí: súbela y cambia el signo.',N(n)]]};
 if(t===1)return{f:fr(k,X(n)),o:[[k+N(n)],[k+X(n),'Al subir la x, el exponente cambia de signo.'],[fr(1,k)+N(n),`El ${k} ya estaba arriba: se queda igual.`],['-'+k+X(n),'El menos va en el exponente, no adelante.']],s:[[`El ${k} está arriba: no se mueve.`,`${k}\\cdot`+fr(1,X(n))],['La x está abajo: súbela y cambia el signo.',k+N(n)]]};
 return{f:fr(1,k+X(n)),o:[[fr(1,k)+N(n)],[k+N(n),`El ${k} está abajo y ahí se queda: es 1/${k}.`],[fr(1,k)+X(n),'Al subir la x, el exponente cambia de signo.'],['-'+k+X(n),'El menos va en el exponente, y solo sube la x.']],s:[[`Separa el ${k}: se queda abajo.`,fr(1,k)+'\\cdot'+fr(1,X(n))],['Solo sube la x, y cambia de signo.',fr(1,k)+N(n)]]}};
const raices=()=>{const[n,m]=raiz(),dos=m===2?'La raíz no trae número: es un 2 escondido.':`El número de la raíz es ${m}: va abajo.`;
 return{f:rt(n,m),o:[[X(n,m)],[X(m,n),'Está volteada: lo de adentro va arriba y el número de la raíz va abajo.'],[N(n,m),'Hay raíz, pero la x no está abajo: no lleva signo menos.'],[X(n,m+1),m===2?'Si la raíz no trae número, es un 2.':`Fíjate en el número de la raíz: es ${m}.`]],
 s:[[n===1?'La x de adentro tiene un 1 escondido: va arriba.':`Adentro hay un ${n}: va arriba.`,`\\sqrt[${m}]{x^{${n}}}`],[dos,X(n,m)]]}};
const juntas=()=>{const[n,m]=raiz(),k=de([1,1,2,3,4,5,7]),c=k>1?k:'';
 return{f:fr(k,rt(n,m)),o:[[c+N(n,m)],[c+X(n,m),'La raíz ya quedó, pero falta subirla: cambia el signo.'],[c+N(m,n),'La fracción está volteada: lo de adentro va arriba y la raíz abajo.'],['-'+c+X(n,m),'El menos va en el exponente, no adelante.']],
 s:[['Primero la raíz: vuélvela fracción.',fr(k,X(n,m))],['Ahora súbela y cambia el signo.',c+N(n,m)]]}};
const regreso=()=>{const t=al(0,3),n0=al(2,8),k=al(2,9),[n,m]=raiz();
 if(t===0)return{f:N(n0),o:[[fr(1,X(n0))],['-'+X(n0),'Negativo en el exponente no es número negativo: es "va abajo".'],[rt(1,n0),'La raíz sale cuando el exponente es fracción.'],[X(n0),'El signo menos dice que la x va abajo.']],s:[['El exponente es negativo: la x va abajo.',fr(1,X(n0))]]};
 if(t===1)return{f:k+N(n0),o:[[fr(k,X(n0))],[fr(1,k+X(n0)),`Solo baja la x. El ${k} no tiene exponente negativo.`],['-'+k+X(n0),'Negativo en el exponente no es número negativo.'],[k+X(n0),'El signo menos dice que la x va abajo.']],s:[[`El ${k} se queda arriba.`,`${k}\\cdot `+N(n0)],['El exponente es negativo: la x baja.',fr(k,X(n0))]]};
 if(t===2)return{f:X(n,m),o:[[rt(n,m)],[rt(m,n),'Está volteada: el de arriba va adentro y el de abajo es la raíz.'],[fr(1,rt(n,m)),'El exponente no es negativo: la x no baja.'],[fr(X(n),m),`El ${m} no divide a la x: es el número de la raíz.`]],s:[[`El de abajo, ${m}, es el número de la raíz.`,`\\sqrt[${m}]{x^{${n}}}`],...(m===2?[['El 2 de la raíz no se escribe.',rt(n,m)]]:[])]};
 return{f:N(n,m),o:[[fr(1,rt(n,m))],[rt(n,m),'El signo menos dice que va abajo.'],[fr(1,rt(m,n)),'La raíz está volteada: el de abajo es el número de la raíz.'],['-'+rt(n,m),'Negativo en el exponente no es número negativo.']],s:[['El exponente es negativo: la x va abajo.',fr(1,X(n,m))],['Es fracción: conviértela en raíz.',fr(1,rt(n,m))]]}};
return{niveles:[
 {t:'La x está abajo',d:'Solo fracciones. Súbela y cambia el signo.',q:abajo,p:'¿Cómo queda al subir la x?'},
 {t:'Hay raíz',d:'Solo raíces. Vuélvelas fracción.',q:raices,p:'¿Cómo se ve como potencia?'},
 {t:'Las dos juntas',d:'Primero la raíz, y luego súbela.',q:juntas,p:'¿Cómo se ve sin disfraz?'},
 {t:'De regreso',d:'Al revés: de potencia a raíz o fracción.',q:regreso,p:'¿De dónde viene?'}]}})();
