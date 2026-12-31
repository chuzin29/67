/* clips-2a-a.js — clips de 2.º año, temas 1.1 a 1.6 (clave = id del tema). */
window.CLIPS_2A = window.CLIPS_2A || {};

window.CLIPS_2A['1.1'] = [
  { id: '1.1-a', titulo: 'La cuártica que es una cuadrática disfrazada', escenas: [
    { voz: '¿Sabías que una ecuación de cuarto grado puede resolverse como una cuadrática de las de siempre?', enfasis: 'Cuarto grado, truco de segundo' },
    { voz: 'Mira esta ecuación: solo tiene potencias pares de equis. No hay equis al cubo ni equis sueltas.', lineas: ['<span class="math">ax⁴ + bx² + c = 0</span>', 'Solo potencias pares'] },
    { voz: 'El secreto: equis a la cuatro es equis al cuadrado, elevado al cuadrado.', lineas: ['<span class="math">x⁴ = (x²)²</span>'] },
    { voz: 'Entonces cambia equis al cuadrado por una letra nueva, ye. La ecuación se vuelve cuadrática.', lineas: ['<span class="math">y = x²</span>', '<span class="math">ay² + by + c = 0</span>'] },
    { voz: 'Resuelve para ye, y luego regresa a equis. Ese cambio de variable es la clave del tema.', enfasis: 'Cambia x² por y' } ] },
  { id: '1.1-b', titulo: 'Ejemplo: x⁴ − 13x² + 36 = 0', escenas: [
    { voz: 'Resolvamos equis a la cuatro menos trece equis cuadrada más treinta y seis igual a cero.', enfasis: '<span class="math">x⁴ − 13x² + 36 = 0</span>' },
    { voz: 'Con ye igual a equis cuadrada, queda ye cuadrada menos trece ye más treinta y seis.', lineas: ['<span class="math">y² − 13y + 36 = 0</span>'] },
    { voz: 'Busca dos números que multipliquen treinta y seis y sumen trece. Son cuatro y nueve.', lineas: ['<span class="math">(y − 4)(y − 9) = 0</span>', '<span class="math">y = 4  o  y = 9</span>'] },
    { voz: 'Ahora regresa a equis. Equis cuadrada igual a cuatro, equis es más o menos dos. Con nueve, más o menos tres.', lineas: ['<span class="math">x² = 4 ⇒ x = ±2</span>', '<span class="math">x² = 9 ⇒ x = ±3</span>'] },
    { voz: 'Cuatro soluciones reales. Comprueba con dos: dieciséis menos cincuenta y dos más treinta y seis da cero.', lineas: ['<span class="math">x = −3, −2, 2, 3</span>', '<span class="math">16 − 52 + 36 = 0</span>'] } ] },
  { id: '1.1-c', titulo: 'El error de quedarte en y', escenas: [
    { voz: '¿Sabías que el error más común en bicuadráticas es dejar la respuesta en ye?', enfasis: 'No termines en y' },
    { voz: 'Supón que resuelves y sale ye igual a cuatro o ye igual a uno. Todavía no acabaste.', lineas: ['<span class="math">y = 4  o  y = 1</span>', 'Eso no es la respuesta'] },
    { voz: 'La incógnita original es equis. Regresa con equis cuadrada igual a ye.', lineas: ['<span class="math">x² = 4  o  x² = 1</span>'] },
    { voz: 'Y no olvides el signo: cada ye positiva da dos equis, la positiva y la negativa.', lineas: ['<span class="math">x = ±2</span>', '<span class="math">x = ±1</span>'] },
    { voz: 'Regla: mientras no tengas equis despejada, no has terminado. Siempre salen cuatro soluciones.', enfasis: '4 soluciones, con ±' } ] },
  { id: '1.1-d', titulo: 'Truco: cuántas reales sin resolver', escenas: [
    { voz: '¿Sabías que puedes saber cuántas soluciones reales tiene una bicuadrática sin resolverla?', enfasis: 'Mira el signo de c/a' },
    { voz: 'Fíjate en el producto de las dos ye. Es c entre a.', lineas: ['<span class="math">y₁ · y₂ = c/a</span>', '<span class="math">y₁ + y₂ = −b/a</span>'] },
    { voz: 'Si c entre a es negativo, las ye tienen signos opuestos. Una da dos reales y la otra dos imaginarias.', lineas: ['<span class="math">c/a < 0</span>', '2 reales y 2 imaginarias'] },
    { voz: 'Comprobemos con equis a la cuatro más dos equis cuadrada menos ocho. Sale ye igual a dos o menos cuatro.', lineas: ['<span class="math">y² + 2y − 8 = 0</span>', '<span class="math">y = 2  o  y = −4</span>'] },
    { voz: 'Con ye dos, equis es más o menos raíz de dos. Con menos cuatro, equis es más o menos dos i.', lineas: ['<span class="math">x = ±√2</span>', '<span class="math">x = ±2i</span>'] } ] },
  { id: '1.1-e', titulo: 'Aplicación: cercar un terreno', escenas: [
    { voz: 'Un terreno rectangular tiene sesenta metros cuadrados y una diagonal de trece metros. ¿Cuánto cuesta cercarlo?', enfasis: 'Área 60 m², diagonal 13 m' },
    { voz: 'Con lados a y be, Pitágoras da a cuadrada más be cuadrada igual a ciento sesenta y nueve. El área da a por be igual a sesenta.', lineas: ['<span class="math">a² + b² = 169</span>', '<span class="math">ab = 60</span>'] },
    { voz: 'Sustituye be igual a sesenta entre a y multiplica por a cuadrada. Sale una bicuadrática.', lineas: ['<span class="math">a⁴ − 169a² + 3600 = 0</span>'] },
    { voz: 'Con ye igual a a cuadrada, ye vale ciento cuarenta y cuatro o veinticinco. Los lados son doce y cinco metros.', lineas: ['<span class="math">y = 144  o  y = 25</span>', '<span class="math">a = 12,  b = 5</span>'] },
    { voz: 'Perímetro treinta y cuatro metros. A seis dólares el metro, doscientos cuatro dólares. Las raíces negativas se descartan.', lineas: ['<span class="math">2(12 + 5) = 34 m</span>', '<span class="math">34 × 6 = $204</span>'] } ] }
];

