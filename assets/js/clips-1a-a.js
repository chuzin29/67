/* clips-1a-a.js — clips de 1.er año, temas 1.1 a 1.7 (clave = id del tema). */
window.CLIPS_1A = window.CLIPS_1A || {};

window.CLIPS_1A['1.1'] = [
  { id: '1.1-a', titulo: 'Por qué no dejamos raíces abajo', escenas: [
    { voz: '¿Sabías que en matemáticas se considera feo dejar una raíz en el denominador?', enfasis: 'Raíz abajo: incómodo' },
    { voz: 'Racionalizar es transformar la fracción para que el denominador quede sin raíz. El valor no cambia.', lineas: ['Mismo valor', 'Denominador sin raíz'] },
    { voz: 'El truco: multiplicar arriba y abajo por el mismo número. Es como multiplicar por uno.', lineas: ['<span class="math">6/√2 · √2/√2</span>'] },
    { voz: 'Abajo, raíz de 2 por raíz de 2 da 2. La raíz desaparece.', lineas: ['<span class="math">√2 · √2 = 2</span>'] },
    { voz: 'Recuérdalo: multiplicas por una fracción igual a uno, y el denominador se vuelve entero.', enfasis: 'Multiplica por uno' } ] },
  { id: '1.1-b', titulo: 'Ejemplo: racionaliza 6 entre raíz de 2', escenas: [
    { voz: 'Racionalicemos seis sobre raíz de dos.', enfasis: '<span class="math">6/√2</span>' },
    { voz: 'El factor racionalizante es la misma raíz de 2. Multiplicamos numerador y denominador por ella.', lineas: ['<span class="math">(6·√2)/(√2·√2)</span>'] },
    { voz: 'El denominador queda en 2, porque raíz de 2 por raíz de 2 es 2.', lineas: ['<span class="math">(6√2)/2</span>'] },
    { voz: 'Ahora simplificamos 6 entre 2, que es 3. El resultado es 3 raíz de 2.', lineas: ['<span class="math">6/√2 = 3√2</span>'] } ] },
  { id: '1.1-c', titulo: 'El conjugado: denominador con suma o resta', escenas: [
    { voz: '¿Y si abajo hay una raíz más o menos un número? Ahí entra el conjugado.', enfasis: 'El conjugado' },
    { voz: 'El conjugado es la misma expresión con el signo del centro cambiado.', lineas: ['<span class="math">√3 − 1</span>', 'conjugado:  <span class="math">√3 + 1</span>'] },
    { voz: 'Al multiplicarlos sale una diferencia de cuadrados, y las raíces desaparecen.', lineas: ['<span class="math">(a + b)(a − b) = a² − b²</span>'] },
    { voz: 'Con raíz de 3 menos 1, abajo queda 3 menos 1, o sea 2.', lineas: ['<span class="math">(√3)² − 1² = 3 − 1 = 2</span>'] },
    { voz: 'Así, 5 sobre raíz de 3 menos 1 se convierte en 5 por raíz de 3 más 1, entre 2.', lineas: ['<span class="math">5(√3 + 1)/2</span>'] } ] },
  { id: '1.1-d', titulo: 'Error: la raíz de una suma', escenas: [
    { voz: '¿Raíz de a más b es raíz de a más raíz de b? No. Es el error más tentador.', enfasis: '<span class="math">√(a + b) ≠ √a + √b</span>' },
    { voz: 'Pruébalo con números. Raíz de 9 más 16 es raíz de 25, que es 5.', lineas: ['<span class="math">√(9 + 16) = √25 = 5</span>'] },
    { voz: 'Pero raíz de 9 más raíz de 16 es 3 más 4, o sea 7. No coincide.', lineas: ['<span class="math">√9 + √16 = 3 + 4 = 7</span>'] },
    { voz: 'La raíz solo se reparte en productos, no en sumas ni restas.', lineas: ['Producto: sí', 'Suma o resta: no'] } ] }
];

