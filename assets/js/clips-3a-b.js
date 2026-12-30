/* clips-3a-b.js — clips de 3.er año, temas 1.10 a 1.18 (clave = id del tema). */
window.CLIPS_3A = window.CLIPS_3A || {};

window.CLIPS_3A['1.10'] = [
  { id: '1.10-a', titulo: 'La derivada es una pendiente', escenas: [
    { voz: '¿Sabías que la derivada mide qué tan inclinada está una curva en un solo punto?', enfasis: 'Pendiente en un punto' },
    { voz: 'Una recta tiene una pendiente. Una curva cambia de inclinación en cada punto, y la derivada te la da.', lineas: ['Recta: una pendiente', 'Curva: una por punto'] },
    { voz: 'Se calcula con un límite: la pendiente de una secante, cuando el segundo punto se acerca al primero.', lineas: ['<span class="math">f′(a) = lím<sub>h→0</sub> (f(a + h) − f(a))/h</span>'] },
    { voz: 'Ese número es la pendiente de la recta tangente. Esa es la idea completa.', enfasis: 'Derivada: pendiente de la tangente' } ] },
  { id: '1.10-b', titulo: 'Ejemplo: derivar 3x − 5 con la definición', escenas: [
    { voz: 'Usemos la definición para derivar tres x menos 5.', enfasis: '<span class="math">f(x) = 3x − 5</span>' },
    { voz: 'Primero calculamos f de x más h. Es 3 por x más h, menos 5, que da 3x más 3h menos 5.', lineas: ['<span class="math">f(x + h) = 3x + 3h − 5</span>'] },
    { voz: 'Restamos f de x. Todo se cancela y queda solo 3h.', lineas: ['<span class="math">f(x + h) − f(x) = 3h</span>'] },
    { voz: 'Dividimos entre h y queda 3. El límite de 3 es 3.', lineas: ['<span class="math">3h/h = 3</span>', '<span class="math">f′(x) = 3</span>'] },
    { voz: 'La pendiente de una recta es constante. Tiene todo el sentido.', enfasis: 'Recta: pendiente constante' } ] },
  { id: '1.10-c', titulo: 'Ejemplo: f′(3) para x²', escenas: [
    { voz: '¿Qué pendiente tiene la parábola x al cuadrado en el punto donde x vale 3?', enfasis: '<span class="math">f(x) = x²</span>, x = 3' },
    { voz: 'Calculamos f de 3 más h. Es 3 más h, al cuadrado, que da 9 más 6h más h al cuadrado.', lineas: ['<span class="math">(3 + h)² = 9 + 6h + h²</span>'] },
    { voz: 'Le restamos f de 3, que es 9. Queda 6h más h al cuadrado.', lineas: ['<span class="math">f(3 + h) − f(3) = 6h + h²</span>'] },
    { voz: 'Dividimos entre h y queda 6 más h. Cuando h tiende a cero, el resultado es 6.', lineas: ['<span class="math">(6h + h²)/h = 6 + h</span>', '<span class="math">f′(3) = 6</span>'] },
    { voz: 'La tangente en el punto 3 coma 9 tiene pendiente 6.', enfasis: 'Pendiente 6 en (3, 9)' } ] },
  { id: '1.10-d', titulo: 'Error: sustituir h por cero de una vez', escenas: [
    { voz: 'Error clásico: poner h igual a cero de inmediato y decir que no existe.', enfasis: 'No sustituyas h = 0 al inicio' },
    { voz: 'Si lo haces, te sale cero entre cero. Pero eso es una indeterminación, no el final.', lineas: ['<span class="math">0/0</span> → indeterminación'] },
    { voz: 'Primero desarrolla y simplifica el cociente. Así se va el factor h.', lineas: ['<span class="math">(6h + h²)/h = 6 + h</span>'] },
    { voz: 'Y recién entonces evalúas el límite. Simplifica primero, evalúa después.', enfasis: 'Simplifica, luego evalúa' } ] },
  { id: '1.10-e', titulo: 'Costo marginal con derivadas', escenas: [
    { voz: '¿Cómo sabe una fábrica cuánto le cuesta producir una unidad más?', enfasis: 'Costo marginal' },
    { voz: 'Si el costo es 0.02 q al cuadrado, más 5 q, más 300, la derivada en q igual a 100 da la respuesta.', lineas: ['<span class="math">C(q) = 0.02q² + 5q + 300</span>'] },
    { voz: 'Con la definición, el cociente sale 9 más 0.02 h. Cuando h tiende a cero, queda 9.', lineas: ['<span class="math">9 + 0.02h → 9</span>', '<span class="math">C′(100) = 9</span>'] },
    { voz: 'Son 9 dólares por cada unidad adicional. Así se decide cuánto producir.', enfasis: '$9 por unidad extra' } ] }
];

