/* clips-9-a.js — clips de 9.º grado, temas 1.1 a 1.7 (clave = id del tema). */
window.CLIPS_9 = window.CLIPS_9 || {};

window.CLIPS_9['1.1'] = [
  { id: '1.1-a', titulo: 'El cuadrado de una suma', escenas: [
    { voz: '¿Sabías que a más b al cuadrado no es a al cuadrado más b al cuadrado?', enfasis: '<span class="math">(a + b)² ≠ a² + b²</span>' },
    { voz: 'Falta una pieza: el doble producto. Son dos veces a por b.', lineas: ['<span class="math">(a + b)² = a² + 2ab + b²</span>'] },
    { voz: 'Piénsalo como un cuadrado grande. Tiene un cuadrado de a, uno de b y dos rectángulos.', lineas: ['Cuadrado de <span class="math">a</span>', 'Cuadrado de <span class="math">b</span>', 'Dos rectángulos <span class="math">ab</span>'] },
    { voz: 'Si te falta el doble producto, el resultado queda mal. Recuérdalo siempre.', enfasis: 'No olvides el <span class="math">2ab</span>' } ] },
  { id: '1.1-b', titulo: 'Ejemplo: (x + 5)²', escenas: [
    { voz: 'Desarrollemos x más 5, al cuadrado, en tres pasos.', enfasis: '<span class="math">(x + 5)²</span>' },
    { voz: 'Paso uno: el cuadrado del primero. x al cuadrado.', lineas: ['<span class="math">x²</span>'] },
    { voz: 'Paso dos: el doble producto. Dos por x por 5, que es 10 x.', lineas: ['<span class="math">2·(x)(5) = 10x</span>'] },
    { voz: 'Paso tres: el cuadrado del segundo. 5 al cuadrado es 25.', lineas: ['<span class="math">5² = 25</span>'] },
    { voz: 'Junta las tres piezas y listo.', enfasis: '<span class="math">x² + 10x + 25</span>' } ] },
  { id: '1.1-c', titulo: 'Ejemplo: (2x − 3)² y el signo', escenas: [
    { voz: 'Ahora con resta y con coeficiente. Vamos con 2 x menos 3, al cuadrado.', enfasis: '<span class="math">(2x − 3)²</span>' },
    { voz: 'El cuadrado del primero: 2 x al cuadrado da 4 x al cuadrado.', lineas: ['<span class="math">(2x)² = 4x²</span>'] },
    { voz: 'El doble producto lleva el signo menos: 2 por 2 x por menos 3 da menos 12 x.', lineas: ['<span class="math">2·(2x)(−3) = −12x</span>'] },
    { voz: 'El último término siempre es positivo, porque menos 3 al cuadrado es 9.', lineas: ['<span class="math">(−3)² = 9</span>'] },
    { voz: 'El resultado es 4 x al cuadrado, menos 12 x, más 9.', enfasis: '<span class="math">4x² − 12x + 9</span>' } ] },
  { id: '1.1-d', titulo: 'Término común: x + 4 por x − 7', escenas: [
    { voz: 'Cuando dos binomios empiezan con la misma letra, hay un atajo.', enfasis: '<span class="math">(x + 4)(x − 7)</span>' },
    { voz: 'Primero, x al cuadrado. Después sumas los números: 4 y menos 7 dan menos 3.', lineas: ['<span class="math">x²</span>', 'Suma: <span class="math">4 + (−7) = −3</span>'] },
    { voz: 'Y al final multiplicas los números: 4 por menos 7 da menos 28.', lineas: ['Producto: <span class="math">4·(−7) = −28</span>'] },
    { voz: 'Resultado: x al cuadrado, menos 3 x, menos 28. Sin distribuir nada.', enfasis: '<span class="math">x² − 3x − 28</span>' } ] },
  { id: '1.1-e', titulo: 'Áreas y errores de signo', escenas: [
    { voz: '¿Y esto para qué sirve? Para calcular áreas con una incógnita.', enfasis: 'Cuadrado de lado <span class="math">x + 3</span>' },
    { voz: 'Su área es el lado al cuadrado: x al cuadrado, más 6 x, más 9.', lineas: ['<span class="math">(x + 3)² = x² + 6x + 9</span>'] },
    { voz: 'Comprueba con x igual a 2. El lado mide 5 y el área es 25. Y 4, más 12, más 9, también es 25.', lineas: ['<span class="math">5² = 25</span>', '<span class="math">4 + 12 + 9 = 25</span>'] },
    { voz: 'Otro error clásico: menos 3 al cuadrado es 9, pero menos 3 al cuadrado, sin paréntesis, es menos 9.', lineas: ['<span class="math">(−3)² = 9</span>', '<span class="math">−3² = −9</span>'] },
    { voz: 'Los paréntesis cambian todo. Úsalos.', enfasis: 'Cuida los paréntesis' } ] }
];

