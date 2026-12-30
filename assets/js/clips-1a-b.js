/* clips-1a-b.js — clips de 1.er año, temas 1.8 a 1.14 (clave = id del tema). */
window.CLIPS_1A = window.CLIPS_1A || {};

window.CLIPS_1A['1.8'] = [
  { id: '1.8-a', titulo: 'La división entre cero que no existe', escenas: [
    { voz: '¿Sabías que una función racional tiene valores de x prohibidos? Y se encuentran en segundos.', enfasis: 'x prohibidos' },
    { voz: 'Una función racional es un polinomio dividido entre otro polinomio.', lineas: ['<span class="math">f(x) = P(x)/Q(x)</span>'] },
    { voz: 'Como no se puede dividir entre cero, el denominador manda. Iguala Q de x a cero.', lineas: ['<span class="math">Q(x) = 0</span>', 'Esos x quedan fuera'] },
    { voz: 'El dominio son todos los reales, menos esos ceros del denominador.', lineas: ['<span class="math">Dom(f) = R \\ {ceros de Q}</span>'] },
    { voz: 'Regla rápida: mira el denominador, resuélvelo, y sácalo del dominio.', enfasis: 'Denominador igual a cero: fuera' } ] },
  { id: '1.8-b', titulo: 'Ejemplo: asíntotas de 2x + 2 entre x − 3', escenas: [
    { voz: 'Hallemos las asíntotas de r de x igual a 2x más 2, entre x menos 3.', enfasis: '<span class="math">r(x) = (2x + 2)/(x − 3)</span>' },
    { voz: 'Primero la vertical. Denominador igual a cero: x menos 3 igual a cero, entonces x igual a 3.', lineas: ['<span class="math">x − 3 = 0 ⇒ x = 3</span>', 'AV: <span class="math">x = 3</span>'] },
    { voz: 'Arriba y abajo el grado es 1. Entonces la horizontal es el cociente de los coeficientes: 2 entre 1.', lineas: ['<span class="math">y = 2/1 = 2</span>'] },
    { voz: 'El dominio excluye el 3. El rango excluye el 2, el valor de la asíntota horizontal.', lineas: ['<span class="math">Dom(r) = R \\ {3}</span>', '<span class="math">Ran(r) = R \\ {2}</span>'] } ] },
  { id: '1.8-c', titulo: 'Raíz cuadrada: lo de adentro no puede ser negativo', escenas: [
    { voz: '¿Por qué la raíz cuadrada de x más 3 no existe para cualquier x? Por el radicando.', enfasis: '<span class="math">√(x + 3)</span>' },
    { voz: 'En los reales, no hay raíz cuadrada de un número negativo. El radicando debe ser mayor o igual que cero.', lineas: ['<span class="math">x + 3 ≥ 0</span>'] },
    { voz: 'Despejamos: x mayor o igual que menos 3.', lineas: ['<span class="math">x ≥ −3</span>'] },
    { voz: 'En intervalo, el dominio empieza en menos 3 y sigue hacia la derecha.', lineas: ['<span class="math">Dom(m) = [−3, +∞)</span>', 'La gráfica arranca en x = −3'] },
    { voz: 'Truco: plantea siempre la desigualdad del radicando antes de hacer cualquier otra cosa.', enfasis: 'Radicando ≥ 0' } ] },
  { id: '1.8-d', titulo: 'Raíz con traslación: dominio y rango', escenas: [
    { voz: 'Veamos n de x igual a raíz de 5 menos x, más 2. Cuidado con el signo de x.', enfasis: '<span class="math">n(x) = √(5 − x) + 2</span>' },
    { voz: 'Radicando mayor o igual que cero: 5 menos x mayor o igual que cero.', lineas: ['<span class="math">5 − x ≥ 0</span>'] },
    { voz: 'Al pasar la x con signo negativo, la desigualdad se voltea: x menor o igual que 5.', lineas: ['<span class="math">x ≤ 5</span>', '<span class="math">Dom(n) = (−∞, 5]</span>'] },
    { voz: 'La raíz da valores desde cero hacia arriba. Con el más 2, el rango sube desde 2.', lineas: ['<span class="math">Ran(n) = [2, +∞)</span>'] },
    { voz: 'Recuerda: al despejar una x negativa, la desigualdad cambia de sentido.', enfasis: 'x negativa: voltea' } ] },
  { id: '1.8-e', titulo: 'Diluir una solución: asíntota en la vida real', escenas: [
    { voz: '¿Sabías que una función racional describe qué tan diluida queda una solución al agregar agua?', enfasis: 'Diluir y diluir…' },
    { voz: 'Si agregas x litros de agua, la concentración en gramos por litro se modela así.', lineas: ['<span class="math">C(x) = 50/(x + 10)</span>'] },
    { voz: 'Con 0 litros agregados hay 5 gramos por litro. Con 90 litros, apenas medio gramo por litro.', lineas: ['<span class="math">C(0) = 50/10 = 5</span>', '<span class="math">C(90) = 50/100 = 0.5</span>'] },
    { voz: 'Mientras más agua, más se acerca a cero, pero nunca llega. Esa es la asíntota horizontal.', lineas: ['Asíntota horizontal: <span class="math">y = 0</span>'] },
    { voz: 'Una asíntota es un valor al que te acercas sin tocarlo.', enfasis: 'Te acercas, no llegas' } ] }
];

