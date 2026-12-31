/* clips-2a-b.js — clips de 2.º año, temas 1.7 a 1.12 (clave = id del tema). */
window.CLIPS_2A = window.CLIPS_2A || {};

window.CLIPS_2A['1.7'] = [
  { id: '1.7-a', titulo: 'La parábola: foco y directriz', escenas: [
    { voz: '¿Sabías que cada punto de una parábola está a la misma distancia de un punto y de una recta?', enfasis: 'Un punto, una recta, misma distancia' },
    { voz: 'El punto se llama foco. La recta se llama directriz. Esa es la definición completa de la parábola.', lineas: ['Foco: un punto fijo', 'Directriz: una recta fija'] },
    { voz: 'Si el vértice está en el origen y abre hacia arriba, la ecuación es equis cuadrada igual a cuatro pe ye.', lineas: ['<span class="math">x² = 4py</span>'] },
    { voz: 'El foco queda en cero, pe. La directriz es ye igual a menos pe. Vértice justo en medio.', lineas: ['<span class="math">F(0, p)</span>', '<span class="math">directriz: y = −p</span>'] },
    { voz: 'Recuerda: el foco siempre está dentro de la curva, y la directriz queda del lado contrario.', enfasis: 'Foco adentro, directriz afuera' } ] },
  { id: '1.7-b', titulo: 'Ejemplo: elementos de x² = 8y', escenas: [
    { voz: 'Hallemos el foco, la directriz y el lado recto de equis cuadrada igual a ocho ye.', enfasis: '<span class="math">x² = 8y</span>' },
    { voz: 'Compara con equis cuadrada igual a cuatro pe ye. Entonces cuatro pe vale ocho, y pe vale dos.', lineas: ['<span class="math">4p = 8</span>', '<span class="math">p = 2</span>'] },
    { voz: 'Como pe es positivo, abre hacia arriba. El vértice es el origen y el foco es cero, dos.', lineas: ['<span class="math">V(0, 0)</span>', '<span class="math">F(0, 2)</span>'] },
    { voz: 'La directriz es ye igual a menos dos. El lado recto mide cuatro pe, o sea ocho.', lineas: ['<span class="math">y = −2</span>', '<span class="math">LR = 4p = 8</span>'] },
    { voz: 'Sus extremos están a la altura del foco: equis vale más o menos cuatro. Puntos menos cuatro, dos y cuatro, dos.', lineas: ['<span class="math">x² = 8·2 = 16</span>', '<span class="math">(−4, 2)  y  (4, 2)</span>'] } ] },
  { id: '1.7-c', titulo: 'El error de confundir p con 4p', escenas: [
    { voz: '¿Sabías que el error número uno en parábolas es tomar el coeficiente como pe?', enfasis: 'Ese número es 4p, no p' },
    { voz: 'En equis cuadrada igual a ocho ye, el ocho es cuatro pe. No es pe.', lineas: ['<span class="math">x² = 8y</span>', '<span class="math">4p = 8</span>'] },
    { voz: 'Así que pe vale dos y el foco está en cero, dos. Si usas ocho, el foco te sale mal.', lineas: ['<span class="math">p = 2</span>', '<span class="math">F(0, 2)</span>'] },
    { voz: 'Otro error: el signo del vértice. En equis más tres, al cuadrado, el vértice tiene equis igual a menos tres.', lineas: ['<span class="math">(x + 3)² = 8(y − 2)</span>', '<span class="math">V(−3, 2)</span>'] },
    { voz: 'Regla: antes de seguir, escribe cuatro pe igual a tal número, y cambia el signo de lo que ves en el paréntesis.', enfasis: 'Escribe siempre 4p = …' } ] },
  { id: '1.7-d', titulo: 'Ecuación desde el foco y la directriz', escenas: [
    { voz: 'Te dan el foco en tres, cero y la directriz equis igual a menos tres. ¿Cuál es la ecuación?', lineas: ['<span class="math">F(3, 0)</span>', '<span class="math">directriz: x = −3</span>'] },
    { voz: 'El vértice es el punto medio entre el foco y la directriz. Queda en el origen.', lineas: ['<span class="math">V(0, 0)</span>'] },
    { voz: 'La directriz es vertical, así que la parábola abre hacia un lado. La forma es ye cuadrada igual a cuatro pe equis.', lineas: ['<span class="math">y² = 4px</span>'] },
    { voz: 'El foco está a tres unidades a la derecha del vértice, entonces pe vale tres.', lineas: ['<span class="math">p = 3</span>', '<span class="math">y² = 12x</span>'] },
    { voz: 'Compruébalo con el punto tres, seis. Distancia al foco: seis. Distancia a la directriz: seis. Funciona.', lineas: ['<span class="math">36 = 12·3</span>', 'Las dos distancias valen 6'] } ] },
  { id: '1.7-e', titulo: 'Aplicación: el arco parabólico de un puente', escenas: [
    { voz: '¿Sabías que puedes calcular la altura de un arco de puente con la ecuación de una parábola?', enfasis: 'Puente de 40 m de ancho y 10 m de alto' },
    { voz: 'Pon el vértice en la cima: cero, diez. El arco toca el suelo en veinte, cero. Eso da pe igual a menos diez.', lineas: ['<span class="math">V(0, 10)</span>', '<span class="math">20² = 4p(0 − 10)  ⇒  p = −10</span>'] },
    { voz: 'La ecuación queda ye igual a diez menos equis cuadrada entre cuarenta.', lineas: ['<span class="math">y = 10 − x²/40</span>'] },
    { voz: 'Un camión de doce metros de ancho llega hasta equis igual a seis. Ahí la altura del arco es nueve punto uno metros.', lineas: ['<span class="math">y = 10 − 36/40 = 9.1</span> m'] },
    { voz: 'A diez metros del centro, el arco mide siete punto cinco metros. Una ecuación y tienes todas las alturas.', lineas: ['<span class="math">y = 10 − 100/40 = 7.5</span> m'] } ] }
];