window.CLIPS_2A['1.2'] = [
  { id: '1.2-a', titulo: 'Aislar, elevar, resolver, comprobar', escenas: [
    { voz: '¿Sabías que resolver una ecuación con raíz cuadrada se reduce a cuatro pasos?', enfasis: 'Cuatro pasos' },
    { voz: 'Primero, aísla el radical: deja la raíz sola de un lado.', lineas: ['1. Aislar el radical'] },
    { voz: 'Segundo, eleva al cuadrado los dos lados completos, no término por término.', lineas: ['2. Elevar al cuadrado', '<span class="math">(√a)² = a</span>'] },
    { voz: 'Tercero, resuelve la ecuación que queda, lineal o cuadrática.', lineas: ['3. Resolver'] },
    { voz: 'Cuarto, y no es opcional: comprueba cada solución en la ecuación original.', enfasis: '4. Comprobar siempre' } ] },
  { id: '1.2-b', titulo: 'Ejemplo con solución extraña', escenas: [
    { voz: 'Resolvamos raíz de equis más siete igual a equis más uno.', enfasis: '<span class="math">√(x + 7) = x + 1</span>' },
    { voz: 'El radical ya está solo. Eleva al cuadrado: equis más siete igual a equis cuadrada más dos equis más uno.', lineas: ['<span class="math">x + 7 = x² + 2x + 1</span>'] },
    { voz: 'Ordena y factoriza. Los candidatos son menos tres y dos.', lineas: ['<span class="math">x² + x − 6 = 0</span>', '<span class="math">(x + 3)(x − 2) = 0</span>'] },
    { voz: 'Prueba con dos: raíz de nueve es tres, y dos más uno es tres. Cumple.', lineas: ['<span class="math">√9 = 3 = 2 + 1</span>', 'x = 2 sirve'] },
    { voz: 'Prueba con menos tres: raíz de cuatro es dos, pero menos tres más uno es menos dos. No cumple. Es extraña.', lineas: ['<span class="math">√4 = 2 ≠ −2</span>', 'x = −3 se descarta'] } ] },
  { id: '1.2-c', titulo: 'Por qué aparecen soluciones extrañas', escenas: [
    { voz: '¿Sabías que elevar al cuadrado puede inventar soluciones que no existían?', enfasis: 'El cuadrado borra el signo' },
    { voz: 'Si tu número al cuadrado es cuatro, puede ser dos o menos dos. El cuadrado no distingue.', lineas: ['<span class="math">2² = 4</span>', '<span class="math">(−2)² = 4</span>'] },
    { voz: 'Mira raíz de equis igual a menos tres. Al elevar sale equis igual a nueve.', lineas: ['<span class="math">√x = −3</span>', '<span class="math">x = 9</span>'] },
    { voz: 'Pero raíz de nueve es tres, no menos tres. Una raíz principal nunca es negativa. No hay solución.', lineas: ['<span class="math">√9 = 3 ≠ −3</span>', 'Sin solución real'] },
    { voz: 'Atajo: si la raíz es igual a una expresión, esa expresión debe ser mayor o igual que cero.', enfasis: 'Raíz = B exige B ≥ 0' } ] },
  { id: '1.2-d', titulo: 'Error: elevar término por término', escenas: [
    { voz: '¿Sabías que raíz de equis más dos, al cuadrado, no es equis más cuatro?', enfasis: '<span class="math">(√x + 2)² ≠ x + 4</span>' },
    { voz: 'Es un binomio al cuadrado. Falta el doble producto del medio.', lineas: ['<span class="math">(a + b)² = a² + 2ab + b²</span>'] },
    { voz: 'El resultado correcto es equis más cuatro raíz de equis más cuatro.', lineas: ['<span class="math">(√x + 2)² = x + 4√x + 4</span>'] },
    { voz: 'Otro descuido: el coeficiente también se eleva. Tres raíz de equis al cuadrado es nueve equis.', lineas: ['<span class="math">(3√x)² = 9x</span>'] },
    { voz: 'Y aísla el radical antes de elevar, o te quedarán raíces por todos lados.', enfasis: 'Aísla, luego eleva' } ] },
  { id: '1.2-e', titulo: 'Aplicación: altura de un puente', escenas: [
    { voz: 'Una piedra cae de un puente y tarda tres segundos en llegar al río. ¿Qué altura tiene el puente?', enfasis: '3 segundos de caída' },
    { voz: 'El tiempo de caída es la raíz de h entre cinco. Con tiempo igual a tres, planteas la ecuación.', lineas: ['<span class="math">t = √(h/5)</span>', '<span class="math">√(h/5) = 3</span>'] },
    { voz: 'La raíz ya está sola. Eleva al cuadrado: h entre cinco igual a nueve.', lineas: ['<span class="math">h/5 = 9</span>'] },
    { voz: 'Multiplica por cinco. El puente mide cuarenta y cinco metros.', lineas: ['<span class="math">h = 45 m</span>'] },
    { voz: 'Comprueba: cuarenta y cinco entre cinco es nueve, y su raíz es tres. Cumple.', lineas: ['<span class="math">√(45/5) = √9 = 3</span>'] } ] }
];