window.CLIPS_1A['1.9'] = [
  { id: '1.9-a', titulo: 'Seno, coseno y tangente en una frase', escenas: [
    { voz: '¿Sabías que toda la trigonometría básica sale de un triángulo rectángulo y tres cocientes?', enfasis: 'Tres cocientes' },
    { voz: 'Fija un ángulo theta. Llama cateto opuesto al que está frente a él, y adyacente al que lo toca.', lineas: ['CO: frente al ángulo', 'CA: junto al ángulo'] },
    { voz: 'El seno es opuesto entre hipotenusa. El coseno es adyacente entre hipotenusa.', lineas: ['<span class="math">sen(θ) = CO/H</span>', '<span class="math">cos(θ) = CA/H</span>'] },
    { voz: 'La tangente es opuesto entre adyacente.', lineas: ['<span class="math">tan(θ) = CO/CA</span>'] },
    { voz: 'Si cambias de ángulo, cambian quién es opuesto y quién adyacente. Define siempre primero tu ángulo.', enfasis: 'Primero elige el ángulo' } ] },
  { id: '1.9-b', titulo: 'Ejemplo: hipotenusa con catetos 8 y 15', escenas: [
    { voz: 'Un triángulo rectángulo tiene catetos de 8 y 15 centímetros. ¿Cuánto mide la hipotenusa?', lineas: ['<span class="math">a = 8,  b = 15</span>'] },
    { voz: 'Usamos Pitágoras: el cuadrado de la hipotenusa es la suma de los cuadrados de los catetos.', lineas: ['<span class="math">c² = a² + b²</span>'] },
    { voz: 'Sustituimos: 64 más 225 es 289.', lineas: ['<span class="math">c² = 8² + 15² = 64 + 225 = 289</span>'] },
    { voz: 'La raíz de 289 es 17. La hipotenusa mide 17 centímetros.', lineas: ['<span class="math">c = √289 = 17 cm</span>'] },
    { voz: 'La hipotenusa siempre es el lado más largo. Si te sale menor que un cateto, revisa.', enfasis: 'Hipotenusa: la mayor' } ] },
  { id: '1.9-c', titulo: 'Las seis razones con 7, 24 y 25', escenas: [
    { voz: 'Con solo dos lados puedes sacar las seis razones trigonométricas. Mira con catetos 7 y 24.', lineas: ['<span class="math">CO = 7,  CA = 24</span>'] },
    { voz: 'Primero la hipotenusa: 49 más 576 es 625, y su raíz es 25.', lineas: ['<span class="math">H = √(49 + 576) = 25</span>'] },
    { voz: 'Seno 7 sobre 25. Coseno 24 sobre 25. Tangente 7 sobre 24.', lineas: ['<span class="math">sen = 7/25</span>', '<span class="math">cos = 24/25</span>', '<span class="math">tan = 7/24</span>'] },
    { voz: 'Las recíprocas son los inversos de cada una. Cosecante 25 sobre 7, secante 25 sobre 24, cotangente 24 sobre 7.', lineas: ['<span class="math">csc = 25/7</span>', '<span class="math">sec = 25/24</span>', '<span class="math">cot = 24/7</span>'] } ] },
  { id: '1.9-d', titulo: 'Error: ángulo equivocado, razón equivocada', escenas: [
    { voz: 'Error común: calcular bien, pero con el cateto equivocado. Pasa por cambiar de ángulo de referencia.', enfasis: 'Opuesto, ¿de cuál ángulo?' },
    { voz: 'Con el ángulo alfa, el 7 es opuesto y el 24 es adyacente. Seno de alfa vale 7 sobre 25.', lineas: ['<span class="math">sen(α) = 7/25</span>'] },
    { voz: 'Pero para el otro ángulo agudo, los papeles se invierten: el 24 pasa a ser el opuesto.', lineas: ['<span class="math">sen(β) = 24/25</span>'] },
    { voz: 'Otro error: usar Pitágoras en triángulos que no tienen ángulo recto. Solo sirve en rectángulos.', lineas: ['Pitágoras: solo con ángulo recto'] },
    { voz: 'Antes de operar, marca el ángulo, la hipotenusa y los dos catetos.', enfasis: 'Marca antes de calcular' } ] },
  { id: '1.9-e', titulo: 'Medir una altura sin subir', escenas: [
    { voz: '¿Sabías que se puede medir la altura de un edificio sin subir a él? Solo con trigonometría.', enfasis: 'Altura sin subir' },
    { voz: 'Los topógrafos miden el ángulo de elevación con un teodolito y la distancia horizontal al objeto.', lineas: ['Ángulo de elevación', 'Distancia horizontal'] },
    { voz: 'Luego usan la tangente: tangente de theta es la altura entre la distancia.', lineas: ['<span class="math">tan(θ) = altura/distancia</span>'] },
    { voz: 'Despejando, la altura es la distancia por la tangente del ángulo.', lineas: ['<span class="math">altura = distancia · tan(θ)</span>'] },
    { voz: 'Con un ángulo de 45 grados, la tangente es 1: la altura es igual a la distancia.', lineas: ['<span class="math">tan(45°) = 1</span>'] } ] }
];