window.CLIPS_9['1.2'] = [
  { id: '1.2-a', titulo: 'Cálculo mental con diferencia de cuadrados', escenas: [
    { voz: '¿Sabías que puedes calcular 101 al cuadrado menos 99 al cuadrado sin calculadora?', enfasis: '<span class="math">101² − 99²</span>' },
    { voz: 'Es una diferencia de cuadrados. Se factoriza como suma por diferencia.', lineas: ['<span class="math">a² − b² = (a + b)(a − b)</span>'] },
    { voz: 'Aquí a es 101 y b es 99. La suma da 200 y la resta da 2.', lineas: ['<span class="math">(101 + 99)(101 − 99)</span>', '<span class="math">200 · 2</span>'] },
    { voz: 'El resultado es 400. Mucho más fácil que elevar cada número.', enfasis: '<span class="math">400</span>' } ] },
  { id: '1.2-b', titulo: 'Factor común: 8x² + 12x', escenas: [
    { voz: 'Factorizar es escribir una expresión como producto. Es lo contrario de multiplicar.', enfasis: 'Factorizar: volver al producto' },
    { voz: 'Mira 8 x al cuadrado, más 12 x. ¿Qué tienen en común?', enfasis: '<span class="math">8x² + 12x</span>' },
    { voz: 'En los números, el mayor divisor común de 8 y 12 es 4. En las letras, x.', lineas: ['Número común: <span class="math">4</span>', 'Letra común: <span class="math">x</span>'] },
    { voz: 'Divide cada término entre 4 x y escribe lo que queda dentro del paréntesis.', lineas: ['<span class="math">8x² ÷ 4x = 2x</span>', '<span class="math">12x ÷ 4x = 3</span>'] },
    { voz: 'Para comprobar, multiplica de nuevo y debes volver al principio.', enfasis: '<span class="math">4x(2x + 3)</span>' } ] },
  { id: '1.2-c', titulo: 'Diferencia de cuadrados: 9x² − 25', escenas: [
    { voz: 'Dos cuadrados que se restan: esa es la señal para este método.', enfasis: '<span class="math">9x² − 25</span>' },
    { voz: 'Saca la raíz de cada uno. La raíz de 9 x al cuadrado es 3 x. La de 25 es 5.', lineas: ['<span class="math">√(9x²) = 3x</span>', '<span class="math">√25 = 5</span>'] },
    { voz: 'Escribe la suma por la diferencia de esas raíces.', lineas: ['<span class="math">(3x + 5)(3x − 5)</span>'] },
    { voz: 'Ojo: la suma de cuadrados, como x al cuadrado más 9, no se factoriza en los reales.', lineas: ['<span class="math">x² − 9</span> sí', '<span class="math">x² + 9</span> no'] } ] },
  { id: '1.2-d', titulo: 'Dos métodos: 2x² − 98', escenas: [
    { voz: '¿Qué haces cuando una expresión pide dos métodos a la vez?', enfasis: '<span class="math">2x² − 98</span>' },
    { voz: 'La regla: primero, el factor común. Aquí los dos términos se dividen entre 2.', lineas: ['<span class="math">2(x² − 49)</span>'] },
    { voz: 'Ahora mira dentro. x al cuadrado menos 49 es una diferencia de cuadrados.', lineas: ['<span class="math">x² − 49 = (x + 7)(x − 7)</span>'] },
    { voz: 'Factorizar por completo significa que ya no se puede seguir. No olvides el 2 de afuera.', enfasis: '<span class="math">2(x + 7)(x − 7)</span>' } ] },
  { id: '1.2-e', titulo: 'Error común: el 1 que se pierde', escenas: [
    { voz: 'Este error aparece en casi todos los exámenes: escribir cero donde va un uno.', enfasis: '<span class="math">3x + 3</span>' },
    { voz: 'El factor común es 3. Divide cada término entre 3.', lineas: ['<span class="math">3x ÷ 3 = x</span>', '<span class="math">3 ÷ 3 = 1</span>'] },
    { voz: 'Dentro del paréntesis queda 1, no 0. Dividir un número entre sí mismo siempre da 1.', lineas: ['<span class="math">3(x + 1)</span>'] },
    { voz: 'Y para comprobar, multiplica: 3 por x más 3 por 1 vuelve a dar lo mismo.', enfasis: 'Siempre multiplica para comprobar' } ] }
];