window.CLIPS_1A['1.2'] = [
  { id: '1.2-a', titulo: 'El cuadrado de un binomio', escenas: [
    { voz: '¿Sabías que a más b al cuadrado no es a al cuadrado más b al cuadrado?', enfasis: '<span class="math">(a + b)² ≠ a² + b²</span>' },
    { voz: 'Falta el doble producto del medio. Esa es la fórmula completa.', lineas: ['<span class="math">(a + b)² = a² + 2ab + b²</span>'] },
    { voz: 'Con la resta es igual, pero el término del medio es negativo.', lineas: ['<span class="math">(a − b)² = a² − 2ab + b²</span>'] },
    { voz: 'Ejemplo: x más 5 al cuadrado da x al cuadrado, más 10 x, más 25.', lineas: ['<span class="math">(x + 5)² = x² + 10x + 25</span>'] },
    { voz: 'Regla rápida: cuadrado del primero, doble producto, cuadrado del segundo.', enfasis: 'Primero, doble, segundo' } ] },
  { id: '1.2-b', titulo: 'Ejemplo: x más 3 por x más 10', escenas: [
    { voz: 'Hay un atajo para multiplicar dos binomios que comparten un término. Veamos x más 3 por x más 10.', enfasis: '<span class="math">(x + 3)(x + 10)</span>' },
    { voz: 'Primero, el término común al cuadrado: x al cuadrado.', lineas: ['<span class="math">x²</span>'] },
    { voz: 'Luego sumas los números, 3 más 10, y los pones junto a x: 13 x.', lineas: ['<span class="math">(3 + 10)x = 13x</span>'] },
    { voz: 'Y al final los multiplicas: 3 por 10 es 30.', lineas: ['<span class="math">3 · 10 = 30</span>'] },
    { voz: 'El resultado es x al cuadrado, más 13 x, más 30.', lineas: ['<span class="math">x² + 13x + 30</span>'] } ] },
  { id: '1.2-c', titulo: 'Multiplica 97 por 103 de cabeza', escenas: [
    { voz: '¿Puedes multiplicar 97 por 103 sin calculadora? Con productos notables, sí.', enfasis: '97 × 103' },
    { voz: 'Escribe cada número cerca de 100: 97 es 100 menos 3, y 103 es 100 más 3.', lineas: ['<span class="math">(100 − 3)(100 + 3)</span>'] },
    { voz: 'Es una suma por diferencia, o sea una diferencia de cuadrados.', lineas: ['<span class="math">100² − 3²</span>'] },
    { voz: 'Cien al cuadrado es 10000, menos 9. Da 9991.', lineas: ['<span class="math">10000 − 9 = 9991</span>'] },
    { voz: 'Con 102 al cuadrado funciona igual: 100 más 2, al cuadrado, da 10404.', lineas: ['<span class="math">102² = 10404</span>'] } ] },
  { id: '1.2-d', titulo: 'Cuidado con los signos del cubo', escenas: [
    { voz: 'El cubo de un binomio tiene cuatro términos, y ahí se enredan los signos.', enfasis: 'Cubo de un binomio' },
    { voz: 'En el cubo de una suma, todos los signos son positivos.', lineas: ['<span class="math">(a + b)³ = a³ + 3a²b + 3ab² + b³</span>'] },
    { voz: 'En el cubo de una resta, los signos se alternan: más, menos, más, menos.', lineas: ['<span class="math">(a − b)³ = a³ − 3a²b + 3ab² − b³</span>'] },
    { voz: 'Si te equivocas, revisa que el último término lleve el signo correcto, porque un negativo al cubo sigue negativo.', lineas: ['<span class="math">(−b)³ = −b³</span>'] } ] }
];