window.CLIPS_1A['1.10'] = [
  { id: '1.10-a', titulo: 'La identidad que lo resuelve casi todo', escenas: [
    { voz: '¿Sabías que seno al cuadrado más coseno al cuadrado siempre da uno, sin importar el ángulo?', enfasis: '<span class="math">sen²θ + cos²θ = 1</span>' },
    { voz: 'Es la identidad pitagórica principal. Con ella, si conoces el seno, puedes hallar el coseno.', lineas: ['<span class="math">sen²(θ) + cos²(θ) = 1</span>'] },
    { voz: 'De ella salen otras dos: uno más tangente al cuadrado es secante al cuadrado.', lineas: ['<span class="math">1 + tan²(θ) = sec²(θ)</span>'] },
    { voz: 'Y uno más cotangente al cuadrado es cosecante al cuadrado.', lineas: ['<span class="math">1 + cot²(θ) = csc²(θ)</span>'] },
    { voz: 'Más la de cociente: tangente es seno entre coseno. Con estas cuatro resuelves casi todo.', lineas: ['<span class="math">tan(θ) = sen(θ)/cos(θ)</span>'] } ] },
  { id: '1.10-b', titulo: 'Ejemplo: seno 4 quintos, halla coseno y tangente', escenas: [
    { voz: 'Si el seno de theta es 4 quintos y theta está en el primer cuadrante, hallemos coseno y tangente.', lineas: ['<span class="math">sen(θ) = 4/5,  θ ∈ I</span>'] },
    { voz: 'Sustituimos en la identidad: 4 quintos al cuadrado más coseno al cuadrado igual a uno.', lineas: ['<span class="math">(4/5)² + cos²(θ) = 1</span>'] },
    { voz: 'Despejando, coseno al cuadrado es 1 menos 16 sobre 25, o sea 9 sobre 25. Coseno es 3 quintos, positivo en el cuadrante uno.', lineas: ['<span class="math">cos²(θ) = 9/25</span>', '<span class="math">cos(θ) = 3/5</span>'] },
    { voz: 'La tangente es seno entre coseno: 4 quintos entre 3 quintos, que da 4 tercios.', lineas: ['<span class="math">tan(θ) = (4/5)/(3/5) = 4/3</span>'] } ] },
  { id: '1.10-c', titulo: 'El signo lo decide el cuadrante', escenas: [
    { voz: 'Al sacar raíz aparece un más o menos. ¿Cuál eliges? Lo decide el cuadrante.', enfasis: 'Más o menos: ¿cuál?' },
    { voz: 'Si el coseno es menos 24 sobre 25 y theta está en el cuadrante dos, calculamos el seno.', lineas: ['<span class="math">cos(θ) = −24/25,  θ ∈ II</span>'] },
    { voz: 'Seno al cuadrado es 1 menos 576 sobre 625, o sea 49 sobre 625.', lineas: ['<span class="math">sen²(θ) = 49/625</span>'] },
    { voz: 'La raíz da más o menos 7 sobre 25. En el cuadrante dos el seno es positivo, así que es 7 sobre 25.', lineas: ['<span class="math">sen(θ) = 7/25</span>'] },
    { voz: 'Y la tangente sale negativa: menos 7 sobre 24. Siempre revisa el cuadrante antes de dar el signo.', lineas: ['<span class="math">tan(θ) = −7/24</span>'] } ] },
  { id: '1.10-d', titulo: 'Error: el seno de una suma no se reparte', escenas: [
    { voz: 'Error clásico: creer que el seno de alfa más beta es el seno de alfa más el seno de beta.', enfasis: '<span class="math">sen(α + β) ≠ sen α + sen β</span>' },
    { voz: 'Prueba con 30 y 60 grados. El seno de 90 grados es 1.', lineas: ['<span class="math">sen(30° + 60°) = sen(90°) = 1</span>'] },
    { voz: 'Pero seno de 30 más seno de 60 da cero punto cinco más cero punto ocho seis seis, que es uno punto tres seis seis. No coincide.', lineas: ['<span class="math">0.5 + 0.866 = 1.366</span>'] },
    { voz: 'La fórmula correcta mezcla senos y cosenos.', lineas: ['<span class="math">sen(α+β) = sen α cos β + cos α sen β</span>'] },
    { voz: 'Si una fórmula te parece demasiado fácil, pruébala con un ángulo conocido.', enfasis: 'Comprueba con números' } ] },
  { id: '1.10-e', titulo: 'Seno de 135 grados con la adición', escenas: [
    { voz: '¿Cómo sacas el seno de 135 grados sin calculadora? Con el teorema de la adición.', enfasis: '<span class="math">sen(135°)</span>' },
    { voz: 'Escribe 135 como 90 más 45. Son ángulos cuyos valores ya conoces.', lineas: ['<span class="math">135° = 90° + 45°</span>'] },
    { voz: 'Aplica la fórmula: seno de 90 por coseno de 45, más coseno de 90 por seno de 45.', lineas: ['<span class="math">(1)(√2/2) + (0)(√2/2)</span>'] },
    { voz: 'Queda raíz de 2 sobre 2. Para el coseno, el resultado es menos raíz de 2 sobre 2.', lineas: ['<span class="math">sen(135°) = √2/2</span>', '<span class="math">cos(135°) = −√2/2</span>'] },
    { voz: 'Entonces la tangente es menos 1. Descomponer en ángulos notables es el truco.', lineas: ['<span class="math">tan(135°) = −1</span>'] } ] }
];