window.CLIPS_9['1.3'] = [
  { id: '1.3-a', titulo: 'Suma y producto: x² + 7x + 10', escenas: [
    { voz: '¿Sabías que factorizar un trinomio es un juego de dos números?', enfasis: '<span class="math">x² + 7x + 10</span>' },
    { voz: 'Busca dos números que sumen 7 y que multipliquen 10.', lineas: ['Suma: <span class="math">7</span>', 'Producto: <span class="math">10</span>'] },
    { voz: 'Prueba con los divisores de 10. Con 2 y 5, la suma da 7 y el producto da 10.', lineas: ['<span class="math">2 + 5 = 7</span>', '<span class="math">2 × 5 = 10</span>'] },
    { voz: 'Esos números van en los binomios, junto a x.', enfasis: '<span class="math">(x + 2)(x + 5)</span>' } ] },
  { id: '1.3-b', titulo: 'Los signos según c', escenas: [
    { voz: 'Mira el último término y sabrás los signos antes de probar.', enfasis: 'El signo de <span class="math">c</span> te guía' },
    { voz: 'Si c es positivo, los dos números tienen el mismo signo, el de b.', lineas: ['c positivo: signos iguales', 'Los de <span class="math">b</span>'] },
    { voz: 'Si c es negativo, los números tienen signos distintos.', lineas: ['c negativo: signos distintos'] },
    { voz: 'Ejemplo: x al cuadrado más 4 x menos 21. Suman 4 y multiplican menos 21.', lineas: ['<span class="math">x² + 4x − 21</span>', '<span class="math">−3 + 7 = 4</span>', '<span class="math">(−3)(7) = −21</span>'] },
    { voz: 'Entonces se factoriza así. El mayor en valor absoluto lleva el signo de b.', enfasis: '<span class="math">(x − 3)(x + 7)</span>' } ] },
  { id: '1.3-c', titulo: 'Cuando a no vale 1: 2x² + 7x + 3', escenas: [
    { voz: 'Si el primer coeficiente no es 1, usa el método a por c.', enfasis: '<span class="math">2x² + 7x + 3</span>' },
    { voz: 'Multiplica a por c: 2 por 3 da 6. Busca dos números que sumen 7 y multipliquen 6.', lineas: ['<span class="math">a·c = 6</span>', '<span class="math">6 + 1 = 7</span>'] },
    { voz: 'Separa el término de x en 6 x más x. Después agrupa de dos en dos.', lineas: ['<span class="math">2x² + 6x + x + 3</span>', '<span class="math">2x(x + 3) + 1(x + 3)</span>'] },
    { voz: 'Saca el paréntesis común, x más 3, y junta lo que sobra.', enfasis: '<span class="math">(2x + 1)(x + 3)</span>' },
    { voz: 'Comprueba multiplicando. Debe volver al trinomio original.', lineas: ['Siempre comprueba'] } ] },
  { id: '1.3-d', titulo: 'Cambio de variable: x⁴ + 5x² + 4', escenas: [
    { voz: 'Esta expresión asusta, pero esconde un trinomio sencillo.', enfasis: '<span class="math">x⁴ + 5x² + 4</span>' },
    { voz: 'Fíjate: x a la cuarta es x al cuadrado, al cuadrado. Llamemos u a x al cuadrado.', lineas: ['<span class="math">u = x²</span>', '<span class="math">u² + 5u + 4</span>'] },
    { voz: 'Ahora es fácil: dos números que sumen 5 y multipliquen 4. Son 1 y 4.', lineas: ['<span class="math">(u + 1)(u + 4)</span>'] },
    { voz: 'Último paso, que muchos olvidan: regresar a la variable original.', lineas: ['<span class="math">(x² + 1)(x² + 4)</span>'] } ] },
  { id: '1.3-e', titulo: 'Dimensiones de un rectángulo', escenas: [
    { voz: 'Si te dan el área de un rectángulo, factorizar te da sus lados.', enfasis: 'Área: <span class="math">x² + 5x + 6</span>' },
    { voz: 'Busca dos números que sumen 5 y multipliquen 6. Son 2 y 3.', lineas: ['<span class="math">2 + 3 = 5</span>', '<span class="math">2 × 3 = 6</span>'] },
    { voz: 'Los lados pueden medir x más 2 y x más 3.', lineas: ['<span class="math">(x + 2)(x + 3)</span>'] },
    { voz: 'Error típico: elegir dos números con el producto correcto pero la suma equivocada. Revisa las dos condiciones.', enfasis: 'Revisa suma y producto' } ] }
];

