/* clips-1a-c.js — clips de 1.er año, temas 1.15 a 1.19 (clave = id del tema). */
window.CLIPS_1A = window.CLIPS_1A || {};

window.CLIPS_1A['1.15'] = [
  { id: '1.15-a', titulo: 'El discriminante te adelanta el resultado', escenas: [
    { voz: '¿Sabías que puedes saber qué tipo de soluciones tiene una cuadrática sin resolverla?', enfasis: 'Adivina antes de resolver' },
    { voz: 'Solo calcula b al cuadrado, menos 4 por a por c. Eso se llama discriminante.', lineas: ['<span class="math">D = b² − 4ac</span>'] },
    { voz: 'Si D es positivo, hay dos raíces reales distintas. Si D es cero, hay una raíz doble.', lineas: ['<span class="math">D > 0</span>: dos raíces reales', '<span class="math">D = 0</span>: una raíz doble'] },
    { voz: 'Y si D es negativo, no hay raíces reales: salen dos raíces complejas conjugadas.', lineas: ['<span class="math">D < 0</span>: raíces complejas'] },
    { voz: 'Calcula D primero y ya sabes qué esperar.', enfasis: 'Primero D' } ] },
  { id: '1.15-b', titulo: 'Fórmula general: 2x² − 3x − 2 = 0', escenas: [
    { voz: 'Resolvamos 2 x al cuadrado, menos 3 x, menos 2, igual a cero, con la fórmula general.', enfasis: '<span class="math">2x² − 3x − 2 = 0</span>' },
    { voz: 'Identifica los coeficientes con sus signos: a vale 2, b vale menos 3 y c vale menos 2.', lineas: ['<span class="math">a = 2</span>', '<span class="math">b = −3</span>', '<span class="math">c = −2</span>'] },
    { voz: 'El discriminante es 9, más 16. Eso da 25.', lineas: ['<span class="math">D = 9 − 4·2·(−2) = 25</span>'] },
    { voz: 'Entonces x es 3 más o menos 5, entre 4.', lineas: ['<span class="math">x = (3 ± 5)/4</span>'] },
    { voz: 'Con el más sale 2. Con el menos sale menos un medio.', lineas: ['<span class="math">x = 2</span>  o  <span class="math">x = −1/2</span>'] } ] },
  { id: '1.15-c', titulo: 'Raíces complejas: x² − 2x + 5 = 0', escenas: [
    { voz: '¿Qué pasa cuando el discriminante sale negativo? Veamos x al cuadrado, menos 2 x, más 5.', enfasis: '<span class="math">x² − 2x + 5 = 0</span>' },
    { voz: 'Aquí a es 1, b es menos 2 y c es 5. El discriminante es 4, menos 20, o sea menos 16.', lineas: ['<span class="math">D = 4 − 20 = −16</span>'] },
    { voz: 'Usamos la unidad imaginaria i, que cumple i al cuadrado igual a menos 1. Así, raíz de menos 16 es 4 i.', lineas: ['<span class="math">i² = −1</span>', '<span class="math">√(−16) = 4i</span>'] },
    { voz: 'Sustituimos: 2 más o menos 4 i, entre 2. Dividimos todo entre 2.', lineas: ['<span class="math">x = (2 ± 4i)/2</span>'] },
    { voz: 'Las raíces son 1 más 2 i y 1 menos 2 i. Son conjugadas.', lineas: ['<span class="math">x = 1 + 2i</span>', '<span class="math">x = 1 − 2i</span>'] } ] },
  { id: '1.15-d', titulo: 'Suma y producto: arma la ecuación', escenas: [
    { voz: 'Truco: si conoces las raíces, puedes construir la ecuación sin resolver nada.', enfasis: 'De raíces a ecuación' },
    { voz: 'Para raíces 3 y menos 4, calcula la suma y el producto.', lineas: ['Suma: <span class="math">3 + (−4) = −1</span>', 'Producto: <span class="math">3·(−4) = −12</span>'] },
    { voz: 'Usa x al cuadrado, menos la suma por x, más el producto, igual a cero.', lineas: ['<span class="math">x² − Sx + P = 0</span>'] },
    { voz: 'Aquí la suma es menos 1, así que menos la suma es más 1. La ecuación es x al cuadrado, más x, menos 12.', lineas: ['<span class="math">x² + x − 12 = 0</span>'] },
    { voz: 'Comprueba: las raíces de esa ecuación suman menos 1 y multiplican menos 12.', enfasis: 'Siempre se puede comprobar' } ] },
  { id: '1.15-e', titulo: 'Cercar un terreno con una cuadrática', escenas: [
    { voz: 'Tienes 28 metros de malla y quieres cercar un terreno rectangular de 40 metros cuadrados. ¿Qué medidas tiene?', enfasis: '28 m de malla · 40 m² de área' },
    { voz: 'Si un lado mide x, el otro mide 14 menos x, porque los dos lados suman la mitad del perímetro.', lineas: ['Lados: <span class="math">x</span> y <span class="math">14 − x</span>'] },
    { voz: 'El área da la ecuación: x por 14 menos x, igual a 40. La ordenamos.', lineas: ['<span class="math">x(14 − x) = 40</span>', '<span class="math">x² − 14x + 40 = 0</span>'] },
    { voz: 'El discriminante es 196 menos 160, o sea 36. Entonces x es 14 más o menos 6, entre 2.', lineas: ['<span class="math">D = 36</span>', '<span class="math">x = (14 ± 6)/2</span>'] },
    { voz: 'Las raíces son 10 y 4. El terreno mide 10 por 4 metros. Siempre revisa que la solución tenga sentido.', lineas: ['<span class="math">10 m × 4 m</span>'] } ] }
];