window.CLIPS_1A['1.11'] = [
  { id: '1.11-a', titulo: 'Ley de senos o ley del coseno: ¿cuál uso?', escenas: [
    { voz: '¿Sabías que elegir bien la ley ahorra la mitad del trabajo? Depende de los datos que tengas.', enfasis: '¿Senos o coseno?' },
    { voz: 'La ley de senos relaciona cada lado con el seno de su ángulo opuesto.', lineas: ['<span class="math">a/sen A = b/sen B = c/sen C</span>'] },
    { voz: 'Úsala cuando tengas un lado y su ángulo opuesto, como en los casos LAA o ALA.', lineas: ['Un lado y su ángulo opuesto'] },
    { voz: 'La ley del coseno va cuando no tienes ese par: dos lados y el ángulo entre ellos, o los tres lados.', lineas: ['<span class="math">c² = a² + b² − 2ab cos C</span>', 'Casos LAL y LLL'] },
    { voz: 'Regla rápida: ¿hay un par lado y ángulo opuesto? Senos. Si no, coseno.', enfasis: 'Par opuesto: senos' } ] },
  { id: '1.11-b', titulo: 'Ejemplo: ley de senos con 45 y 60 grados', escenas: [
    { voz: 'En el triángulo ABC, el ángulo A mide 45 grados, C mide 60 y el lado c mide 10 centímetros. Hallemos el lado a.', lineas: ['<span class="math">A = 45°,  C = 60°,  c = 10</span>'] },
    { voz: 'Tenemos el lado c y su ángulo opuesto C, así que usamos la ley de senos.', lineas: ['<span class="math">a/sen A = c/sen C</span>'] },
    { voz: 'Despejamos a: 10 por seno de 45, entre seno de 60.', lineas: ['<span class="math">a = 10·(√2/2) / (√3/2)</span>'] },
    { voz: 'Se simplifica a 10 raíz de 2 entre raíz de 3, que es 10 raíz de 6 entre 3, unos 8.165 centímetros.', lineas: ['<span class="math">a = 10√6/3 ≈ 8.165 cm</span>'] } ] },
  { id: '1.11-c', titulo: 'Ejemplo: ley del coseno con 7, 5 y 60 grados', escenas: [
    { voz: 'Dos lados de 7 y 5 centímetros, y entre ellos un ángulo de 60 grados. ¿Cuánto mide el tercer lado?', lineas: ['<span class="math">a = 7,  b = 5,  C = 60°</span>'] },
    { voz: 'Es el caso LAL, así que usamos la ley del coseno.', lineas: ['<span class="math">c² = a² + b² − 2ab cos C</span>'] },
    { voz: 'Sustituimos: 49 más 25 menos 70 por cero punto cinco.', lineas: ['<span class="math">c² = 49 + 25 − 70(0.5)</span>', '<span class="math">c² = 74 − 35 = 39</span>'] },
    { voz: 'Al final sacamos raíz de 39, que es aproximadamente 6.245 centímetros.', lineas: ['<span class="math">c = √39 ≈ 6.245 cm</span>'] },
    { voz: 'Error común: dejar el resultado en c al cuadrado sin sacar la raíz.', enfasis: 'Saca la raíz al final' } ] },
  { id: '1.11-d', titulo: 'Con tres lados: halla el ángulo', escenas: [
    { voz: 'Si te dan los tres lados, ¿cómo encuentras un ángulo? Con la ley del coseno despejada.', enfasis: 'Lados 5, 7 y 8' },
    { voz: 'Despejamos el coseno del ángulo C: a al cuadrado más b al cuadrado menos c cuadrada, entre 2ab.', lineas: ['<span class="math">cos C = (a² + b² − c²)/(2ab)</span>'] },
    { voz: 'Con a igual a 5, b igual a 7 y c igual a 8: 25 más 49 menos 64, entre 70.', lineas: ['<span class="math">cos C = (25 + 49 − 64)/70 = 10/70</span>'] },
    { voz: 'El coseno de C es un séptimo. El ángulo es el arco coseno, unos 81.79 grados.', lineas: ['<span class="math">C = arccos(1/7) ≈ 81.79°</span>'] },
    { voz: 'Consejo: empieza por el ángulo opuesto al lado mayor, por si es obtuso.', enfasis: 'Empieza por el lado mayor' } ] },
  { id: '1.11-e', titulo: 'Cuando el triángulo no existe', escenas: [
    { voz: '¿Sabías que a veces los datos no forman ningún triángulo? La ley de senos te lo avisa.', enfasis: 'Triángulo imposible' },
    { voz: 'Datos: lado a igual a 2, lado b igual a 8 y ángulo A de 30 grados.', lineas: ['<span class="math">a = 2,  b = 8,  A = 30°</span>'] },
    { voz: 'Despejamos el seno de B: 8 por cero punto cinco, entre 2.', lineas: ['<span class="math">sen B = (8 · 0.5)/2</span>'] },
    { voz: 'Da 2. Pero el seno nunca pasa de 1. Es imposible.', lineas: ['<span class="math">sen B = 2 &gt; 1</span>', 'No existe el triángulo'] },
    { voz: 'Si el seno te sale mayor que uno, no te equivoques: simplemente no hay solución.', enfasis: 'Seno mayor que 1: sin solución' } ] }
];