window.CLIPS_3A['1.11'] = [
  { id: '1.11-a', titulo: 'La regla de la potencia', escenas: [
    { voz: '¿Sabías que derivar un polinomio se hace en una sola línea?', enfasis: 'Derivar sin límites' },
    { voz: 'La regla de la potencia: bajas el exponente multiplicando y le restas uno al exponente.', lineas: ['<span class="math">(xⁿ)′ = n·x<sup>n−1</sup></span>'] },
    { voz: 'Por ejemplo, la derivada de x al cubo es 3 por x al cuadrado.', lineas: ['<span class="math">(x³)′ = 3x²</span>'] },
    { voz: 'Y la derivada de una constante es cero. Con esto ya derivas cualquier polinomio.', lineas: ['<span class="math">(c)′ = 0</span>'] } ] },
  { id: '1.11-b', titulo: 'Ejemplo: polinomio término a término', escenas: [
    { voz: 'Derivemos 4x al cubo, menos 2x al cuadrado, más 7x, menos 9.', enfasis: '<span class="math">4x³ − 2x² + 7x − 9</span>' },
    { voz: 'El primer término: 4 por 3 es 12, y el exponente baja a 2.', lineas: ['<span class="math">(4x³)′ = 12x²</span>'] },
    { voz: 'El segundo: menos 2 por 2 es menos 4, y queda x.', lineas: ['<span class="math">(−2x²)′ = −4x</span>'] },
    { voz: 'La derivada de 7x es 7, y la de menos 9 es cero.', lineas: ['<span class="math">(7x)′ = 7</span>', '<span class="math">(−9)′ = 0</span>'] },
    { voz: 'Juntamos todo y listo.', lineas: ['<span class="math">f′(x) = 12x² − 4x + 7</span>'] } ] },
  { id: '1.11-c', titulo: 'Raíces y fracciones: conviértelas en potencias', escenas: [
    { voz: 'Truco: antes de derivar una raíz o una fracción, escríbelas como potencias.', enfasis: 'Todo como potencia' },
    { voz: 'Tres por raíz de x es 3 por x a la un medio. Dos entre x al cuadrado es 2 por x a la menos 2.', lineas: ['<span class="math">3√x = 3x<sup>1/2</sup></span>', '<span class="math">2/x² = 2x<sup>−2</sup></span>'] },
    { voz: 'Ahora aplicas la regla de la potencia a cada una.', lineas: ['<span class="math">(3x<sup>1/2</sup>)′ = 3/(2√x)</span>', '<span class="math">(2x<sup>−2</sup>)′ = −4/x³</span>'] },
    { voz: 'Sumas y terminas. Sin reglas nuevas, solo reescribir.', lineas: ['<span class="math">f′(x) = 3/(2√x) − 4/x³</span>'] } ] },
  { id: '1.11-d', titulo: 'Regla del producto con comprobación', escenas: [
    { voz: 'La derivada de un producto no es el producto de las derivadas.', enfasis: '(f·g)′ ≠ f′·g′' },
    { voz: 'La regla correcta: derivada del primero por el segundo, más el primero por la derivada del segundo.', lineas: ['<span class="math">(f·g)′ = f′g + f g′</span>'] },
    { voz: 'Con x al cuadrado más 1, por x al cubo menos 2x, queda 2x por el segundo, más el primero por 3x al cuadrado menos 2.', lineas: ['<span class="math">2x(x³ − 2x) + (x² + 1)(3x² − 2)</span>'] },
    { voz: 'Al desarrollar sale 5x a la cuarta, menos 3x al cuadrado, menos 2. Si primero multiplicas, da lo mismo.', lineas: ['<span class="math">f′ = 5x⁴ − 3x² − 2</span>'] } ] },
  { id: '1.11-e', titulo: 'Costo promedio que baja', escenas: [
    { voz: '¿Por qué producir más sale más barato por unidad?', enfasis: 'Costo promedio' },
    { voz: 'Si el costo promedio es 500 entre q, más 2, más 0.01 q, escribimos 500 entre q como 500 q a la menos 1.', lineas: ['<span class="math">A(q) = 500q<sup>−1</sup> + 2 + 0.01q</span>'] },
    { voz: 'Derivamos y queda menos 500 entre q al cuadrado, más 0.01. En q igual a 100, da menos 0.04.', lineas: ['<span class="math">A′(100) = −0.05 + 0.01 = −0.04</span>'] },
    { voz: 'El costo promedio baja 4 centavos por cada millar extra. Los costos fijos se reparten mejor.', enfasis: 'Baja 4 centavos por millar' } ] }
];