window.CLIPS_2A['1.3'] = [
  { id: '1.3-a', titulo: 'Donde la recta cruza la curva', escenas: [
    { voz: '¿Sabías que resolver un sistema de una recta y una parábola es encontrar dónde se cruzan?', enfasis: 'Soluciones = puntos de cruce' },
    { voz: 'Tienes una ecuación lineal y una cuadrática, con dos incógnitas.', lineas: ['<span class="math">y = mx + b</span>', '<span class="math">y = ax² + bx + c</span>'] },
    { voz: 'Iguala las dos expresiones de ye. Queda una sola ecuación cuadrática en equis.', lineas: ['<span class="math">mx + b = ax² + bx + c</span>'] },
    { voz: 'Resuélvela, y luego regresa a la recta para hallar la ye de cada equis.', lineas: ['Cada x da una sola y'] },
    { voz: 'La respuesta son parejas, puntos de la forma equis, ye. No te quedes solo con las equis.', enfasis: 'Respuesta: puntos (x, y)' } ] },
  { id: '1.3-b', titulo: 'Ejemplo: la recta que corta en dos puntos', escenas: [
    { voz: 'Resolvamos ye igual a equis menos uno, con ye igual a equis cuadrada menos tres equis más dos.', lineas: ['<span class="math">y = x − 1</span>', '<span class="math">y = x² − 3x + 2</span>'] },
    { voz: 'Iguala: equis menos uno es igual a equis cuadrada menos tres equis más dos.', lineas: ['<span class="math">x − 1 = x² − 3x + 2</span>'] },
    { voz: 'Pasa todo a un lado y factoriza. Equis menos uno por equis menos tres igual a cero.', lineas: ['<span class="math">x² − 4x + 3 = 0</span>', '<span class="math">(x − 1)(x − 3) = 0</span>'] },
    { voz: 'Equis es uno o tres. En la recta, ye vale cero y dos.', lineas: ['<span class="math">x = 1 ⇒ y = 0</span>', '<span class="math">x = 3 ⇒ y = 2</span>'] },
    { voz: 'Los puntos son uno, cero y tres, dos. La recta es secante a la parábola.', enfasis: '<span class="math">(1, 0)</span> y <span class="math">(3, 2)</span>' } ] },
  { id: '1.3-c', titulo: 'El discriminante cuenta los cruces', escenas: [
    { voz: '¿Sabías que el discriminante te dice cuántas veces se cruzan la recta y la parábola, sin resolver?', enfasis: 'Δ = b² − 4ac' },
    { voz: 'Después de igualar, te queda una cuadrática. Calcula su discriminante.', lineas: ['<span class="math">Δ = b² − 4ac</span>'] },
    { voz: 'Si es positivo, dos puntos: la recta es secante. Si es cero, un punto: es tangente.', lineas: ['<span class="math">Δ > 0</span>: secante', '<span class="math">Δ = 0</span>: tangente'] },
    { voz: 'Si es negativo, ningún punto real: la recta es exterior y nunca toca la curva.', lineas: ['<span class="math">Δ < 0</span>: exterior'] },
    { voz: 'Ejemplo: ye igual a dos equis menos uno con ye igual a equis cuadrada da equis menos uno al cuadrado. Tangente en uno, uno.', lineas: ['<span class="math">x² − 2x + 1 = 0</span>', 'Tangente en <span class="math">(1, 1)</span>'] } ] },
  { id: '1.3-d', titulo: 'Hallar k para que sea tangente', escenas: [
    { voz: '¿Para qué valor de ka la recta ye igual a cuatro equis más ka es tangente a una parábola?', enfasis: 'Tangente: Δ = 0' },
    { voz: 'La parábola es ye igual a equis cuadrada menos dos equis más tres. Iguala y ordena.', lineas: ['<span class="math">x² − 6x + (3 − k) = 0</span>'] },
    { voz: 'Tangente significa discriminante cero. Treinta y seis menos cuatro por tres menos ka, igual a cero.', lineas: ['<span class="math">36 − 4(3 − k) = 0</span>', '<span class="math">24 + 4k = 0</span>'] },
    { voz: 'Despeja: ka vale menos seis. La ecuación queda equis menos tres, al cuadrado.', lineas: ['<span class="math">k = −6</span>', '<span class="math">(x − 3)² = 0</span>'] },
    { voz: 'Equis es tres y ye es seis. El punto de tangencia es tres, seis.', lineas: ['Tangencia: <span class="math">(3, 6)</span>', '<span class="math">9 − 6 + 3 = 6</span>'] } ] },
  { id: '1.3-e', titulo: 'Aplicación: el equilibrio de la pupusería', escenas: [
    { voz: 'Una pupusería tiene ingreso y costo. ¿En qué punto ganas lo mismo que gastas?', enfasis: 'Punto de equilibrio' },
    { voz: 'El ingreso es menos equis cuadrada más doce equis, en cientos de pupusas. El costo es cuatro equis más doce.', lineas: ['<span class="math">R = −x² + 12x</span>', '<span class="math">C = 4x + 12</span>'] },
    { voz: 'Iguala ingreso y costo. Queda equis cuadrada menos ocho equis más doce igual a cero.', lineas: ['<span class="math">x² − 8x + 12 = 0</span>', '<span class="math">(x − 2)(x − 6) = 0</span>'] },
    { voz: 'Equis es dos o seis. Con doscientas pupusas el costo es veinte dólares. Con seiscientas, treinta y seis.', lineas: ['<span class="math">(2, 20)</span> y <span class="math">(6, 36)</span>'] },
    { voz: 'Entre doscientas y seiscientas pupusas el ingreso supera al costo. Ahí hay ganancia.', enfasis: 'Ganancia entre x = 2 y x = 6' } ] }
];