window.CLIPS_1A['1.16'] = [
  { id: '1.16-a', titulo: 'Seno y coseno de cualquier ángulo', escenas: [
    { voz: '¿Sabías que el seno y el coseno también existen para ángulos de más de 90 grados?', enfasis: 'No solo ángulos agudos' },
    { voz: 'Dibuja una circunferencia de radio 1 en el origen y un ángulo desde el eje x positivo.', lineas: ['Radio 1, centro en el origen'] },
    { voz: 'El lado final corta la circunferencia en un punto x, y. El coseno es la coordenada x y el seno es la coordenada y.', lineas: ['<span class="math">cos θ = x</span>', '<span class="math">sen θ = y</span>'] },
    { voz: 'La tangente es y entre x. Por eso no existe en 90 grados: ahí x vale cero.', lineas: ['<span class="math">tan θ = y/x</span>'] },
    { voz: 'Con esto, cualquier ángulo tiene sus razones.', enfasis: 'Cualquier ángulo' } ] },
  { id: '1.16-b', titulo: 'Truco TSTC: signos por cuadrante', escenas: [
    { voz: 'Regla rápida para saber el signo de seno, coseno y tangente: Todas, Seno, Tangente, Coseno.', enfasis: 'Todas · Seno · Tangente · Coseno' },
    { voz: 'En el cuadrante uno, todas las razones son positivas.', lineas: ['I: todas +'] },
    { voz: 'En el dos, solo el seno. En el tres, solo la tangente.', lineas: ['II: solo seno +', 'III: solo tangente +'] },
    { voz: 'Y en el cuatro, solo el coseno. Lo demás es negativo.', lineas: ['IV: solo coseno +'] },
    { voz: 'Memoriza esas cuatro letras y no fallas el signo.', enfasis: 'T · S · T · C' } ] },
  { id: '1.16-c', titulo: 'Ejemplo: coseno de 225°', escenas: [
    { voz: 'Calculemos el coseno de 225 grados paso a paso.', enfasis: '<span class="math">cos 225°</span>' },
    { voz: 'Primero, el cuadrante. 225 está entre 180 y 270, así que es el cuadrante tres.', lineas: ['Cuadrante III'] },
    { voz: 'Luego el ángulo de referencia: 225 menos 180 es 45 grados.', lineas: ['<span class="math">α = 225° − 180° = 45°</span>'] },
    { voz: 'El coseno de 45 grados es raíz de 2 entre 2, y en el cuadrante tres el coseno es negativo.', lineas: ['<span class="math">cos 225° = −cos 45°</span>', '<span class="math">= −√2/2 ≈ −0.707</span>'] } ] },
  { id: '1.16-d', titulo: 'Error común: referencia y signo', escenas: [
    { voz: 'El error más común: dejar siempre el valor del ángulo agudo y olvidar el signo.', enfasis: 'No olvides el signo' },
    { voz: 'Por ejemplo, la tangente de 300 grados. La referencia es 360 menos 300, o sea 60 grados.', lineas: ['<span class="math">α = 360° − 300° = 60°</span>'] },
    { voz: 'La tangente de 60 es raíz de 3, pero 300 está en el cuadrante cuatro, donde la tangente es negativa.', lineas: ['<span class="math">tan 300° = −√3 ≈ −1.732</span>'] },
    { voz: 'Otro error: restar al revés, como 150 menos 180. Resta siempre el menor al mayor.', lineas: ['Referencia siempre positiva y aguda'] },
    { voz: 'Referencia primero, signo después.', enfasis: 'Referencia, luego signo' } ] },
  { id: '1.16-e', titulo: 'Grados a radianes en un paso', escenas: [
    { voz: '¿Cómo pasas 135 grados a radianes? Con una sola multiplicación.', enfasis: '135° → radianes' },
    { voz: 'Una vuelta completa mide 2 pi radianes, así que 180 grados equivalen a pi radianes.', lineas: ['<span class="math">180° = π rad</span>'] },
    { voz: 'Para pasar de grados a radianes, multiplica por pi entre 180.', lineas: ['<span class="math">135·π/180</span>'] },
    { voz: 'Simplifica dividiendo entre 45: queda 3 pi entre 4.', lineas: ['<span class="math">135° = 3π/4</span>'] },
    { voz: 'Cuidado: no multipliques por 180 entre pi, eso es para ir de radianes a grados.', enfasis: 'Grados: × π/180' } ] }
];

