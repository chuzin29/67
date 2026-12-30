/* clips-3a-c.js — clips de 3.er año, temas 1.19 a 1.27 (clave = id del tema). */
window.CLIPS_3A = window.CLIPS_3A || {};

window.CLIPS_3A['1.19'] = [
  { id: '1.19-a', titulo: 'Sumar rectángulos para medir un área', escenas: [
    { voz: '¿Sabías que el área bajo una curva se puede aproximar con rectángulos?', enfasis: 'Área = rectángulos' },
    { voz: 'Divides el intervalo en n partes iguales. Cada una mide delta x, que es b menos a entre n.', lineas: ['<span class="math">Δx = (b − a)/n</span>'] },
    { voz: 'Sobre cada parte levantas un rectángulo con la altura de la función y sumas todas las áreas.', lineas: ['<span class="math">Sₙ = Σ f(xᵢ*) Δx</span>'] },
    { voz: 'Si haces n cada vez más grande, la suma se acerca al área exacta. Ese límite es la integral definida.', lineas: ['<span class="math">n → ∞</span>', 'La suma se vuelve integral'] },
    { voz: 'Más rectángulos, más precisión.', enfasis: 'Más rectángulos, más precisión' } ] },
  { id: '1.19-b', titulo: 'Suma de Riemann paso a paso', escenas: [
    { voz: 'Estimemos la integral de x al cuadrado entre 0 y 2, con 4 rectángulos y extremo derecho.', enfasis: '<span class="math">∫[0,2] x² dx, n = 4</span>' },
    { voz: 'Primero, delta x es 2 entre 4, o sea 0.5. Los puntos derechos son 0.5, 1, 1.5 y 2.', lineas: ['<span class="math">Δx = 2/4 = 0.5</span>'] },
    { voz: 'Las alturas son 0.25, 1, 2.25 y 4.', lineas: ['<span class="math">f(0.5) = 0.25</span>', '<span class="math">f(1) = 1, f(1.5) = 2.25</span>', '<span class="math">f(2) = 4</span>'] },
    { voz: 'Suma las alturas, que da 7.5, y multiplica por 0.5. Resultado: 3.75.', lineas: ['<span class="math">0.5 · 7.5 = 3.75</span>'] },
    { voz: 'El valor exacto es 8 tercios, cerca de 2.67. Sobreestima porque la función es creciente.', lineas: ['Exacto: <span class="math">8/3 ≈ 2.67</span>'] } ] },
  { id: '1.19-c', titulo: 'La Regla de Barrow', escenas: [
    { voz: '¿Sabías que no necesitas rectángulos para una integral definida? Basta restar dos valores.', enfasis: 'Basta restar' },
    { voz: 'Es la regla de Barrow: la integral de a hasta b es F de b menos F de a, donde F es una antiderivada.', lineas: ['<span class="math">∫[a,b] f dx = F(b) − F(a)</span>'] },
    { voz: 'Ejemplo: integral de 1 a 3 de x al cuadrado menos 2 x más 1. La antiderivada es x al cubo sobre 3, menos x al cuadrado, más x.', lineas: ['<span class="math">F(x) = x³/3 − x² + x</span>'] },
    { voz: 'F de 3 es 3. F de 1 es un tercio.', lineas: ['<span class="math">F(3) = 9 − 9 + 3 = 3</span>', '<span class="math">F(1) = 1/3</span>'] },
    { voz: 'Resta: 3 menos un tercio. Da 8 tercios.', enfasis: '<span class="math">3 − 1/3 = 8/3</span>' } ] },
  { id: '1.19-d', titulo: 'Derivar una integral con límite variable', escenas: [
    { voz: 'Derivar e integrar se cancelan. Eso dice la primera parte del teorema fundamental.', enfasis: 'Derivar deshace integrar' },
    { voz: 'Si la integral va de a hasta x, su derivada es simplemente f de x.', lineas: ['<span class="math">d/dx ∫[a,x] f(t) dt = f(x)</span>'] },
    { voz: 'Cuidado si el límite de arriba es g de x. Hay que multiplicar por la derivada de g.', lineas: ['<span class="math">f(g(x)) · g′(x)</span>'] },
    { voz: 'Ejemplo: la integral de 0 a x al cuadrado de seno de t. Su derivada es seno de x al cuadrado, por 2 x.', lineas: ['<span class="math">sen(x²) · 2x</span>'] },
    { voz: 'Olvidar el factor g prima es el error típico.', enfasis: 'No olvides g′(x)' } ] },
  { id: '1.19-e', titulo: 'Trabajo de un resorte', escenas: [
    { voz: '¿Cuánta energía cuesta comprimir un resorte? Una integral definida lo responde.', enfasis: 'Trabajo = integral' },
    { voz: 'El trabajo de una fuerza variable es la integral de la fuerza, entre las posiciones inicial y final.', lineas: ['<span class="math">W = ∫[a,b] F(x) dx</span>'] },
    { voz: 'Con la ley de Hooke, la fuerza es 50 x newtons. Se comprime de 0 a 0.3 metros.', lineas: ['<span class="math">W = ∫[0,0.3] 50x dx</span>'] },
    { voz: 'La antiderivada es 25 x al cuadrado. Evaluada da 25 por 0.09.', lineas: ['<span class="math">25 · 0.09 = 2.25</span>'] },
    { voz: 'El trabajo es 2.25 julios.', enfasis: '2.25 J' } ] }
];

