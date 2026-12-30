/* clips-9-b.js — clips de 9.º grado, temas 1.8 a 1.14 (clave = id del tema). */
window.CLIPS_9 = window.CLIPS_9 || {};

window.CLIPS_9['1.8'] = [
  { id: '1.8-a', titulo: 'La parábola abre según a', escenas: [
    { voz: '¿Sabías que una sola letra decide si la parábola sonríe o hace mala cara?', enfasis: 'y = ax² + bx + c' },
    { voz: 'Esa letra es a, el número que acompaña a x al cuadrado.', lineas: ['<span class="math">a</span> acompaña a <span class="math">x²</span>'] },
    { voz: 'Si a es positivo, la parábola abre hacia arriba y el vértice es un mínimo.', lineas: ['a positivo: hacia arriba', 'El vértice es el mínimo'] },
    { voz: 'Si a es negativo, abre hacia abajo y el vértice es un máximo.', lineas: ['a negativo: hacia abajo', 'El vértice es el máximo'] },
    { voz: 'Mira el signo de a y ya sabes la forma antes de graficar.', enfasis: 'Primero, el signo de a' } ] },
  { id: '1.8-b', titulo: 'Ejemplo: vértice de x² + 2x − 3', escenas: [
    { voz: 'Busquemos el vértice de y igual a x al cuadrado, más 2 x, menos 3.', enfasis: '<span class="math">y = x² + 2x − 3</span>' },
    { voz: 'Aquí a vale 1 y b vale 2. La abscisa del vértice es menos b entre 2 a.', lineas: ['<span class="math">h = −b/(2a)</span>', '<span class="math">h = −2/2 = −1</span>'] },
    { voz: 'Ahora evalúa la función en menos 1. Eso es 1, menos 2, menos 3.', lineas: ['<span class="math">k = (−1)² + 2(−1) − 3</span>', '<span class="math">k = 1 − 2 − 3 = −4</span>'] },
    { voz: 'El vértice es el punto menos 1, menos 4. Como a es positivo, es el mínimo.', lineas: ['<span class="math">V(−1, −4)</span>', 'Eje de simetría: <span class="math">x = −1</span>'] } ] },
  { id: '1.8-c', titulo: 'Forma canónica paso a paso', escenas: [
    { voz: '¿Cómo pasas una parábola a su forma canónica sin completar cuadrados?', enfasis: '<span class="math">y = a(x − h)² + k</span>' },
    { voz: 'Tomemos y igual a 2 x al cuadrado, más 4 x, menos 3. Primero hallas el vértice.', lineas: ['<span class="math">y = 2x² + 4x − 3</span>', '<span class="math">h = −4/(2·2) = −1</span>'] },
    { voz: 'Evalúas en menos 1: 2, menos 4, menos 3. Eso da menos 5.', lineas: ['<span class="math">k = 2 − 4 − 3 = −5</span>'] },
    { voz: 'Sustituyes h, k y a en la forma canónica. Ojo: x menos h, y h es menos 1.', lineas: ['<span class="math">y = 2(x + 1)² − 5</span>'] },
    { voz: 'Para comprobar, desarrolla y debe volver a la forma original.', enfasis: 'Siempre comprueba' } ] },
  { id: '1.8-d', titulo: 'Error común: el signo de h', escenas: [
    { voz: 'Este error le quita puntos a mucha gente: leer mal el signo de h.', enfasis: 'Ojo con h' },
    { voz: 'En la forma canónica aparece x menos h. El signo ya viene cambiado.', lineas: ['<span class="math">(x − 3)²</span> → <span class="math">h = 3</span>'] },
    { voz: 'Entonces x más 3 al cuadrado significa que h vale menos 3.', lineas: ['<span class="math">(x + 3)²</span> → <span class="math">h = −3</span>'] },
    { voz: 'Regla rápida: el número dentro del paréntesis siempre cambia de signo. El de afuera, no.', lineas: ['Dentro: cambia de signo', 'Fuera: es k, tal cual'] } ] },
  { id: '1.8-e', titulo: 'La altura máxima de un balón', escenas: [
    { voz: '¿Dónde está el punto más alto de un balón que patean al aire?', enfasis: 'El vértice' },
    { voz: 'Su trayectoria es una parábola que abre hacia abajo, porque a es negativo.', lineas: ['a negativo', 'Abre hacia abajo'] },
    { voz: 'El vértice es el máximo: ahí está la altura máxima del balón.', lineas: ['Altura máxima = <span class="math">k</span>'] },
    { voz: 'Y el eje de simetría marca el momento en que sube lo mismo que baja.', lineas: ['Eje: <span class="math">x = h</span>'] },
    { voz: 'Ya ves: hallar el vértice sirve para encontrar máximos y mínimos reales.', enfasis: 'Vértice = máximo o mínimo' } ] }
];

