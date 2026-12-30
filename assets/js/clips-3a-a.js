/* clips-3a-a.js — clips de 3.er año, temas 1.1 a 1.9 (clave = id del tema). */
window.CLIPS_3A = window.CLIPS_3A || {};

window.CLIPS_3A['1.1'] = [
  { id: '1.1-a', titulo: 'Acercarse no es llegar', escenas: [
    { voz: '¿Sabías que un límite habla de a dónde se acerca una función, no de lo que vale en el punto?', enfasis: 'Acercarse, no llegar' },
    { voz: 'Se escribe límite cuando x tiende a a de f de x, igual a L. Significa que f de x se acerca a L cuando x se acerca a a.', lineas: ['<span class="math">lím<sub>x→a</sub> f(x) = L</span>'] },
    { voz: 'Fíjate: x se acerca a a, pero nunca se evalúa justo en a.', lineas: ['x se acerca a a', 'sin llegar a a'] },
    { voz: 'Por eso la función puede ni siquiera existir en ese punto y el límite sí existir.', lineas: ['f(a) puede no existir', 'el límite sí'] },
    { voz: 'Quédate con esto: límite es tendencia.', enfasis: 'Límite = tendencia' } ] },
  { id: '1.1-b', titulo: 'Estimar un límite con una tabla', escenas: [
    { voz: 'Estimemos el límite cuando x tiende a 2 de 3 x más 1, usando una tabla.', enfasis: '<span class="math">lím<sub>x→2</sub> (3x + 1)</span>' },
    { voz: 'Por la izquierda: con 1.9 sale 6.7. Con 1.99 sale 6.97. Con 1.999 sale 6.997.', lineas: ['f(1.9) = 6.7', 'f(1.99) = 6.97', 'f(1.999) = 6.997'] },
    { voz: 'Por la derecha: con 2.001 sale 7.003. Con 2.01 sale 7.03. Con 2.1 sale 7.3.', lineas: ['f(2.001) = 7.003', 'f(2.01) = 7.03', 'f(2.1) = 7.3'] },
    { voz: 'Los dos lados se acercan a 7. Entonces el límite es 7.', enfasis: 'Límite = 7' } ] },
  { id: '1.1-c', titulo: 'Cuando la función no está definida', escenas: [
    { voz: '¿Qué pasa si al sustituir te sale cero entre cero? Mira x al cuadrado menos 9, entre x menos 3, cuando x tiende a 3.', enfasis: '<span class="math">(x² − 9)/(x − 3)</span>' },
    { voz: 'En x igual a 3 la función no existe. Pero cerca de 3 sí: con 2.99 da 5.99, y con 3.01 da 6.01.', lineas: ['f(2.99) = 5.99', 'f(3.01) = 6.01'] },
    { voz: 'Los valores se acercan a 6 por los dos lados. Y se comprueba con álgebra: para x distinto de 3, la expresión es x más 3.', lineas: ['<span class="math">(x − 3)(x + 3)/(x − 3) = x + 3</span>'] },
    { voz: 'El límite es 6, aunque la función no esté definida en 3.', enfasis: 'Límite = 6' } ] },
  { id: '1.1-d', titulo: 'Tres errores con los límites', escenas: [
    { voz: 'Tres errores muy comunes al empezar con límites. Mira si has caído en alguno.', enfasis: 'Evita estos 3 errores' },
    { voz: 'Primero: creer que el límite siempre es f de a. Solo pasa cuando la función es continua en ese punto.', lineas: ['límite ≠ f(a) siempre'] },
    { voz: 'Segundo: mirar valores de un solo lado. El valor absoluto de x entre x engaña si solo pruebas positivos.', lineas: ['Revisa izquierda y derecha'] },
    { voz: 'Tercero: concluir con una tabla muy corta. Toma al menos tres valores por lado, cada vez más cerca.', lineas: ['3 valores por lado', 'cada vez más cerca'] },
    { voz: 'Y si puedes, confirma con álgebra.', enfasis: 'Confirma con álgebra' } ] }
];