window.CLIPS_9['1.4'] = [
  { id: '1.4-a', titulo: 'Racional o irracional', escenas: [
    { voz: '¿Sabías que la raíz de 49 no es irracional, pero la raíz de 2 sí?', enfasis: '<span class="math">√49</span> y <span class="math">√2</span>' },
    { voz: 'Un racional se escribe como cociente de enteros. Su decimal es exacto o periódico.', lineas: ['<span class="math">0.75</span> y <span class="math">0.333…</span>', 'Son racionales'] },
    { voz: 'Un irracional tiene decimales infinitos que no se repiten, como la raíz de 2.', lineas: ['<span class="math">√2</span> y <span class="math">π</span>', 'Son irracionales'] },
    { voz: 'La raíz de 49 es 7, que es un entero. Por eso es racional.', lineas: ['<span class="math">√49 = 7</span>'] },
    { voz: 'Juntos, racionales e irracionales forman los números reales.', enfasis: 'Reales = racionales + irracionales' } ] },
  { id: '1.4-b', titulo: 'Simplifica √50 y √48', escenas: [
    { voz: 'Para simplificar una raíz, busca el mayor cuadrado perfecto que divida al número.', enfasis: '<span class="math">√50</span>' },
    { voz: '50 es 25 por 2. Y 25 es un cuadrado perfecto.', lineas: ['<span class="math">√50 = √(25·2)</span>'] },
    { voz: 'La raíz de 25 sale del radical y se vuelve un 5.', lineas: ['<span class="math">√50 = 5√2</span>'] },
    { voz: 'Otro ejemplo. 48 es 16 por 3, y la raíz de 16 es 4.', lineas: ['<span class="math">√48 = √(16·3)</span>', '<span class="math">√48 = 4√3</span>'] },
    { voz: 'Si el factor no es el cuadrado más grande, podrás seguir simplificando.', enfasis: 'Busca el mayor cuadrado' } ] },
  { id: '1.4-c', titulo: 'Suma de radicales: √8 + √18', escenas: [
    { voz: 'Solo puedes sumar radicales que sean semejantes. Pero primero simplifica.', enfasis: '<span class="math">√8 + √18</span>' },
    { voz: 'La raíz de 8 es 2 por la raíz de 2. La raíz de 18 es 3 por la raíz de 2.', lineas: ['<span class="math">√8 = 2√2</span>', '<span class="math">√18 = 3√2</span>'] },
    { voz: 'Ahora sí son semejantes. Suma los coeficientes y deja el radical igual.', lineas: ['<span class="math">2√2 + 3√2 = 5√2</span>'] },
    { voz: 'Esto es como sumar 2 manzanas y 3 manzanas. Cinco manzanas.', enfasis: '<span class="math">5√2</span>' } ] },
  { id: '1.4-d', titulo: 'Error: la raíz de una suma', escenas: [
    { voz: 'Este error engaña a casi todos: separar la raíz de una suma.', enfasis: '<span class="math">√(a + b) ≠ √a + √b</span>' },
    { voz: 'Pruébalo con números. La raíz de 9 más 16 es la raíz de 25.', lineas: ['<span class="math">√(9 + 16) = √25 = 5</span>'] },
    { voz: 'Pero la raíz de 9 más la raíz de 16 da 3 más 4, que es 7.', lineas: ['<span class="math">√9 + √16 = 7</span>'] },
    { voz: 'Cinco no es siete. La raíz solo se reparte en un producto, no en una suma.', lineas: ['<span class="math">√a·√b = √(ab)</span>'] } ] },
  { id: '1.4-e', titulo: 'La diagonal de un cuadrado', escenas: [
    { voz: '¿Cuánto mide la diagonal de un cuadrado de lado 5?', enfasis: 'Lado <span class="math">5</span>' },
    { voz: 'Con Pitágoras: 5 al cuadrado más 5 al cuadrado da 50.', lineas: ['<span class="math">d² = 25 + 25 = 50</span>'] },
    { voz: 'La diagonal es la raíz de 50. Y ya sabes simplificarla.', lineas: ['<span class="math">d = √50 = 5√2</span>'] },
    { voz: 'Casi 7 unidades. Para cualquier cuadrado, la diagonal es el lado por raíz de 2.', enfasis: 'Diagonal = lado · <span class="math">√2</span>' } ] }
];