window.CLIPS_3A['1.12'] = [
  { id: '1.12-a', titulo: 'La regla de la cadena en una frase', escenas: [
    { voz: '¿Cómo derivas una función dentro de otra función?', enfasis: 'Funciones compuestas' },
    { voz: 'Con la regla de la cadena: derivas la de afuera, dejando la de adentro igual.', lineas: ['Derivada de afuera', 'Adentro queda igual'] },
    { voz: 'Y luego multiplicas por la derivada de la de adentro.', lineas: ['<span class="math">(f(g(x)))′ = f′(g(x))·g′(x)</span>'] },
    { voz: 'Afuera, adentro, y multiplicas. Ese es el ritmo.', enfasis: 'Afuera · adentro · multiplica' } ] },
  { id: '1.12-b', titulo: 'Ejemplo: (3x + 1) a la quinta', escenas: [
    { voz: 'Derivemos 3x más 1, elevado a la quinta.', enfasis: '<span class="math">f(x) = (3x + 1)⁵</span>' },
    { voz: 'La de adentro es 3x más 1, y su derivada es 3. La de afuera es algo a la quinta.', lineas: ['<span class="math">u = 3x + 1</span>', '<span class="math">u′ = 3</span>'] },
    { voz: 'Derivamos afuera: 5 por u a la cuarta. Y multiplicamos por 3.', lineas: ['<span class="math">5(3x + 1)⁴·3</span>'] },
    { voz: 'Multiplicando 5 por 3, el resultado final es 15 por 3x más 1, a la cuarta.', lineas: ['<span class="math">f′(x) = 15(3x + 1)⁴</span>'] } ] },
  { id: '1.12-c', titulo: 'Ejemplo: derivada de una raíz', escenas: [
    { voz: 'Derivemos la raíz cuadrada de x al cuadrado más 1.', enfasis: '<span class="math">f(x) = √(x² + 1)</span>' },
    { voz: 'La fórmula: la derivada de la raíz de u es u prima entre dos veces la raíz de u.', lineas: ['<span class="math">(√u)′ = u′/(2√u)</span>'] },
    { voz: 'Aquí u prima es 2x. Entonces queda 2x entre dos veces la raíz de x al cuadrado más 1.', lineas: ['<span class="math">2x/(2√(x² + 1))</span>'] },
    { voz: 'El 2 se cancela y el resultado es x entre la raíz de x al cuadrado más 1.', lineas: ['<span class="math">f′(x) = x/√(x² + 1)</span>'] } ] },
  { id: '1.12-d', titulo: 'Error: olvidar la derivada de adentro', escenas: [
    { voz: 'El error número uno con la cadena: olvidar el factor de adentro.', enfasis: 'Falta el factor interno' },
    { voz: 'Si derivas 3x más 1, a la quinta, como 5 por 3x más 1 a la cuarta, te falta multiplicar por 3.', lineas: ['Mal: <span class="math">5(3x + 1)⁴</span>', 'Bien: <span class="math">5(3x + 1)⁴·3</span>'] },
    { voz: 'Otro error: derivar también lo de adentro dentro de la potencia. Lo de adentro se queda igual.', lineas: ['Mal: <span class="math">3(2x)²</span>', 'Bien: <span class="math">3(x² + 1)²·2x</span>'] },
    { voz: 'Antes de cerrar, pregúntate: ¿multipliqué por la derivada de adentro?', enfasis: '¿Multipliqué por u′?' } ] },
  { id: '1.12-e', titulo: 'Rapidez del costo en el tiempo', escenas: [
    { voz: 'Una fábrica produce q igual a 3t al cuadrado cientos de unidades. ¿A qué rapidez crece su costo?', enfasis: 'Costo que depende del tiempo' },
    { voz: 'El costo es 0.5 q al cuadrado, más 10 q. Su derivada respecto a q es q más 10. Y q cambia con el tiempo a 6t.', lineas: ['<span class="math">dC/dq = q + 10</span>', '<span class="math">dq/dt = 6t</span>'] },
    { voz: 'La cadena las multiplica. En t igual a 2, q vale 12.', lineas: ['<span class="math">dC/dt = (q + 10)·6t</span>', '<span class="math">q = 12</span>'] },
    { voz: 'Queda 22 por 12, que da 264. El costo crece 264 dólares por hora.', lineas: ['<span class="math">dC/dt = 22·12 = 264</span>'] } ] }
];