window.CLIPS_3A['1.2'] = [
  { id: '1.2-a', titulo: 'Izquierda y derecha', escenas: [
    { voz: '¿Sabías que un límite puede mirarse desde dos lados, y que los dos tienen que coincidir?', enfasis: 'Dos lados, un límite' },
    { voz: 'El límite por la izquierda usa valores de x menores que a. El de la derecha usa valores mayores que a.', lineas: ['<span class="math">lím<sub>x→a−</sub> f(x)</span>: x &lt; a', '<span class="math">lím<sub>x→a+</sub> f(x)</span>: x &gt; a'] },
    { voz: 'El límite existe y vale L solo si los dos laterales valen L.', lineas: ['<span class="math">lím f(x) = L</span> si y solo si', 'izquierda = derecha = L'] },
    { voz: 'Si no coinciden, el límite no existe. Así de simple.', enfasis: 'Distintos: no existe' } ] },
  { id: '1.2-b', titulo: 'Función por partes: sí existe', escenas: [
    { voz: 'Sea f de x igual a x más 1 si x es menor que 2, y 5 menos x si x es mayor o igual que 2. ¿Existe el límite en 2?', lineas: ['<span class="math">f(x) = x + 1</span>  si x &lt; 2', '<span class="math">f(x) = 5 − x</span>  si x ≥ 2'] },
    { voz: 'Por la izquierda usamos x más 1. Al acercarnos a 2 da 3.', lineas: ['<span class="math">lím<sub>x→2−</sub> (x + 1) = 3</span>'] },
    { voz: 'Por la derecha usamos 5 menos x. Al acercarnos a 2 también da 3.', lineas: ['<span class="math">lím<sub>x→2+</sub> (5 − x) = 3</span>'] },
    { voz: 'Los dos laterales valen 3, así que el límite existe y es 3.', enfasis: 'Límite = 3' } ] },
  { id: '1.2-c', titulo: 'Cuando hay un salto', escenas: [
    { voz: 'Ahora g de x es x al cuadrado si x es menor que 1, y 3 menos x si x es mayor o igual que 1.', lineas: ['<span class="math">g(x) = x²</span>  si x &lt; 1', '<span class="math">g(x) = 3 − x</span>  si x ≥ 1'] },
    { voz: 'Por la izquierda, x al cuadrado tiende a 1. Por la derecha, 3 menos x tiende a 2.', lineas: ['izquierda: 1', 'derecha: 2'] },
    { voz: 'Como 1 es distinto de 2, el límite no existe. Hay un salto de una unidad.', lineas: ['1 ≠ 2', 'El límite no existe'] },
    { voz: 'Y ojo: que g de 1 valga 2 no cambia nada. El límite no depende del valor en el punto.', enfasis: 'No depende de g(1)' } ] },
  { id: '1.2-d', titulo: 'Valor absoluto: el truco del signo', escenas: [
    { voz: '¿Cuánto vale el valor absoluto de x menos 3, entre x menos 3, cuando x tiende a 3? Depende del lado.', enfasis: '<span class="math">|x − 3| / (x − 3)</span>' },
    { voz: 'Si x es mayor que 3, x menos 3 es positivo. Entonces el valor absoluto no cambia nada y el cociente vale 1.', lineas: ['x &gt; 3  →  vale 1'] },
    { voz: 'Si x es menor que 3, x menos 3 es negativo. El valor absoluto lo cambia de signo y el cociente vale menos 1.', lineas: ['x &lt; 3  →  vale −1'] },
    { voz: 'Laterales distintos: el límite no existe.', enfasis: '1 ≠ −1: no existe' } ] },
  { id: '1.2-e', titulo: 'El parqueo que salta', escenas: [
    { voz: 'Un parqueo cobra un dólar con cincuenta por hora o fracción. ¿Qué pasa justo en las 2 horas?', enfasis: 'Tarifa por hora o fracción' },
    { voz: 'Si llegas a 1.99 horas, pagas 3 dólares. Con 2.01 horas, ya pagas 4.50.', lineas: ['t → 2⁻: paga $3.00', 't → 2⁺: paga $4.50'] },
    { voz: 'Los laterales son 3 y 4.5. El límite no existe: el cobro salta un dólar con cincuenta.', lineas: ['Salto = $1.50'] },
    { voz: 'Un salto en una gráfica es un cambio brusco en la vida real.', enfasis: 'Salto = cambio brusco' } ] }
];