window.CLIPS_1A['1.3'] = [
  { id: '1.3-a', titulo: 'Factorizar es deshacer un producto', escenas: [
    { voz: '¿Sabías que factorizar es multiplicar al revés?', enfasis: 'Factorizar = deshacer' },
    { voz: 'Si multiplicar es abrir paréntesis, factorizar es volver a cerrarlos.', lineas: ['<span class="math">a(x + y) = ax + ay</span>', '<span class="math">ax + ay = a(x + y)</span>'] },
    { voz: 'Lo primero siempre es buscar el factor común: el número y las letras que se repiten en todos los términos.', lineas: ['Número: el MCD', 'Letras: menor exponente'] },
    { voz: 'Mira 12 y 8: el mayor divisor común es 4. Entonces 12 x más 8 es 4 por 3 x más 2.', lineas: ['<span class="math">12x + 8 = 4(3x + 2)</span>'] },
    { voz: 'Antes de probar otro método, busca siempre el factor común.', enfasis: 'Primero, factor común' } ] },
  { id: '1.3-b', titulo: 'Ejemplo: factorizar por agrupación', escenas: [
    { voz: 'Factoricemos m n, menos 4 m, más 3 n, menos 12. No hay factor común para todos, pero sí por parejas.', enfasis: '<span class="math">mn − 4m + 3n − 12</span>' },
    { voz: 'Agrupamos en dos pares.', lineas: ['<span class="math">(mn − 4m) + (3n − 12)</span>'] },
    { voz: 'Sacamos factor común de cada par: m en el primero y 3 en el segundo.', lineas: ['<span class="math">m(n − 4) + 3(n − 4)</span>'] },
    { voz: 'Aparece el mismo paréntesis, n menos 4. Ese es el nuevo factor común.', lineas: ['<span class="math">(n − 4)(m + 3)</span>'] } ] },
  { id: '1.3-c', titulo: 'Diferencia de cuadrados en dos pasos', escenas: [
    { voz: 'Reconocer una diferencia de cuadrados te ahorra mucho trabajo.', enfasis: '<span class="math">a² − b²</span>' },
    { voz: 'Se factoriza como suma por diferencia: a más b, por a menos b.', lineas: ['<span class="math">a² − b² = (a + b)(a − b)</span>'] },
    { voz: 'Ejemplo: 9 x al cuadrado, menos 16. Saca la raíz de cada término: 3 x y 4.', lineas: ['<span class="math">√(9x²) = 3x</span>', '<span class="math">√16 = 4</span>'] },
    { voz: 'Entonces queda 3 x más 4, por 3 x menos 4.', lineas: ['<span class="math">9x² − 16 = (3x + 4)(3x − 4)</span>'] },
    { voz: 'Ojo: una suma de cuadrados, como a al cuadrado más b al cuadrado, no se factoriza así.', enfasis: 'Solo con resta' } ] },
  { id: '1.3-d', titulo: 'Trinomio cuadrado perfecto: la prueba', escenas: [
    { voz: '¿Cómo sabes si un trinomio es un cuadrado perfecto? Con una comprobación rápida.', enfasis: 'Trinomio cuadrado perfecto' },
    { voz: 'Tomamos 4 x al cuadrado, menos 20 x y, más 25 y al cuadrado. Raíz del primero: 2 x. Raíz del último: 5 y.', lineas: ['<span class="math">4x² − 20xy + 25y²</span>'] },
    { voz: 'Ahora el doble producto: 2 por 2 x por 5 y da 20 x y. Coincide con el término del medio.', lineas: ['<span class="math">2(2x)(5y) = 20xy</span>'] },
    { voz: 'Si coincide, es un cuadrado perfecto. Usas el signo del medio.', lineas: ['<span class="math">(2x − 5y)²</span>'] },
    { voz: 'Si el doble producto no coincide, no es cuadrado perfecto. Siempre verifica.', enfasis: 'Verifica el doble producto' } ] },
  { id: '1.3-e', titulo: 'Factorizar para hallar las medidas', escenas: [
    { voz: 'Un terreno rectangular tiene un área de x al cuadrado, más 5 x, más 6 metros cuadrados. ¿Cuánto miden sus lados?', enfasis: '<span class="math">A = x² + 5x + 6</span>' },
    { voz: 'Buscas dos números que multipliquen 6 y sumen 5. Son 2 y 3.', lineas: ['<span class="math">2 · 3 = 6</span>', '<span class="math">2 + 3 = 5</span>'] },
    { voz: 'Entonces el trinomio se factoriza como x más 2, por x más 3.', lineas: ['<span class="math">(x + 2)(x + 3)</span>'] },
    { voz: 'Un lado mide x más 2 y el otro x más 3. Factorizar te da las dimensiones sin tanteo.', enfasis: 'Área = largo × ancho' } ] }
];