window.CLIPS_3A['1.13'] = [
  { id: '1.13-a', titulo: 'Seno, coseno y el signo menos', escenas: [
    { voz: '¿Sabías que derivar seno y coseno es cuestión de un solo signo?', enfasis: 'Seno y coseno' },
    { voz: 'La derivada del seno es el coseno.', lineas: ['<span class="math">(sen u)′ = cos u·u′</span>'] },
    { voz: 'La derivada del coseno es menos seno. Ese signo menos es lo que más se olvida.', lineas: ['<span class="math">(cos u)′ = −sen u·u′</span>'] },
    { voz: 'Y siempre multiplicas por la derivada de lo de adentro.', enfasis: 'No olvides u′' } ] },
  { id: '1.13-b', titulo: 'Ejemplo: sen 3x más cos x²', escenas: [
    { voz: 'Derivemos seno de 3x, más coseno de x al cuadrado.', enfasis: '<span class="math">sen(3x) + cos(x²)</span>' },
    { voz: 'El seno de 3x da coseno de 3x, por la derivada de adentro, que es 3.', lineas: ['<span class="math">(sen 3x)′ = 3cos 3x</span>'] },
    { voz: 'El coseno de x al cuadrado da menos seno de x al cuadrado, por 2x.', lineas: ['<span class="math">(cos x²)′ = −2x sen x²</span>'] },
    { voz: 'Se suman los dos resultados.', lineas: ['<span class="math">f′(x) = 3cos 3x − 2x sen x²</span>'] } ] },
  { id: '1.13-c', titulo: 'Exponencial y logaritmo: las dos reglas', escenas: [
    { voz: 'La exponencial e a la u casi no cambia al derivarla. Se queda igual, por u prima.', lineas: ['<span class="math">(e<sup>u</sup>)′ = e<sup>u</sup>·u′</span>'] },
    { voz: 'Si la base no es e, aparece el logaritmo natural de la base.', lineas: ['<span class="math">(a<sup>u</sup>)′ = a<sup>u</sup> ln a·u′</span>'] },
    { voz: 'Y el logaritmo natural de u se deriva como u prima entre u.', lineas: ['<span class="math">(ln u)′ = u′/u</span>'] },
    { voz: 'Con estas tres reglas cubres casi todo lo exponencial.', enfasis: 'Tres reglas, casi todo' } ] },
  { id: '1.13-d', titulo: 'Ejemplo: x² por e a la 3x', escenas: [
    { voz: 'Derivemos x al cuadrado, por e a la 3x. Es un producto.', enfasis: '<span class="math">y = x²e<sup>3x</sup></span>' },
    { voz: 'Derivada del primero: 2x. Derivada del segundo, por cadena: 3 por e a la 3x.', lineas: ['<span class="math">u′ = 2x</span>', '<span class="math">v′ = 3e<sup>3x</sup></span>'] },
    { voz: 'Aplicamos u prima v, más u v prima.', lineas: ['<span class="math">y′ = 2x e<sup>3x</sup> + 3x² e<sup>3x</sup></span>'] },
    { voz: 'Sacando factor común x por e a la 3x, queda 2 más 3x.', lineas: ['<span class="math">y′ = x e<sup>3x</sup>(2 + 3x)</span>'] } ] },
  { id: '1.13-e', titulo: 'Cuánto se enfría el café', escenas: [
    { voz: '¿A qué rapidez se enfría una taza de café?', enfasis: 'Ley de enfriamiento' },
    { voz: 'La temperatura es 25 más 75 por e a la menos 0.05 t. Derivamos con la regla exponencial.', lineas: ['<span class="math">T(t) = 25 + 75e<sup>−0.05t</sup></span>', '<span class="math">T′(t) = −3.75e<sup>−0.05t</sup></span>'] },
    { voz: 'Al inicio baja 3.75 grados por minuto. A los 10 minutos baja unos 2.27 grados por minuto.', lineas: ['<span class="math">T′(0) = −3.75</span>', '<span class="math">T′(10) ≈ −2.27</span>'] },
    { voz: 'El signo negativo dice que baja. Y cada vez más despacio.', enfasis: 'Cada vez más lento' } ] }
];