window.CLIPS_2A['1.8'] = [
  { id: '1.8-a', titulo: 'La circunferencia es una distancia fija', escenas: [
    { voz: '¿Sabías que la ecuación de una circunferencia es el teorema de Pitágoras escrito con letras?', enfasis: 'Circunferencia = Pitágoras' },
    { voz: 'Un punto está en la circunferencia si su distancia al centro es el radio. Con centro en el origen:', lineas: ['<span class="math">x² + y² = r²</span>'] },
    { voz: 'Ejemplo: un sismo se siente hasta treinta kilómetros del epicentro. La ecuación es equis cuadrada más ye cuadrada igual a novecientos.', lineas: ['<span class="math">x² + y² = 900</span>'] },
    { voz: 'Prueba el punto dieciocho, veinticuatro. Trescientos veinticuatro más quinientos setenta y seis da novecientos. Justo en el borde.', lineas: ['<span class="math">18² + 24² = 324 + 576 = 900</span>'] },
    { voz: 'Con veinticinco, veinte da mil veinticinco, que es mayor. Ahí ya no se siente el sismo.', lineas: ['<span class="math">625 + 400 = 1025 > 900</span>', 'Fuera del alcance'] } ] },
  { id: '1.8-b', titulo: 'Ejemplo: completar cuadrados', escenas: [
    { voz: 'Te dan una ecuación general y piden el centro y el radio. Se resuelve completando cuadrados.', enfasis: '<span class="math">x² + y² − 6x + 4y − 12 = 0</span>' },
    { voz: 'Agrupa las equis, agrupa las yes y pasa el doce al otro lado.', lineas: ['<span class="math">(x² − 6x) + (y² + 4y) = 12</span>'] },
    { voz: 'Suma la mitad al cuadrado a cada grupo. Menos seis entre dos, al cuadrado, es nueve. Cuatro entre dos, al cuadrado, es cuatro.', lineas: ['Suma 9 y 4 en ambos lados', '<span class="math">12 + 9 + 4 = 25</span>'] },
    { voz: 'Factoriza los dos grupos. Queda equis menos tres, al cuadrado, más ye más dos, al cuadrado, igual a veinticinco.', lineas: ['<span class="math">(x − 3)² + (y + 2)² = 25</span>'] },
    { voz: 'El centro es tres, menos dos. El radio es la raíz de veinticinco, o sea cinco.', lineas: ['<span class="math">C(3, −2)</span>', '<span class="math">r = 5</span>'] } ] },
  { id: '1.8-c', titulo: 'Errores con el centro y el radio', escenas: [
    { voz: '¿Sabías que dos errores de signo y de cuadrado arruinan casi todos los problemas de circunferencias?', enfasis: 'Cuidado: signo y cuadrado' },
    { voz: 'Primero: el centro. En equis más cuatro, al cuadrado, el centro tiene equis igual a menos cuatro.', lineas: ['<span class="math">(x + 4)² + (y − 1)² = 25</span>', '<span class="math">C(−4, 1)</span>'] },
    { voz: 'La fórmula es equis menos hache. Por eso el signo que ves está al revés del centro.', lineas: ['<span class="math">x − h</span>', 'Cambia el signo'] },
    { voz: 'Segundo: el lado derecho es el radio al cuadrado. En esta ecuación el radio es seis, no treinta y seis.', lineas: ['<span class="math">(x − 1)² + (y + 2)² = 36</span>', '<span class="math">r = 6</span>'] },
    { voz: 'Regla rápida: signo contrario para el centro, y raíz cuadrada para el radio.', enfasis: 'Centro: signo contrario. Radio: raíz.' } ] },
  { id: '1.8-d', titulo: 'Ejemplo: de centro y radio a la forma general', escenas: [
    { voz: 'Escribe la circunferencia de centro menos dos, tres y radio cuatro, en forma general.', lineas: ['<span class="math">C(−2, 3)</span>', '<span class="math">r = 4</span>'] },
    { voz: 'Primero la ordinaria. Equis más dos, al cuadrado, más ye menos tres, al cuadrado, igual a dieciséis.', lineas: ['<span class="math">(x + 2)² + (y − 3)² = 16</span>'] },
    { voz: 'Desarrolla los cuadrados: equis cuadrada más cuatro equis más cuatro, y ye cuadrada menos seis ye más nueve.', lineas: ['<span class="math">x² + 4x + 4 + y² − 6y + 9 = 16</span>'] },
    { voz: 'Pasa todo a la izquierda. Trece menos dieciséis da menos tres.', lineas: ['<span class="math">x² + y² + 4x − 6y − 3 = 0</span>'] },
    { voz: 'Comprobación: el término libre es hache cuadrada más ka cuadrada menos erre cuadrada. Cuatro más nueve menos dieciséis, menos tres.', lineas: ['<span class="math">F = 4 + 9 − 16 = −3</span>'] } ] },
  { id: '1.8-e', titulo: 'Triangulación: así se ubica un sismo', escenas: [
    { voz: '¿Sabías que el epicentro de un sismo se encuentra con tres circunferencias?', enfasis: 'Tres estaciones, tres circunferencias' },
    { voz: 'La estación A, en el origen, lo ubica a veinticinco kilómetros. La B, en veinticinco, cero, a treinta.', lineas: ['<span class="math">x² + y² = 625</span>', '<span class="math">(x − 25)² + y² = 900</span>'] },
    { voz: 'Resta las dos ecuaciones. Desaparece lo cuadrado y queda menos cincuenta equis más seiscientos veinticinco igual a doscientos setenta y cinco. Equis vale siete.', lineas: ['<span class="math">−50x + 625 = 275</span>', '<span class="math">x = 7</span>'] },
    { voz: 'Sustituye en la primera: ye cuadrada vale quinientos setenta y seis, y ye es más o menos veinticuatro. Quedan dos candidatos.', lineas: ['<span class="math">(7, 24)</span>  o  <span class="math">(7, −24)</span>'] },
    { voz: 'La tercera estación, en siete, cincuenta, a veintiséis kilómetros, decide. El epicentro es siete, veinticuatro.', lineas: ['<span class="math">|50 − 24| = 26</span>', 'Epicentro: <span class="math">(7, 24)</span>'] } ] }
];