window.CLIPS_1A['1.4'] = [
  { id: '1.4-a', titulo: 'El residuo sin dividir', escenas: [
    { voz: '¿Sabías que puedes saber el residuo de una división de polinomios sin dividir?', enfasis: 'Residuo sin dividir' },
    { voz: 'Es el teorema del residuo. Al dividir entre x menos a, el residuo es el polinomio evaluado en a.', lineas: ['Divisor: <span class="math">x − a</span>', 'Residuo: <span class="math">R = P(a)</span>'] },
    { voz: 'Ejemplo: x al cubo, más 2 x al cuadrado, menos 4 x, más 3, entre x menos 1. Evaluamos en 1.', lineas: ['<span class="math">P(1) = 1 + 2 − 4 + 3</span>'] },
    { voz: 'La suma da 2. Ese es el residuo, sin hacer ninguna división.', lineas: ['<span class="math">R = 2</span>'] },
    { voz: 'Y si el resultado es cero, x menos a es un factor exacto del polinomio.', enfasis: 'Residuo 0: es factor' } ] },
  { id: '1.4-b', titulo: 'Ejemplo: división sintética paso a paso', escenas: [
    { voz: 'Dividamos x al cubo, menos 5 x al cuadrado, más 3 x, más 14, entre x menos 3, con división sintética.', enfasis: '<span class="math">(x³ − 5x² + 3x + 14) ÷ (x − 3)</span>' },
    { voz: 'Escribe solo los coeficientes: 1, menos 5, 3 y 14. Usa a igual a 3.', lineas: ['1   −5   3   14', 'a = 3'] },
    { voz: 'Baja el 1. Multiplica por 3 y suma a menos 5: da menos 2.', lineas: ['<span class="math">1·3 = 3;  −5 + 3 = −2</span>'] },
    { voz: 'Menos 2 por 3 es menos 6, más 3 da menos 3. Menos 3 por 3 es menos 9, más 14 da 5.', lineas: ['<span class="math">−2·3 = −6;  3 − 6 = −3</span>', '<span class="math">−3·3 = −9;  14 − 9 = 5</span>'] },
    { voz: 'El cociente es x al cuadrado, menos 2 x, menos 3. El residuo es 5.', lineas: ['<span class="math">Q = x² − 2x − 3</span>', '<span class="math">R = 5</span>'] } ] },
  { id: '1.4-c', titulo: 'Errores típicos al dividir', escenas: [
    { voz: 'Tres errores que le quitan puntos a casi todos en la división de polinomios.', enfasis: 'Tres errores comunes' },
    { voz: 'Uno: no dejar un cero para el término que falta. Si no hay x al cuadrado, escribe 0 x al cuadrado.', lineas: ['<span class="math">2x³ + 0x² − 4x − 2</span>'] },
    { voz: 'Dos: al restar, olvidar cambiar el signo de todos los términos que restas.', lineas: ['Restar = cambiar todos los signos'] },
    { voz: 'Tres: en la división sintética, usar el signo equivocado. Con x menos 3, usas 3, no menos 3.', lineas: ['Divisor <span class="math">x − 3</span>  →  a = 3'] },
    { voz: 'Y recuerda: paras cuando el grado del residuo es menor que el del divisor.', enfasis: 'Revisa el grado del residuo' } ] },
  { id: '1.4-d', titulo: 'Ejemplo: dividir 3x² + 2x − 8 entre x + 2', escenas: [
    { voz: 'Veamos una división larga clásica: 3 x al cuadrado, más 2 x, menos 8, entre x más 2.', enfasis: '<span class="math">(3x² + 2x − 8) ÷ (x + 2)</span>' },
    { voz: 'Divide 3 x al cuadrado entre x: da 3 x. Multiplica 3 x por x más 2 y réstalo. Queda menos 4 x, menos 8.', lineas: ['<span class="math">3x(x + 2) = 3x² + 6x</span>', 'Resta: <span class="math">−4x − 8</span>'] },
    { voz: 'Divide menos 4 x entre x: da menos 4. Multiplica y resta, y queda cero.', lineas: ['<span class="math">−4(x + 2) = −4x − 8</span>', 'Residuo: 0'] },
    { voz: 'El cociente es 3 x menos 4 y el residuo es cero. La división es exacta.', lineas: ['<span class="math">Q = 3x − 4</span>', '<span class="math">R = 0</span>'] } ] },
  { id: '1.4-e', titulo: 'Para qué sirve en la vida real', escenas: [
    { voz: 'Un ingeniero quiere saber si cierto valor de x es solución de un polinomio. ¿Hace toda la división?', enfasis: '¿Es a una raíz?' },
    { voz: 'No. Evalúa el polinomio en ese valor con el teorema del residuo.', lineas: ['<span class="math">R = P(a)</span>'] },
    { voz: 'Si el resultado es cero, x menos a es un factor exacto y a es una solución.', lineas: ['<span class="math">P(a) = 0</span>  →  raíz'] },
    { voz: 'Luego, con la división sintética, baja el grado del polinomio y busca las demás raíces más rápido.', enfasis: 'Menos grado, menos trabajo' } ] }
];