window.CLIPS_3A['1.3'] = [
  { id: '1.3-a', titulo: 'Primero intenta sustituir', escenas: [
    { voz: '¿Sabías que muchos límites se resuelven con solo sustituir? Siempre pruébalo primero.', enfasis: 'Primero, sustituye' },
    { voz: 'En un polinomio, el límite es el valor de la función. Mira: límite cuando x tiende a 2 de 3 x al cuadrado, menos x, más 4.', lineas: ['<span class="math">lím<sub>x→2</sub> (3x² − x + 4)</span>'] },
    { voz: 'Sustituimos: 3 por 4 es 12, menos 2, más 4, da 14.', lineas: ['<span class="math">3(2)² − 2 + 4 = 14</span>'] },
    { voz: 'Si el resultado es un número, listo. Si sale cero entre cero, hay que trabajar más.', lineas: ['número → listo', '0/0 → trabajar más'] } ] },
  { id: '1.3-b', titulo: 'Cero entre cero: factoriza', escenas: [
    { voz: 'Calculemos el límite cuando x tiende a 2 de x al cuadrado, menos 5 x, más 6, entre x menos 2.', enfasis: '<span class="math">(x² − 5x + 6)/(x − 2)</span>' },
    { voz: 'Al sustituir sale 0 entre 0. Es una indeterminación, no un resultado.', lineas: ['<span class="math">(4 − 10 + 6)/0 = 0/0</span>'] },
    { voz: 'Factorizamos el numerador: x menos 2, por x menos 3.', lineas: ['<span class="math">(x − 2)(x − 3)/(x − 2)</span>'] },
    { voz: 'Cancelamos el factor x menos 2 y queda x menos 3. Sustituimos 2 y da menos 1.', lineas: ['<span class="math">x − 3 → 2 − 3 = −1</span>'] } ] },
  { id: '1.3-c', titulo: 'Raíces: multiplica por el conjugado', escenas: [
    { voz: 'Cuando hay una raíz en el numerador y sale cero entre cero, usa el conjugado.', enfasis: 'Racionaliza' },
    { voz: 'Ejemplo: límite cuando x tiende a 4 de raíz de x más 5, menos 3, entre x menos 4. Multiplicamos arriba y abajo por raíz de x más 5, más 3.', lineas: ['<span class="math">(√(x + 5) − 3)/(x − 4)</span>'] },
    { voz: 'El numerador queda x más 5, menos 9, o sea x menos 4. Ese factor se cancela con el de abajo.', lineas: ['<span class="math">(x − 4)/((x − 4)(√(x + 5) + 3))</span>'] },
    { voz: 'Queda uno entre raíz de x más 5, más 3. Con x igual a 4, da uno entre 6.', lineas: ['<span class="math">1/(3 + 3) = 1/6</span>'] } ] },
  { id: '1.3-d', titulo: 'Error: tachar términos', escenas: [
    { voz: 'El error número uno en límites: cancelar términos en vez de factores.', enfasis: 'No taches términos' },
    { voz: 'En x al cuadrado menos 9, entre x menos 3, no puedes tachar la x ni el 3.', lineas: ['<span class="math">(x² − 9)/(x − 3)</span>', 'No se tacha x ni 3'] },
    { voz: 'Primero factoriza, y recién ahí cancela el factor completo: x menos 3.', lineas: ['<span class="math">(x − 3)(x + 3)/(x − 3)</span>'] },
    { voz: 'Otro error: pensar que cero entre cero vale cero o uno. Es una indeterminación; simplifica y vuelve a sustituir.', lineas: ['0/0 no es 0 ni 1'] } ] },
  { id: '1.3-e', titulo: 'Cuánto crece el volumen del tanque', escenas: [
    { voz: 'Un tanque cúbico tiene arista x metros, y su volumen es x al cubo. ¿Qué tan rápido crece el volumen cerca de 3 metros?', enfasis: '<span class="math">(x³ − 27)/(x − 3)</span>, x → 3' },
    { voz: 'Al sustituir sale cero entre cero. Usamos la diferencia de cubos: x al cubo menos 27 es x menos 3, por x al cuadrado, más 3 x, más 9.', lineas: ['<span class="math">x³ − 27 = (x − 3)(x² + 3x + 9)</span>'] },
    { voz: 'Cancelamos x menos 3 y sustituimos 3: 9, más 9, más 9, da 27.', lineas: ['<span class="math">9 + 9 + 9 = 27</span>'] },
    { voz: 'Cerca de 3 metros, el volumen crece unos 27 metros cúbicos por cada metro de arista.', enfasis: '27 m³ por metro' } ] }
];