window.CLIPS_3A['1.20'] = [
  { id: '1.20-a', titulo: 'Arriba menos abajo', escenas: [
    { voz: '¿Sabías que el área entre dos curvas es siempre la de arriba menos la de abajo?', enfasis: 'Arriba − abajo' },
    { voz: 'Si f está encima de g en el intervalo de a hasta b, el área es la integral de f menos g.', lineas: ['<span class="math">A = ∫[a,b] (f(x) − g(x)) dx</span>'] },
    { voz: 'Primero busca dónde se cortan las curvas. Iguala f con g y resuelve.', lineas: ['<span class="math">f(x) = g(x)</span>', 'Esos x son a y b'] },
    { voz: 'Después prueba un valor en medio para ver cuál curva queda arriba.', lineas: ['Prueba un punto intermedio'] },
    { voz: 'Siempre: superior menos inferior.', enfasis: 'Superior − inferior' } ] },
  { id: '1.20-b', titulo: 'Recta y parábola', escenas: [
    { voz: 'Hallemos el área entre la recta y igual a x, y la parábola y igual a x al cuadrado.', enfasis: '<span class="math">y = x</span> y <span class="math">y = x²</span>' },
    { voz: 'Iguala: x igual a x al cuadrado. Factoriza: x por x menos 1 igual a cero. Se cortan en 0 y en 1.', lineas: ['<span class="math">x(x − 1) = 0</span>', '<span class="math">x = 0, x = 1</span>'] },
    { voz: 'En 0.5, la recta vale 0.5 y la parábola 0.25. La recta está arriba.', lineas: ['<span class="math">0.5 > 0.25</span>'] },
    { voz: 'Integra x menos x al cuadrado de 0 a 1. Da un medio menos un tercio.', lineas: ['<span class="math">[x²/2 − x³/3]₀¹</span>', '<span class="math">1/2 − 1/3 = 1/6</span>'] },
    { voz: 'El área es un sexto.', enfasis: '<span class="math">A = 1/6</span>' } ] },
  { id: '1.20-c', titulo: 'Cuando las curvas se cruzan', escenas: [
    { voz: 'Si las curvas se cruzan dentro del intervalo, una sola integral te da la respuesta equivocada.', enfasis: 'Cruces = dividir' },
    { voz: 'Ejemplo: x al cubo y x entre menos 1 y 1. Se cortan en menos 1, 0 y 1.', lineas: ['<span class="math">x³ = x → x = −1, 0, 1</span>'] },
    { voz: 'De menos 1 a 0, x al cubo está arriba. De 0 a 1, arriba está x.', lineas: ['[−1, 0]: <span class="math">x³ ≥ x</span>', '[0, 1]: <span class="math">x ≥ x³</span>'] },
    { voz: 'Cada integral vale un cuarto. Se suman las dos áreas.', lineas: ['<span class="math">1/4 + 1/4 = 1/2</span>'] },
    { voz: 'Con n cruces, hasta n más 1 subintervalos.', enfasis: 'n cruces → n + 1 trozos' } ] },
  { id: '1.20-d', titulo: 'Dos parábolas', escenas: [
    { voz: 'Área entre dos parábolas: 4 menos x al cuadrado, y x al cuadrado menos 4.', enfasis: '<span class="math">4 − x²</span> y <span class="math">x² − 4</span>' },
    { voz: 'Iguálalas: 8 igual a 2 x al cuadrado. Entonces x vale más o menos 2.', lineas: ['<span class="math">4 − x² = x² − 4</span>', '<span class="math">x = ±2</span>'] },
    { voz: 'Resta la de arriba menos la de abajo. Queda 8 menos 2 x al cuadrado.', lineas: ['<span class="math">∫[−2,2] (8 − 2x²) dx</span>'] },
    { voz: 'Antiderivada: 8 x menos 2 x al cubo sobre 3. Evaluada da 32 menos 32 tercios.', lineas: ['<span class="math">32 − 32/3 = 64/3</span>'] },
    { voz: 'El área es 64 tercios.', enfasis: '<span class="math">A = 64/3</span>' } ] },
  { id: '1.20-e', titulo: 'Excedente del consumidor', escenas: [
    { voz: '¿Sabías que el área entre curvas sirve en economía? Mide cuánto ahorran los compradores.', enfasis: 'Excedente del consumidor' },
    { voz: 'La demanda es 100 menos 2 x. El precio de mercado es 60, y la cantidad de equilibrio es 20.', lineas: ['<span class="math">D(x) = 100 − 2x</span>', '<span class="math">p* = 60, x* = 20</span>'] },
    { voz: 'El excedente es el área entre la curva de demanda y la línea del precio.', lineas: ['<span class="math">∫[0,20] (40 − 2x) dx</span>'] },
    { voz: 'La antiderivada es 40 x menos x al cuadrado. En 20 vale 800 menos 400.', lineas: ['<span class="math">800 − 400 = 400</span>'] },
    { voz: 'Los consumidores ganan 400 dólares en total.', enfasis: '$400' } ] }
];