window.CLIPS_9['1.9'] = [
  { id: '1.9-a', titulo: 'Qué es una razón entre segmentos', escenas: [
    { voz: '¿Sabías que comparar dos longitudes es simplemente dividirlas?', enfasis: 'Razón = a / b' },
    { voz: 'Una razón es el cociente de dos longitudes medidas en la misma unidad.', lineas: ['Misma unidad en las dos'] },
    { voz: 'Si un segmento mide 12 centímetros y otro 8, la razón es 12 entre 8.', lineas: ['<span class="math">12/8 = 1,5</span>'] },
    { voz: 'Fíjate: los centímetros se cancelan. Una razón no lleva unidades.', lineas: ['Resultado: <span class="math">1,5</span>', 'Sin unidades'] },
    { voz: 'Y una proporción es la igualdad de dos razones.', enfasis: '<span class="math">a/b = c/d</span>' } ] },
  { id: '1.9-b', titulo: 'Ejemplo con el teorema de Tales', escenas: [
    { voz: 'Tres paralelas cortan a dos rectas. Los segmentos de una miden 2 y 5, y en la otra 4 y x.', lineas: ['Una secante: 2 y 5', 'La otra: 4 y x'] },
    { voz: 'Tales dice que los segmentos correspondientes son proporcionales.', lineas: ['<span class="math">2/5 = 4/x</span>'] },
    { voz: 'Multiplicas en cruz: 2 por x es igual a 5 por 4.', lineas: ['<span class="math">2x = 5 · 4 = 20</span>'] },
    { voz: 'Dividiendo entre 2, x vale 10.', lineas: ['<span class="math">x = 10</span>'] },
    { voz: 'Verifica: 2 entre 5 es 0,4 y 4 entre 10 también es 0,4.', enfasis: 'Comprobado' } ] },
  { id: '1.9-c', titulo: 'Truco: el producto cruzado', escenas: [
    { voz: 'Hay un truco para despejar en cualquier proporción: el producto cruzado.', enfasis: '<span class="math">ad = bc</span>' },
    { voz: 'Si a entre b es igual a c entre d, multiplicas en diagonal.', lineas: ['<span class="math">a/b = c/d</span>', '<span class="math">a · d = b · c</span>'] },
    { voz: 'Por ejemplo, 6 entre 9 es igual a 8 entre x. Entonces 6 x es 72.', lineas: ['<span class="math">6/9 = 8/x</span>', '<span class="math">6x = 72</span>'] },
    { voz: 'Divides entre 6 y sale que x es 12.', lineas: ['<span class="math">x = 12</span>'] } ] },
  { id: '1.9-d', titulo: 'Error común: razones invertidas', escenas: [
    { voz: 'El error número uno con Tales: poner una de las razones al revés.', enfasis: 'Mismo orden en las dos' },
    { voz: 'Si a la izquierda pones arriba sobre abajo, a la derecha también.', lineas: ['Bien: <span class="math">2/5 = 4/x</span>', 'Mal: <span class="math">2/5 = x/4</span>'] },
    { voz: 'Con la segunda, saldría x igual a 1,6, y eso no cumple la proporción original.', lineas: ['<span class="math">1,6/4 = 0,4</span>', 'Pero la razón correcta da <span class="math">10</span>'] },
    { voz: 'Antes de plantear, marca qué segmento va arriba y mantenlo en las dos razones.', enfasis: 'Marca el orden' } ] },
  { id: '1.9-e', titulo: 'Repartir un segmento en una razón', escenas: [
    { voz: '¿Cómo divides un segmento de 40 centímetros en la razón 2 a 3?', enfasis: '40 cm en razón 2 : 3' },
    { voz: 'Primero suma las partes: 2 más 3 son 5 partes iguales.', lineas: ['<span class="math">2 + 3 = 5</span>'] },
    { voz: 'Cada parte mide 40 entre 5, o sea 8 centímetros.', lineas: ['<span class="math">40/5 = 8</span>'] },
    { voz: 'La primera parte son 2 por 8, que es 16. La segunda, 3 por 8, que es 24.', lineas: ['<span class="math">2 · 8 = 16</span> cm', '<span class="math">3 · 8 = 24</span> cm'] },
    { voz: 'Comprueba que suman 40. Así se dividen terrenos sin medir tramo por tramo.', enfasis: '<span class="math">16 + 24 = 40</span>' } ] }
];