window.CLIPS_2A['1.9'] = [
  { id: '1.9-a', titulo: 'La elipse: la suma de dos distancias', escenas: [
    { voz: '¿Sabías que puedes dibujar una elipse con dos chinches y un hilo?', enfasis: 'Dos chinches y un hilo' },
    { voz: 'Clavas los chinches en los focos, atas el hilo y lo estiras con un lápiz. El lápiz traza la elipse.', lineas: ['Chinches = focos', 'Hilo = longitud fija'] },
    { voz: 'Eso significa que la suma de las distancias a los dos focos es constante. Vale dos a.', lineas: ['<span class="math">PF₁ + PF₂ = 2a</span>'] },
    { voz: 'Y los tres números a, be y ce se relacionan así: ce cuadrada igual a a cuadrada menos be cuadrada.', lineas: ['<span class="math">c² = a² − b²</span>'] },
    { voz: 'Fíjate que ce siempre es menor que a. Por eso los focos quedan dentro de la elipse.', enfasis: 'c < a' } ] },
  { id: '1.9-b', titulo: 'Ejemplo: elementos de x²/25 + y²/9 = 1', escenas: [
    { voz: 'Saquemos todos los elementos de equis cuadrada entre veinticinco más ye cuadrada entre nueve igual a uno.', enfasis: '<span class="math">x²/25 + y²/9 = 1</span>' },
    { voz: 'El denominador mayor, veinticinco, está bajo equis. El eje mayor es horizontal. a vale cinco y be vale tres.', lineas: ['<span class="math">a² = 25  ⇒  a = 5</span>', '<span class="math">b² = 9  ⇒  b = 3</span>'] },
    { voz: 'Calcula ce: veinticinco menos nueve, dieciséis. Ce vale cuatro.', lineas: ['<span class="math">c² = 25 − 9 = 16</span>', '<span class="math">c = 4</span>'] },
    { voz: 'Vértices en más o menos cinco, cero. Covértices en cero, más o menos tres. Focos en más o menos cuatro, cero.', lineas: ['<span class="math">V(±5, 0)</span>', '<span class="math">F(±4, 0)</span>', 'Covértices <span class="math">(0, ±3)</span>'] },
    { voz: 'La excentricidad es cuatro quintos, cero punto ocho. Y el lado recto es dos be cuadrada entre a: tres punto seis.', lineas: ['<span class="math">e = 4/5 = 0.8</span>', '<span class="math">LR = 2·9/5 = 3.6</span>'] } ] },
  { id: '1.9-c', titulo: 'Error: cuál denominador es a²', escenas: [
    { voz: '¿Sabías que a cuadrada no siempre es el primer denominador?', enfasis: 'a² es el mayor, no el primero' },
    { voz: 'Mira equis cuadrada entre nueve más ye cuadrada entre veinticinco igual a uno.', lineas: ['<span class="math">x²/9 + y²/25 = 1</span>'] },
    { voz: 'El mayor es veinticinco, y está bajo ye. Entonces a cuadrada vale veinticinco y el eje mayor es vertical.', lineas: ['<span class="math">a² = 25,  b² = 9</span>', 'Eje mayor vertical'] },
    { voz: 'Otro error: los vértices están a a unidades del centro, no a a cuadrada. Aquí son cero, más o menos cinco.', lineas: ['<span class="math">V(0, ±5)</span>', 'No <span class="math">(0, ±25)</span>'] },
    { voz: 'Y en la elipse se resta: ce cuadrada es a cuadrada menos be cuadrada. Sumar es de la hipérbola.', enfasis: 'Elipse: se resta' } ] },
  { id: '1.9-d', titulo: 'Ejemplo: ecuación desde vértices y foco', escenas: [
    { voz: 'Una elipse tiene vértices en menos tres, dos y siete, dos. Uno de sus focos es seis, dos. ¿Su ecuación?', lineas: ['<span class="math">V(−3, 2)  y  V(7, 2)</span>', '<span class="math">F(6, 2)</span>'] },
    { voz: 'El centro es el punto medio de los vértices: dos, dos. Como la ordenada es igual, el eje mayor es horizontal.', lineas: ['<span class="math">C(2, 2)</span>'] },
    { voz: 'a es la distancia del centro al vértice: cinco. Ce es la distancia al foco: cuatro.', lineas: ['<span class="math">a = 7 − 2 = 5</span>', '<span class="math">c = 6 − 2 = 4</span>'] },
    { voz: 'Despeja be cuadrada: veinticinco menos dieciséis, nueve.', lineas: ['<span class="math">b² = 25 − 16 = 9</span>'] },
    { voz: 'Y ya está la ecuación.', lineas: ['<span class="math">(x − 2)²/25 + (y − 2)²/9 = 1</span>'] } ] },
  { id: '1.9-e', titulo: 'Aplicación: la litotricia', escenas: [
    { voz: '¿Sabías que los médicos rompen cálculos del riñón usando la propiedad de los focos de una elipse?', enfasis: 'Litotricia con una elipse' },
    { voz: 'El generador de ondas va en un foco y la piedra en el otro. Toda onda que rebota en el reflector llega a la piedra.', lineas: ['Generador: foco 1', 'Piedra: foco 2'] },
    { voz: 'Si el reflector tiene a igual a veinticinco centímetros y be igual a siete, calculamos ce.', lineas: ['<span class="math">c² = 625 − 49 = 576</span>', '<span class="math">c = 24</span> cm'] },
    { voz: 'La distancia entre el generador y la piedra es dos ce: cuarenta y ocho centímetros.', lineas: ['<span class="math">2c = 48</span> cm'] },
    { voz: 'Y todas las ondas recorren dos a, cincuenta centímetros. Llegan juntas y se refuerzan.', enfasis: 'Todas recorren 2a = 50 cm' } ] }
];