window.CLIPS_3A['1.21'] = [
  { id: '1.21-a', titulo: 'La fórmula de integración por partes', escenas: [
    { voz: '¿Sabías que integrar un producto de funciones tiene su propia fórmula?', enfasis: 'Integración por partes' },
    { voz: 'Es u dv igual a u por v, menos la integral de v du. Fíjate bien en el signo menos.', lineas: ['<span class="math">∫u dv = uv − ∫v du</span>'] },
    { voz: 'Escoges u y dv. Derivas u para obtener du, e integras dv para obtener v.', lineas: ['u → derivar → du', 'dv → integrar → v'] },
    { voz: 'Para elegir u usa LIATE: logarítmica, inversa trigonométrica, algebraica, trigonométrica, exponencial.', lineas: ['L · I · A · T · E', 'u es la primera de la lista'] },
    { voz: 'Lo que queda más a la derecha es dv.', enfasis: 'Primero en LIATE = u' } ] },
  { id: '1.21-b', titulo: 'Integral de x por e a la x', escenas: [
    { voz: 'Calculemos la integral de x por e a la x.', enfasis: '<span class="math">∫x eˣ dx</span>' },
    { voz: 'Por LIATE, la algebraica va antes que la exponencial. Entonces u es x y dv es e a la x dx.', lineas: ['<span class="math">u = x, dv = eˣ dx</span>'] },
    { voz: 'Derivas y integras: du es dx, y v es e a la x.', lineas: ['<span class="math">du = dx, v = eˣ</span>'] },
    { voz: 'Aplica la fórmula: x e a la x, menos la integral de e a la x.', lineas: ['<span class="math">x eˣ − ∫eˣ dx</span>'] },
    { voz: 'Resultado: e a la x por x menos 1, más C.', enfasis: '<span class="math">eˣ(x − 1) + C</span>' } ] },
  { id: '1.21-c', titulo: 'La integral de logaritmo natural', escenas: [
    { voz: '¿Sabías que la integral de ln x se resuelve por partes, aunque parezca que no hay producto?', enfasis: '<span class="math">∫ln x dx</span>' },
    { voz: 'El truco: escribe ln x por 1. Toma u igual a ln x, y dv igual a dx.', lineas: ['<span class="math">u = ln x, dv = dx</span>'] },
    { voz: 'Entonces du es uno sobre x dx, y v es x.', lineas: ['<span class="math">du = (1/x) dx, v = x</span>'] },
    { voz: 'Aplicas la fórmula. La x se cancela con uno sobre x, y queda la integral de 1.', lineas: ['<span class="math">x ln x − ∫1 dx</span>'] },
    { voz: 'Resultado: x ln x menos x, más C.', enfasis: '<span class="math">x ln x − x + C</span>' } ] },
  { id: '1.21-d', titulo: 'La técnica del lazo', escenas: [
    { voz: 'A veces integras por partes y la integral original reaparece. No es un error, es el truco.', enfasis: 'La integral vuelve' } ,
    { voz: 'Con la integral de e a la x por coseno de x, llámala I. Aplicas partes dos veces.', lineas: ['<span class="math">I = ∫eˣ cos x dx</span>'] },
    { voz: 'La primera da e a la x coseno más la integral de e a la x seno. La segunda da e a la x seno menos I.', lineas: ['<span class="math">I = eˣ cos x + eˣ sen x − I</span>'] },
    { voz: 'Ahora es álgebra. Pasa I al otro lado: 2 I igual a e a la x por seno más coseno.', lineas: ['<span class="math">2I = eˣ(cos x + sen x)</span>'] },
    { voz: 'Divide entre 2 y suma C. No sigas aplicando partes sin parar.', enfasis: '<span class="math">I = eˣ(sen x + cos x)/2 + C</span>' } ] },
  { id: '1.21-e', titulo: 'Seno al cuadrado sin sustitución', escenas: [
    { voz: 'Seno al cuadrado de x no se integra con una sustitución directa. Necesitas una identidad.', enfasis: '<span class="math">∫sen²x dx</span>' },
    { voz: 'Usa el ángulo doble: seno al cuadrado de x es 1 menos coseno de 2 x, todo entre 2.', lineas: ['<span class="math">sen²x = (1 − cos 2x)/2</span>'] },
    { voz: 'Ahora integra término a término. Un medio da x sobre 2. El coseno de 2 x da seno de 2 x sobre 4.', lineas: ['<span class="math">x/2 − sen 2x / 4 + C</span>'] },
    { voz: 'Con coseno al cuadrado pasa igual, pero con un más: 1 más coseno de 2 x, entre 2.', lineas: ['<span class="math">cos²x = (1 + cos 2x)/2</span>'] },
    { voz: 'Potencias pares: baja el grado con el ángulo doble.', enfasis: 'Potencia par → ángulo doble' } ] }
];