window.CLIPS_9['1.10'] = [
  { id: '1.10-a', titulo: 'Qué hace semejantes a dos triángulos', escenas: [
    { voz: '¿Sabías que dos triángulos pueden ser de tamaños distintos y tener la misma forma?', enfasis: 'Misma forma, distinto tamaño' },
    { voz: 'A eso se le llama semejantes: ángulos iguales y lados proporcionales.', lineas: ['Ángulos correspondientes iguales', 'Lados proporcionales'] },
    { voz: 'Para comprobarlo no necesitas todo. Hay tres criterios.', lineas: ['AA: dos ángulos iguales', 'LAL: dos lados y el ángulo entre ellos', 'LLL: tres lados proporcionales'] },
    { voz: 'Con dos ángulos basta, porque el tercero queda determinado.', enfasis: 'AA es el más rápido' } ] },
  { id: '1.10-b', titulo: 'Ejemplo: la altura de un árbol', escenas: [
    { voz: 'Un poste de 2 metros proyecta una sombra de 1,5 metros. A la misma hora, un árbol proyecta 9 metros.', lineas: ['Poste: 2 m, sombra 1,5 m', 'Árbol: sombra 9 m'] },
    { voz: 'Los dos triángulos son semejantes por el criterio AA: mismo ángulo del sol y ángulo recto.', lineas: ['Criterio AA'] },
    { voz: 'Planteas que la altura del árbol entre 9 es igual a 2 entre 1,5.', lineas: ['<span class="math">x/9 = 2/1,5</span>'] },
    { voz: 'Despejas: x es 2 por 9, entre 1,5. Eso da 12.', lineas: ['<span class="math">x = 18/1,5 = 12</span>'] },
    { voz: 'El árbol mide 12 metros, sin subirte a medirlo.', enfasis: '12 m' } ] },
  { id: '1.10-c', titulo: 'Ejemplo: lado correspondiente', escenas: [
    { voz: 'Dos triángulos semejantes tienen razón de semejanza 3. Un lado del pequeño mide 4.', lineas: ['Razón <span class="math">k = 3</span>', 'Lado pequeño: 4'] },
    { voz: 'Los lados correspondientes se multiplican por la razón.', lineas: ['Grande = pequeño × k'] },
    { voz: 'Entonces el lado del grande mide 4 por 3.', lineas: ['<span class="math">4 × 3 = 12</span>'] },
    { voz: 'Lo clave es emparejar bien: lado con su correspondiente, no con cualquiera.', enfasis: 'Empareja los lados' } ] },
  { id: '1.10-d', titulo: 'Error común: el área no se multiplica por k', escenas: [
    { voz: 'Si un triángulo es el doble de largo, ¿su área también es el doble?', enfasis: '¿Área × 2?' },
    { voz: 'No. Si la razón de lados es k, la razón de áreas es k al cuadrado.', lineas: ['Lados: <span class="math">k</span>', 'Áreas: <span class="math">k²</span>'] },
    { voz: 'Ejemplo: una figura de 10 centímetros cuadrados y razón 3. El área es 10 por 9.', lineas: ['<span class="math">10 × 3² = 90</span> cm²'] },
    { voz: 'Con razón 3, el área se multiplica por 9, no por 3.', enfasis: 'Áreas: k²' } ] },
  { id: '1.10-e', titulo: 'Escalas: el mapa y la realidad', escenas: [
    { voz: '¿Qué significa que un plano esté a escala 1 a 50?', enfasis: 'Escala 1 : 50' },
    { voz: 'Que 1 unidad del dibujo equivale a 50 unidades reales.', lineas: ['real = dibujo × 50'] },
    { voz: 'Si en el plano mides 2 centímetros, en la realidad son 2 por 50, o sea 100 centímetros.', lineas: ['<span class="math">2 × 50 = 100</span> cm', '= 1 metro'] },
    { voz: 'Antes de terminar, convierte las unidades. Es el error más típico con escalas.', enfasis: 'Convierte unidades' } ] }
];