window.CLIPS_2A['1.10'] = [
  { id: '1.10-a', titulo: 'La hipérbola: diferencia de distancias', escenas: [
    { voz: '¿Sabías que la hipérbola es la prima de la elipse, pero con una resta en vez de una suma?', enfasis: 'Elipse suma, hipérbola resta' },
    { voz: 'En la hipérbola, la diferencia de distancias a los dos focos, en valor absoluto, es constante: dos a.', lineas: ['<span class="math">|PF₁ − PF₂| = 2a</span>'] },
    { voz: 'Y la relación cambia: ce cuadrada es a cuadrada más be cuadrada. Aquí se suma.', lineas: ['<span class="math">c² = a² + b²</span>'] },
    { voz: 'Por eso ce es el mayor de los tres, y la excentricidad siempre es mayor que uno.', lineas: ['<span class="math">e = c/a > 1</span>'] },
    { voz: 'Y tiene dos ramas separadas que se acercan a unas rectas llamadas asíntotas.', enfasis: 'Dos ramas y asíntotas' } ] },
  { id: '1.10-b', titulo: 'Ejemplo: x²/16 − y²/9 = 1', escenas: [
    { voz: 'Hallemos los elementos de equis cuadrada entre dieciséis menos ye cuadrada entre nueve igual a uno.', enfasis: '<span class="math">x²/16 − y²/9 = 1</span>' },
    { voz: 'El término positivo es el de equis, así que el eje transverso es horizontal. a vale cuatro y be vale tres.', lineas: ['<span class="math">a = 4,  b = 3</span>'] },
    { voz: 'Ahora se suma: dieciséis más nueve, veinticinco. Ce vale cinco.', lineas: ['<span class="math">c² = 16 + 9 = 25</span>', '<span class="math">c = 5</span>'] },
    { voz: 'Vértices en más o menos cuatro, cero. Focos en más o menos cinco, cero.', lineas: ['<span class="math">V(±4, 0)</span>', '<span class="math">F(±5, 0)</span>'] },
    { voz: 'Las asíntotas son ye igual a más o menos be sobre a por equis: tres cuartos. Y la excentricidad es cinco cuartos.', lineas: ['<span class="math">y = ±(3/4)x</span>', '<span class="math">e = 5/4 = 1.25</span>'] } ] },
  { id: '1.10-c', titulo: 'Error: cómo saber la orientación', escenas: [
    { voz: '¿Sabías que en la hipérbola la orientación no la decide el denominador mayor?', enfasis: 'Aquí manda el signo' },
    { voz: 'En la elipse miras cuál denominador es más grande. En la hipérbola miras cuál término es positivo.', lineas: ['Elipse: denominador mayor', 'Hipérbola: término positivo'] },
    { voz: 'Si ye cuadrada entre nueve menos equis cuadrada entre dieciséis igual a uno, el positivo es ye. El eje es vertical.', lineas: ['<span class="math">y²/9 − x²/16 = 1</span>', 'Eje vertical'] },
    { voz: 'Y el denominador del positivo es a cuadrada, aunque sea el menor. Aquí a vale tres.', lineas: ['<span class="math">a² = 9,  b² = 16</span>'] },
    { voz: 'En una vertical, las asíntotas son a sobre be, no be sobre a. Dibuja el rectángulo y traza sus diagonales.', enfasis: 'Vertical: a/b' } ] },
  { id: '1.10-d', titulo: 'Ejemplo: ecuación desde vértices y focos', escenas: [
    { voz: 'Una hipérbola tiene vértices en uno, uno y cinco, uno, y focos en cero, uno y seis, uno.', lineas: ['<span class="math">V(1, 1)  y  V(5, 1)</span>', '<span class="math">F(0, 1)  y  F(6, 1)</span>'] },
    { voz: 'El centro es el punto medio: tres, uno. El eje transverso es horizontal.', lineas: ['<span class="math">C(3, 1)</span>'] },
    { voz: 'a es la distancia del centro al vértice: dos. Ce es la distancia al foco: tres.', lineas: ['<span class="math">a = 2,  c = 3</span>'] },
    { voz: 'Despeja be cuadrada: ce cuadrada menos a cuadrada, nueve menos cuatro, cinco.', lineas: ['<span class="math">b² = 9 − 4 = 5</span>'] },
    { voz: 'La ecuación queda así, y las asíntotas tienen pendiente raíz de cinco entre dos.', lineas: ['<span class="math">(x − 3)²/4 − (y − 1)²/5 = 1</span>', '<span class="math">y − 1 = ±(√5/2)(x − 3)</span>'] } ] },
  { id: '1.10-e', titulo: 'Aplicación: la torre de enfriamiento', escenas: [
    { voz: '¿Sabías que las torres de enfriamiento de una central eléctrica tienen forma de hipérbola?', enfasis: 'Torre con sección hiperbólica' },
    { voz: 'Su sección es equis cuadrada entre cuatrocientos menos ye cuadrada entre mil seiscientos igual a uno. La parte más angosta es la garganta.', lineas: ['<span class="math">x²/400 − y²/1600 = 1</span>'] },
    { voz: 'En la garganta, ye vale cero. Entonces equis cuadrada es cuatrocientos y el radio es veinte metros.', lineas: ['<span class="math">y = 0  ⇒  x = 20</span> m'] },
    { voz: 'A treinta metros bajo la garganta: cuatrocientos por uno más novecientos entre mil seiscientos. Da seiscientos veinticinco.', lineas: ['<span class="math">x² = 400 + 225 = 625</span>', '<span class="math">x = 25</span> m'] },
    { voz: 'La base mide veinticinco metros de radio. Las asíntotas, ye igual a más o menos dos equis, guían la forma.', lineas: ['<span class="math">y = ±2x</span>'] } ] }
];