window.CLIPS_9['1.5'] = [
  { id: '1.5-a', titulo: 'Racionalizar: 6/√3', escenas: [
    { voz: '¿Por qué hay que sacar la raíz del denominador? Para que la fracción sea más fácil de usar.', enfasis: '<span class="math">6/√3</span>' },
    { voz: 'El truco es multiplicar por una fracción igual a 1. Aquí, raíz de 3 sobre raíz de 3.', lineas: ['<span class="math">6/√3 · √3/√3</span>'] },
    { voz: 'Abajo, raíz de 3 por raíz de 3 da 3. Arriba queda 6 raíz de 3.', lineas: ['<span class="math">6√3/3</span>'] },
    { voz: 'Simplifica el 6 con el 3 y listo.', enfasis: '<span class="math">2√3</span>' } ] },
  { id: '1.5-b', titulo: 'El conjugado: 4/(√5 + 1)', escenas: [
    { voz: 'Si el denominador tiene una suma con raíz, multiplica por el conjugado.', enfasis: '<span class="math">4/(√5 + 1)</span>' },
    { voz: 'El conjugado es el mismo binomio con el signo central cambiado.', lineas: ['Conjugado: <span class="math">√5 − 1</span>'] },
    { voz: 'Abajo se forma una suma por diferencia: 5 menos 1, que es 4. Sin raíces.', lineas: ['<span class="math">(√5 + 1)(√5 − 1) = 5 − 1 = 4</span>'] },
    { voz: 'Arriba queda 4 por el conjugado, y el 4 se cancela con el de abajo.', lineas: ['<span class="math">4(√5 − 1)/4</span>'] },
    { voz: 'El resultado es sencillo. Recuerda multiplicar arriba y abajo.', enfasis: '<span class="math">√5 − 1</span>' } ] },
  { id: '1.5-c', titulo: 'Dos raíces: 2/(√7 − √5)', escenas: [
    { voz: 'Con dos raíces el conjugado funciona igual de bien.', enfasis: '<span class="math">2/(√7 − √5)</span>' },
    { voz: 'Cambia el signo del medio: el conjugado es raíz de 7 más raíz de 5.', lineas: ['<span class="math">√7 + √5</span>'] },
    { voz: 'Abajo, la suma por diferencia da 7 menos 5, que es 2.', lineas: ['<span class="math">(√7 − √5)(√7 + √5) = 7 − 5 = 2</span>'] },
    { voz: 'El 2 de arriba se cancela con el 2 de abajo.', enfasis: '<span class="math">√7 + √5</span>' } ] },
  { id: '1.5-d', titulo: 'Errores al racionalizar', escenas: [
    { voz: 'Tres errores comunes al racionalizar. Evítalos y ganas tiempo.', enfasis: 'Tres errores comunes' },
    { voz: 'Primero: multiplicar solo el denominador. Eso cambia el valor. Debes multiplicar arriba y abajo.', lineas: ['Multiplica arriba <strong>y</strong> abajo'] },
    { voz: 'Segundo: usar el mismo binomio en lugar del conjugado. Así la raíz no desaparece.', lineas: ['Cambia el signo central'] },
    { voz: 'Tercero: cancelar términos que están sumando. Solo se cancelan factores.', lineas: ['Cancela factores, no sumandos'] } ] },
  { id: '1.5-e', titulo: 'Por qué 1/√2 es √2/2', escenas: [
    { voz: '¿Sabías que uno entre raíz de 2 y raíz de 2 entre 2 son el mismo número?', enfasis: '<span class="math">1/√2 = √2/2</span>' },
    { voz: 'Multiplicas arriba y abajo por raíz de 2. Abajo queda 2.', lineas: ['<span class="math">1/√2 · √2/√2 = √2/2</span>'] },
    { voz: 'La segunda forma es más fácil de calcular y de comparar.', lineas: ['Sin raíz en el denominador', 'Es más cómoda de operar'] },
    { voz: 'Úsalo cuando quieras comparar medidas con raíces.', enfasis: 'Racionalizar ordena las cuentas' } ] }
];