window.CLIPS_3A['1.22'] = [
  { id: '1.22-a', titulo: 'Magnitud de un vector', escenas: [
    { voz: '¿Sabías que la longitud de un vector en el espacio sale del teorema de Pitágoras, con una componente más?', enfasis: 'Magnitud = longitud' },
    { voz: 'Para un vector con componentes a, b y c, sumas los cuadrados y sacas la raíz.', lineas: ['<span class="math">|v| = √(a² + b² + c²)</span>'] },
    { voz: 'Ejemplo: v igual a 2, menos 1, 2. Los cuadrados son 4, 1 y 4.', lineas: ['<span class="math">v = ⟨2, −1, 2⟩</span>', '<span class="math">4 + 1 + 4 = 9</span>'] },
    { voz: 'La raíz de 9 es 3. El vector mide 3.', enfasis: '<span class="math">|v| = 3</span>' },
    { voz: 'En el plano, solo quita la tercera componente.', lineas: ['<span class="math">|v| = √(a² + b²)</span>'] } ] },
  { id: '1.22-b', titulo: 'Vector unitario', escenas: [
    { voz: 'Un vector unitario apunta igual que el original, pero mide exactamente 1.', enfasis: 'Mide 1' },
    { voz: 'Se obtiene dividiendo cada componente entre la magnitud total.', lineas: ['<span class="math">û = v / |v|</span>'] },
    { voz: 'Con v igual a 2, menos 1, 2, la magnitud es 3. Entonces dividimos todo entre 3.', lineas: ['<span class="math">û = ⟨2/3, −1/3, 2/3⟩</span>'] },
    { voz: 'Comprueba: 4 novenos, más 1 noveno, más 4 novenos, suman 9 novenos. La raíz es 1.', lineas: ['<span class="math">√(4/9 + 1/9 + 4/9) = 1</span>'] },
    { voz: 'Error típico: dividir cada componente entre su propia raíz. Siempre entre la magnitud completa.', enfasis: 'Divide entre |v|' } ] },
  { id: '1.22-c', titulo: '¿Son paralelos?', escenas: [
    { voz: 'Dos vectores son paralelos si uno es un múltiplo del otro. ¿Cómo lo compruebas rápido?', enfasis: 'Paralelos = múltiplo' },
    { voz: 'Tomemos u igual a 4, menos 6, 2 y v igual a menos 6, 9, menos 3.', lineas: ['<span class="math">u = ⟨4, −6, 2⟩</span>', '<span class="math">v = ⟨−6, 9, −3⟩</span>'] },
    { voz: 'Con la primera componente: 4 igual a c por menos 6. Entonces c es menos dos tercios.', lineas: ['<span class="math">c = −2/3</span>'] },
    { voz: 'Ese mismo c funciona con la segunda y con la tercera componente.', lineas: ['<span class="math">(−2/3)(9) = −6</span>', '<span class="math">(−2/3)(−3) = 2</span>'] },
    { voz: 'Sí son paralelos. Como c es negativo, apuntan en sentidos opuestos.', enfasis: 'c < 0: sentido opuesto' } ] },
  { id: '1.22-d', titulo: 'Dos errores con vectores', escenas: [
    { voz: 'Dos errores que bajan notas en vectores. Revisa si los cometes.', enfasis: '2 errores comunes' },
    { voz: 'Primero: sumar magnitudes en vez de sumar vectores. La magnitud de u más v casi nunca es la suma de magnitudes.', lineas: ['<span class="math">|u + v| ≠ |u| + |v|</span>'] },
    { voz: 'Ejemplo: u igual a 3, 0 y v igual a 0, 4. La suma es 3, 4, y su magnitud es 5, no 7.', lineas: ['<span class="math">|⟨3, 4⟩| = 5 ≠ 3 + 4</span>'] },
    { voz: 'Segundo: usar la fórmula del plano en el espacio. Falta la tercera componente.', lineas: ['En ℝ³ suma <span class="math">c²</span>'] },
    { voz: 'Suma componente a componente, y no olvides la tercera.', enfasis: 'Componente a componente' } ] },
  { id: '1.22-e', titulo: 'Un dron en tres dimensiones', escenas: [
    { voz: 'Un dron hace tres desplazamientos. ¿A qué distancia queda del punto de partida?', enfasis: '¿Distancia al inicio?' },
    { voz: 'Los desplazamientos, en kilómetros, son 3, 0, 1; menos 1, 4, 0; y 0, menos 2, 3.', lineas: ['<span class="math">⟨3,0,1⟩ + ⟨−1,4,0⟩ + ⟨0,−2,3⟩</span>'] },
    { voz: 'Sumas componente a componente y obtienes 2, 2, 4.', lineas: ['<span class="math">d = ⟨2, 2, 4⟩</span>'] },
    { voz: 'La distancia es la raíz de 4 más 4 más 16, o sea raíz de 24.', lineas: ['<span class="math">|d| = √24 = 2√6</span>'] },
    { voz: 'Son unos 4.90 kilómetros.', enfasis: '≈ 4.90 km' } ] }
];