window.CLIPS_9['1.11'] = [
  { id: '1.11-a', titulo: 'Pitágoras en una frase', escenas: [
    { voz: '¿Sabías que en un triángulo rectángulo los lados siempre cumplen una misma regla?', enfasis: '<span class="math">a² + b² = c²</span>' },
    { voz: 'Los catetos son los lados que forman el ángulo recto. Se llaman a y b.', lineas: ['Catetos: <span class="math">a</span> y <span class="math">b</span>'] },
    { voz: 'La hipotenusa c es el lado opuesto al ángulo recto, y siempre es el más largo.', lineas: ['Hipotenusa: <span class="math">c</span>', 'Es el lado mayor'] },
    { voz: 'Y funciona al revés: si los lados cumplen la igualdad, el triángulo es rectángulo.', enfasis: 'Recíproco' } ] },
  { id: '1.11-b', titulo: 'Ejemplo: catetos 3 y 4', escenas: [
    { voz: 'Un triángulo rectángulo tiene catetos de 3 y 4. ¿Cuánto mide la hipotenusa?', lineas: ['Catetos: 3 y 4'] },
    { voz: 'Elevas cada cateto al cuadrado y los sumas: 9 más 16 es 25.', lineas: ['<span class="math">c² = 3² + 4² = 25</span>'] },
    { voz: 'Sacas la raíz cuadrada de 25, que es 5.', lineas: ['<span class="math">c = √25 = 5</span>'] },
    { voz: 'Los números 3, 4 y 5 forman una terna pitagórica: tres enteros que cumplen la igualdad.', enfasis: '3 · 4 · 5' } ] },
  { id: '1.11-c', titulo: 'Ejemplo: buscar un cateto', escenas: [
    { voz: 'Ahora al revés: la hipotenusa mide 13 y un cateto mide 5. ¿Cuánto mide el otro?', lineas: ['c = 13', 'a = 5'] },
    { voz: 'Cuando buscas un cateto, restas. Trece al cuadrado menos 5 al cuadrado.', lineas: ['<span class="math">b² = 13² − 5²</span>', '<span class="math">b² = 169 − 25 = 144</span>'] },
    { voz: 'La raíz cuadrada de 144 es 12.', lineas: ['<span class="math">b = √144 = 12</span>'] },
    { voz: 'Si la raíz no es exacta, como con los catetos 2 y 5, queda raíz de 29, cerca de 5,39.', lineas: ['<span class="math">c = √29 ≈ 5,39</span>'] } ] },
  { id: '1.11-d', titulo: 'Error común: raíz de suma no es suma', escenas: [
    { voz: 'Con catetos 3 y 4, muchos dicen que la hipotenusa es 3 más 4, o sea 7.', enfasis: '¿3 + 4 = 7?' },
    { voz: 'Ese es el error. La raíz de una suma no es la suma de las raíces.', lineas: ['<span class="math">√(a² + b²) ≠ a + b</span>'] },
    { voz: 'La hipotenusa real es 5, y 5 es menor que 7.', lineas: ['<span class="math">√(9 + 16) = 5</span>'] },
    { voz: 'Y recuerda: si buscas un cateto, se resta; si buscas la hipotenusa, se suma.', lineas: ['Hipotenusa: se suma', 'Cateto: se resta'] } ] },
  { id: '1.11-e', titulo: 'La diagonal de una caja', escenas: [
    { voz: '¿Cómo hallas la diagonal de una caja de 2 por 3 por 6? Con Pitágoras, dos veces.', enfasis: 'Caja 2 × 3 × 6' },
    { voz: 'Primero la diagonal de la base: 2 al cuadrado más 3 al cuadrado, que es 13.', lineas: ['<span class="math">d² = 4 + 9 = 13</span>'] },
    { voz: 'Luego, en el espacio, sumas la altura al cuadrado. Trece más 36 es 49.', lineas: ['<span class="math">D² = 13 + 6² = 49</span>'] },
    { voz: 'La raíz de 49 es 7. La diagonal de la caja mide 7.', lineas: ['<span class="math">D = √(a² + b² + c²) = 7</span>'] },
    { voz: 'Sirve para saber si una varilla larga cabe dentro de una caja.', enfasis: 'Fórmula 3D' } ] }
];