window.CLIPS_2A['1.4'] = [
  { id: '1.4-a', titulo: 'La pendiente: cuánto sube por cada paso', escenas: [
    { voz: '¿Sabías que la inclinación de una calle y la pendiente de una recta son la misma idea?', enfasis: 'Pendiente = subida entre avance' },
    { voz: 'La pendiente se llama eme. Es el cambio vertical dividido entre el cambio horizontal.', lineas: ['<span class="math">m = (y₂ − y₁)/(x₂ − x₁)</span>'] },
    { voz: 'Ejemplo: la recta pasa por A, dos, tres, y B, seis, once. Resta las ye arriba y las equis abajo.', lineas: ['<span class="math">m = (11 − 3)/(6 − 2)</span>', '<span class="math">m = 8/4 = 2</span>'] },
    { voz: 'Eme igual a dos: por cada unidad a la derecha, la recta sube dos.', lineas: ['m &gt; 0: sube', 'm &lt; 0: baja'] },
    { voz: 'Regla: si restas arriba en un orden, resta abajo en el mismo orden, o el signo sale al revés.', enfasis: 'Mismo orden arriba y abajo' } ] },
  { id: '1.4-b', titulo: 'Recta por dos puntos, paso a paso', escenas: [
    { voz: 'Halla la recta que pasa por uno, menos dos, y cinco, seis.', enfasis: '<span class="math">(1, −2)</span> y <span class="math">(5, 6)</span>' },
    { voz: 'Primero la pendiente: seis menos menos dos, entre cinco menos uno. Ocho entre cuatro.', lineas: ['<span class="math">m = (6 − (−2))/(5 − 1) = 2</span>'] },
    { voz: 'Luego punto pendiente con el primer punto. Ye más dos igual a dos por equis menos uno.', lineas: ['<span class="math">y + 2 = 2(x − 1)</span>'] },
    { voz: 'Distribuye y despeja. Ye igual a dos equis menos cuatro.', lineas: ['<span class="math">y = 2x − 4</span>', '<span class="math">2x − y − 4 = 0</span>'] },
    { voz: 'Comprueba con el otro punto: dos por cinco, menos seis, menos cuatro, da cero.', lineas: ['<span class="math">2(5) − 6 − 4 = 0</span>'] } ] },
  { id: '1.4-c', titulo: 'Error: leer mal la forma general', escenas: [
    { voz: '¿Sabías que el error más frecuente al leer la pendiente de una recta general es olvidar un signo?', enfasis: '<span class="math">m = −A/B</span>' },
    { voz: 'En la forma general, a equis más be ye más ce igual a cero, la pendiente es menos a entre be.', lineas: ['<span class="math">Ax + By + C = 0</span>', '<span class="math">m = −A/B,  b = −C/B</span>'] },
    { voz: 'Ejemplo: cuatro equis menos seis ye más nueve igual a cero. A es cuatro y be es menos seis.', lineas: ['<span class="math">4x − 6y + 9 = 0</span>'] },
    { voz: 'La pendiente es menos cuatro entre menos seis, que da dos tercios. El intercepto es tres medios.', lineas: ['<span class="math">m = −4/(−6) = 2/3</span>', '<span class="math">b = −9/(−6) = 3/2</span>'] },
    { voz: 'Y recuerda: una horizontal tiene pendiente cero; una vertical no tiene pendiente.', enfasis: 'Vertical: sin pendiente' } ] },
  { id: '1.4-d', titulo: 'Punto-pendiente sin perder el signo', escenas: [
    { voz: 'Escribe la recta de pendiente menos tres que pasa por menos uno, cuatro.', enfasis: '<span class="math">m = −3,  (−1, 4)</span>' },
    { voz: 'Sustituye en ye menos ye uno igual a eme por equis menos equis uno. Cuidado con el menos menos.', lineas: ['<span class="math">y − 4 = −3(x − (−1))</span>', '<span class="math">y − 4 = −3(x + 1)</span>'] },
    { voz: 'Distribuye y despeja ye. Ye igual a menos tres equis más uno.', lineas: ['<span class="math">y − 4 = −3x − 3</span>', '<span class="math">y = −3x + 1</span>'] },
    { voz: 'En forma general queda tres equis más ye menos uno igual a cero.', lineas: ['<span class="math">3x + y − 1 = 0</span>'] },
    { voz: 'Comprueba con el punto: menos tres, más cuatro, menos uno, da cero.', lineas: ['<span class="math">−3 + 4 − 1 = 0</span>'] } ] },
  { id: '1.4-e', titulo: 'Aplicación: el costo de las pupusas', escenas: [
    { voz: 'Producir cien pupusas cuesta cincuenta y cinco dólares y trescientas cuestan ochenta y cinco. ¿Y quinientas?', enfasis: 'Costo lineal' },
    { voz: 'Puntos cantidad y costo: cien, cincuenta y cinco, y trescientos, ochenta y cinco. La pendiente es treinta entre doscientos.', lineas: ['<span class="math">m = 30/200 = 0.15</span>', '$0.15 por pupusa'] },
    { voz: 'Con punto pendiente, el costo es cero punto quince por cantidad, más cuarenta.', lineas: ['<span class="math">C = 0.15q + 40</span>'] },
    { voz: 'El cuarenta es el costo fijo: alquiler y luz, aunque no vendas nada.', enfasis: 'Intercepto = costo fijo' },
    { voz: 'Para quinientas pupusas: cero punto quince por quinientos más cuarenta. Ciento quince dólares.', lineas: ['<span class="math">0.15(500) + 40 = 115</span>'] } ] }
];