window.CLIPS_1A['1.17'] = [
  { id: '1.17-a', titulo: 'Por qué sen x = 1/2 tiene dos soluciones', escenas: [
    { voz: '¿Sabías que seno de x igual a un medio tiene dos soluciones en una vuelta?', enfasis: '<span class="math">sen x = 1/2</span>' },
    { voz: 'Primero busca el ángulo de referencia. El seno de 30 grados es un medio.', lineas: ['<span class="math">α = 30°</span>'] },
    { voz: 'El seno es positivo en los cuadrantes uno y dos, así que hay un ángulo en cada uno.', lineas: ['Cuadrante I: <span class="math">x = 30°</span>', 'Cuadrante II: <span class="math">x = 180° − 30° = 150°</span>'] },
    { voz: 'Si te piden todas las soluciones, suma vueltas completas de 360 grados.', lineas: ['<span class="math">x = 30° + 360°k</span>', '<span class="math">x = 150° + 360°k</span>'] },
    { voz: 'Un ángulo de referencia, dos cuadrantes, dos soluciones.', enfasis: 'Dos cuadrantes, dos soluciones' } ] },
  { id: '1.17-b', titulo: 'Ejemplo: 2cos x − √3 = 0', escenas: [
    { voz: 'Resolvamos 2 coseno de x, menos raíz de 3, igual a cero, entre 0 y 360 grados.', enfasis: '<span class="math">2cos x − √3 = 0</span>' },
    { voz: 'Despeja el coseno: 2 coseno de x es raíz de 3, así que el coseno es raíz de 3 entre 2.', lineas: ['<span class="math">cos x = √3/2</span>'] },
    { voz: 'La referencia es 30 grados, porque el coseno de 30 es raíz de 3 entre 2.', lineas: ['<span class="math">α = 30°</span>'] },
    { voz: 'El coseno positivo está en los cuadrantes uno y cuatro. Entonces x es 30, y 360 menos 30.', lineas: ['<span class="math">x = 30°</span>', '<span class="math">x = 360° − 30° = 330°</span>'] } ] },
  { id: '1.17-c', titulo: 'Error: nunca dividas entre sen x', escenas: [
    { voz: 'Mira esta ecuación: 2 seno al cuadrado de x, menos seno de x, igual a cero. ¿Dividirías entre seno de x?', enfasis: '<span class="math">2sen²x − sen x = 0</span>' },
    { voz: 'No lo hagas. Perderías las soluciones donde el seno vale cero.', enfasis: 'No dividas' },
    { voz: 'En cambio, saca factor común. Un producto es cero si algún factor es cero.', lineas: ['<span class="math">sen x (2 sen x − 1) = 0</span>'] },
    { voz: 'Si seno de x es cero, x vale 0 y 180 grados. Si seno de x es un medio, x vale 30 y 150.', lineas: ['<span class="math">x = 0°, 180°</span>', '<span class="math">x = 30°, 150°</span>'] },
    { voz: 'Cuatro soluciones. Dividiendo habrías encontrado solo dos.', lineas: ['<span class="math">x = 0°, 30°, 150°, 180°</span>'] } ] },
  { id: '1.17-d', titulo: 'Ángulo doble: sen 2x = cos x', escenas: [
    { voz: 'Con el ángulo doble, una ecuación difícil se vuelve un producto. Veamos seno de 2 x igual a coseno de x.', enfasis: '<span class="math">sen 2x = cos x</span>' },
    { voz: 'Sustituye seno de 2 x por 2 seno de x por coseno de x, y pasa todo a un lado.', lineas: ['<span class="math">2 sen x cos x − cos x = 0</span>'] },
    { voz: 'Saca factor común el coseno de x.', lineas: ['<span class="math">cos x (2 sen x − 1) = 0</span>'] },
    { voz: 'Si el coseno es cero, x vale 90 y 270. Si el seno es un medio, x vale 30 y 150.', lineas: ['<span class="math">x = 90°, 270°</span>', '<span class="math">x = 30°, 150°</span>'] },
    { voz: 'En total son cuatro soluciones: 30, 90, 150 y 270 grados.', lineas: ['<span class="math">x = 30°, 90°, 150°, 270°</span>'] } ] },
  { id: '1.17-e', titulo: 'La noria a 14 metros', escenas: [
    { voz: 'La altura de un asiento de una noria es 10 más 8 seno de theta, en metros. ¿Cuándo está a 14 metros?', enfasis: '<span class="math">h = 10 + 8 sen θ</span>' },
    { voz: 'Plantea la ecuación: 10 más 8 seno de theta, igual a 14.', lineas: ['<span class="math">10 + 8 sen θ = 14</span>'] },
    { voz: 'Despeja: 8 seno de theta es 4, así que el seno de theta es un medio.', lineas: ['<span class="math">sen θ = 1/2</span>'] },
    { voz: 'Ya sabes que eso pasa en 30 y en 150 grados de cada vuelta.', lineas: ['<span class="math">θ = 30°</span> y <span class="math">θ = 150°</span>'] },
    { voz: 'Mareas, sonido y corriente alterna se resuelven igual.', enfasis: 'Mismo método, otros fenómenos' } ] }
];