window.CLIPS_1A['1.5'] = [
  { id: '1.5-a', titulo: 'La regla que invierte el signo', escenas: [
    { voz: '¿Sabías que una desigualdad cambia de dirección si multiplicas o divides por un número negativo?', enfasis: 'Negativo: invierte el signo' },
    { voz: 'Resolvamos menos 5 x, más 2, menor o igual que 7. Primero resta 2 a los dos lados.', lineas: ['<span class="math">−5x + 2 ≤ 7</span>', '<span class="math">−5x ≤ 5</span>'] },
    { voz: 'Ahora divide entre menos 5. Como es negativo, el menor o igual se vuelve mayor o igual.', lineas: ['<span class="math">x ≥ −1</span>'] },
    { voz: 'En intervalo, la respuesta es de menos 1, cerrado, hasta infinito.', lineas: ['<span class="math">[−1, +∞)</span>'] },
    { voz: 'Si divides entre un positivo, el signo se queda igual. Solo el negativo lo invierte.', enfasis: 'Solo el negativo invierte' } ] },
  { id: '1.5-b', titulo: 'Ejemplo: 4x + 3 > 11', escenas: [
    { voz: 'Resolvamos 4 x más 3, mayor que 11. Se hace igual que una ecuación.', enfasis: '<span class="math">4x + 3 > 11</span>' },
    { voz: 'Resta 3 a ambos lados: 4 x es mayor que 8.', lineas: ['<span class="math">4x > 8</span>'] },
    { voz: 'Divide entre 4. Es positivo, así que el signo no cambia: x es mayor que 2.', lineas: ['<span class="math">x > 2</span>'] },
    { voz: 'Se escribe como intervalo abierto, de 2 a infinito. El 2 no entra.', lineas: ['<span class="math">(2, +∞)</span>'] } ] },
  { id: '1.5-c', titulo: 'Tabla de signos paso a paso', escenas: [
    { voz: 'Para resolver una desigualdad racional usamos una tabla de signos. Tomemos x más 2, entre x menos 3, mayor que cero.', enfasis: '<span class="math">(x + 2)/(x − 3) > 0</span>' },
    { voz: 'Primero, los puntos críticos: donde el numerador o el denominador valen cero. Salen menos 2 y 3.', lineas: ['<span class="math">x + 2 = 0 → x = −2</span>', '<span class="math">x − 3 = 0 → x = 3</span>'] },
    { voz: 'Eso parte la recta en tres intervalos. Evalúas el signo del cociente en cada uno.', lineas: ['(−∞, −2): +', '(−2, 3): −', '(3, +∞): +'] },
    { voz: 'Queremos los positivos. La respuesta es la unión de los dos intervalos de los extremos.', lineas: ['<span class="math">(−∞, −2) U (3, +∞)</span>'] } ] },
  { id: '1.5-d', titulo: 'Cerrado o abierto: la regla del denominador', escenas: [
    { voz: 'En una desigualdad racional, ¿cuándo se incluye un punto crítico? Depende de dónde venga.', enfasis: '¿Corchete o paréntesis?' },
    { voz: 'Tomemos x menos 4, entre x más 1, menor o igual que cero. Los puntos críticos son 4 y menos 1.', lineas: ['<span class="math">(x − 4)/(x + 1) ≤ 0</span>'] },
    { voz: 'El 4 viene del numerador. Ahí la fracción vale cero, y como hay igual, sí se incluye.', lineas: ['x = 4: corchete'] },
    { voz: 'El menos 1 viene del denominador. Ahí no se puede dividir, así que nunca se incluye.', lineas: ['x = −1: paréntesis'] },
    { voz: 'El resultado es el intervalo de menos 1, abierto, hasta 4, cerrado.', lineas: ['<span class="math">(−1, 4]</span>'] } ] },
  { id: '1.5-e', titulo: 'El presupuesto de una fábrica', escenas: [
    { voz: 'Una fábrica gasta 50 dólares por unidad, más 2000 fijos. No quiere pasar de 7000. ¿Cuántas unidades puede producir?', enfasis: '<span class="math">50x + 2000 ≤ 7000</span>' },
    { voz: 'Resta 2000 a ambos lados: 50 x es menor o igual que 5000.', lineas: ['<span class="math">50x ≤ 5000</span>'] },
    { voz: 'Divide entre 50, que es positivo. x es menor o igual que 100.', lineas: ['<span class="math">x ≤ 100</span>'] },
    { voz: 'Puede fabricar como máximo 100 unidades. Las desigualdades sirven para fijar límites.', enfasis: 'Máximo: 100 unidades' } ] }
];