window.CLIPS_3A['1.14'] = [
  { id: '1.14-a', titulo: 'Derivar sin despejar y', escenas: [
    { voz: '¿Y si no puedes despejar y en la ecuación? Aun así puedes derivar.', enfasis: 'Derivación implícita' },
    { voz: 'Derivas ambos lados respecto a x. Cada vez que derives una y, multiplicas por y prima.', lineas: ['<span class="math">(yⁿ)′ = n·y<sup>n−1</sup>·y′</span>'] },
    { voz: 'Al final agrupas los términos con y prima y la despejas.', lineas: ['<span class="math">y′ = (términos sin y′)/(coeficiente de y′)</span>'] },
    { voz: 'Así funciona con curvas como la circunferencia, que no son una sola función.', enfasis: 'y′ aparece al derivar y' } ] },
  { id: '1.14-b', titulo: 'Ejemplo: pendiente de una circunferencia', escenas: [
    { voz: 'Hallemos la pendiente de x al cuadrado más y al cuadrado igual a 25, en el punto 3 coma 4.', enfasis: '<span class="math">x² + y² = 25</span>' },
    { voz: 'Derivamos ambos lados. Queda 2x, más 2y por y prima, igual a cero.', lineas: ['<span class="math">2x + 2y·y′ = 0</span>'] },
    { voz: 'Despejamos y prima: menos x entre y.', lineas: ['<span class="math">y′ = −x/y</span>'] },
    { voz: 'En el punto 3 coma 4 la pendiente es menos tres cuartos.', lineas: ['<span class="math">y′(3, 4) = −3/4</span>'] } ] },
  { id: '1.14-c', titulo: 'Ejemplo: el folium de Descartes', escenas: [
    { voz: 'Ahora x al cubo, más y al cubo, igual a 6xy, en el punto 3 coma 3.', enfasis: '<span class="math">x³ + y³ = 6xy</span>' },
    { voz: 'Primero verificamos: 27 más 27 es 54, y 6 por 9 también es 54. El punto está en la curva.', lineas: ['<span class="math">27 + 27 = 54 = 6·9</span>'] },
    { voz: 'Derivamos. A la derecha usamos producto: 6y, más 6x por y prima.', lineas: ['<span class="math">3x² + 3y²y′ = 6y + 6xy′</span>'] },
    { voz: 'Agrupamos y prima y despejamos. En 3 coma 3, el numerador es menos 3 y el denominador es 3.', lineas: ['<span class="math">y′ = (2y − x²)/(y² − 2x)</span>', '<span class="math">y′(3, 3) = −1</span>'] } ] },
  { id: '1.14-d', titulo: 'Errores típicos en implícita', escenas: [
    { voz: 'Tres errores que se repiten en derivación implícita.', enfasis: 'Evítalos' },
    { voz: 'Primero: derivar y al cuadrado como 2y. Falta multiplicar por y prima.', lineas: ['Mal: <span class="math">2y</span>', 'Bien: <span class="math">2y·y′</span>'] },
    { voz: 'Segundo: x por y es un producto. Su derivada es y, más x por y prima.', lineas: ['<span class="math">(xy)′ = y + x·y′</span>'] },
    { voz: 'Y tercero: antes de evaluar, comprueba que el punto cumple la ecuación.', enfasis: '¿El punto está en la curva?' } ] },
  { id: '1.14-e', titulo: 'Segunda derivada: la aceleración', escenas: [
    { voz: '¿Qué es la segunda derivada? Es derivar la derivada otra vez.', lineas: ['<span class="math">f″(x) = (f′)′</span>'] },
    { voz: 'Si s de t es la posición, la primera derivada es la velocidad.', lineas: ['<span class="math">v(t) = s′(t)</span>'] },
    { voz: 'Y la segunda derivada es la aceleración.', lineas: ['<span class="math">a(t) = s″(t)</span>'] },
    { voz: 'También dice cómo se curva la gráfica. Segunda derivada negativa significa cóncava hacia abajo.', enfasis: 'f″ negativa: cóncava abajo' } ] }
];

window.CLIPS_3A['1.15'] = [
  { id: '1.15-a', titulo: 'Tangente y normal', escenas: [
    { voz: '¿Sabías que la recta normal es perpendicular a la tangente?', enfasis: 'Tangente y normal' },
    { voz: 'La tangente usa la derivada como pendiente.', lineas: ['<span class="math">y − f(a) = f′(a)(x − a)</span>'] },
    { voz: 'La normal usa la pendiente opuesta e invertida: menos uno entre la pendiente.', lineas: ['<span class="math">m<sub>n</sub> = −1/m<sub>t</sub></span>'] },
    { voz: 'Ojo: no basta cambiar el signo. Hay que invertir también.', enfasis: 'Opuesta e inversa' } ] },
  { id: '1.15-b', titulo: 'Ejemplo: tangente a una parábola', escenas: [
    { voz: 'Hallemos la tangente a x al cuadrado, menos 3x, más 1, en x igual a 2.', enfasis: '<span class="math">y = x² − 3x + 1</span>' },
    { voz: 'Primero el punto: f de 2 es 4 menos 6 más 1, que da menos 1.', lineas: ['Punto: <span class="math">(2, −1)</span>'] },
    { voz: 'La derivada es 2x menos 3. En x igual a 2, vale 1.', lineas: ['<span class="math">f′(x) = 2x − 3</span>', '<span class="math">f′(2) = 1</span>'] },
    { voz: 'Con punto y pendiente, la recta es y igual a x menos 3.', lineas: ['<span class="math">y + 1 = 1(x − 2)</span>', '<span class="math">y = x − 3</span>'] } ] },
  { id: '1.15-c', titulo: 'Ejemplo: normal a raíz de x', escenas: [
    { voz: 'Hallemos la recta normal a raíz de x en el punto 4 coma 2.', enfasis: '<span class="math">y = √x</span>, punto (4, 2)' },
    { voz: 'La derivada es 1 entre dos raíz de x. En x igual a 4, vale un cuarto.', lineas: ['<span class="math">f′(4) = 1/4</span>'] },
    { voz: 'La pendiente de la normal es menos 1 entre un cuarto, o sea menos 4.', lineas: ['<span class="math">m<sub>n</sub> = −4</span>'] },
    { voz: 'Entonces y menos 2 es menos 4 por x menos 4. Queda y igual a menos 4x más 18.', lineas: ['<span class="math">y = −4x + 18</span>'] } ] },
  { id: '1.15-d', titulo: 'Razones relacionadas: el orden importa', escenas: [
    { voz: 'En razones relacionadas, el error más común es sustituir demasiado pronto.', enfasis: 'Primero deriva' },
    { voz: 'Primero escribes la ecuación que une las variables, por ejemplo el área de un círculo.', lineas: ['<span class="math">A = πr²</span>'] },
    { voz: 'Luego derivas respecto al tiempo, con la cadena.', lineas: ['<span class="math">dA/dt = 2πr·dr/dt</span>'] },
    { voz: 'Solo al final sustituyes los números del instante pedido.', enfasis: 'Deriva, luego sustituye' } ] },
  { id: '1.15-e', titulo: 'Mancha de combustible que crece', escenas: [
    { voz: 'Una mancha circular de combustible crece en un lago. Su radio aumenta 2 metros por minuto.', enfasis: 'Derrame en el lago' },
    { voz: 'Con el radio en 15 metros, ¿qué tan rápido crece el área? Derivamos el área del círculo.', lineas: ['<span class="math">dA/dt = 2πr·dr/dt</span>'] },
    { voz: 'Sustituimos: 2 por pi por 15 por 2, que da 60 pi, unos 188.5.', lineas: ['<span class="math">dA/dt = 2π(15)(2) = 60π ≈ 188.5</span>'] },
    { voz: 'El área crece 188.5 metros cuadrados por minuto, aunque el radio crezca parejo.', enfasis: '188.5 m² por minuto' } ] }
];