window.CLIPS_3A['1.4'] = [
  { id: '1.4-a', titulo: 'Regla rápida para el infinito', escenas: [
    { voz: '¿Sabías que el límite al infinito de una fracción de polinomios sale con un vistazo a los grados?', enfasis: 'Mira los grados' },
    { voz: 'Si los grados son iguales, el límite es el cociente de los coeficientes principales.', lineas: ['grados iguales → a/b'] },
    { voz: 'Si el grado de arriba es menor, el límite es cero.', lineas: ['grado menor arriba → 0'] },
    { voz: 'Ejemplo: 3 x al cuadrado, menos 5 x, más 1, entre 2 x al cuadrado, más 7. Los grados son iguales, así que el límite es tres medios.', lineas: ['<span class="math">(3x² − 5x + 1)/(2x² + 7) → 3/2</span>'] },
    { voz: 'Y esa recta, y igual a tres medios, es una asíntota horizontal.', enfasis: 'y = 3/2' } ] },
  { id: '1.4-b', titulo: 'Por qué se divide entre la mayor potencia', escenas: [
    { voz: 'Veamos por qué funciona. Dividimos numerador y denominador entre x al cuadrado.', lineas: ['<span class="math">(3x² − 5x + 1)/(2x² + 7)</span>'] },
    { voz: 'Queda 3 menos 5 sobre x, más 1 sobre x al cuadrado, todo entre 2 más 7 sobre x al cuadrado.', lineas: ['<span class="math">(3 − 5/x + 1/x²)/(2 + 7/x²)</span>'] },
    { voz: 'Cuando x crece mucho, esas fracciones tienden a cero.', lineas: ['<span class="math">5/x → 0,  1/x² → 0,  7/x² → 0</span>'] },
    { voz: 'Solo sobreviven 3 y 2. El límite es tres medios. Recuerda dividir arriba y abajo entre lo mismo.', enfasis: 'Arriba y abajo' } ] },
  { id: '1.4-c', titulo: 'Asíntota vertical y horizontal', escenas: [
    { voz: 'Hallemos las asíntotas de 2 x más 1, entre x menos 3.', enfasis: '<span class="math">f(x) = (2x + 1)/(x − 3)</span>' },
    { voz: 'El denominador se anula en x igual a 3 y el numerador ahí vale 7, no cero. Entonces x igual a 3 es asíntota vertical.', lineas: ['Vertical: <span class="math">x = 3</span>'] },
    { voz: 'Por la derecha, la función tiende a infinito. Por la izquierda, a menos infinito.', lineas: ['3⁺ → +∞', '3⁻ → −∞'] },
    { voz: 'Y al infinito, los grados son iguales: 2 entre 1. La asíntota horizontal es y igual a 2.', lineas: ['Horizontal: <span class="math">y = 2</span>'] } ] },
  { id: '1.4-d', titulo: 'Errores con el infinito', escenas: [
    { voz: 'El infinito no es un número. Y por eso hay errores que se repiten.', enfasis: '∞ no es un número' },
    { voz: 'No escribas infinito entre infinito igual a 1, ni infinito menos infinito igual a 0. Son formas indeterminadas: hay que simplificar.', lineas: ['∞/∞ ≠ 1', '∞ − ∞ ≠ 0'] },
    { voz: 'Con raíces, ojo cuando x tiende a menos infinito: la raíz de x al cuadrado es menos x, porque x es negativo.', lineas: ['<span class="math">√x² = |x|</span>', 'si x &lt; 0, vale −x'] },
    { voz: 'Y no declares asíntota en cada cero del denominador: si el factor se cancela, es solo un hueco.', lineas: ['Simplifica antes'] } ] },
  { id: '1.4-e', titulo: 'El costo que nunca baja de 8 dólares', escenas: [
    { voz: 'Una planta de bloques tiene 500 dólares de costo fijo al mes y gasta 8 dólares por bloque. ¿Cuánto cuesta cada bloque a largo plazo?', enfasis: '<span class="math">c(x) = 8 + 500/x</span>' },
    { voz: 'Con 100 bloques, cada uno cuesta 13 dólares. Con mil, 8.50. Con diez mil, 8.05.', lineas: ['c(100) = $13.00', 'c(1000) = $8.50', 'c(10000) = $8.05'] },
    { voz: 'Cuando x tiende a infinito, 500 sobre x tiende a cero, y el costo promedio tiende a 8.', lineas: ['<span class="math">lím c(x) = 8</span>'] },
    { voz: 'Es una asíntota horizontal: se acerca al costo variable, pero nunca baja de ahí.', enfasis: 'Piso: $8 por bloque' } ] }
];