window.CLIPS_9['1.6'] = [
  { id: '1.6-a', titulo: 'Producto cero: x² − 7x + 10', escenas: [
    { voz: '¿Sabías que una ecuación cuadrática se rompe en dos ecuaciones fáciles?', enfasis: '<span class="math">x² − 7x + 10 = 0</span>' },
    { voz: 'Primero, factoriza. Dos números que sumen menos 7 y multipliquen 10: menos 2 y menos 5.', lineas: ['<span class="math">(x − 2)(x − 5) = 0</span>'] },
    { voz: 'Si un producto da cero, alguno de los factores es cero.', lineas: ['<span class="math">m·n = 0</span>', '<span class="math">m = 0</span> o <span class="math">n = 0</span>'] },
    { voz: 'Iguala cada factor a cero y despeja.', lineas: ['<span class="math">x − 2 = 0 → x = 2</span>', '<span class="math">x − 5 = 0 → x = 5</span>'] },
    { voz: 'Recuerda: antes de factorizar, la ecuación debe estar igualada a cero.', enfasis: 'Primero, igualar a cero' } ] },
  { id: '1.6-b', titulo: 'Raíz cuadrada: (x − 1)² = 16', escenas: [
    { voz: 'Si ya tienes un cuadrado solito, no hace falta factorizar.', enfasis: '<span class="math">(x − 1)² = 16</span>' },
    { voz: 'Saca raíz cuadrada en los dos lados. Y no olvides el más o menos.', lineas: ['<span class="math">x − 1 = ±4</span>'] },
    { voz: 'Resuelve los dos casos. Con más 4 y con menos 4.', lineas: ['<span class="math">x − 1 = 4 → x = 5</span>', '<span class="math">x − 1 = −4 → x = −3</span>'] },
    { voz: 'Hay dos soluciones. Si solo pones una, la respuesta está incompleta.', enfasis: '<span class="math">x = −3</span> o <span class="math">x = 5</span>' } ] },
  { id: '1.6-c', titulo: 'Completar cuadrados: x² − 6x − 16', escenas: [
    { voz: 'Cuando no factoriza fácil, completa el cuadrado.', enfasis: '<span class="math">x² − 6x − 16 = 0</span>' },
    { voz: 'Pasa el término independiente al otro lado.', lineas: ['<span class="math">x² − 6x = 16</span>'] },
    { voz: 'Suma a los dos lados la mitad de b, al cuadrado. La mitad de menos 6 es menos 3, y su cuadrado es 9.', lineas: ['<span class="math">x² − 6x + 9 = 16 + 9</span>'] },
    { voz: 'Ahora la izquierda es un cuadrado perfecto. Saca raíz.', lineas: ['<span class="math">(x − 3)² = 25</span>', '<span class="math">x = 3 ± 5</span>'] },
    { voz: 'Las soluciones son menos 2 y 8. Cuidado: sumar el 9 en un solo lado es el error típico.', enfasis: '<span class="math">x = −2</span> o <span class="math">x = 8</span>' } ] },
  { id: '1.6-d', titulo: 'Error: dividir entre x', escenas: [
    { voz: 'Mira esta ecuación. Parece fácil: dividir entre x.', enfasis: '<span class="math">x² = 5x</span>' },
    { voz: 'Si divides entre x, queda x igual a 5. Pero perdiste una solución.', lineas: ['<span class="math">x = 5</span> ¿y el resto?'] },
    { voz: 'Mejor pasa todo a un lado y factoriza. Así no se pierde nada.', lineas: ['<span class="math">x² − 5x = 0</span>', '<span class="math">x(x − 5) = 0</span>'] },
    { voz: 'Ahora sí aparecen las dos soluciones: cero y 5.', enfasis: '<span class="math">x = 0</span> o <span class="math">x = 5</span>' } ] },
  { id: '1.6-e', titulo: 'El terreno de área 24', escenas: [
    { voz: 'Un terreno rectangular tiene área 24. Un lado mide 2 unidades más que el otro.', enfasis: 'Área <span class="math">24</span>' },
    { voz: 'Si un lado mide x, el otro mide x más 2. El área es el producto.', lineas: ['<span class="math">x(x + 2) = 24</span>', '<span class="math">x² + 2x − 24 = 0</span>'] },
    { voz: 'Factoriza: números que sumen 2 y multipliquen menos 24. Son 6 y menos 4.', lineas: ['<span class="math">(x + 6)(x − 4) = 0</span>'] },
    { voz: 'Salen x igual a menos 6, o x igual a 4. Una longitud no puede ser negativa.', lineas: ['<span class="math">x = 4</span>', 'Se descarta <span class="math">−6</span>'] },
    { voz: 'Los lados miden 4 y 6. Siempre revisa si cada solución tiene sentido.', enfasis: 'Revisa el contexto' } ] }
];