window.CLIPS_1A['1.6'] = [
  { id: '1.6-a', titulo: 'Pendiente y ordenada: m y b', escenas: [
    { voz: '¿Sabías que toda recta tiene dos números clave que la describen completa?', enfasis: '<span class="math">f(x) = mx + b</span>' },
    { voz: 'La m es la pendiente. Dice cuánto sube o baja la recta cuando x avanza una unidad.', lineas: ['m mayor que 0: sube', 'm menor que 0: baja'] },
    { voz: 'La b es la ordenada al origen. Es donde la recta corta el eje Y.', lineas: ['Corte en Y: <span class="math">(0, b)</span>'] },
    { voz: 'En 2 x menos 1, la pendiente es 2 y el corte con Y está en menos 1.', lineas: ['<span class="math">f(x) = 2x − 1</span>', 'm = 2,  b = −1'] },
    { voz: 'No los confundas: m va con la x, y b es el número suelto.', enfasis: 'm con x, b suelto' } ] },
  { id: '1.6-b', titulo: 'Ejemplo: f(x) = 2x − 1', escenas: [
    { voz: 'Analicemos la función 2 x menos 1: dominio, rango y cortes.', enfasis: '<span class="math">f(x) = 2x − 1</span>' },
    { voz: 'Es una recta, sin raíces ni divisiones. Dominio: todos los reales. Y como m no es cero, el rango también.', lineas: ['Dom(f) = R', 'Ran(f) = R'] },
    { voz: 'Corte con Y: sustituye x por 0 y da menos 1.', lineas: ['<span class="math">f(0) = −1  →  (0, −1)</span>'] },
    { voz: 'Corte con X: iguala a cero. 2 x menos 1 es cero cuando x vale un medio.', lineas: ['<span class="math">2x − 1 = 0  →  x = 1/2</span>', 'Punto <span class="math">(1/2, 0)</span>'] } ] },
  { id: '1.6-c', titulo: 'La función constante', escenas: [
    { voz: 'Qué pasa si la pendiente es cero? Obtienes una función constante.', enfasis: '<span class="math">h(x) = 5</span>' },
    { voz: 'Es una recta horizontal. Pase lo que pase con x, la salida es siempre 5.', lineas: ['Recta horizontal', 'Altura: 5'] },
    { voz: 'El dominio sigue siendo todos los reales, pero el rango es un solo valor: el 5.', lineas: ['Dom(h) = R', 'Ran(h) = {5}'] },
    { voz: 'Error común: decir que el rango es R. En la constante, el rango es solo el número c.', enfasis: 'Rango: solo {c}' } ] },
  { id: '1.6-d', titulo: 'Tarifa con costo fijo y por hora', escenas: [
    { voz: 'Una renta de bicicletas cobra 3 dólares de inscripción y 1.5 dólares por hora. ¿Cuánto pagas por 4 horas?', enfasis: '<span class="math">f(x) = 1.5x + 3</span>' },
    { voz: 'Aquí b es el costo fijo, 3 dólares. Y m es lo que cobran por cada hora, 1.5.', lineas: ['b = 3  (fijo)', 'm = 1.5  (por hora)'] },
    { voz: 'Sustituye x por 4: 1.5 por 4 es 6, y más 3 da 9.', lineas: ['<span class="math">f(4) = 1.5(4) + 3 = 9</span>'] },
    { voz: 'Pagas 9 dólares. Para comparar planes, basta mirar m y b.', enfasis: 'Total: 9 dólares' } ] }
];