window.CLIPS_1A['1.12'] = [
  { id: '1.12-a', titulo: 'Qué es un vector y cómo se suma', escenas: [
    { voz: '¿Sabías que un vector es solo un par de números que indica cuánto te mueves a la derecha y cuánto arriba?', enfasis: '<span class="math">u = (u₁, u₂)</span>' },
    { voz: 'Un vector tiene magnitud, dirección y sentido. Con coordenadas, se escribe entre paréntesis.', lineas: ['Magnitud', 'Dirección', 'Sentido'] },
    { voz: 'Para sumar dos vectores, sumas componente con componente.', lineas: ['<span class="math">u + v = (u₁ + v₁, u₂ + v₂)</span>'] },
    { voz: 'Para multiplicar por un escalar, multiplicas cada componente por ese número.', lineas: ['<span class="math">r·u = (r·u₁, r·u₂)</span>'] },
    { voz: 'Todo se hace de componente en componente, sin mezclarlas.', enfasis: 'Componente a componente' } ] },
  { id: '1.12-b', titulo: 'Ejemplo: 2u + 3v', escenas: [
    { voz: 'Dados u igual a 3, menos 4, y v igual a 1, 2, calculemos 2u más 3v.', lineas: ['<span class="math">u = (3, −4),  v = (1, 2)</span>'] },
    { voz: 'Primero 2u: multiplicamos cada componente por 2, y da 6 y menos 8.', lineas: ['<span class="math">2u = (6, −8)</span>'] },
    { voz: 'Ahora 3v: multiplicamos por 3, y da 3 y 6.', lineas: ['<span class="math">3v = (3, 6)</span>'] },
    { voz: 'Sumamos componente con componente: 6 más 3 es 9, y menos 8 más 6 es menos 2.', lineas: ['<span class="math">2u + 3v = (9, −2)</span>'] } ] },
  { id: '1.12-c', titulo: 'La norma: cuánto mide un vector', escenas: [
    { voz: 'La norma es la longitud del vector. Se calcula con Pitágoras disfrazado.', lineas: ['<span class="math">||u|| = √(u₁² + u₂²)</span>'] },
    { voz: 'Tomemos v igual a menos 5, 12. Elevamos cada componente al cuadrado.', lineas: ['<span class="math">(−5)² + 12² = 25 + 144</span>'] },
    { voz: 'La suma da 169, y su raíz cuadrada es 13.', lineas: ['<span class="math">||v|| = √169 = 13</span>'] },
    { voz: 'Error típico: sumar las componentes sin elevarlas al cuadrado, o olvidar la raíz final.', lineas: ['Eleva, suma y saca raíz'] },
    { voz: 'Recuerda que el signo menos desaparece al elevar al cuadrado. La norma nunca es negativa.', enfasis: 'Norma: siempre positiva' } ] },
  { id: '1.12-d', titulo: 'Escalar negativo: cambia el sentido', escenas: [
    { voz: 'Multiplicar un vector por menos 3 no solo lo estira: también lo voltea.', enfasis: 'Escalar negativo' },
    { voz: 'Tomemos u igual a menos 2, 6, y r igual a menos 3. Multiplicamos cada componente.', lineas: ['<span class="math">−3·(−2) = 6</span>', '<span class="math">−3·6 = −18</span>'] },
    { voz: 'El resultado es 6, menos 18. Apunta al lado contrario de u.', lineas: ['<span class="math">−3u = (6, −18)</span>'] },
    { voz: 'La norma se multiplica por el valor absoluto del escalar. Aquí es 3 veces más larga.', lineas: ['<span class="math">||r·u|| = |r|·||u||</span>'] },
    { voz: 'Mismo sitio, sentido contrario: son paralelos, pero no iguales.', enfasis: 'Paralelo no es igual' } ] },
  { id: '1.12-e', titulo: 'Ruta de un dron', escenas: [
    { voz: '¿Sabías que los pilotos de drones suman vectores para saber a qué distancia están del inicio?', enfasis: 'Ruta de un dron' },
    { voz: 'Un dron vuela primero 120 metros al este y 50 al norte, y luego menos 40 y 90.', lineas: ['<span class="math">u = (120, 50)</span>', '<span class="math">v = (−40, 90)</span>'] },
    { voz: 'El desplazamiento total es la suma: 80 metros al este y 140 al norte.', lineas: ['<span class="math">u + v = (80, 140)</span>'] },
    { voz: 'La distancia en línea recta es la norma: raíz de 6400 más 19600, o sea raíz de 26000.', lineas: ['<span class="math">√(80² + 140²) = √26000</span>'] },
    { voz: 'Eso es unos 161.2 metros, aunque voló bastante más.', lineas: ['<span class="math">||u + v|| ≈ 161.2 m</span>'] } ] }
];