window.CLIPS_3A['1.16'] = [
  { id: '1.16-a', titulo: 'Puntos críticos y primera derivada', escenas: [
    { voz: '¿Cómo encuentras el punto más alto de una curva sin graficarla?', enfasis: 'Máximos y mínimos' },
    { voz: 'Derivas e igualas a cero. Esos valores de x son los puntos críticos.', lineas: ['<span class="math">f′(c) = 0</span>'] },
    { voz: 'Luego miras el signo de la derivada. Si pasa de más a menos, es un máximo.', lineas: ['<span class="math">+ → −</span>: máximo'] },
    { voz: 'Si pasa de menos a más, es un mínimo.', lineas: ['<span class="math">− → +</span>: mínimo'] } ] },
  { id: '1.16-b', titulo: 'Ejemplo: clasificar puntos críticos', escenas: [
    { voz: 'Clasifiquemos los puntos críticos de x al cubo, menos 3x al cuadrado, menos 9x, más 5.', enfasis: '<span class="math">x³ − 3x² − 9x + 5</span>' },
    { voz: 'La derivada factoriza como 3 por x menos 3 por x más 1. Los puntos críticos son menos 1 y 3.', lineas: ['<span class="math">f′ = 3(x − 3)(x + 1)</span>'] },
    { voz: 'En menos 1 la derivada pasa de positiva a negativa: máximo, con valor 10.', lineas: ['Máximo local: <span class="math">(−1, 10)</span>'] },
    { voz: 'En 3 pasa de negativa a positiva: mínimo, con valor menos 22.', lineas: ['Mínimo local: <span class="math">(3, −22)</span>'] } ] },
  { id: '1.16-c', titulo: 'Segunda derivada y el caso dudoso', escenas: [
    { voz: 'La segunda derivada clasifica rápido, pero a veces no decide.', enfasis: 'Criterio de f″' },
    { voz: 'Si f segunda es positiva en el punto crítico, es un mínimo. Si es negativa, un máximo.', lineas: ['<span class="math">f″(c) > 0</span>: mínimo', '<span class="math">f″(c) < 0</span>: máximo'] },
    { voz: 'En x a la cuarta menos 4x al cubo, f segunda de 3 vale 36: mínimo. Pero f segunda de 0 vale 0.', lineas: ['<span class="math">f″(3) = 36</span>', '<span class="math">f″(0) = 0</span>'] },
    { voz: 'Si da cero, no decide. Vuelves al signo de la primera derivada.', enfasis: 'Si f″ es 0, usa f′' } ] },
  { id: '1.16-d', titulo: 'Extremos en un intervalo cerrado', escenas: [
    { voz: 'Para el máximo y mínimo absolutos en un intervalo cerrado, compara valores.', enfasis: 'Compara candidatos' },
    { voz: 'Con x al cubo, menos 3x, más 1, en el intervalo de 0 a 2, la derivada se anula en x igual a 1.', lineas: ['<span class="math">f′ = 3x² − 3 = 0</span>'] },
    { voz: 'Evalúas en los extremos y en el punto crítico: f de 0 es 1, f de 1 es menos 1, f de 2 es 3.', lineas: ['<span class="math">f(0) = 1</span>', '<span class="math">f(1) = −1</span>', '<span class="math">f(2) = 3</span>'] },
    { voz: 'El mayor es 3 y el menor es menos 1. No olvides los extremos del intervalo.', enfasis: 'Máx 3 en x = 2; mín −1 en x = 1' } ] },
  { id: '1.16-e', titulo: 'Utilidad máxima de una panadería', escenas: [
    { voz: '¿Cuántas docenas de pan conviene hacer para ganar lo máximo?', enfasis: 'Optimización' },
    { voz: 'Si la utilidad es menos 0.02 q al cuadrado, más 8q, menos 150, derivamos e igualamos a cero.', lineas: ['<span class="math">U′ = −0.04q + 8 = 0</span>', '<span class="math">q = 200</span>'] },
    { voz: 'La segunda derivada es menos 0.04, negativa. Confirma que es un máximo.', lineas: ['<span class="math">U″ = −0.04 < 0</span>'] },
    { voz: 'Con 200 docenas la utilidad es de 650 dólares. Produce más y ganas menos.', lineas: ['<span class="math">U(200) = 650</span>'] } ] }
];