window.CLIPS_2A['1.11'] = [
  { id: '1.11-a', titulo: 'Exponente cero y exponente negativo', escenas: [
    { voz: '¿Sabías que cualquier número distinto de cero, elevado a cero, vale siempre uno?', enfasis: 'Cualquier base (≠ 0) a la 0 es 1' },
    { voz: 'Cinco a la cero es uno. Menos siete a la cero también es uno.', lineas: ['<span class="math">5⁰ = 1</span>', '<span class="math">(−7)⁰ = 1</span>'] },
    { voz: 'Un exponente negativo no vuelve negativo el resultado. Solo invierte la base.', lineas: ['<span class="math">a<sup>−n</sup> = 1/aⁿ</span>'] },
    { voz: 'Dos a la menos tres es uno entre dos al cubo, o sea un octavo. No es menos ocho.', lineas: ['<span class="math">2<sup>−3</sup> = 1/8</span>'] },
    { voz: 'Con una fracción como base, inviertes la fracción. Un tercio a la menos dos es tres al cuadrado, nueve.', lineas: ['<span class="math">(1/3)<sup>−2</sup> = 3² = 9</span>'] } ] },
  { id: '1.11-b', titulo: 'Error: −3² no es (−3)²', escenas: [
    { voz: '¿Sabías que menos tres al cuadrado y menos tres entre paréntesis al cuadrado dan resultados distintos?', enfasis: '−3² ≠ (−3)²' },
    { voz: 'Con paréntesis, la base es menos tres. Se multiplica por sí mismo cuatro veces y sale positivo.', lineas: ['<span class="math">(−3)⁴ = 81</span>'] },
    { voz: 'Sin paréntesis, el exponente solo afecta al tres. El menos se queda afuera.', lineas: ['<span class="math">−3⁴ = −(3⁴) = −81</span>'] },
    { voz: 'Con exponente impar el signo se conserva. Menos dos a la quinta es menos treinta y dos.', lineas: ['<span class="math">(−2)⁵ = −32</span>'] },
    { voz: 'Regla: exponente par da positivo si la base va entre paréntesis. Fíjate siempre dónde queda el signo.', enfasis: 'Paréntesis o no: todo cambia' } ] },
  { id: '1.11-c', titulo: 'Ejemplo: simplificar con varias propiedades', escenas: [
    { voz: 'Simplifica esta expresión y deja sin exponentes negativos.', enfasis: '<span class="math">(2a³b<sup>−2</sup>)² / (4ab<sup>−1</sup>)</span>' },
    { voz: 'Primero, potencia de un producto: el dos se eleva al cuadrado, y los exponentes se multiplican.', lineas: ['<span class="math">(2a³b<sup>−2</sup>)² = 4a⁶b<sup>−4</sup></span>'] },
    { voz: 'Ahora divide. Cuatro entre cuatro es uno. En a restas exponentes: seis menos uno, cinco.', lineas: ['<span class="math">4 ÷ 4 = 1</span>', '<span class="math">a<sup>6−1</sup> = a⁵</span>'] },
    { voz: 'En be restas menos cuatro menos menos uno. Eso da menos tres.', lineas: ['<span class="math">b<sup>−4−(−1)</sup> = b<sup>−3</sup></span>'] },
    { voz: 'Para quitar el exponente negativo, be a la menos tres baja como uno entre be al cubo.', lineas: ['<span class="math">a⁵b<sup>−3</sup> = a⁵/b³</span>'] } ] },
  { id: '1.11-d', titulo: 'Error: sumar o multiplicar exponentes', escenas: [
    { voz: '¿Sabías que a al cuadrado por a al cubo no es a a la seis?', enfasis: 'a² · a³ = a⁵' },
    { voz: 'Al multiplicar potencias de la misma base, los exponentes se suman.', lineas: ['<span class="math">aᵐ · aⁿ = a<sup>m+n</sup></span>', '<span class="math">a² · a³ = a⁵</span>'] },
    { voz: 'Los exponentes se multiplican solo cuando una potencia está elevada a otra potencia.', lineas: ['<span class="math">(a²)³ = a⁶</span>'] },
    { voz: 'Y cuidado con las sumas: la raíz de a más be no es raíz de a más raíz de be.', lineas: ['<span class="math">√(a + b) ≠ √a + √b</span>'] },
    { voz: 'Tampoco a más be, al cuadrado, es a cuadrada más be cuadrada. Falta el doble producto.', lineas: ['<span class="math">(a + b)² = a² + 2ab + b²</span>'] } ] },
  { id: '1.11-e', titulo: 'Aplicación: cuántos glóbulos caben en un cabello', escenas: [
    { voz: '¿Sabías que los exponentes negativos sirven para medir lo más pequeño que existe?', enfasis: 'Notación científica en acción' },
    { voz: 'Un cabello mide unos ocho por diez a la menos cinco metros. Un glóbulo rojo, siete por diez a la menos seis.', lineas: ['Cabello: <span class="math">8 × 10<sup>−5</sup></span> m', 'Glóbulo: <span class="math">7 × 10<sup>−6</sup></span> m'] },
    { voz: 'Para saber cuántos caben, divide. Los exponentes se restan: menos cinco menos menos seis es uno.', lineas: ['<span class="math">(8/7) · 10<sup>−5−(−6)</sup> = (8/7) · 10¹</span>'] },
    { voz: 'Ocho séptimos por diez es ochenta séptimos, unos once punto cuarenta y tres.', lineas: ['<span class="math">80/7 ≈ 11.43</span>'] },
    { voz: 'En el grosor de un cabello caben unos once glóbulos rojos en fila.', enfasis: 'Unos 11 glóbulos' } ] }
];