window.CLIPS_9['1.12'] = [
  { id: '1.12-a', titulo: 'Central e inscrito: la mitad', escenas: [
    { voz: '¿Sabías que un ángulo inscrito siempre mide la mitad del central que abarca el mismo arco?', enfasis: 'inscrito = central / 2' },
    { voz: 'El ángulo central tiene su vértice en el centro de la circunferencia.', lineas: ['Central: vértice en el centro'] },
    { voz: 'El inscrito tiene su vértice sobre la circunferencia, y sus lados son cuerdas.', lineas: ['Inscrito: vértice en la curva'] },
    { voz: 'Si el central mide 80 grados, el inscrito mide 40.', lineas: ['<span class="math">80°/2 = 40°</span>'] },
    { voz: 'Eso sí: solo vale si los dos abarcan el mismo arco.', enfasis: 'Mismo arco' } ] },
  { id: '1.12-b', titulo: 'Del inscrito al central', escenas: [
    { voz: 'Un ángulo inscrito mide 35 grados. ¿Cuánto mide el central del mismo arco?', lineas: ['Inscrito: 35°'] },
    { voz: 'Ahora vas al revés: el central es el doble del inscrito.', lineas: ['central = 2 × inscrito'] },
    { voz: 'Dos por 35 son 70 grados.', lineas: ['<span class="math">2 × 35° = 70°</span>'] },
    { voz: 'Truco para no equivocarte: el central siempre es el mayor de los dos.', enfasis: 'Central: el mayor' } ] },
  { id: '1.12-c', titulo: 'El ángulo sobre el diámetro', escenas: [
    { voz: 'Si un ángulo inscrito abarca un diámetro, siempre mide 90 grados. ¿Por qué?', enfasis: 'Siempre 90°' },
    { voz: 'Porque el diámetro abarca media circunferencia, que son 180 grados de arco.', lineas: ['Diámetro: arco de <span class="math">180°</span>'] },
    { voz: 'El inscrito es la mitad de eso: 180 entre 2, que es 90.', lineas: ['<span class="math">180°/2 = 90°</span>'] },
    { voz: 'Así, cualquier triángulo inscrito con un lado diámetro es rectángulo.', enfasis: 'Triángulo rectángulo' } ] },
  { id: '1.12-d', titulo: 'Cuadrilátero inscrito', escenas: [
    { voz: 'Hay una regla para cuadriláteros dentro de una circunferencia.', enfasis: 'Cuadrilátero inscrito' },
    { voz: 'Los ángulos opuestos son suplementarios: suman 180 grados.', lineas: ['<span class="math">A + C = 180°</span>'] },
    { voz: 'Si un ángulo mide 75 grados, su opuesto mide 180 menos 75.', lineas: ['<span class="math">180° − 75° = 105°</span>'] },
    { voz: 'Y el otro par de opuestos también suma 180.', enfasis: 'Dos pares, 180° cada uno' } ] },
  { id: '1.12-e', titulo: 'Error común: duplicar en vez de dividir', escenas: [
    { voz: 'El error más común con estos ángulos es confundir cuándo duplicar y cuándo dividir.', enfasis: '¿Duplicar o dividir?' },
    { voz: 'De central a inscrito se divide entre 2. De inscrito a central se multiplica por 2.', lineas: ['central → inscrito: ÷ 2', 'inscrito → central: × 2'] },
    { voz: 'Por ejemplo, central de 124 grados. El inscrito mide 62, no 248.', lineas: ['<span class="math">124°/2 = 62°</span>'] },
    { voz: 'Revisa: el inscrito nunca puede ser mayor que el central.', enfasis: 'Inscrito menor' } ] }
];