window.CLIPS_3A['1.17'] = [
  { id: '1.17-a', titulo: 'Integrar es derivar al revés', escenas: [
    { voz: '¿Sabías que integrar es deshacer una derivada?', enfasis: 'Antiderivada' },
    { voz: 'Si te dan la derivada, buscas la función original. A esa función se le llama antiderivada.', lineas: ['<span class="math">F′(x) = f(x)</span>'] },
    { voz: 'La regla de la potencia: subes el exponente en uno y divides entre el nuevo exponente.', lineas: ['<span class="math">∫xⁿ dx = x<sup>n+1</sup>/(n + 1) + C</span>'] },
    { voz: 'Y siempre se suma la constante C. Funciona para todo n, menos menos 1.', enfasis: 'n ≠ −1' } ] },
  { id: '1.17-b', titulo: 'Ejemplo: integral de un polinomio', escenas: [
    { voz: 'Integremos 3x al cuadrado, menos 4x, más 5.', enfasis: '<span class="math">∫(3x² − 4x + 5) dx</span>' },
    { voz: 'Término a término: 3x al cuadrado da x al cubo. Menos 4x da menos 2x al cuadrado.', lineas: ['<span class="math">∫3x² dx = x³</span>', '<span class="math">∫−4x dx = −2x²</span>'] },
    { voz: 'La constante 5 da 5x. Y sumamos C.', lineas: ['<span class="math">∫5 dx = 5x</span>', '<span class="math">x³ − 2x² + 5x + C</span>'] },
    { voz: 'Para comprobar, derivas el resultado y debes volver a 3x al cuadrado, menos 4x, más 5.', enfasis: 'Deriva para verificar' } ] },
  { id: '1.17-c', titulo: 'Ejemplo: condición inicial', escenas: [
    { voz: 'La derivada de f es 2x menos 3, y f de 1 vale 4. ¿Quién es f?', enfasis: '<span class="math">f′(x) = 2x − 3</span>, <span class="math">f(1) = 4</span>' },
    { voz: 'Integramos y queda x al cuadrado, menos 3x, más C.', lineas: ['<span class="math">f(x) = x² − 3x + C</span>'] },
    { voz: 'Usamos el dato: 1 menos 3 más C igual a 4. Entonces C vale 6.', lineas: ['<span class="math">1 − 3 + C = 4</span>', '<span class="math">C = 6</span>'] },
    { voz: 'La función es x al cuadrado menos 3x más 6. Una sola, entre toda la familia.', lineas: ['<span class="math">f(x) = x² − 3x + 6</span>'] } ] },
  { id: '1.17-d', titulo: 'Errores: la C y el logaritmo', escenas: [
    { voz: 'Cuatro de cada cinco respuestas incompletas fallan en lo mismo: falta la constante C.', enfasis: 'No olvides + C' },
    { voz: 'Sin C pierdes la familia de soluciones. Siempre se escribe.', lineas: ['<span class="math">x³ + C</span>'] },
    { voz: 'Con uno entre x, no sirve la regla de la potencia. La integral es logaritmo natural de valor absoluto de x.', lineas: ['<span class="math">∫1/x dx = ln|x| + C</span>'] },
    { voz: 'Y la integral de e a la x es e a la x, más C. La variable está en el exponente.', lineas: ['<span class="math">∫eˣ dx = eˣ + C</span>'] } ] },
  { id: '1.17-e', titulo: 'Distancia de frenado de un bus', escenas: [
    { voz: '¿Cuántos metros necesita un bus para frenar? Las integrales lo calculan.', enfasis: 'Distancia de frenado' },
    { voz: 'La aceleración es menos 8. Integras una vez, con velocidad inicial 20, y obtienes la velocidad.', lineas: ['<span class="math">v(t) = −8t + 20</span>'] },
    { voz: 'Integras otra vez, con posición inicial cero, y obtienes la posición. El bus se detiene cuando la velocidad es cero, a los 2.5 segundos.', lineas: ['<span class="math">s(t) = −4t² + 20t</span>', '<span class="math">t = 20/8 = 2.5 s</span>'] },
    { voz: 'Entonces s de 2.5 vale 25. El bus frena en 25 metros.', lineas: ['<span class="math">s(2.5) = 25 m</span>'] } ] }
];