window.CLIPS_3A['1.5'] = [
  { id: '1.5-a', titulo: 'Las tres condiciones de continuidad', escenas: [
    { voz: '¿Cómo saber si una función es continua en un punto? Con tres condiciones, y las tres tienen que cumplirse.', enfasis: 'Tres condiciones' },
    { voz: 'Uno: f de a existe, o sea, está definida en ese punto.', lineas: ['1. f(a) existe'] },
    { voz: 'Dos: el límite cuando x tiende a a existe.', lineas: ['2. el límite existe'] },
    { voz: 'Tres: el límite es igual a f de a.', lineas: ['3. <span class="math">lím f(x) = f(a)</span>'] },
    { voz: 'Si falla una sola, hay discontinuidad.', enfasis: 'Una falla = discontinua' } ] },
  { id: '1.5-b', titulo: 'Tres tipos de discontinuidad', escenas: [
    { voz: 'Hay tres formas de romper la continuidad. Reconócelas por el límite.', enfasis: 'Tres tipos' },
    { voz: 'Removible: el límite existe, pero f de a no existe o es distinto. Se repara redefiniendo ese punto.', lineas: ['Removible: límite existe, f(a) no coincide'] },
    { voz: 'De salto: los laterales son finitos pero distintos.', lineas: ['Salto: izquierda ≠ derecha'] },
    { voz: 'Infinita: algún límite lateral es infinito. Ahí hay una asíntota vertical.', lineas: ['Infinita: límite ±∞'] } ] },
  { id: '1.5-c', titulo: 'Ejemplo: discontinuidad removible', escenas: [
    { voz: 'Sea f de x igual a x al cuadrado menos 4, entre x menos 2, y f de 2 igual a 3. Estudiemos x igual a 2.', lineas: ['<span class="math">f(x) = (x² − 4)/(x − 2)</span>', '<span class="math">f(2) = 3</span>'] },
    { voz: 'Para x distinto de 2, factorizamos y cancelamos: queda x más 2.', lineas: ['<span class="math">(x − 2)(x + 2)/(x − 2) = x + 2</span>'] },
    { voz: 'Entonces el límite es 4. Pero f de 2 vale 3. Como 4 no es 3, falla la tercera condición.', lineas: ['límite = 4', 'f(2) = 3'] },
    { voz: 'Es removible. Se arregla definiendo f de 2 igual a 4.', enfasis: 'Arreglo: f(2) = 4' } ] },
  { id: '1.5-d', titulo: 'Errores al estudiar continuidad', escenas: [
    { voz: 'Estos errores te quitan puntos en continuidad.', enfasis: 'Evita estos errores' },
    { voz: 'Verificar solo el límite y olvidar que f de a debe existir y coincidir.', lineas: ['Revisa las 3 condiciones'] },
    { voz: 'Creer que una discontinuidad removible no cuenta. Sí es discontinuidad, aunque se pueda reparar.', lineas: ['Removible sigue siendo discontinua'] },
    { voz: 'En funciones por partes, usar la fórmula equivocada en un lado. Marca cuál regla es para x menor y cuál para x mayor o igual.', lineas: ['Marca cada rama'] } ] },
  { id: '1.5-e', titulo: 'Dimensionar una cisterna', escenas: [
    { voz: 'Una cisterna de base cuadrada, de lado x y altura x más 2, debe guardar 40 metros cúbicos. ¿Cuánto mide x?', enfasis: '<span class="math">x³ + 2x² − 40 = 0</span>' },
    { voz: 'Llamemos f a esa expresión. Es un polinomio, así que es continua. f de 2 vale menos 24, y f de 3 vale 5.', lineas: ['f(2) = −24', 'f(3) = 5'] },
    { voz: 'Cambió de signo. Por el teorema del valor intermedio, hay una solución entre 2 y 3.', lineas: ['Hay raíz en (2, 3)'] },
    { voz: 'Si pruebas el punto medio, 2.5, f vale menos 11.875: la solución está entre 2.5 y 3. Siguiendo así, sale cerca de 2.87 metros.', lineas: ['f(2.5) = −11.875', 'x ≈ 2.87 m'] } ] }
];

window.CLIPS_3A['1.6'] = [
  { id: '1.6-a', titulo: 'Grados y radianes', escenas: [
    { voz: '¿Sabías que los radianes son la forma en que las matemáticas miden los ángulos de verdad?', enfasis: 'Grados ↔ radianes' },
    { voz: 'Para pasar de grados a radianes, multiplica por pi entre 180.', lineas: ['<span class="math">rad = grados · π/180</span>'] },
    { voz: 'Por ejemplo, 150 grados por pi entre 180 da 5 pi sextos. Simplificas 150 y 180 entre 30.', lineas: ['<span class="math">150° = 5π/6 rad</span>'] },
    { voz: 'Para volver, multiplica por 180 entre pi. Siete pi cuartos da 315 grados.', lineas: ['<span class="math">7π/4 rad = 315°</span>'] } ] },
  { id: '1.6-b', titulo: 'Valores exactos con el ángulo de referencia', escenas: [
    { voz: 'Para el seno de 120 grados no necesitas calculadora. Necesitas el cuadrante y el ángulo de referencia.', enfasis: 'sen 120°' },
    { voz: '120 grados está en el cuadrante dos. Su referencia es 180 menos 120, o sea 60 grados.', lineas: ['Cuadrante II', 'referencia: 60°'] },
    { voz: 'En el cuadrante dos, el seno es positivo. Entonces el seno de 120 es el seno de 60: raíz de 3 sobre 2.', lineas: ['<span class="math">sen 120° = √3/2</span>'] },
    { voz: 'Con el mismo método, el coseno de 225 grados es menos raíz de 2 sobre 2.', lineas: ['<span class="math">cos 225° = −√2/2</span>'] } ] },
  { id: '1.6-c', titulo: 'Todas las funciones desde una', escenas: [
    { voz: 'Si el seno de theta es tres quintos y theta está en el cuadrante dos, ¿cuánto valen el coseno y la tangente?', enfasis: 'sen θ = 3/5, cuadrante II' },
    { voz: 'Usamos la identidad pitagórica. Coseno al cuadrado es 1 menos 9 sobre 25, que da 16 sobre 25.', lineas: ['<span class="math">cos²θ = 1 − 9/25 = 16/25</span>'] },
    { voz: 'El coseno es más o menos 4 quintos. En el cuadrante dos es negativo: menos 4 quintos.', lineas: ['<span class="math">cos θ = −4/5</span>'] },
    { voz: 'La tangente es seno entre coseno: tres quintos entre menos cuatro quintos, que da menos tres cuartos.', lineas: ['<span class="math">tan θ = −3/4</span>'] } ] },
  { id: '1.6-d', titulo: 'Demostrar con identidades', escenas: [
    { voz: 'Demostremos que secante de x menos coseno de x es seno de x por tangente de x.', enfasis: '<span class="math">sec x − cos x = sen x · tan x</span>' },
    { voz: 'Trabaja solo un lado, el izquierdo, y escríbelo con senos y cosenos: uno sobre coseno, menos coseno.', lineas: ['<span class="math">1/cos x − cos x</span>'] },
    { voz: 'Denominador común: 1 menos coseno al cuadrado, sobre coseno. Y esa resta es seno al cuadrado.', lineas: ['<span class="math">(1 − cos²x)/cos x = sen²x/cos x</span>'] },
    { voz: 'Separa: seno de x por seno sobre coseno, que es seno por tangente. Listo, queda demostrado.', lineas: ['<span class="math">sen x · tan x</span>'] } ] },
  { id: '1.6-e', titulo: 'Errores típicos en trigonometría', escenas: [
    { voz: 'Cuatro errores clásicos. El primero te lo has encontrado seguro.', enfasis: 'Errores clásicos' },
    { voz: 'El seno de alfa más beta no es seno de alfa más seno de beta. La suma no se distribuye.', lineas: ['<span class="math">sen(α + β) = sen α cos β + cos α sen β</span>'] },
    { voz: 'Seno al cuadrado de x significa seno de x, todo al cuadrado. No es seno de x al cuadrado.', lineas: ['<span class="math">sen²x = (sen x)²</span>'] },
    { voz: 'Y revisa el modo de la calculadora. El seno de 30 da 0.5 en grados, pero menos 0.988 en radianes.', lineas: ['sen 30: 0.5 (grados)', 'sen 30: −0.988 (radianes)'] } ] }
];