window.CLIPS_1A['1.18'] = [
  { id: '1.18-a', titulo: 'Multiplicar vectores y obtener un número', escenas: [
    { voz: '¿Sabías que al multiplicar dos vectores con el producto escalar no obtienes un vector, sino un número?', enfasis: 'Vector · vector = número' },
    { voz: 'En componentes es muy sencillo: multiplicas las primeras, multiplicas las segundas y sumas.', lineas: ['<span class="math">a·b = a₁b₁ + a₂b₂</span>'] },
    { voz: 'Por ejemplo, el vector 3, 4 con el vector 2, menos 1. Primero 3 por 2 da 6.', lineas: ['<span class="math">(3, 4)·(2, −1)</span>', '<span class="math">3·2 = 6</span>'] },
    { voz: 'Luego 4 por menos 1 da menos 4. Y la suma es 2.', lineas: ['<span class="math">4·(−1) = −4</span>', '<span class="math">6 − 4 = 2</span>'] },
    { voz: 'El error típico es dejar el resultado como vector. Recuerda: siempre se suma.', enfasis: 'El resultado es un número' } ] },
  { id: '1.18-b', titulo: 'Ángulo entre (1, 2) y (3, 1)', escenas: [
    { voz: 'Calculemos el ángulo entre los vectores 1, 2 y 3, 1.', enfasis: '<span class="math">a = (1, 2)</span>  y  <span class="math">b = (3, 1)</span>' },
    { voz: 'Primero el producto escalar: 1 por 3, más 2 por 1. Eso da 5.', lineas: ['<span class="math">a·b = 3 + 2 = 5</span>'] },
    { voz: 'Las normas son raíz de 5 y raíz de 10. Su producto es raíz de 50.', lineas: ['<span class="math">‖a‖ = √5</span>', '<span class="math">‖b‖ = √10</span>'] },
    { voz: 'El coseno del ángulo es 5 entre raíz de 50, que es aproximadamente 0.7071.', lineas: ['<span class="math">cos θ = 5/√50 ≈ 0.7071</span>'] },
    { voz: 'Con coseno inverso sale 45 grados.', lineas: ['<span class="math">θ = 45°</span>'] } ] },
  { id: '1.18-c', titulo: 'Perpendicular si el producto es cero', escenas: [
    { voz: 'La prueba más rápida para saber si dos vectores forman una escuadra: el producto escalar debe ser cero.', enfasis: '<span class="math">a·b = 0</span>' },
    { voz: 'Se debe a que el coseno de 90 grados es cero.', lineas: ['<span class="math">cos 90° = 0</span>'] },
    { voz: 'Ejemplo: ¿para qué k son perpendiculares el vector k, 3 y el vector 6, menos 4?', lineas: ['<span class="math">(k, 3)·(6, −4) = 0</span>'] },
    { voz: 'Desarrollamos: 6 k, menos 12, igual a cero. Entonces k vale 2.', lineas: ['<span class="math">6k − 12 = 0</span>', '<span class="math">k = 2</span>'] },
    { voz: 'Cuando te pidan perpendicularidad, iguala a cero y despeja.', enfasis: 'Iguala a cero' } ] },
  { id: '1.18-d', titulo: 'Proyección de (2, 4) sobre (6, 2)', escenas: [
    { voz: '¿Cómo se calcula la sombra de un vector sobre otro? Con la proyección. Probemos con 2, 4 sobre 6, 2.', enfasis: 'Sombra de a sobre b' },
    { voz: 'Primero el producto escalar: 12 más 8, que da 20. Y la norma de b al cuadrado es 36 más 4, o sea 40.', lineas: ['<span class="math">a·b = 20</span>', '<span class="math">‖b‖² = 40</span>'] },
    { voz: 'La proyección vectorial es 20 entre 40, por el vector b. Es un medio de 6, 2.', lineas: ['<span class="math">(20/40)·(6, 2) = (3, 1)</span>'] },
    { voz: 'Comprobación: lo que sobra es menos 1, 3, y su producto con 6, 2 es cero. Son perpendiculares.', lineas: ['<span class="math">a − (3, 1) = (−1, 3)</span>', '<span class="math">(−1, 3)·(6, 2) = 0</span>'] } ] },
  { id: '1.18-e', titulo: 'Trabajo de una fuerza', escenas: [
    { voz: 'En física, el trabajo de una fuerza es un producto escalar. Una fuerza de 6, 8 newtons mueve un objeto 5, 2 metros.', enfasis: '<span class="math">W = F·d</span>' },
    { voz: 'Multiplica componente con componente: 6 por 5, y 8 por 2.', lineas: ['<span class="math">6·5 = 30</span>', '<span class="math">8·2 = 16</span>'] },
    { voz: 'Suma: 30 más 16 da 46. El trabajo son 46 joules.', lineas: ['<span class="math">W = 46 J</span>'] },
    { voz: 'Y si la fuerza es perpendicular al movimiento, el trabajo es cero, porque el coseno de 90 grados es cero.', lineas: ['<span class="math">cos 90° = 0 ⇒ W = 0</span>'] },
    { voz: 'Solo cuenta la parte de la fuerza que va en la dirección del movimiento.', enfasis: 'Solo cuenta la parte que avanza' } ] }
];