window.CLIPS_3A['1.18'] = [
  { id: '1.18-a', titulo: 'Cuándo usar sustitución', escenas: [
    { voz: '¿Cómo reconoces una integral que se resuelve por sustitución?', enfasis: 'Busca g y g′' },
    { voz: 'Buscas una función dentro de otra, y que aparezca su derivada multiplicando.', lineas: ['<span class="math">∫f(g(x))·g′(x) dx</span>'] },
    { voz: 'Llamas u a la función de adentro. Entonces du es su derivada por dx.', lineas: ['<span class="math">u = g(x)</span>', '<span class="math">du = g′(x) dx</span>'] },
    { voz: 'Es la regla de la cadena, pero al revés.', enfasis: 'Cadena al revés' } ] },
  { id: '1.18-b', titulo: 'Ejemplo: (2x + 3) a la cuarta', escenas: [
    { voz: 'Integremos 2x más 3, elevado a la cuarta.', enfasis: '<span class="math">∫(2x + 3)⁴ dx</span>' },
    { voz: 'Sea u igual a 2x más 3. Entonces du es 2 dx, y dx es du entre 2.', lineas: ['<span class="math">u = 2x + 3</span>', '<span class="math">dx = du/2</span>'] },
    { voz: 'Sustituyes: un medio de la integral de u a la cuarta, que da u a la quinta entre 10.', lineas: ['<span class="math">(1/2)∫u⁴ du = u⁵/10 + C</span>'] },
    { voz: 'Regresas a x y listo.', lineas: ['<span class="math">(2x + 3)⁵/10 + C</span>'] } ] },
  { id: '1.18-c', titulo: 'Ejemplo: x por e a la x²', escenas: [
    { voz: 'Integremos x por e a la x al cuadrado.', enfasis: '<span class="math">∫x·e<sup>x²</sup> dx</span>' },
    { voz: 'Sea u igual a x al cuadrado. Entonces du es 2x dx, así que x dx es du entre 2.', lineas: ['<span class="math">u = x²</span>', '<span class="math">x dx = du/2</span>'] },
    { voz: 'La integral queda un medio por e a la u. Eso es e a la u entre 2.', lineas: ['<span class="math">(1/2)∫eᵘ du = eᵘ/2 + C</span>'] },
    { voz: 'Y volvemos a la variable x para escribir el resultado final.', lineas: ['<span class="math">e<sup>x²</sup>/2 + C</span>'] } ] },
  { id: '1.18-d', titulo: 'Errores en sustitución', escenas: [
    { voz: 'Tres errores comunes al sustituir.', enfasis: 'Cuidado' },
    { voz: 'Primero: cambiar u, pero dejar dx sin transformar. Debes reemplazar todo por du.', lineas: ['<span class="math">g′(x) dx → du</span>'] },
    { voz: 'Segundo: olvidar volver a x. La respuesta final no puede quedar en u.', lineas: ['Respuesta final en <span class="math">x</span>'] },
    { voz: 'Tercero: solo puedes ajustar con constantes numéricas, nunca con expresiones que dependen de x.', enfasis: 'Ajusta solo con números' } ] },
  { id: '1.18-e', titulo: 'Carga en un circuito oscilante', escenas: [
    { voz: 'En un circuito, la corriente es I cero por seno de omega t. ¿Cómo hallas la carga?', enfasis: '<span class="math">dq/dt = I₀ sen(ωt)</span>' },
    { voz: 'Sea u igual a omega t. Entonces du es omega dt.', lineas: ['<span class="math">u = ωt</span>', '<span class="math">du = ω dt</span>'] },
    { voz: 'La integral del seno es menos coseno. Queda menos I cero entre omega, por coseno de omega t, más C.', lineas: ['<span class="math">q(t) = −(I₀/ω) cos(ωt) + C</span>'] },
    { voz: 'Con carga inicial q cero, la constante C vale q cero más I cero entre omega.', lineas: ['<span class="math">C = q₀ + I₀/ω</span>'] } ] }
];