window.CLIPS_3A['1.7'] = [
  { id: '1.7-a', titulo: 'El límite que vale uno', escenas: [
    { voz: '¿Sabías que seno de x entre x tiende a 1 cuando x tiende a cero? Es el límite más importante de la trigonometría.', enfasis: '<span class="math">lím<sub>x→0</sub> sen x / x = 1</span>' },
    { voz: 'Si sustituyes, sale cero entre cero. Pero el límite existe, y vale uno.', lineas: ['0/0, pero vale 1'] },
    { voz: 'La tangente se porta igual: tangente de x entre x también tiende a uno.', lineas: ['<span class="math">lím tan x / x = 1</span>'] },
    { voz: 'Y con el coseno: uno menos coseno de x, entre x al cuadrado, tiende a un medio.', lineas: ['<span class="math">lím (1 − cos x)/x² = 1/2</span>'] },
    { voz: 'Memoriza estos tres. Casi todo sale de ahí.', enfasis: 'Memoriza estos tres' } ] },
  { id: '1.7-b', titulo: 'Ajustar el argumento', escenas: [
    { voz: 'Calculemos el límite cuando x tiende a cero de seno de 3 x, entre x.', enfasis: '<span class="math">lím sen 3x / x</span>' },
    { voz: 'Abajo hay x y arriba 3 x. Tienen que coincidir. Multiplicamos y dividimos por 3.', lineas: ['<span class="math">3 · sen 3x / (3x)</span>'] },
    { voz: 'Cuando x tiende a cero, 3 x también, así que seno de 3 x entre 3 x tiende a 1.', lineas: ['<span class="math">sen 3x/(3x) → 1</span>'] },
    { voz: 'El límite es 3 por 1, o sea 3. Regla rápida: seno de k x entre x tiende a k.', lineas: ['<span class="math">lím sen kx / x = k</span>'] } ] },
  { id: '1.7-c', titulo: 'Cociente de dos senos', escenas: [
    { voz: 'Ahora, seno de 5 x entre seno de 2 x, cuando x tiende a cero.', enfasis: '<span class="math">lím sen 5x / sen 2x</span>' },
    { voz: 'Ajustamos cada argumento: seno de 5 x entre 5 x, por 2 x entre seno de 2 x, por 5 x entre 2 x.', lineas: ['<span class="math">[sen 5x/(5x)] · [2x/sen 2x] · (5x/2x)</span>'] },
    { voz: 'Los dos corchetes tienden a uno. Solo queda 5 x entre 2 x, que es 5 medios.', lineas: ['<span class="math">5x/2x = 5/2</span>'] },
    { voz: 'Regla rápida: seno de a x entre seno de b x tiende a a sobre b.', enfasis: '<span class="math">a / b</span>' } ] },
  { id: '1.7-d', titulo: 'Errores con seno de x entre x', escenas: [
    { voz: 'Antes de usar el límite fundamental, revisa tres cosas.', enfasis: 'Revisa antes de usarlo' },
    { voz: 'No concluyas que seno de 3 x entre x vale 1. El argumento y el denominador deben coincidir; el resultado es 3.', lineas: ['<span class="math">lím sen 3x / x = 3</span>'] },
    { voz: 'Solo vale cuando el argumento tiende a cero. Si x tiende a infinito, seno de x entre x tiende a cero.', lineas: ['x → ∞: <span class="math">sen x / x → 0</span>'] },
    { voz: 'Y no cancelles la palabra seno como si fuera un número. Ajusta cada argumento.', lineas: ['"sen" no se cancela'] } ] },
  { id: '1.7-e', titulo: 'La hamaca y los ángulos pequeños', escenas: [
    { voz: '¿Por qué los ingenieros cambian seno de theta por theta en un péndulo o una hamaca?', enfasis: 'sen θ ≈ θ' },
    { voz: 'Por el límite fundamental: seno de theta entre theta tiende a uno cuando theta tiende a cero. Con ángulos pequeños en radianes, son casi iguales.', lineas: ['<span class="math">lím sen θ / θ = 1</span>'] },
    { voz: 'Con 0.3 radianes, unos 17 grados, el error es de 1.52 por ciento. Con 0.1 radianes, solo 0.17 por ciento.', lineas: ['θ = 0.3: error 1.52 %', 'θ = 0.1: error 0.17 %'] },
    { voz: 'Para oscilaciones de hasta unos 12 grados, el error es menor que 1 por ciento.', enfasis: 'Hasta 12°: error &lt; 1 %' } ] }
];