window.CLIPS_1A['1.19'] = [
  { id: '1.19-a', titulo: 'Parámetro o estadístico', escenas: [
    { voz: '¿Sabías que casi nunca conocemos el verdadero valor que queremos medir en una población?', enfasis: 'Parámetro vs estadístico' },
    { voz: 'El parámetro describe a toda la población. Es un valor fijo y casi siempre desconocido.', lineas: ['Parámetro: toda la población'] },
    { voz: 'El estadístico se calcula con una muestra y sirve para estimar el parámetro. Cambia de muestra en muestra.', lineas: ['Estadístico: la muestra'] },
    { voz: 'Ejemplo: de 800 estudiantes sortean 40 y 12 viajan en bus. La proporción muestral es 12 entre 40, o sea 0.3.', lineas: ['<span class="math">N = 800</span>, <span class="math">n = 40</span>', '<span class="math">p̂ = 12/40 = 0.3</span>'] },
    { voz: 'Ese 0.3 es el estadístico. Estima, pero no es el parámetro.', enfasis: '30 % estima el parámetro' } ] },
  { id: '1.19-b', titulo: 'Muestreo sistemático paso a paso', escenas: [
    { voz: 'Tienes una lista de 360 clientes y quieres una muestra de 30. ¿Cómo eliges con el método sistemático?', enfasis: '<span class="math">N = 360</span>, <span class="math">n = 30</span>' },
    { voz: 'Primero calcula el intervalo: 360 entre 30, que es 12.', lineas: ['<span class="math">k = N/n = 12</span>'] },
    { voz: 'Elige un inicio al azar entre 1 y 12. Supongamos que sale el 5.', lineas: ['Inicio: <span class="math">a = 5</span>'] },
    { voz: 'Ahora suma 12 cada vez: 5, 17, 29, 41, y así hasta completar 30.', lineas: ['<span class="math">5, 17, 29, 41, …</span>'] },
    { voz: 'Ojo: el intervalo es N entre n, no al revés.', enfasis: '<span class="math">k = N/n</span>' } ] },
  { id: '1.19-c', titulo: 'Estratificado: 32, 28 y 20', escenas: [
    { voz: 'Un colegio tiene 400 alumnos de primero, 350 de segundo y 250 de tercero. Quieres una muestra de 80.', enfasis: 'Muestra estratificada de 80' },
    { voz: 'Cada grado debe aportar en proporción a su tamaño. Calcula el factor: 80 entre 1000, que es 0.08.', lineas: ['<span class="math">n/N = 80/1000 = 0.08</span>'] },
    { voz: 'Multiplica cada grado por 0.08: primero da 32, segundo da 28 y tercero da 20.', lineas: ['1.º: <span class="math">400·0.08 = 32</span>', '2.º: <span class="math">350·0.08 = 28</span>', '3.º: <span class="math">250·0.08 = 20</span>'] },
    { voz: 'Comprueba: 32 más 28 más 20 suma 80.', lineas: ['<span class="math">32 + 28 + 20 = 80</span>'] },
    { voz: 'Si la suma no da n, revisa tus redondeos.', enfasis: 'La suma debe dar n' } ] },
  { id: '1.19-d', titulo: 'Muestreo aleatorio con números', escenas: [
    { voz: 'Numeraste la población del 01 al 60 y necesitas 5 elementos. La lista de números aleatorios es 83, 14, 07, 52, 91, 14, 33, 60, 27.', lineas: ['83 14 07 52 91 14 33 60 27'] },
    { voz: 'Lee de izquierda a derecha. Descarta los que se pasan de 60: el 83 y el 91 no sirven.', lineas: ['Descartados: 83 y 91'] },
    { voz: 'El segundo 14 está repetido, así que también se descarta.', lineas: ['Descartado: 14 repetido'] },
    { voz: 'Quedan, en orden, el 14, el 07, el 52, el 33 y el 60.', lineas: ['<span class="math">14, 07, 52, 33, 60</span>'] },
    { voz: 'Fuera de rango y repetidos: siempre se descartan.', enfasis: 'Sin repetidos, sin fuera de rango' } ] },
  { id: '1.19-e', titulo: 'Más datos no arreglan un sesgo', escenas: [
    { voz: '¿Una muestra más grande siempre es mejor? No, si el método es malo.', enfasis: 'Más grande no es mejor' },
    { voz: 'Imagina que llamas por teléfono fijo a las 10 de la mañana de un día laboral, para estudiar el gasto en transporte.', lineas: ['Teléfono fijo · 10 a. m. · día laboral'] },
    { voz: 'Solo contestan quienes tienen fijo y están en casa. Los demás quedan fuera: es un sesgo de selección.', lineas: ['Sesgo de selección'] },
    { voz: 'Llamar a más personas repite el mismo error. Lo arreglas cambiando el método.', lineas: ['Sortea desde una lista completa', 'Usa varios medios y horarios'] },
    { voz: 'Una muestra de voluntarios tampoco es representativa. Lo importante es cómo eliges, no cuántos eliges.', enfasis: 'Importa el método, no el tamaño' } ] }
];