window.CLIPS_2A['1.5'] = [
  { id: '1.5-a', titulo: 'Interceptos: dos puntos y ya', escenas: [
    { voz: '¿Sabías que para graficar una recta solo necesitas dónde corta los ejes?', enfasis: 'Haz x = 0 y luego y = 0' },
    { voz: 'Para cortar el eje equis, haz ye igual a cero. Para el eje ye, haz equis igual a cero.', lineas: ['Eje x: <span class="math">y = 0</span>', 'Eje y: <span class="math">x = 0</span>'] },
    { voz: 'Ejemplo: tres equis más cuatro ye menos doce igual a cero. Con ye cero, equis vale cuatro.', lineas: ['<span class="math">3x − 12 = 0 ⇒ x = 4</span>', 'Punto <span class="math">(4, 0)</span>'] },
    { voz: 'Con equis cero, ye vale tres.', lineas: ['<span class="math">4y − 12 = 0 ⇒ y = 3</span>', 'Punto <span class="math">(0, 3)</span>'] },
    { voz: 'Une los dos puntos con regla y listo. Ojo: si pasa por el origen, necesitas otro punto.', enfasis: 'Une (4, 0) con (0, 3)' } ] },
  { id: '1.5-b', titulo: 'Paralela por un punto', escenas: [
    { voz: 'Halla la recta que pasa por tres, menos uno, y es paralela a dos equis menos tres ye más seis igual a cero.', enfasis: '<span class="math">2x − 3y + 6 = 0</span>' },
    { voz: 'Primero la pendiente de la dada: menos A entre be, es decir dos tercios.', lineas: ['<span class="math">m = −2/(−3) = 2/3</span>'] },
    { voz: 'Paralela significa la misma pendiente. Usa punto pendiente con el punto dado.', lineas: ['<span class="math">y + 1 = (2/3)(x − 3)</span>'] },
    { voz: 'Multiplica por tres y ordena. Queda dos equis menos tres ye menos nueve igual a cero.', lineas: ['<span class="math">3y + 3 = 2x − 6</span>', '<span class="math">2x − 3y − 9 = 0</span>'] },
    { voz: 'Comprueba con el punto: seis más tres menos nueve da cero.', lineas: ['<span class="math">6 + 3 − 9 = 0</span>'] } ] },
  { id: '1.5-c', titulo: 'Perpendicular: dos cambios, no uno', escenas: [
    { voz: '¿Sabías que la pendiente perpendicular necesita dos cambios al mismo tiempo?', enfasis: '<span class="math">m₁ · m₂ = −1</span>' },
    { voz: 'Se invierte la fracción y se cambia el signo. Dos tercios pasa a menos tres medios.', lineas: ['<span class="math">2/3 → −3/2</span>', 'No: −2/3 ni 3/2'] },
    { voz: 'Ejemplo: recta por dos, cinco, perpendicular a tres equis más ye menos siete. Su pendiente es menos tres.', lineas: ['<span class="math">m₁ = −3</span>'] },
    { voz: 'La perpendicular tiene pendiente un tercio. Aplica punto pendiente con dos, cinco.', lineas: ['<span class="math">m₂ = 1/3</span>', '<span class="math">y − 5 = (1/3)(x − 2)</span>'] },
    { voz: 'Ordena y queda equis menos tres ye más trece igual a cero.', lineas: ['<span class="math">x − 3y + 13 = 0</span>', '<span class="math">2 − 15 + 13 = 0</span>'] } ] },
  { id: '1.5-d', titulo: 'Intersección de dos rectas', escenas: [
    { voz: 'El punto donde se cruzan dos rectas cumple las dos ecuaciones a la vez.', enfasis: 'Cruce = resolver el sistema' },
    { voz: 'Toma dos equis más ye igual a siete, y equis menos ye igual a menos uno.', lineas: ['<span class="math">2x + y = 7</span>', '<span class="math">x − y = −1</span>'] },
    { voz: 'Suma las ecuaciones y la ye se elimina. Tres equis igual a seis, así que equis es dos.', lineas: ['<span class="math">3x = 6 ⇒ x = 2</span>'] },
    { voz: 'Sustituye en la segunda: dos menos ye igual a menos uno, entonces ye es tres.', lineas: ['<span class="math">2 − y = −1 ⇒ y = 3</span>'] },
    { voz: 'El punto es dos, tres. Comprueba: dos por dos más tres es siete. Y no olvides la ye.', enfasis: 'Punto <span class="math">(2, 3)</span>' } ] },
  { id: '1.5-e', titulo: 'Aplicación: cuándo deja de perder la pupusería', escenas: [
    { voz: 'Si cada pupusa cuesta cero punto quince de ingredientes y se vende a cero punto cincuenta y cinco, ¿cuándo se gana?', enfasis: 'Punto de equilibrio' },
    { voz: 'El costo diario es cero punto quince q más cuarenta. El ingreso es cero punto cincuenta y cinco q.', lineas: ['<span class="math">C = 0.15q + 40</span>', '<span class="math">I = 0.55q</span>'] },
    { voz: 'El equilibrio es la intersección de las dos rectas. Iguala ingreso y costo.', lineas: ['<span class="math">0.55q = 0.15q + 40</span>', '<span class="math">0.40q = 40</span>'] },
    { voz: 'Despeja: q igual a cien. Con cien pupusas el ingreso es cincuenta y cinco dólares, igual que el costo.', lineas: ['<span class="math">q = 100</span>', 'Equilibrio: <span class="math">(100, 55)</span>'] },
    { voz: 'Desde la pupusa ciento uno hay ganancia, porque el ingreso sube más rápido que el costo.', enfasis: 'Pendiente 0.55 &gt; 0.15' } ] }
];