window.CLIPS_3A['1.23'] = [
  { id: '1.23-a', titulo: 'Producto punto y ángulo', escenas: [
    { voz: '¿Sabías que el producto punto te da el ángulo entre dos vectores, sin dibujar nada?', enfasis: 'Producto punto → ángulo' },
    { voz: 'Multiplicas componente por componente y sumas. El resultado es un número, no un vector.', lineas: ['<span class="math">a · b = a₁b₁ + a₂b₂ + a₃b₃</span>'] },
    { voz: 'Con a igual a 1, 2, 2 y b igual a 3, 0, 4, da 3 más 0 más 8, o sea 11.', lineas: ['<span class="math">a · b = 11</span>'] },
    { voz: 'Las magnitudes son 3 y 5. Entonces el coseno del ángulo es 11 sobre 15.', lineas: ['<span class="math">cos θ = 11/(3 · 5) = 11/15</span>'] },
    { voz: 'Con arcocoseno, el ángulo es unos 42.8 grados.', enfasis: 'θ ≈ 42.8°' } ] },
  { id: '1.23-b', titulo: 'Ortogonales si el punto da cero', escenas: [
    { voz: 'Hay una forma muy rápida de saber si dos vectores son perpendiculares.', enfasis: 'Punto cero = perpendicular' },
    { voz: 'Si el producto punto es cero, los vectores son ortogonales.', lineas: ['<span class="math">a ⊥ b ⟺ a · b = 0</span>'] },
    { voz: 'Prueba con u igual a 2, 3, menos 1 y v igual a 1, 0, 2.', lineas: ['<span class="math">2·1 + 3·0 + (−1)·2</span>'] },
    { voz: 'Sale 2 más 0 menos 2, que es cero. Son ortogonales.', lineas: ['<span class="math">u · v = 0</span>'] },
    { voz: 'Ojo: producto cero no significa que los vectores sean cero.', enfasis: 'Cero no los hace nulos' } ] },
  { id: '1.23-c', titulo: 'Producto cruz paso a paso', escenas: [
    { voz: 'El producto cruz te da un vector perpendicular a los dos que multiplicas. Y solo existe en el espacio.', enfasis: 'Cruz: solo en ℝ³' },
    { voz: 'Tomemos a igual a 1, 2, 3 y b igual a 4, 5, 6.', lineas: ['<span class="math">a = ⟨1, 2, 3⟩</span>', '<span class="math">b = ⟨4, 5, 6⟩</span>'] },
    { voz: 'Primera componente: 2 por 6 menos 3 por 5, que es menos 3. Segunda: 3 por 4 menos 1 por 6, que es 6.', lineas: ['<span class="math">a₂b₃ − a₃b₂ = −3</span>', '<span class="math">a₃b₁ − a₁b₃ = 6</span>'] },
    { voz: 'Tercera: 1 por 5 menos 2 por 4, que es menos 3.', lineas: ['<span class="math">a × b = ⟨−3, 6, −3⟩</span>'] },
    { voz: 'Y si cambias el orden, el signo cambia. b cruz a es menos a cruz b.', enfasis: '<span class="math">b × a = −(a × b)</span>' } ] },
  { id: '1.23-d', titulo: 'Proyección de un vector sobre otro', escenas: [
    { voz: 'La proyección es la sombra de un vector sobre otro.', enfasis: 'La sombra de a sobre b' },
    { voz: 'La fórmula es a punto b, entre la magnitud de b al cuadrado, por el vector b.', lineas: ['<span class="math">proy_b(a) = ((a·b)/|b|²) b</span>'] },
    { voz: 'Con a igual a 3, 1, menos 1 y b igual a 1, 0, 1, el producto punto es 2.', lineas: ['<span class="math">a · b = 3 + 0 − 1 = 2</span>'] },
    { voz: 'La magnitud de b al cuadrado también es 2. El factor es 1.', lineas: ['<span class="math">|b|² = 2</span>', '<span class="math">2/2 = 1</span>'] },
    { voz: 'La proyección es el propio b: 1, 0, 1.', enfasis: '<span class="math">⟨1, 0, 1⟩</span>' } ] },
  { id: '1.23-e', titulo: 'El torque de una llave', escenas: [
    { voz: '¿Por qué una llave larga afloja mejor una tuerca? El producto cruz lo explica.', enfasis: 'Torque = r × F' },
    { voz: 'Un brazo de 0.3 metros sobre el eje x, y una fuerza de menos 20 newtons en y.', lineas: ['<span class="math">r = ⟨0.3, 0, 0⟩</span>', '<span class="math">F = ⟨0, −20, 0⟩</span>'] },
    { voz: 'Solo la tercera componente sobrevive: 0.3 por menos 20.', lineas: ['<span class="math">τ = ⟨0, 0, −6⟩</span>'] },
    { voz: 'La magnitud es 6 newton metro. El menos k indica giro en sentido horario.', enfasis: '|τ| = 6 N·m' } ] }
];