window.CLIPS_9['1.13'] = [
  { id: '1.13-a', titulo: 'Misma media, datos distintos', escenas: [
    { voz: '¿Sabías que dos grupos pueden tener la misma media y ser totalmente distintos?', enfasis: 'La media no cuenta todo' },
    { voz: 'Por eso existen las medidas de dispersión: dicen cuánto se separan los datos.', lineas: ['Rango', 'Varianza', 'Desviación típica'] },
    { voz: 'Si los datos están muy juntos, la dispersión es pequeña. Si están muy lejos, es grande.', lineas: ['Juntos: poca dispersión', 'Lejos: mucha dispersión'] },
    { voz: 'Con datos todos iguales, la dispersión es cero.', enfasis: 'Todos iguales: 0' } ] },
  { id: '1.13-b', titulo: 'El rango: el cálculo más rápido', escenas: [
    { voz: 'El rango es la medida de dispersión más fácil de calcular.', enfasis: 'R = máx − mín' },
    { voz: 'Tomemos los datos 7, 2, 10 y 4. El máximo es 10 y el mínimo es 2.', lineas: ['Datos: 7, 2, 10, 4'] },
    { voz: 'Restas el mínimo al máximo: 10 menos 2 son 8.', lineas: ['<span class="math">R = 10 − 2 = 8</span>'] },
    { voz: 'Ojo: el rango solo usa dos datos, así que los extremos lo afectan mucho.', enfasis: 'Solo usa dos datos' } ] },
  { id: '1.13-c', titulo: 'Varianza paso a paso', escenas: [
    { voz: 'Calculemos la varianza de los datos 2, 4 y 6.', enfasis: 'Datos: 2, 4, 6' },
    { voz: 'Primero la media: 2 más 4 más 6 son 12, entre 3, igual a 4.', lineas: ['<span class="math">x̄ = 12/3 = 4</span>'] },
    { voz: 'Luego restas la media a cada dato y elevas al cuadrado: 4, 0 y 4.', lineas: ['<span class="math">(2−4)² = 4</span>', '<span class="math">(4−4)² = 0</span>', '<span class="math">(6−4)² = 4</span>'] },
    { voz: 'Sumas, 8, y divides entre 3. La varianza es 8 tercios, cerca de 2,67.', lineas: ['<span class="math">σ² = 8/3 ≈ 2,67</span>'] },
    { voz: 'Se eleva al cuadrado para que las diferencias negativas no se cancelen.', enfasis: 'Por eso el cuadrado' } ] },
  { id: '1.13-d', titulo: 'Desviación típica: ejemplo completo', escenas: [
    { voz: 'Datos: 2, 4, 4, 4, 5, 5, 7 y 9. ¿Cuál es su desviación típica?', lineas: ['2, 4, 4, 4, 5, 5, 7, 9'] },
    { voz: 'La media es 40 entre 8, que es 5.', lineas: ['<span class="math">x̄ = 40/8 = 5</span>'] },
    { voz: 'Los cuadrados de las diferencias suman 32. Divides entre 8 y la varianza es 4.', lineas: ['<span class="math">Σ(x − x̄)² = 32</span>', '<span class="math">σ² = 32/8 = 4</span>'] },
    { voz: 'La desviación típica es la raíz cuadrada de la varianza: raíz de 4, que es 2.', lineas: ['<span class="math">σ = √4 = 2</span>'] },
    { voz: 'Y tiene las mismas unidades que los datos, por eso es la más fácil de interpretar.', enfasis: 'Mismas unidades' } ] },
  { id: '1.13-e', titulo: 'Error común y aplicación', escenas: [
    { voz: 'El error clásico: calcular la varianza y olvidar la raíz al pedir la desviación típica.', enfasis: 'σ² no es σ' },
    { voz: 'La varianza es sigma al cuadrado. La desviación típica es sigma, su raíz.', lineas: ['<span class="math">σ = √(σ²)</span>'] },
    { voz: 'Otro error: no elevar al cuadrado cada diferencia antes de sumar.', lineas: ['Primero cuadrado, luego suma'] },
    { voz: 'Se usa en calidad: una máquina que llena botellas es más estable si su desviación es pequeña.', enfasis: 'Menor desviación = más estable' } ] }
];