window.CLIPS_3A['1.8'] = [
  { id: '1.8-a', titulo: 'Multiplicar complejos', escenas: [
    { voz: '¿Sabías que multiplicar números complejos es igual que multiplicar binomios, con un truco?', enfasis: 'i² = −1' },
    { voz: 'Calculemos 3 más 2 i, por 1 menos 4 i. Distribuyes todo: 3, menos 12 i, más 2 i, menos 8 i al cuadrado.', lineas: ['<span class="math">3 − 12i + 2i − 8i²</span>'] },
    { voz: 'El truco: i al cuadrado vale menos 1. Entonces menos 8 i al cuadrado se vuelve más 8.', lineas: ['<span class="math">−8i² = +8</span>'] },
    { voz: 'Agrupas: 3 más 8 es 11, y menos 12 i más 2 i es menos 10 i.', lineas: ['<span class="math">11 − 10i</span>'] } ] },
  { id: '1.8-b', titulo: 'Dividir con el conjugado', escenas: [
    { voz: 'Para dividir complejos multiplicas arriba y abajo por el conjugado del denominador.', enfasis: 'Conjugado' },
    { voz: 'Calculemos 5 más i, entre 2 menos 3 i. El conjugado de abajo es 2 más 3 i.', lineas: ['<span class="math">(5 + i)(2 + 3i)/((2 − 3i)(2 + 3i))</span>'] },
    { voz: 'Arriba queda 7 más 17 i. Abajo, 4 más 9, o sea 13: el denominador ya es real.', lineas: ['<span class="math">(7 + 17i)/13</span>'] },
    { voz: 'El resultado es 7 sobre 13, más 17 sobre 13 i.', lineas: ['<span class="math">7/13 + (17/13)i</span>'] } ] },
  { id: '1.8-c', titulo: 'De binómica a polar', escenas: [
    { voz: 'Pasemos menos 1 más raíz de 3 i a forma polar.', enfasis: '<span class="math">z = −1 + √3 i</span>' },
    { voz: 'El módulo es la raíz de 1 más 3, o sea raíz de 4, que es 2.', lineas: ['<span class="math">r = √(1 + 3) = 2</span>'] },
    { voz: 'La referencia es arco tangente de raíz de 3, que da 60 grados. El punto está en el cuadrante dos, así que el ángulo es 180 menos 60.', lineas: ['referencia 60°, cuadrante II', 'θ = 120°'] },
    { voz: 'Entonces z es 2 cis 120 grados.', enfasis: '<span class="math">z = 2 cis 120°</span>' } ] },
  { id: '1.8-d', titulo: 'Error: el cuadrante del ángulo', escenas: [
    { voz: 'Con menos 1 menos i, la calculadora te da 45 grados. Y está mal.', enfasis: '<span class="math">−1 − i</span>: ¿45°?' },
    { voz: 'La calculadora da arco tangente de uno, que es 45 grados, y no sabe en qué cuadrante estás.', lineas: ['arctan(1) = 45°'] },
    { voz: 'El punto menos 1, menos 1, está en el cuadrante tres. El argumento correcto es 225 grados.', lineas: ['Cuadrante III', 'θ = 225°'] },
    { voz: 'Regla: dibuja el punto antes de decidir el ángulo.', enfasis: 'Dibuja el punto' } ] },
  { id: '1.8-e', titulo: 'Impedancia de un motor', escenas: [
    { voz: 'Un motor tiene resistencia de 3 ohmios y reactancia de 4 ohmios. Su impedancia es el complejo 3 más 4 i.', enfasis: '<span class="math">Z = 3 + 4i</span>' },
    { voz: 'Su módulo es raíz de 9 más 16, o sea 5 ohmios. Y el ángulo es arco tangente de 4 sobre 3, unos 53.13 grados.', lineas: ['<span class="math">Z = 5 cis 53.13°</span>'] },
    { voz: 'Con 120 voltios, la corriente es el voltaje entre Z. En polar se dividen módulos y se restan ángulos.', lineas: ['<span class="math">I = (120/5) cis(−53.13°)</span>'] },
    { voz: 'La corriente es de 24 amperios, y va retrasada 53.13 grados respecto al voltaje.', enfasis: '24 A, desfase 53.13°' } ] }
];