window.CLIPS_9['1.7'] = [
  { id: '1.7-a', titulo: 'El discriminante', escenas: [
    { voz: '¿Sabías que puedes saber cuántas soluciones tiene una cuadrática sin resolverla?', enfasis: '<span class="math">Δ = b² − 4ac</span>' },
    { voz: 'Si el discriminante es positivo, hay dos raíces reales. La parábola corta dos veces el eje x.', lineas: ['<span class="math">Δ &gt; 0</span>: dos reales'] },
    { voz: 'Si es cero, hay una raíz doble. La parábola solo toca el eje.', lineas: ['<span class="math">Δ = 0</span>: una doble'] },
    { voz: 'Si es negativo, las raíces son complejas y la parábola no corta el eje.', lineas: ['<span class="math">Δ &lt; 0</span>: complejas'] },
    { voz: 'Ejemplo: x al cuadrado menos 5 x, más 4. Da 25 menos 16, o sea 9. Dos raíces reales.', enfasis: '<span class="math">Δ = 25 − 16 = 9</span>' } ] },
  { id: '1.7-b', titulo: 'Fórmula general: 2x² − 10x + 8', escenas: [
    { voz: 'La fórmula general resuelve cualquier cuadrática. Veamos un caso.', enfasis: '<span class="math">2x² − 10x + 8 = 0</span>' },
    { voz: 'Identifica a, b y c. Ojo, b es menos 10. Calcula el discriminante: 100 menos 64.', lineas: ['<span class="math">a = 2, b = −10, c = 8</span>', '<span class="math">Δ = 100 − 64 = 36</span>'] },
    { voz: 'Sustituye. Menos b es 10, y la raíz de 36 es 6. Todo se divide entre 2a, que es 4.', lineas: ['<span class="math">x = (10 ± 6)/4</span>'] },
    { voz: 'Con más: 16 entre 4 da 4. Con menos: 4 entre 4 da 1.', lineas: ['<span class="math">x = 4</span>', '<span class="math">x = 1</span>'] } ] },
  { id: '1.7-c', titulo: 'Raíces irracionales: x² − 4x + 1', escenas: [
    { voz: 'A veces la fórmula da raíces con decimales infinitos. No te asustes.', enfasis: '<span class="math">x² − 4x + 1 = 0</span>' },
    { voz: 'El discriminante es 16 menos 4, o sea 12. No es un cuadrado perfecto.', lineas: ['<span class="math">Δ = 16 − 4 = 12</span>'] },
    { voz: 'Sustituye en la fórmula. Menos b es 4, y todo se divide entre 2.', lineas: ['<span class="math">x = (4 ± √12)/2</span>'] },
    { voz: 'La raíz de 12 es aproximadamente 3.464. Con calculadora salen dos valores.', lineas: ['<span class="math">x ≈ 0.268</span>', '<span class="math">x ≈ 3.732</span>'] } ] },
  { id: '1.7-d', titulo: 'Errores con la fórmula general', escenas: [
    { voz: 'Tres errores arruinan la fórmula general. Mira cuáles son.', enfasis: 'Tres errores típicos' },
    { voz: 'Uno: el signo de menos b. Si b es negativo, menos b es positivo.', lineas: ['<span class="math">b = −10 → −b = 10</span>'] },
    { voz: 'Dos: dividir solo la raíz entre 2a. Todo el numerador se divide.', lineas: ['Divide <strong>todo</strong> entre <span class="math">2a</span>'] },
    { voz: 'Tres: pensar que no hay solución cuando el discriminante es negativo. Sí hay: son raíces complejas.', lineas: ['<span class="math">Δ &lt; 0</span>: soluciones complejas'] } ] },
  { id: '1.7-e', titulo: 'Suma y producto de raíces', escenas: [
    { voz: '¿Quieres comprobar tus raíces en cinco segundos? Usa suma y producto.', enfasis: 'Comprobación rápida' },
    { voz: 'La suma de las raíces es menos b entre a. El producto es c entre a.', lineas: ['Suma: <span class="math">−b/a</span>', 'Producto: <span class="math">c/a</span>'] },
    { voz: 'Con 2 x al cuadrado menos 10 x más 8, la suma debe ser 5 y el producto 4.', lineas: ['<span class="math">−(−10)/2 = 5</span>', '<span class="math">8/2 = 4</span>'] },
    { voz: 'Nuestras raíces eran 1 y 4. Suman 5 y multiplican 4. Correcto.', lineas: ['<span class="math">1 + 4 = 5</span>', '<span class="math">1 × 4 = 4</span>'] } ] }
];