window.CLIPS_9['1.14'] = [
  { id: '1.14-a', titulo: 'Los 5 pasos de un problema', escenas: [
    { voz: '¿Sabías que casi todos los problemas con ecuación cuadrática se resuelven con los mismos cinco pasos?', enfasis: '5 pasos' },
    { voz: 'Uno: define qué es x. Dos: plantea la ecuación con el enunciado.', lineas: ['1) Define x', '2) Plantea la ecuación'] },
    { voz: 'Tres: resuelve. Cuatro: descarta la solución que no tenga sentido.', lineas: ['3) Resuelve', '4) Descarta lo que no sirve'] },
    { voz: 'Cinco: comprueba en el problema, no solo en la ecuación.', lineas: ['5) Comprueba en el enunciado'] },
    { voz: 'Guarda esta lista: sirve en todos los problemas.', enfasis: 'Siempre los mismos pasos' } ] },
  { id: '1.14-b', titulo: 'Ejemplo: números consecutivos', escenas: [
    { voz: 'El producto de dos enteros positivos consecutivos es 20. ¿Cuáles son?', enfasis: 'Producto 20' },
    { voz: 'El menor es x y el siguiente es x más 1. Entonces x por x más 1 es igual a 20.', lineas: ['<span class="math">x(x + 1) = 20</span>', '<span class="math">x² + x − 20 = 0</span>'] },
    { voz: 'Factorizas: x menos 4 por x más 5, igual a cero.', lineas: ['<span class="math">(x − 4)(x + 5) = 0</span>', '<span class="math">x = 4</span> o <span class="math">x = −5</span>'] },
    { voz: 'Se descarta menos 5, porque deben ser positivos. Los números son 4 y 5.', lineas: ['4 y 5', '<span class="math">4 × 5 = 20</span>'] } ] },
  { id: '1.14-c', titulo: 'Ejemplo: el rectángulo', escenas: [
    { voz: 'El largo de un rectángulo mide 3 metros más que el ancho, y su área es 40 metros cuadrados.', lineas: ['Largo = ancho + 3', 'Área: 40 m²'] },
    { voz: 'Con ancho x, el largo es x más 3. El área es x por x más 3, igual a 40.', lineas: ['<span class="math">x(x + 3) = 40</span>', '<span class="math">x² + 3x − 40 = 0</span>'] },
    { voz: 'Factorizas: x menos 5 por x más 8. Salen x igual a 5, o x igual a menos 8.', lineas: ['<span class="math">(x − 5)(x + 8) = 0</span>'] },
    { voz: 'Una longitud no puede ser negativa. El ancho mide 5 metros y el largo, 8.', lineas: ['Ancho: 5 m', 'Largo: 8 m', '<span class="math">5 × 8 = 40</span>'] } ] },
  { id: '1.14-d', titulo: 'Perímetro y área: dos raíces, un terreno', escenas: [
    { voz: 'Un terreno rectangular tiene perímetro de 60 metros y área de 200. ¿Qué medidas tiene?', lineas: ['Perímetro 60 m', 'Área 200 m²'] },
    { voz: 'El semiperímetro es 30. Si el ancho es x, el largo es 30 menos x.', lineas: ['<span class="math">x(30 − x) = 200</span>', '<span class="math">x² − 30x + 200 = 0</span>'] },
    { voz: 'Factorizas: x menos 10 por x menos 20. Las soluciones son 10 y 20.', lineas: ['<span class="math">(x − 10)(x − 20) = 0</span>'] },
    { voz: 'Aquí las dos sirven: una es el ancho y la otra el largo.', lineas: ['Ancho 10 m, largo 20 m', '<span class="math">2(10 + 20) = 60</span>'] } ] },
  { id: '1.14-e', titulo: 'Error común: ¿cuándo descartar?', escenas: [
    { voz: 'Resolviste la ecuación y salieron dos soluciones. ¿Cuál es la respuesta?', enfasis: '¿Cuál sirve?' },
    { voz: 'Depende del enunciado. Si x es una longitud, una edad o un área, no puede ser negativa.', lineas: ['Longitud: positiva', 'Se descarta <span class="math">x = −9</span>'] },
    { voz: 'Pero si dice solo un número, ambas valen. Por ejemplo, x al cuadrado más x igual a 56 da 7 y menos 8.', lineas: ['<span class="math">7² + 7 = 56</span>', '<span class="math">(−8)² + (−8) = 56</span>'] },
    { voz: 'Y siempre comprueba en el enunciado original antes de responder.', enfasis: 'Comprueba siempre' } ] }
];