window.CLIPS_1A['1.13'] = [
  { id: '1.13-a', titulo: 'La raíz de menos uno existe', escenas: [
    { voz: '¿Sabías que se inventó un número cuyo cuadrado es menos uno? Se llama i.', enfasis: '<span class="math">i² = −1</span>' },
    { voz: 'La unidad imaginaria es la raíz cuadrada de menos 1. Con ella aparecen los números complejos.', lineas: ['<span class="math">i = √(−1)</span>'] },
    { voz: 'Un complejo se escribe como parte real más parte imaginaria.', lineas: ['<span class="math">z = a + bi</span>', 'a: parte real', 'b: parte imaginaria'] },
    { voz: 'Para sumar y restar, agrupas reales con reales e imaginarias con imaginarias.', lineas: ['<span class="math">(4 − 3i) + (2 + 5i) = 6 + 2i</span>'] },
    { voz: 'Es como sumar términos semejantes: la i funciona como una letra.', enfasis: 'i es como una letra' } ] },
  { id: '1.13-b', titulo: 'Ejemplo: multiplicar dos complejos', escenas: [
    { voz: 'Multipliquemos 2 más 3i por 1 menos 4i.', enfasis: '<span class="math">(2 + 3i)(1 − 4i)</span>' },
    { voz: 'Se usa la propiedad distributiva: cada término del primero por cada término del segundo.', lineas: ['<span class="math">2 − 8i + 3i − 12i²</span>'] },
    { voz: 'Aquí viene el paso clave: i al cuadrado vale menos 1. El menos 12 i cuadrada se vuelve más 12.', lineas: ['<span class="math">i² = −1 ⇒ −12i² = +12</span>'] },
    { voz: 'Sumamos: 2 más 12 es 14, y menos 8i más 3i es menos 5i.', lineas: ['<span class="math">(2 + 3i)(1 − 4i) = 14 − 5i</span>'] },
    { voz: 'El error más común es olvidar cambiar i al cuadrado por menos 1.', enfasis: 'i² siempre es −1' } ] },
  { id: '1.13-c', titulo: 'Conjugado y módulo', escenas: [
    { voz: 'El conjugado de un complejo se obtiene cambiando el signo de la parte imaginaria.', lineas: ['<span class="math">z = 3 − 4i</span>', '<span class="math">z̄ = 3 + 4i</span>'] },
    { voz: 'El módulo mide qué tan lejos está del origen. Se calcula como una raíz de la suma de cuadrados.', lineas: ['<span class="math">|z| = √(a² + b²)</span>'] },
    { voz: 'Para 3 menos 4i: 9 más 16 es 25, y la raíz es 5.', lineas: ['<span class="math">|z| = √(9 + 16) = 5</span>'] },
    { voz: 'Cuidado: la b va sin la i. Es b al cuadrado, no b i al cuadrado.', lineas: ['<span class="math">√(a² + b²)</span>, no  √(a² + (bi)²)'] },
    { voz: 'Y algo útil: multiplicar un complejo por su conjugado da un número real.', lineas: ['<span class="math">(3 − 4i)(3 + 4i) = 25</span>'] } ] },
  { id: '1.13-d', titulo: 'Dividir complejos con el conjugado', escenas: [
    { voz: 'No puedes dejar una i en el denominador. El truco es multiplicar por el conjugado.', enfasis: 'Conjugado del denominador' },
    { voz: 'Tomemos 2 más i, dividido entre 1 menos i. El conjugado de abajo es 1 más i.', lineas: ['<span class="math">(2 + i)/(1 − i) · (1 + i)/(1 + i)</span>'] },
    { voz: 'Abajo queda 1 más 1, que es 2, sin ninguna i. Arriba, 2 más 3i menos 1.', lineas: ['Abajo: <span class="math">1 + 1 = 2</span>', 'Arriba: <span class="math">1 + 3i</span>'] },
    { voz: 'El resultado es un medio más tres medios de i.', lineas: ['<span class="math">(2 + i)/(1 − i) = 1/2 + (3/2)i</span>'] },
    { voz: 'Mismo truco que racionalizar, pero con complejos.', enfasis: 'Como racionalizar' } ] },
  { id: '1.13-e', titulo: 'Impedancia en un circuito', escenas: [
    { voz: '¿Sabías que los electricistas usan números complejos en circuitos de corriente alterna?', enfasis: 'Complejos en circuitos' },
    { voz: 'La impedancia es la oposición total al paso de la corriente. Se representa como Z igual a R más X i.', lineas: ['<span class="math">Z = R + Xi</span>'] },
    { voz: 'Si Z vale 6 más 8i ohmios, su módulo es la raíz de 36 más 64.', lineas: ['<span class="math">|Z| = √(6² + 8²) = √100</span>'] },
    { voz: 'Eso da 10 ohmios, la magnitud efectiva de oposición.', lineas: ['<span class="math">|Z| = 10 Ω</span>'] },
    { voz: 'Real, imaginaria, módulo: lo mismo que aprendiste, ahora con ohmios.', enfasis: 'Módulo = magnitud' } ] }
];