window.CLIPS_3A['1.24'] = [
  { id: '1.24-a', titulo: 'Ecuación de una recta en el espacio', escenas: [
    { voz: 'Para describir una recta en el espacio necesitas dos cosas: un punto y una dirección.', enfasis: 'Punto + dirección' },
    { voz: 'La ecuación vectorial es r de t igual a r cero, más t por d.', lineas: ['<span class="math">r(t) = r₀ + t·d</span>'] },
    { voz: 'Con el punto 1, menos 2, 3 y la dirección 2, 1, menos 1, sale x, y, z por separado.', lineas: ['<span class="math">x = 1 + 2t</span>', '<span class="math">y = −2 + t</span>', '<span class="math">z = 3 − t</span>'] },
    { voz: 'Comprueba con t igual a cero: te da el punto de partida.', lineas: ['<span class="math">t = 0 → (1, −2, 3)</span>'] },
    { voz: 'Cada valor de t es un punto de la recta.', enfasis: 't recorre la recta' } ] },
  { id: '1.24-b', titulo: 'Ecuación de un plano', escenas: [
    { voz: 'Un plano se define con un punto y un vector normal, que es perpendicular al plano.', enfasis: 'Punto + normal' },
    { voz: 'La ecuación es a por x menos x cero, más b por y menos y cero, más c por z menos z cero, igual a cero.', lineas: ['<span class="math">a(x−x₀) + b(y−y₀) + c(z−z₀) = 0</span>'] },
    { voz: 'Con el punto 2, 0, menos 1 y la normal 3, menos 1, 4, sustituyes.', lineas: ['<span class="math">3(x − 2) − y + 4(z + 1) = 0</span>'] },
    { voz: 'Expande y simplifica: 3 x menos 6, menos y, más 4 z, más 4, igual a cero.', lineas: ['<span class="math">3x − y + 4z = 2</span>'] },
    { voz: 'Los coeficientes de x, y, z son la normal.', enfasis: 'Coeficientes = normal' } ] },
  { id: '1.24-c', titulo: 'Distancia de un punto a un plano', escenas: [
    { voz: '¿A qué distancia está un punto de un plano? Hay una fórmula directa.', enfasis: 'Distancia punto–plano' },
    { voz: 'Sustituyes el punto en el plano, restas d, tomas valor absoluto y divides entre la magnitud de la normal.', lineas: ['<span class="math">|ax₁ + by₁ + cz₁ − d| / √(a² + b² + c²)</span>'] },
    { voz: 'Con el punto 1, 2, 3 y el plano 2 x menos y más 2 z igual a 4, el numerador es 2.', lineas: ['<span class="math">|2 − 2 + 6 − 4| = 2</span>'] },
    { voz: 'El denominador es la raíz de 4 más 1 más 4, o sea 3.', lineas: ['<span class="math">√(4 + 1 + 4) = 3</span>'] },
    { voz: 'La distancia es dos tercios. Y no olvides el valor absoluto.', enfasis: '<span class="math">dist = 2/3</span>' } ] },
  { id: '1.24-d', titulo: 'Dirección o normal', escenas: [
    { voz: 'El error más común en rectas y planos: confundir el vector dirección con el vector normal.', enfasis: 'Dirección ≠ normal' },
    { voz: 'La recta usa un vector dirección d, que va paralelo a la recta.', lineas: ['Recta → <span class="math">d</span> paralelo'] },
    { voz: 'El plano usa una normal n, que es perpendicular a todo el plano.', lineas: ['Plano → <span class="math">n</span> perpendicular'] },
    { voz: 'Si d punto n es cero, la recta es paralela al plano. No intentes despejar t, puede no haber solución.', lineas: ['<span class="math">d · n = 0</span>', 'Paralela o contenida'] },
    { voz: 'Antes de operar, pregúntate: ¿paralelo o perpendicular?', enfasis: '¿Paralelo o perpendicular?' } ] },
  { id: '1.24-e', titulo: 'Altura de un avión sobre la pista', escenas: [
    { voz: 'La pista de aterrizaje es el plano z igual a cero. Un avión está en 1500, 2000, 800 metros.', enfasis: 'Plano <span class="math">z = 0</span>' },
    { voz: 'Con la fórmula, el numerador es 800 y el denominador es la raíz de 1, o sea 1.', lineas: ['<span class="math">|800| / √1 = 800</span>'] },
    { voz: 'La distancia al plano es la altura: 800 metros.', lineas: ['Distancia = 800 m'] },
    { voz: 'Si desciende 400 metros a lo largo de la recta, en t igual a 1 queda a 400 de altura.', lineas: ['<span class="math">r(t) = ⟨1500, 2000, 800 − 400t⟩</span>'] },
    { voz: 'Una recta más un plano describen el descenso.', enfasis: 'Recta + plano' } ] }
];

window.CLIPS_3A['1.25'] = [
  { id: '1.25-a', titulo: 'El condicional solo falla de una forma', escenas: [
    { voz: '¿Sabías que «si p entonces q» solo es falso en un caso?', enfasis: 'Solo falla en 1 de 4' },
    { voz: 'Hay cuatro combinaciones de verdad. Verdadero con verdadero da verdadero.', lineas: ['<span class="math">V → V = V</span>'] },
    { voz: 'Verdadero con falso da falso. Es el único caso que rompe la promesa.', lineas: ['<span class="math">V → F = F</span>'] },
    { voz: 'Si p es falso, el condicional es verdadero, sea cual sea q.', lineas: ['<span class="math">F → V = V</span>', '<span class="math">F → F = V</span>'] },
    { voz: 'Falso solo si hipótesis verdadera y conclusión falsa.', enfasis: 'V → F es el único falso' } ] },
  { id: '1.25-b', titulo: 'Leyes de De Morgan', escenas: [
    { voz: 'Negar un «y» o un «o» tiene truco. Se llama De Morgan.', enfasis: 'De Morgan' },
    { voz: 'La negación de p y q es no p, o no q. El «y» se vuelve «o».', lineas: ['<span class="math">¬(p ∧ q) ≡ ¬p ∨ ¬q</span>'] },
    { voz: 'La negación de p o q es no p, y no q. El «o» se vuelve «y».', lineas: ['<span class="math">¬(p ∨ q) ≡ ¬p ∧ ¬q</span>'] },
    { voz: 'El error típico es negar solo las letras y dejar el conector igual. Eso es incorrecto.', lineas: ['<span class="math">¬(p ∧ q) ≠ ¬p ∧ ¬q</span>'] },
    { voz: 'Niega todo y cambia el conector.', enfasis: 'Niega y cambia' } ] },
  { id: '1.25-c', titulo: 'Simplificar con De Morgan', escenas: [
    { voz: 'Simplifiquemos la negación de p y no q.', enfasis: '<span class="math">¬(p ∧ ¬q)</span>' },
    { voz: 'Aplica De Morgan: no p, o la negación de no q.', lineas: ['<span class="math">¬p ∨ ¬(¬q)</span>'] },
    { voz: 'La doble negación se cancela. no no q es q.', lineas: ['<span class="math">¬(¬q) ≡ q</span>'] },
    { voz: 'Queda no p, o q. Y eso es justo el condicional p entonces q.', lineas: ['<span class="math">¬p ∨ q ≡ p → q</span>'] },
    { voz: 'Todo condicional se puede escribir como no p o q.', enfasis: '<span class="math">p → q ≡ ¬p ∨ q</span>' } ] },
  { id: '1.25-d', titulo: 'Recíproco o contrapositivo', escenas: [
    { voz: '¿Cuál de las dos versiones de un condicional dice lo mismo que el original?', enfasis: '¿Recíproco o contrapositivo?' },
    { voz: 'El contrapositivo es no q entonces no p. Ese sí es equivalente al original.', lineas: ['<span class="math">p → q ≡ ¬q → ¬p</span>'] },
    { voz: 'El recíproco es q entonces p. Ese no es equivalente en general.', lineas: ['<span class="math">q → p</span> no es lo mismo'] },
    { voz: 'Ejemplo: si llueve, la calle se moja. Si la calle está mojada, no necesariamente llovió.', lineas: ['Recíproco falla', 'Puede ser un camión de agua'] },
    { voz: 'Para demostrar, usa el contrapositivo.', enfasis: 'Solo el contrapositivo' } ] },
  { id: '1.25-e', titulo: 'De Morgan en tu código', escenas: [
    { voz: 'La lógica proposicional también está en programación. Un banco rechaza si no hay fondos y no está preaprobada.', enfasis: '<span class="math">¬F ∧ ¬P</span>' },
    { voz: 'En código se escribe: si no fondos y no preaprobada.', lineas: ['<span class="math">!fondos && !preaprobada</span>'] },
    { voz: 'Por De Morgan, es lo mismo que negar la unión: no, abre paréntesis, fondos o preaprobada.', lineas: ['<span class="math">!(fondos || preaprobada)</span>'] },
    { voz: 'Las dos condiciones son equivalentes. Elige la más fácil de leer.', lineas: ['Mismo resultado', 'Distinta legibilidad'] },
    { voz: 'Mismo principio en circuitos digitales y consultas SQL.', enfasis: 'De Morgan en la práctica' } ] }
];