window.CLIPS_3A['1.9'] = [
  { id: '1.9-a', titulo: 'El teorema de De Moivre', escenas: [
    { voz: '¿Sabías que elevar un complejo a la 50 es fácil si lo pasas a polar?', enfasis: 'Potencias en polar' },
    { voz: 'El teorema de De Moivre dice: elevas el módulo a la n, y multiplicas el ángulo por n.', lineas: ['<span class="math">[r cis θ]<sup>n</sup> = r<sup>n</sup> cis(nθ)</span>'] },
    { voz: 'Fíjate en la diferencia: el módulo se eleva. El ángulo se multiplica.', lineas: ['módulo: se eleva', 'ángulo: se multiplica'] },
    { voz: 'Así evitas multiplicar el binomio decenas de veces.', enfasis: 'Adiós al binomio' } ] },
  { id: '1.9-b', titulo: 'Ejemplo: (1 + i) a la 8', escenas: [
    { voz: 'Calculemos 1 más i, elevado a la 8.', enfasis: '<span class="math">(1 + i)<sup>8</sup></span>' },
    { voz: 'Primero a polar. El módulo es raíz de 2 y el ángulo es 45 grados.', lineas: ['<span class="math">1 + i = √2 cis 45°</span>'] },
    { voz: 'Elevamos el módulo: raíz de 2 a la 8 es 2 a la 4, o sea 16. Y el ángulo: 8 por 45 es 360 grados.', lineas: ['<span class="math">16 cis 360°</span>'] },
    { voz: 'Como 360 grados es lo mismo que 0, el resultado es 16.', enfasis: '<span class="math">(1 + i)<sup>8</sup> = 16</span>' } ] },
  { id: '1.9-c', titulo: 'Raíces cúbicas de 8', escenas: [
    { voz: 'Un número tiene n raíces n-ésimas complejas. Las raíces cúbicas de 8 son tres, no una.', enfasis: 'Tres raíces cúbicas' },
    { voz: 'En polar, 8 es 8 cis 0 grados. El módulo común es la raíz cúbica de 8, que es 2. Los ángulos van de 360 entre 3, o sea cada 120 grados.', lineas: ['módulo 2', 'ángulos: 0°, 120°, 240°'] },
    { voz: 'Las raíces son 2, menos 1 más raíz de 3 i, y menos 1 menos raíz de 3 i.', lineas: ['<span class="math">2,  −1 + √3 i,  −1 − √3 i</span>'] },
    { voz: 'Dibujadas, forman un triángulo equilátero dentro de una circunferencia de radio 2.', enfasis: 'Triángulo equilátero' } ] },
  { id: '1.9-d', titulo: 'Raíces cuartas: z a la 4 igual a menos 16', escenas: [
    { voz: 'Resolvamos z a la cuarta igual a menos 16. Debe haber cuatro soluciones.', enfasis: '<span class="math">z⁴ = −16</span>' },
    { voz: 'Menos 16 en polar es 16 cis 180 grados. El módulo común es la raíz cuarta de 16, que es 2.', lineas: ['<span class="math">−16 = 16 cis 180°</span>', 'módulo: 2'] },
    { voz: 'El primer ángulo es 180 entre 4, o sea 45 grados. Luego se suma 90 cada vez: 45, 135, 225 y 315.', lineas: ['45°, 135°, 225°, 315°'] },
    { voz: 'Son los cuatro vértices de un cuadrado: más o menos raíz de 2, más o menos raíz de 2 i.', lineas: ['<span class="math">±√2 ± √2 i</span>'] } ] },
  { id: '1.9-e', titulo: 'Corriente trifásica y raíces de la unidad', escenas: [
    { voz: '¿Qué tienen que ver las raíces cúbicas con la corriente de una bomba de agua industrial?', enfasis: 'Corriente trifásica' },
    { voz: 'La corriente trifásica usa tres voltajes de 120 voltios desfasados 120 grados: 120 por las raíces cúbicas de la unidad.', lineas: ['120 cis 0°', '120 cis 120°', '120 cis 240°'] },
    { voz: 'Como las raíces cúbicas de la unidad suman cero, las tres fases suman cero. En un sistema equilibrado no circula corriente por el neutro.', lineas: ['<span class="math">V₁ + V₂ + V₃ = 0</span>'] },
    { voz: 'Y el voltaje entre dos líneas tiene módulo 120 por raíz de 3, unos 207.8 voltios.', enfasis: '≈ 207.8 V' } ] }
];