window.CLIPS_2A['1.12'] = [
  { id: '1.12-a', titulo: 'Creciente o decreciente: mira la base', escenas: [
    { voz: '¿Sabías que con solo mirar la base de una exponencial sabes si sube o baja?', enfasis: 'Todo depende de la base a' },
    { voz: 'Si la base es mayor que uno, la función crece. Si está entre cero y uno, decrece.', lineas: ['<span class="math">a > 1</span>: creciente', '<span class="math">0 < a < 1</span>: decreciente'] },
    { voz: 'Compara dos a la equis con un medio a la equis. En cero, las dos valen uno.', lineas: ['<span class="math">2⁰ = 1</span>', '<span class="math">(1/2)⁰ = 1</span>'] },
    { voz: 'En equis igual a tres, la primera vale ocho. La segunda vale un octavo.', lineas: ['<span class="math">2³ = 8</span>', '<span class="math">(1/2)³ = 1/8</span>'] },
    { voz: 'Las dos pasan por cero, uno y nunca tocan el eje equis. Su asíntota es ye igual a cero.', lineas: ['Intercepto <span class="math">(0, 1)</span>', 'Asíntota <span class="math">y = 0</span>'] } ] },
  { id: '1.12-b', titulo: 'Ejemplo: dominio, rango y asíntota con desplazamientos', escenas: [
    { voz: 'Analicemos efe de equis igual a dos a la equis más uno, menos cuatro.', enfasis: '<span class="math">f(x) = 2<sup>x+1</sup> − 4</span>' },
    { voz: 'El dominio son todos los reales. El menos cuatro baja la gráfica, así que la asíntota es ye igual a menos cuatro.', lineas: ['Dominio: ℝ', 'Asíntota: <span class="math">y = −4</span>'] },
    { voz: 'El rango empieza en menos cuatro y sube sin límite, sin incluir el menos cuatro.', lineas: ['Rango: <span class="math">]−4, +∞[</span>'] },
    { voz: 'Intercepto con ye: en cero vale dos menos cuatro, menos dos.', lineas: ['<span class="math">f(0) = 2 − 4 = −2</span>'] },
    { voz: 'Intercepto con equis: dos a la equis más uno es cuatro, que es dos al cuadrado. Entonces equis es uno.', lineas: ['<span class="math">2<sup>x+1</sup> = 2²  ⇒  x = 1</span>', '<span class="math">(1, 0)</span>'] } ] },
  { id: '1.12-c', titulo: 'Ecuaciones exponenciales: iguala las bases', escenas: [
    { voz: '¿Sabías que una ecuación exponencial se resuelve escribiendo las dos potencias con la misma base?', enfasis: 'Misma base, mismos exponentes' },
    { voz: 'Resolvamos nueve a la equis menos uno igual a veintisiete a la equis más dos.', lineas: ['<span class="math">9<sup>x−1</sup> = 27<sup>x+2</sup></span>'] },
    { voz: 'Nueve es tres al cuadrado y veintisiete es tres al cubo. Multiplica los exponentes.', lineas: ['<span class="math">3<sup>2x−2</sup> = 3<sup>3x+6</sup></span>'] },
    { voz: 'Con bases iguales, los exponentes son iguales. Dos equis menos dos igual a tres equis más seis.', lineas: ['<span class="math">2x − 2 = 3x + 6</span>', '<span class="math">x = −8</span>'] },
    { voz: 'Comprueba: nueve a la menos nueve y veintisiete a la menos seis valen lo mismo, tres a la menos dieciocho.', lineas: ['<span class="math">3<sup>−18</sup> = 3<sup>−18</sup></span>'] } ] },
  { id: '1.12-d', titulo: 'Errores: igualar bases y asíntotas', escenas: [
    { voz: '¿Sabías que cuatro a la equis no es dos a la equis al cuadrado?', enfasis: '4ˣ ≠ 2<sup>x²</sup>' },
    { voz: 'Lo correcto es escribir cuatro como dos al cuadrado, y multiplicar exponentes.', lineas: ['<span class="math">4ˣ = (2²)ˣ = 2<sup>2x</sup></span>'] },
    { voz: 'Un coeficiente que multiplica tampoco entra a la base. Dos por cuatro a la equis es dos a la dos equis más uno.', lineas: ['<span class="math">2 · 4ˣ = 2<sup>2x+1</sup></span>', 'No es <span class="math">8ˣ</span>'] },
    { voz: 'Otro error: creer que mover la gráfica a un lado cambia la asíntota. Solo la cambia el desplazamiento vertical.', lineas: ['Horizontal: no mueve la asíntota', 'Vertical: sí'] },
    { voz: 'Y no confundas dos a la equis con equis al cuadrado. Pregunta: ¿dónde está la equis?', enfasis: 'Equis en el exponente: exponencial' } ] },
  { id: '1.12-e', titulo: 'Aplicación: interés compuesto', escenas: [
    { voz: '¿Sabías que el dinero ahorrado con interés compuesto crece como una función exponencial?', enfasis: 'Ahorro = función exponencial' },
    { voz: 'Una familia ahorra ochocientos dólares al seis por ciento anual. El modelo es ochocientos por uno punto cero seis a la te.', lineas: ['<span class="math">M(t) = 800 · (1.06)<sup>t</sup></span>'] },
    { voz: 'A los cinco años, uno punto cero seis a la cinco es aproximadamente uno punto tres tres ocho dos.', lineas: ['<span class="math">(1.06)⁵ ≈ 1.338226</span>', '<span class="math">M(5) ≈ 1070.58</span> dólares'] },
    { voz: 'Con interés simple ganarían doscientos cuarenta y tendrían mil cuarenta dólares.', lineas: ['<span class="math">800 · 0.06 · 5 = 240</span>', '<span class="math">800 + 240 = 1040</span>'] },
    { voz: 'El compuesto da treinta dólares con cincuenta y ocho centavos más. Con más años, la diferencia crece rapidísimo.', lineas: ['<span class="math">1070.58 − 1040 = 30.58</span>'] } ] }
];