window.CLIPS_3A['1.26'] = [
  { id: '1.26-a', titulo: 'Inclusión-exclusión con dos conjuntos', escenas: [
    { voz: '¿Sabías que si sumas dos grupos sin cuidado, cuentas dos veces a los que están en ambos?', enfasis: 'No cuentes doble' },
    { voz: 'La fórmula: la unión es A más B, menos la intersección.', lineas: ['<span class="math">|A ∪ B| = |A| + |B| − |A ∩ B|</span>'] },
    { voz: 'En 50 estudiantes: 30 llevan Cálculo, 20 llevan Álgebra y 10 llevan ambas.', lineas: ['<span class="math">30 + 20 − 10 = 40</span>'] },
    { voz: 'Entonces 40 estudian al menos una materia. Los otros 10 no estudian ninguna.', lineas: ['50 − 40 = 10 sin ninguna'] },
    { voz: 'Suma y resta la intersección.', enfasis: 'Suma y resta la intersección' } ] },
  { id: '1.26-b', titulo: 'Contar usuarios en tres plataformas', escenas: [
    { voz: 'Con tres conjuntos, la inclusión-exclusión se alarga un poco, pero sigue un patrón.', enfasis: 'Tres conjuntos' },
    { voz: 'Suma los tres, resta las tres intersecciones de a dos, y suma la intersección de los tres.', lineas: ['+ A + B + C', '− intersecciones de dos', '+ intersección de tres'] },
    { voz: 'Facebook 1500, Instagram 1200, Twitter 800. Intersecciones: 400, 200, 150, y 80 en las tres.', lineas: ['<span class="math">1500 + 1200 + 800 = 3500</span>', '<span class="math">3500 − 750 + 80</span>'] },
    { voz: 'El resultado: 2830 usuarios únicos.', enfasis: '2830 únicos' },
    { voz: 'Solo en Facebook: 1500 menos 400, menos 200, más 80. Da 980.', lineas: ['<span class="math">1500 − 400 − 200 + 80 = 980</span>'] } ] },
  { id: '1.26-c', titulo: 'Relación de equivalencia', escenas: [
    { voz: 'Una relación es de equivalencia si cumple tres propiedades.', enfasis: '3 propiedades' },
    { voz: 'Reflexiva: todo elemento se relaciona consigo mismo. Simétrica: si a se relaciona con b, b con a.', lineas: ['Reflexiva: <span class="math">(a, a)</span>', 'Simétrica: <span class="math">(a, b) → (b, a)</span>'] },
    { voz: 'Transitiva: si a se relaciona con b, y b con c, entonces a con c.', lineas: ['Transitiva: a→b y b→c, entonces a→c'] },
    { voz: 'Prueba con R igual a 1,1; 2,2; 3,3; 1,2; y 2,1 en el conjunto 1, 2, 3. Cumple las tres.', lineas: ['Es relación de equivalencia'] },
    { voz: 'Ojo: reflexiva y simétrica no bastan para ser transitiva.', enfasis: 'Faltan las tres juntas' } ] },
  { id: '1.26-d', titulo: 'Clases de equivalencia', escenas: [
    { voz: 'Una relación de equivalencia parte el conjunto en grupos. Se llaman clases de equivalencia.', enfasis: 'Clases = grupos' },
    { voz: 'La clase de a es el conjunto de todos los x que se relacionan con a.', lineas: ['<span class="math">[a] = {x : xRa}</span>'] },
    { voz: 'En el ejemplo anterior, con el 1 se relacionan el 1 y el 2. Y con el 2, también el 1 y el 2.', lineas: ['<span class="math">[1] = [2] = {1, 2}</span>'] },
    { voz: 'El 3 solo se relaciona consigo mismo.', lineas: ['<span class="math">[3] = {3}</span>'] },
    { voz: 'Las clases no se solapan y cubren todo el conjunto.', enfasis: 'Una partición' } ] },
  { id: '1.26-e', titulo: 'Tres errores con conjuntos', escenas: [
    { voz: 'Tres confusiones muy frecuentes con conjuntos.', enfasis: '3 confusiones' },
    { voz: 'Primera: A menos B no es la diferencia simétrica. A menos B solo quita los de B.', lineas: ['<span class="math">A − B</span> solo quita B de A'] },
    { voz: 'La diferencia simétrica incluye lo que está en uno pero no en el otro.', lineas: ['<span class="math">A △ B = (A−B) ∪ (B−A)</span>'] },
    { voz: 'Segunda: el producto cartesiano forma pares ordenados. La intersección recoge elementos comunes.', lineas: ['<span class="math">|A × B| = |A| · |B|</span>'] },
    { voz: 'Y recuerda: el tamaño del producto se multiplica, no se suma.', enfasis: 'Pares ordenados: multiplicar' } ] }
];