window.CLIPS_1A['1.14'] = [
  { id: '1.14-a', titulo: 'Media, mediana y moda', escenas: [
    { voz: '¿Sabías que hay tres formas de decir cuál es el dato típico? Media, mediana y moda.', enfasis: 'Tres promedios' },
    { voz: 'Con los datos 4, 7, 7, 9 y 13. La media: suma 40 entre 5 datos.', lineas: ['Datos: <span class="math">4, 7, 7, 9, 13</span>', '<span class="math">x̄ = 40/5 = 8</span>'] },
    { voz: 'La mediana es el dato del centro, con los datos ordenados. Aquí es 7.', lineas: ['Mediana = 7'] },
    { voz: 'La moda es el dato que más se repite. También es 7.', lineas: ['Moda = 7'] },
    { voz: 'Regla: antes de buscar la mediana, ordena los datos de menor a mayor.', enfasis: 'Primero ordena' } ] },
  { id: '1.14-b', titulo: 'Ejemplo: varianza y desviación estándar', escenas: [
    { voz: 'Calculemos la varianza de los datos 2, 4, 6 y 8.', enfasis: '<span class="math">2, 4, 6, 8</span>' },
    { voz: 'Primero la media: 20 entre 4 es 5.', lineas: ['<span class="math">x̄ = 20/4 = 5</span>'] },
    { voz: 'Ahora restamos la media a cada dato y elevamos al cuadrado: 9, 1, 1 y 9. Suman 20.', lineas: ['<span class="math">9 + 1 + 1 + 9 = 20</span>'] },
    { voz: 'Dividimos entre 4 y sale una varianza de 5. La desviación estándar es su raíz, unos 2.236.', lineas: ['<span class="math">σ² = 20/4 = 5</span>', '<span class="math">σ = √5 ≈ 2.236</span>'] },
    { voz: 'La varianza está en unidades al cuadrado. La desviación vuelve a las unidades originales.', enfasis: 'σ = √varianza' } ] },
  { id: '1.14-c', titulo: 'Cuartiles y rango intercuartílico', escenas: [
    { voz: 'Los cuartiles dividen los datos ordenados en cuatro partes. Veamos 1, 3, 5, 7, 9, 11, 13 y 15.', lineas: ['<span class="math">1, 3, 5, 7, 9, 11, 13, 15</span>'] },
    { voz: 'La mediana está entre el 7 y el 9: es 8. Eso parte los datos en dos mitades.', lineas: ['Mediana: <span class="math">(7 + 9)/2 = 8</span>'] },
    { voz: 'El primer cuartil es la mediana de la mitad inferior: 4. El tercero, de la superior: 12.', lineas: ['<span class="math">Q1 = 4</span>', '<span class="math">Q3 = 12</span>'] },
    { voz: 'El rango intercuartílico es Q3 menos Q1: 8.', lineas: ['<span class="math">RIC = 12 − 4 = 8</span>'] },
    { voz: 'Mide la dispersión del 50 por ciento central de los datos.', enfasis: 'El 50% central' } ] },
  { id: '1.14-d', titulo: 'Error: varianza poblacional contra muestral', escenas: [
    { voz: 'Error muy común: dividir entre n cuando te piden la varianza muestral.', enfasis: 'n o n − 1' },
    { voz: 'La poblacional divide entre n. La muestral divide entre n menos 1.', lineas: ['<span class="math">σ² = Σ(x − x̄)²/n</span>', '<span class="math">s² = Σ(x − x̄)²/(n − 1)</span>'] },
    { voz: 'Con los datos 2, 4, 6 y 8, la suma de cuadrados es 20. Poblacional: 20 entre 4, igual a 5.', lineas: ['<span class="math">σ² = 20/4 = 5</span>'] },
    { voz: 'Muestral: 20 entre 3, unos 6.67. El resultado cambia.', lineas: ['<span class="math">s² = 20/3 ≈ 6.67</span>'] },
    { voz: 'Lee bien el enunciado: población completa o muestra. Y no confundas varianza con desviación.', enfasis: '¿Población o muestra?' } ] },
  { id: '1.14-e', titulo: 'Media con datos en tabla', escenas: [
    { voz: 'Si los datos vienen en tabla, no los sumes uno por uno. Usa las frecuencias.', enfasis: 'Datos con frecuencia' },
    { voz: 'El 1 aparece 2 veces, el 2 aparece 5 veces y el 3 aparece 3 veces.', lineas: ['<span class="math">1 → 2 veces</span>', '<span class="math">2 → 5 veces</span>', '<span class="math">3 → 3 veces</span>'] },
    { voz: 'Multiplicas cada valor por su frecuencia y sumas: 2 más 10 más 9, igual a 21.', lineas: ['<span class="math">1·2 + 2·5 + 3·3 = 21</span>'] },
    { voz: 'Divides entre el total de datos, que es 10: la media es 2.1.', lineas: ['<span class="math">x̄ = 21/10 = 2.1</span>'] },
    { voz: 'Y cuidado: promediar dos medias sin considerar el tamaño de cada grupo da un resultado falso.', enfasis: 'Pondera por tamaño' } ] }
];