window.CLIPS_1A['1.7'] = [
  { id: '1.7-a', titulo: 'El vértice de la parábola', escenas: [
    { voz: '¿Sabías que el punto más alto o más bajo de una parábola se calcula con una fórmula sencilla?', enfasis: 'El vértice' },
    { voz: 'Para f de x igual a a x al cuadrado, más b x, más c, la coordenada h es menos b entre 2 a.', lineas: ['<span class="math">h = −b/(2a)</span>'] },
    { voz: 'Luego, la coordenada k es el valor de la función en h.', lineas: ['<span class="math">k = f(h)</span>'] },
    { voz: 'El vértice es el punto h, k. Y la recta vertical x igual a h es el eje de simetría.', lineas: ['Vértice: <span class="math">V(h, k)</span>', 'Eje: <span class="math">x = h</span>'] },
    { voz: 'Cuidado con el signo de b, sobre todo cuando es negativo.', enfasis: 'Ojo con el signo de b' } ] },
  { id: '1.7-b', titulo: 'Ejemplo: f(x) = x² − 4x + 3', escenas: [
    { voz: 'Analicemos x al cuadrado, menos 4 x, más 3.', enfasis: '<span class="math">f(x) = x² − 4x + 3</span>' },
    { voz: 'Aquí a es 1, b es menos 4 y c es 3. Como a es positivo, abre hacia arriba.', lineas: ['a = 1,  b = −4,  c = 3'] },
    { voz: 'La coordenada h es 4 entre 2, o sea 2. Y f de 2 es 4 menos 8 más 3, que da menos 1.', lineas: ['<span class="math">h = 4/2 = 2</span>', '<span class="math">k = f(2) = −1</span>'] },
    { voz: 'El vértice es 2, menos 1. El rango empieza en menos 1 y sigue hasta infinito.', lineas: ['<span class="math">V(2, −1)</span>', '<span class="math">Ran(f) = [−1, +∞)</span>'] },
    { voz: 'Además, los cortes con X son 1 y 3, y el corte con Y es 3.', lineas: ['<span class="math">(x − 1)(x − 3) = 0</span>', 'Corte Y: (0, 3)'] } ] },
  { id: '1.7-c', titulo: 'El signo de a decide el rango', escenas: [
    { voz: 'El rango de una parábola depende de un solo dato: el signo de a.', enfasis: '¿Abre arriba o abajo?' },
    { voz: 'Si a es positivo, abre hacia arriba. El vértice es el mínimo, y el rango va de k a infinito.', lineas: ['a mayor que 0', '<span class="math">Ran(f) = [k, +∞)</span>'] },
    { voz: 'Si a es negativo, abre hacia abajo. El vértice es el máximo.', lineas: ['a menor que 0', '<span class="math">Ran(f) = (−∞, k]</span>'] },
    { voz: 'Ejemplo: menos x al cuadrado, más 2 x, más 4, tiene vértice 1, 5. El rango llega hasta 5.', lineas: ['<span class="math">V(1, 5)</span>', '<span class="math">Ran(p) = (−∞, 5]</span>'] },
    { voz: 'Error típico: usar siempre k hasta infinito sin mirar el signo de a.', enfasis: 'Mira el signo de a' } ] },
  { id: '1.7-d', titulo: 'Un cuadrado perfecto toca el eje', escenas: [
    { voz: '¿Qué pasa si la parábola es x al cuadrado, menos 6 x, más 9?', enfasis: '<span class="math">f(x) = x² − 6x + 9</span>' },
    { voz: 'Es un trinomio cuadrado perfecto. Se factoriza como x menos 3, al cuadrado.', lineas: ['<span class="math">f(x) = (x − 3)²</span>'] },
    { voz: 'La coordenada h es 6 entre 2, o sea 3. Y f de 3 es cero.', lineas: ['<span class="math">h = 3,  k = 0</span>'] },
    { voz: 'El vértice está justo sobre el eje X. La parábola solo lo toca en ese punto.', lineas: ['<span class="math">V(3, 0)</span>', '<span class="math">Ran(f) = [0, +∞)</span>'] } ] },
  { id: '1.7-e', titulo: 'Máxima ganancia con el vértice', escenas: [
    { voz: 'Muchas ganancias, áreas y alturas se modelan con una parábola. ¿Cómo hallas el máximo sin probar números al azar?', enfasis: 'Máximo en el vértice' },
    { voz: 'Si la parábola abre hacia abajo, el punto más alto es el vértice.', lineas: ['a menor que 0', 'Máximo en <span class="math">V(h, k)</span>'] },
    { voz: 'La h te dice el valor de x que lo logra, por ejemplo, las unidades a vender.', lineas: ['<span class="math">h = −b/(2a)</span>'] },
    { voz: 'Y la k te da el valor máximo, como la ganancia máxima. Un solo cálculo resuelve todo.', enfasis: 'x en h, valor máximo k' } ] }
];