window.CLIPS_3A['1.27'] = [
  { id: '1.27-a', titulo: 'Inducción matemática en tres pasos', escenas: [
    { voz: '¿Sabías que una demostración por inducción funciona como un efecto dominó?', enfasis: 'Efecto dominó' },
    { voz: 'Paso uno: el caso base. Compruebas que la fórmula vale para n igual a 1.', lineas: ['<span class="math">1 = 1·2/2</span>'] },
    { voz: 'Paso dos: la hipótesis. Supones que vale para k.', lineas: ['<span class="math">1 + … + k = k(k+1)/2</span>'] },
    { voz: 'Paso tres: demuestras que entonces vale para k más 1. Sumas k más 1 a ambos lados y factorizas.', lineas: ['<span class="math">k(k+1)/2 + (k+1) = (k+1)(k+2)/2</span>'] },
    { voz: 'Sin caso base, la demostración queda incompleta.', enfasis: 'Nunca olvides el caso base' } ] },
  { id: '1.27-b', titulo: 'Permutación o combinación', escenas: [
    { voz: 'Una sola pregunta decide qué fórmula usar: ¿importa el orden?', enfasis: '¿Importa el orden?' },
    { voz: 'Si el orden importa, es permutación. Elegir presidente, vicepresidente y secretario entre 10 candidatos.', lineas: ['<span class="math">P(10, 3) = 10 · 9 · 8 = 720</span>'] },
    { voz: 'Si el orden no importa, es combinación. Elegir 3 personas de un grupo de 8.', lineas: ['<span class="math">C(8, 3) = (8 · 7 · 6)/(3 · 2 · 1)</span>', '<span class="math">= 336/6 = 56</span>'] },
    { voz: 'Truco: ¿son distintos A y B, y B y A? Si sí, permutación. Si no, combinación.', lineas: ['¿AB ≠ BA?', 'Sí: P · No: C'] },
    { voz: 'Hay 720 formas con orden y 56 sin orden.', enfasis: '720 vs 56' } ] },
  { id: '1.27-c', titulo: 'Triángulo de Pascal', escenas: [
    { voz: 'Las combinaciones tienen un atajo: suma dos números de la fila anterior.', enfasis: 'Regla de Pascal' },
    { voz: 'La fórmula: C de n, r es C de n menos 1, r menos 1, más C de n menos 1, r.', lineas: ['<span class="math">C(n, r) = C(n−1, r−1) + C(n−1, r)</span>'] },
    { voz: 'Con C de 5, 2: suma C de 4, 1 que es 4, con C de 4, 2 que es 6.', lineas: ['<span class="math">C(4, 1) = 4</span>', '<span class="math">C(4, 2) = 6</span>'] },
    { voz: 'Entonces C de 5, 2 es 10.', enfasis: '<span class="math">C(5, 2) = 10</span>' },
    { voz: 'También hay simetría: C de n, r es igual a C de n, n menos r.', lineas: ['<span class="math">C(8, 3) = C(8, 5)</span>'] } ] },
  { id: '1.27-d', titulo: 'Árboles: aristas de menos', escenas: [
    { voz: 'Un árbol con n vértices tiene siempre una arista menos que vértices.', enfasis: '<span class="math">|E| = n − 1</span>' },
    { voz: 'Un árbol es un grafo conexo y sin ciclos.', lineas: ['Conexo', 'Sin ciclos'] },
    { voz: 'Con 8 ciudades, necesitas 7 enlaces de fibra para conectarlas todas.', lineas: ['<span class="math">8 − 1 = 7</span>'] },
    { voz: 'Si tuvieras 8 aristas, habría un ciclo. El error típico es contar n aristas.', lineas: ['n aristas → hay un ciclo'] },
    { voz: 'Recuérdalo: aristas son vértices menos uno.', enfasis: 'n − 1' } ] },
  { id: '1.27-e', titulo: 'Contar redes de comunicaciones', escenas: [
    { voz: 'La combinatoria sirve para diseñar redes. Una empresa conecta 8 ciudades.', enfasis: '8 ciudades' },
    { voz: 'Para elegir 3 ciudades como nodos principales, usas combinaciones, porque el orden no importa.', lineas: ['<span class="math">C(8, 3) = 56</span>'] },
    { voz: 'Y el número de árboles de expansión de un grafo completo con n vértices es n elevado a n menos 2.', lineas: ['Fórmula de Cayley', '<span class="math">nⁿ⁻²</span>'] },
    { voz: 'Con 8 vértices: 8 a la sexta, que son 262144 posibles redes.', lineas: ['<span class="math">8⁶ = 262 144</span>'] },
    { voz: 'Muchísimas opciones: por eso hacen falta algoritmos.', enfasis: 'Algoritmos eligen la mejor' } ] }
];