window.CLIPS_2A['1.6'] = [
  { id: '1.6-a', titulo: 'De la pendiente al ángulo', escenas: [
    { voz: '¿Sabías que la pendiente de una recta es la tangente de su ángulo de inclinación?', enfasis: '<span class="math">tan θ = m</span>' },
    { voz: 'El ángulo de inclinación se mide desde el eje equis positivo hasta la recta, contra las manecillas del reloj.', lineas: ['<span class="math">0° ≤ θ < 180°</span>'] },
    { voz: 'Ejemplo: la recta por uno, dos, y cuatro, ocho. La pendiente es seis entre tres, o sea dos.', lineas: ['<span class="math">m = (8 − 2)/(4 − 1) = 2</span>'] },
    { voz: 'Entonces theta es arco tangente de dos. Con la calculadora en grados, da sesenta y tres punto cuarenta y tres grados.', lineas: ['<span class="math">θ = arctan(2) ≈ 63.43°</span>'] },
    { voz: 'Cuidado: la calculadora debe estar en modo grados, no en radianes.', enfasis: 'Modo DEG' } ] },
  { id: '1.6-b', titulo: 'Pendiente negativa: suma 180', escenas: [
    { voz: '¿Sabías que la calculadora te da un ángulo negativo, pero un ángulo de inclinación nunca lo es?', enfasis: 'Si m es negativa, suma 180°' },
    { voz: 'Toma una recta de pendiente menos tres cuartos. El arco tangente da menos treinta y seis punto ochenta y siete.', lineas: ['<span class="math">arctan(−3/4) ≈ −36.87°</span>'] },
    { voz: 'Ese valor no sirve como inclinación. Súmale ciento ochenta grados.', lineas: ['<span class="math">θ = 180° − 36.87°</span>', '<span class="math">θ ≈ 143.13°</span>'] },
    { voz: 'Tiene sentido: una recta que baja forma un ángulo obtuso con el eje.', lineas: ['Baja: ángulo obtuso'] },
    { voz: 'Regla rápida: pendiente menos uno es ciento treinta y cinco grados.', enfasis: '<span class="math">m = −1 ⇒ θ = 135°</span>' } ] },
  { id: '1.6-c', titulo: 'Ángulo entre dos rectas', escenas: [
    { voz: '¿Cómo se halla el ángulo entre dos rectas solo con sus pendientes?', enfasis: 'Una fórmula con m₁ y m₂' },
    { voz: 'La tangente del ángulo es eme dos menos eme uno, entre uno más eme uno por eme dos.', lineas: ['<span class="math">tan α = (m₂ − m₁)/(1 + m₁m₂)</span>', 'Valor absoluto: ángulo agudo'] },
    { voz: 'Ejemplo: pendientes un tercio y dos. El numerador es cinco tercios.', lineas: ['<span class="math">2 − 1/3 = 5/3</span>'] },
    { voz: 'El denominador es uno más dos tercios, también cinco tercios. El cociente es uno.', lineas: ['<span class="math">1 + 2/3 = 5/3</span>', '<span class="math">tan α = 1</span>'] },
    { voz: 'Arco tangente de uno es cuarenta y cinco grados. Si el denominador da cero, son perpendiculares.', enfasis: '<span class="math">α = 45°</span>' } ] },
  { id: '1.6-d', titulo: 'Rectas en forma general', escenas: [
    { voz: 'Halla el ángulo agudo entre tres equis menos ye más dos, y equis más dos ye menos cuatro.', lineas: ['<span class="math">3x − y + 2 = 0</span>', '<span class="math">x + 2y − 4 = 0</span>'] },
    { voz: 'Primero las pendientes, con menos A entre be. La primera vale tres y la segunda menos un medio.', lineas: ['<span class="math">m₁ = 3</span>', '<span class="math">m₂ = −1/2</span>'] },
    { voz: 'Sustituye: menos siete medios, entre uno menos tres medios, que es menos un medio. El cociente es siete.', lineas: ['<span class="math">tan α = (−7/2)/(−1/2) = 7</span>'] },
    { voz: 'El arco tangente de siete es unos ochenta y uno punto ochenta y siete grados.', lineas: ['<span class="math">α ≈ 81.87°</span>'] },
    { voz: 'El ángulo obtuso es ciento ochenta menos ese valor: noventa y ocho punto trece grados.', lineas: ['<span class="math">180° − 81.87° = 98.13°</span>'] } ] },
  { id: '1.6-e', titulo: 'Aplicación: rampas y calles', escenas: [
    { voz: '¿Sabías que una calle con doce por ciento de pendiente forma solo unos siete grados con la horizontal?', enfasis: '12 % ≈ 6.84°' },
    { voz: 'Doce por ciento significa que sube doce metros por cada cien. La pendiente es cero punto doce.', lineas: ['<span class="math">m = 12/100 = 0.12</span>'] },
    { voz: 'El ángulo es el arco tangente de cero punto doce: seis punto ochenta y cuatro grados.', lineas: ['<span class="math">θ = arctan(0.12) ≈ 6.84°</span>'] },
    { voz: 'Otro caso: una rampa de accesibilidad sube un metro por cada doce. Su ángulo es cuatro punto setenta y seis grados.', lineas: ['<span class="math">arctan(1/12) ≈ 4.76°</span>'] },
    { voz: 'Para un escalón de setenta y cinco centímetros se necesitan nueve metros de rampa.', lineas: ['<span class="math">0.75 × 12 = 9 m</span>'] } ] }
];
