/* clips-2a-d.js — clips de 2.º año, temas 1.13 a 1.16, 1.18 y 1.19 (clave = id del tema). */
window.CLIPS_2A = window.CLIPS_2A || {};

window.CLIPS_2A['1.13'] = [
  { id: '1.13-a', titulo: 'Inyectiva: una x por cada y', escenas: [
    { voz: '¿Sabías que una función puede ser perfectamente válida y aun así repetir resultados?', enfasis: 'Función no es lo mismo que inyectiva' },
    { voz: 'Toda función da una sola imagen a cada equis. Eso lo cumplen todas. No es lo que mide la inyectividad.', lineas: ['Cada x tiene una sola y', 'Eso lo cumple toda función'] },
    { voz: 'Inyectiva es al revés: cada ye viene de una sola equis. Dos entradas distintas nunca dan la misma salida.', lineas: ['<span class="math">f(a) = f(b) ⟹ a = b</span>'] },
    { voz: 'Truco visual: traza rectas horizontales. Si alguna corta la gráfica dos veces, no es inyectiva.', lineas: ['Recta horizontal y = k', 'Corta una vez: inyectiva'] },
    { voz: 'Recuerda: inyectiva significa que ninguna ye se repite.', enfasis: 'Ninguna y se repite' } ] },
  { id: '1.13-b', titulo: 'Arreglar x²: restringir dominio y codominio', escenas: [
    { voz: '¿Sabías que equis cuadrada se puede convertir en biyectiva con un pequeño recorte?', enfasis: 'x² no es biyectiva… todavía' },
    { voz: 'Primero, no es inyectiva. Dos y menos dos dan el mismo resultado, cuatro.', lineas: ['<span class="math">f(2) = 4</span>', '<span class="math">f(−2) = 4</span>'] },
    { voz: 'Tampoco es sobreyectiva en los reales. Un cuadrado nunca es negativo, así que menos uno nunca se alcanza.', lineas: ['<span class="math">R<sub>f</sub> = [0, +∞[</span>', 'Menos 1 no se alcanza'] },
    { voz: 'Corrige el dominio: quédate solo con equis mayor o igual que cero. Esa mitad ya no repite valores.', lineas: ['Dominio: <span class="math">[0, +∞[</span>'] },
    { voz: 'Ahora corrige el codominio para que sea igual al rango. Con las dos correcciones, ya es biyectiva.', lineas: ['Codominio: <span class="math">[0, +∞[</span>', 'Inyectiva + sobreyectiva'] } ] },
  { id: '1.13-c', titulo: 'La pelota que pasa dos veces por la misma altura', escenas: [
    { voz: '¿Sabías que una pelota lanzada hacia arriba es el ejemplo perfecto de función no inyectiva?', enfasis: 'Sube y baja por la misma altura' },
    { voz: 'Una pelota en una cancha de Santa Ana tiene esta altura en metros, con t en segundos de cero a cuatro.', lineas: ['<span class="math">h(t) = 20t − 5t²</span>'] },
    { voz: 'A un segundo está a quince metros. A los tres segundos, también. Pasa por quince al subir y al bajar.', lineas: ['<span class="math">h(1) = 15</span>', '<span class="math">h(3) = 15</span>'] },
    { voz: 'El vértice está en t igual a dos: veinte metros, la altura máxima. Ahí la función cambia de dirección.', lineas: ['<span class="math">t<sub>v</sub> = −20/(2·(−5)) = 2</span>', '<span class="math">h(2) = 20</span>'] },
    { voz: 'Si restringes el tiempo a cero hasta dos, solo subes. Ahí sí es inyectiva, con rango de cero a veinte.', lineas: ['Dominio <span class="math">[0, 2]</span>', 'Rango <span class="math">[0, 20]</span>'] } ] },
  { id: '1.13-d', titulo: 'Un ejemplo no demuestra nada', escenas: [
    { voz: '¿Sabías que probar un solo número no demuestra que una función sea inyectiva?', enfasis: 'Un ejemplo solo refuta' },
    { voz: 'Un ejemplo sirve para decir que no es inyectiva. Es el contraejemplo, como dos y menos dos en equis cuadrada.', lineas: ['Contraejemplo: refuta'] },
    { voz: 'Para demostrar que sí lo es, hay que probar el caso general. Supón que efe de a es igual a efe de be.', lineas: ['<span class="math">f(x) = 3x − 5</span>', '<span class="math">3a − 5 = 3b − 5</span>'] },
    { voz: 'Suma cinco y divide entre tres. Te queda a igual a be. Eso sí es una demostración.', lineas: ['<span class="math">3a = 3b</span>', '<span class="math">a = b</span>'] },
    { voz: 'Regla: para refutar, un contraejemplo. Para demostrar, el caso general.', enfasis: 'Refutar: ejemplo. Demostrar: general' } ] },
  { id: '1.13-e', titulo: 'Asientos del microbús: inyectivas contadas', escenas: [
    { voz: '¿Sabías que las funciones inyectivas se pueden contar? Hasta con un microbús.', enfasis: '¿Cuántas formas de sentarse?' },
    { voz: 'Un microbús de Santa Ana tiene seis asientos libres y suben cuatro pasajeros. Cada uno elige asiento distinto.', lineas: ['6 asientos, 4 pasajeros', 'Nadie comparte asiento'] },
    { voz: 'Que nadie comparta asiento es justo ser inyectiva. El primero elige entre seis, el segundo entre cinco, luego cuatro y tres.', lineas: ['<span class="math">6 · 5 · 4 · 3 = 360</span>'] },
    { voz: 'Hay trescientas sesenta formas. Pero no puede ser sobreyectiva: seis asientos, solo cuatro ocupados.', lineas: ['Sobreyectiva exige llenar todos', 'Aquí quedan 2 vacíos'] },
    { voz: 'Con exactamente cuatro asientos, serían veinticuatro formas, y todas biyectivas.', lineas: ['<span class="math">4 · 3 · 2 · 1 = 24</span>'] } ] }
];

window.CLIPS_2A['1.14'] = [
  { id: '1.14-a', titulo: 'Composición: de adentro hacia afuera', escenas: [
    { voz: '¿Sabías que el orden en que combinas dos funciones cambia por completo el resultado?', enfasis: 'f ∘ g no es g ∘ f' },
    { voz: 'Componer es meter una función dentro de otra. Primero actúa la de adentro.', lineas: ['<span class="math">(f ∘ g)(x) = f(g(x))</span>'] },
    { voz: 'Sea efe de equis igual a dos equis más tres, y ge de equis igual a equis cuadrada menos uno. Pon ge dentro de efe.', lineas: ['<span class="math">f(g(x)) = 2(x² − 1) + 3</span>', '<span class="math">= 2x² + 1</span>'] },
    { voz: 'Ahora al revés: efe dentro de ge. Sale algo muy distinto.', lineas: ['<span class="math">g(f(x)) = (2x + 3)² − 1</span>', '<span class="math">= 4x² + 12x + 8</span>'] },
    { voz: 'En equis igual a dos, la primera da nueve y la segunda cuarenta y ocho. Siempre revisa el orden.', lineas: ['<span class="math">(f ∘ g)(2) = 9</span>', '<span class="math">(g ∘ f)(2) = 48</span>'] } ] },
  { id: '1.14-b', titulo: 'Hallar la inversa en tres pasos', escenas: [
    { voz: '¿Sabías que encontrar una función inversa es solo despejar y cambiar de letra?', enfasis: 'Despeja, luego intercambia' },
    { voz: 'Toma efe de equis igual a tres equis menos siete. Escríbela como ye igual a tres equis menos siete.', lineas: ['<span class="math">y = 3x − 7</span>'] },
    { voz: 'Despeja equis. Suma siete y divide entre tres.', lineas: ['<span class="math">y + 7 = 3x</span>', '<span class="math">x = (y + 7)/3</span>'] },
    { voz: 'Solo al final intercambia las letras. Esa es la inversa.', lineas: ['<span class="math">f<sup>−1</sup>(x) = (x + 7)/3</span>'] },
    { voz: 'Comprueba: efe de efe inversa debe devolverte equis. Tres por la fracción, menos siete, da equis.', lineas: ['<span class="math">3·(x + 7)/3 − 7 = x</span>'] } ] },
  { id: '1.14-c', titulo: 'El menos uno no significa uno sobre', escenas: [
    { voz: '¿Sabías que el menos uno arriba de efe no es un exponente normal?', enfasis: 'f⁻¹ no es 1/f' },
    { voz: 'Mucha gente lee efe a la menos uno como uno entre efe de equis. Es un error muy común.', lineas: ['<span class="math">f<sup>−1</sup>(x) ≠ 1/f(x)</span>'] },
    { voz: 'Ese menos uno es notación de inversa. Significa deshacer lo que hizo la función.', lineas: ['Inversa = deshacer'] },
    { voz: 'Ejemplo: si efe suma tres, la inversa resta tres. No es uno entre equis más tres.', lineas: ['<span class="math">f(x) = x + 3</span>', '<span class="math">f<sup>−1</sup>(x) = x − 3</span>'] },
    { voz: 'Y recuerda el orden: despeja primero, intercambia letras al final.', enfasis: 'Inversa: deshace la función' } ] },
  { id: '1.14-d', titulo: 'IVA y cupón: el orden sí importa', escenas: [
    { voz: '¿Sabías que aplicar primero el IVA o primero el cupón te hace pagar distinto?', enfasis: 'El orden cambia el total' },
    { voz: 'El IVA en El Salvador es trece por ciento. El total es uno punto trece por el precio. El cupón resta cinco dólares.', lineas: ['<span class="math">P(x) = 1.13x</span>', '<span class="math">D(x) = x − 5</span>'] },
    { voz: 'Con IVA primero y cupón después: uno punto trece equis menos cinco. Con precio base cincuenta, pagas cincuenta y uno cincuenta.', lineas: ['<span class="math">(D ∘ P)(x) = 1.13x − 5</span>', '<span class="math">(D ∘ P)(50) = 51.5</span>'] },
    { voz: 'Con cupón primero y luego IVA, pagas cincuenta con ochenta y cinco. Es distinto.', lineas: ['<span class="math">(P ∘ D)(x) = 1.13(x − 5)</span>', '<span class="math">(P ∘ D)(50) = 50.85</span>'] },
    { voz: 'Si pagaste sesenta y dos con ochenta con IVA y cupón, el precio base era sesenta dólares.', lineas: ['<span class="math">1.13x − 5 = 62.8</span>', '<span class="math">x = 60</span>'] } ] },
  { id: '1.14-e', titulo: 'Convertir Fahrenheit a Celsius con la inversa', escenas: [
    { voz: '¿Sabías que la fórmula para pasar de Fahrenheit a Celsius es la inversa de la otra?', enfasis: 'Convertir unidades = inversa' },
    { voz: 'En Santa Ana hay unos treinta y un grados Celsius. Para pasar a Fahrenheit se usa esta función.', lineas: ['<span class="math">F(C) = 1.8C + 32</span>', '<span class="math">F(31) = 87.8 °F</span>'] },
    { voz: 'Para volver, despeja ce. Resta treinta y dos y divide entre uno punto ocho.', lineas: ['<span class="math">C = (F − 32)/1.8</span>'] },
    { voz: 'Si un termómetro marca noventa y cinco Fahrenheit, son treinta y cinco Celsius.', lineas: ['<span class="math">(95 − 32)/1.8 = 35 °C</span>'] },
    { voz: 'Comprobación: aplica la original a treinta y cinco y recuperas noventa y cinco.', lineas: ['<span class="math">1.8·35 + 32 = 95</span>'] } ] }
];

window.CLIPS_2A['1.15'] = [
  { id: '1.15-a', titulo: 'El logaritmo es un exponente', escenas: [
    { voz: '¿Sabías que un logaritmo es solo una pregunta: a qué exponente elevo la base?', enfasis: 'Logaritmo = exponente' },
    { voz: 'Logaritmo en base dos de treinta y dos pregunta: ¿a qué potencia elevo el dos para obtener treinta y dos?', lineas: ['<span class="math">log<sub>2</sub>(32) = 5</span>', 'porque <span class="math">2⁵ = 32</span>'] },
    { voz: 'Puede salir negativo. Tres a la menos dos es un noveno, así que el logaritmo base tres de un noveno es menos dos.', lineas: ['<span class="math">log<sub>3</sub>(1/9) = −2</span>'] },
    { voz: 'Sin base escrita, es base diez. El logaritmo de mil milésimas es menos tres.', lineas: ['<span class="math">log(0.001) = −3</span>'] },
    { voz: 'Siempre traduce a forma exponencial. La base se eleva; el resultado es el exponente.', lineas: ['<span class="math">log<sub>a</sub>(b) = x ⟺ aˣ = b</span>'] } ] },
  { id: '1.15-b', titulo: 'Ecuación con dos logaritmos', escenas: [
    { voz: '¿Sabías que en una ecuación logarítmica a veces una de las dos soluciones hay que descartarla?', enfasis: 'Revisa el dominio' },
    { voz: 'Resolvamos logaritmo base dos de equis más logaritmo base dos de equis menos uno, igual a uno.', lineas: ['<span class="math">log<sub>2</sub>(x) + log<sub>2</sub>(x − 1) = 1</span>', 'Dominio: <span class="math">x &gt; 1</span>'] },
    { voz: 'Primero el dominio: equis debe ser mayor que uno. Luego junta con la regla del producto.', lineas: ['<span class="math">log<sub>2</sub>[x(x − 1)] = 1</span>'] },
    { voz: 'Pasa a forma exponencial: equis por equis menos uno es dos a la uno. Queda una cuadrática.', lineas: ['<span class="math">x² − x − 2 = 0</span>', '<span class="math">(x − 2)(x + 1) = 0</span>'] },
    { voz: 'Salen dos y menos uno. Menos uno no cumple el dominio y se descarta. La solución es dos.', lineas: ['<span class="math">x = 2</span>', 'x = −1 se descarta'] } ] },
  { id: '1.15-c', titulo: 'Lo que el logaritmo no permite', escenas: [
    { voz: '¿Sabías que el logaritmo de una suma no es la suma de los logaritmos?', enfasis: 'log(M + N) ≠ log M + log N' },
    { voz: 'Las propiedades solo funcionan con productos, cocientes y potencias dentro del logaritmo. Nunca con sumas.', lineas: ['Producto: suma de logs', 'Cociente: resta de logs'] },
    { voz: 'Prueba con números: logaritmo de diez más diez es logaritmo de veinte, cerca de uno punto tres.', lineas: ['<span class="math">log(10 + 10) = log 20 ≈ 1.301</span>'] },
    { voz: 'Pero logaritmo de diez más logaritmo de diez da dos. No coinciden.', lineas: ['<span class="math">log 10 + log 10 = 2</span>'] },
    { voz: 'Y ojo: logaritmo de eme al cuadrado sí es dos por logaritmo de eme. Pero logaritmo de eme, todo al cuadrado, no.', lineas: ['<span class="math">log(M²) = 2·log M</span>', '<span class="math">(log M)² ≠ 2·log M</span>'] } ] },
  { id: '1.15-d', titulo: 'Cuánto medicamento queda y cuándo', escenas: [
    { voz: '¿Sabías que los logaritmos sirven para saber cuándo queda cierta dosis de un medicamento en la sangre?', enfasis: 'Logaritmos y medicina' },
    { voz: 'Un paciente recibe diez miligramos. La cantidad en sangre sigue esta fórmula, con t en horas.', lineas: ['<span class="math">A(t) = 10·(0.8)<sup>t</sup></span>'] },
    { voz: 'A las tres horas quedan cinco punto doce miligramos.', lineas: ['<span class="math">A(3) = 10·0.512 = 5.12</span> mg'] },
    { voz: 'Para hallar cuándo quedan dos y medio, la incógnita está en el exponente. Aplica logaritmo natural a ambos lados.', lineas: ['<span class="math">(0.8)<sup>t</sup> = 0.25</span>', '<span class="math">t = ln(0.25)/ln(0.8)</span>'] },
    { voz: 'Eso da unas seis punto dos horas. Y la vida media, cuando queda la mitad, son unas tres punto uno horas.', lineas: ['<span class="math">t ≈ 6.21</span> h', 'Vida media ≈ 3.11 h'] } ] },
  { id: '1.15-e', titulo: 'Terremotos: por qué 1.1 de magnitud es mucho', escenas: [
    { voz: '¿Sabías que una diferencia de apenas uno punto uno en magnitud significa un sismo más de doce veces mayor?', enfasis: 'Escala logarítmica' },
    { voz: 'La magnitud de Richter es un logaritmo de la amplitud. Cada punto multiplica la amplitud por diez.', lineas: ['<span class="math">M = log(A/A₀)</span>', '<span class="math">A = A₀·10<sup>M</sup></span>'] },
    { voz: 'En 2001 hubo sismos en El Salvador de magnitud cercana a siete punto siete y seis punto seis, valores aproximados.', lineas: ['<span class="math">M₁ ≈ 7.7</span>', '<span class="math">M₂ ≈ 6.6</span>'] },
    { voz: 'La razón de amplitudes es diez a la uno punto uno, unas doce punto seis veces.', lineas: ['<span class="math">10<sup>7.7 − 6.6</sup> = 10<sup>1.1</sup> ≈ 12.6</span>'] },
    { voz: 'En energía, la diferencia es de unas cuarenta y cuatro veces. El logaritmo comprime números enormes.', lineas: ['<span class="math">10<sup>1.65</sup> ≈ 44.7</span>'] } ] }
];

window.CLIPS_2A['1.16'] = [
  { id: '1.16-a', titulo: 'Las seis razones con el triángulo 5-12-13', escenas: [
    { voz: '¿Sabías que con solo dos lados de un triángulo rectángulo puedes sacar las seis razones trigonométricas?', enfasis: 'Dos lados, seis razones' },
    { voz: 'Catetos cinco y doce. Pitágoras da la hipotenusa: raíz de veinticinco más ciento cuarenta y cuatro, que es trece.', lineas: ['<span class="math">c = √(25 + 144) = √169 = 13</span>'] },
    { voz: 'Para el ángulo opuesto al cinco, usa seno, coseno y tangente. Opuesto, adyacente, hipotenusa.', lineas: ['<span class="math">sen θ = 5/13</span>', '<span class="math">cos θ = 12/13</span>', '<span class="math">tan θ = 5/12</span>'] },
    { voz: 'Las otras tres son las recíprocas: cosecante, secante y cotangente. Solo das vuelta a cada fracción.', lineas: ['<span class="math">csc θ = 13/5</span>', '<span class="math">sec θ = 13/12</span>', '<span class="math">cot θ = 12/5</span>'] },
    { voz: 'Comprobación rápida: seno al cuadrado más coseno al cuadrado debe dar uno.', lineas: ['<span class="math">(5/13)² + (12/13)² = 1</span>'] } ] },
  { id: '1.16-b', titulo: 'Altura de una torre con una tangente', escenas: [
    { voz: '¿Sabías que con una calculadora y un ángulo puedes medir la altura de una torre sin subirte?', enfasis: 'Mide alturas con tangente' },
    { voz: 'Estás a cuarenta metros de la base de una torre en Santa Ana. El ángulo de elevación a la punta es de treinta y cinco grados.', lineas: ['Distancia: 40 m', 'Ángulo: 35°'] },
    { voz: 'Conoces el cateto adyacente y quieres el opuesto. La razón que los une es la tangente.', lineas: ['<span class="math">tan 35° = h/40</span>'] },
    { voz: 'Despeja h: cuarenta por tangente de treinta y cinco grados. La tangente vale cerca de cero punto siete.', lineas: ['<span class="math">h = 40·tan 35°</span>', '<span class="math">tan 35° ≈ 0.7002</span>'] },
    { voz: 'La torre mide unos veintiocho metros sobre tus ojos. Eso sí: calculadora en modo grados.', lineas: ['<span class="math">h ≈ 28 m</span>'] } ] },
  { id: '1.16-c', titulo: 'Dos errores de calculadora y de triángulo', escenas: [
    { voz: '¿Sabías que el mismo seno de treinta puede dar cero punto cinco o menos cero punto nueve ocho, según la calculadora?', enfasis: 'Revisa DEG o RAD' },
    { voz: 'Seno de treinta grados vale cero punto cinco. En modo radianes, la calculadora da otra cosa.', lineas: ['<span class="math">sen 30° = 0.5</span>', '<span class="math">sen 30 (RAD) ≈ −0.988</span>'] },
    { voz: 'Antes de operar, mira si dice D o G para grados. Un modo equivocado arruina todo el problema.', lineas: ['Modo grados para ángulos en °'] },
    { voz: 'Segundo error: usar seno, coseno y tangente, o Pitágoras, en un triángulo que no es rectángulo.', lineas: ['SOH-CAH-TOA: solo rectángulos'] },
    { voz: 'Si el triángulo es cualquiera, usa la ley del seno o la ley del coseno.', enfasis: 'No rectángulo: ley del seno o coseno' } ] },
  { id: '1.16-d', titulo: 'Ley del coseno: hallar ángulos con tres lados', escenas: [
    { voz: '¿Sabías que si conoces los tres lados de un triángulo puedes sacar todos sus ángulos?', enfasis: 'Tres lados, tres ángulos' },
    { voz: 'Lados siete, ocho y nueve. Empieza por el ángulo opuesto al lado mayor, el de nueve.', lineas: ['<span class="math">cos C = (a² + b² − c²)/(2ab)</span>'] },
    { voz: 'Sustituye: cuarenta y nueve más sesenta y cuatro menos ochenta y uno, entre ciento doce. Da dos séptimos.', lineas: ['<span class="math">cos C = 32/112 = 2/7</span>', '<span class="math">C ≈ 73.40°</span>'] },
    { voz: 'Con el mismo método, el ángulo opuesto al siete tiene coseno dos tercios.', lineas: ['<span class="math">cos A = 96/144 = 2/3</span>', '<span class="math">A ≈ 48.19°</span>'] },
    { voz: 'El tercero sale restando de ciento ochenta: unos cincuenta y ocho punto cuatro grados.', lineas: ['<span class="math">B ≈ 180° − 73.40° − 48.19°</span>', '<span class="math">B ≈ 58.41°</span>'] } ] },
  { id: '1.16-e', titulo: 'Antena inaccesible: dos ángulos de elevación', escenas: [
    { voz: '¿Sabías que puedes medir la altura de una antena sin llegar a su base?', enfasis: 'Doble observación' },
    { voz: 'Desde un punto mides treinta grados. Caminas cuarenta metros hacia la antena y mides cuarenta y cinco grados.', lineas: ['Primer ángulo: 30°', 'Avanzas 40 m: 45°'] },
    { voz: 'Del segundo punto, la tangente de cuarenta y cinco es uno, así que la distancia x es igual a la altura h.', lineas: ['<span class="math">tan 45° = h/x = 1</span>', '<span class="math">x = h</span>'] },
    { voz: 'Del primero, la tangente de treinta es raíz de tres sobre tres, igual a h entre h más cuarenta. Despeja h.', lineas: ['<span class="math">(√3/3)(h + 40) = h</span>', '<span class="math">h = 20(√3 + 1)</span>'] },
    { voz: 'Resultado: unos cincuenta y cuatro punto seis metros, sobre la altura de los ojos.', lineas: ['<span class="math">h ≈ 54.64 m</span>'] } ] }
];

window.CLIPS_2A['1.18'] = [
  { id: '1.18-a', titulo: 'Sucesión geométrica: razón y término general', escenas: [
    { voz: '¿Sabías que en una sucesión geométrica no se suma siempre lo mismo, se multiplica?', enfasis: 'Aquí se multiplica' },
    { voz: 'Mira tres, seis, doce, veinticuatro. Divide cada término entre el anterior y siempre sale dos.', lineas: ['<span class="math">6/3 = 12/6 = 24/12 = 2</span>', 'Razón <span class="math">r = 2</span>'] },
    { voz: 'El término general es el primer término por la razón elevada a ene menos uno.', lineas: ['<span class="math">aₙ = a₁ · r<sup>n−1</sup></span>'] },
    { voz: 'Para el octavo término: tres por dos a la siete. Dos a la siete es ciento veintiocho.', lineas: ['<span class="math">a₈ = 3 · 2<sup>7</sup> = 3 · 128</span>'] },
    { voz: 'Resultado: trescientos ochenta y cuatro. Recuerda: el exponente es uno menos que el lugar.', lineas: ['<span class="math">a₈ = 384</span>'] } ] },
  { id: '1.18-b', titulo: 'Hallar r y a₁ con solo dos términos', escenas: [
    { voz: '¿Sabías que con dos términos separados puedes reconstruir toda la sucesión geométrica?', enfasis: 'Divide un término entre otro' },
    { voz: 'Dato: el segundo término es seis y el quinto es ciento sesenta y dos, con términos positivos.', lineas: ['<span class="math">a₂ = 6</span>', '<span class="math">a₅ = 162</span>'] },
    { voz: 'Divide el quinto entre el segundo. Se cancela todo y queda la razón al cubo.', lineas: ['<span class="math">a₅/a₂ = r³</span>', '<span class="math">162/6 = 27 = r³</span>'] },
    { voz: 'La raíz cúbica de veintisiete es tres. Luego el primer término es seis entre tres, o sea dos.', lineas: ['<span class="math">r = 3</span>', '<span class="math">a₁ = 6/3 = 2</span>'] },
    { voz: 'Con eso, el séptimo término es dos por tres a la seis, que da mil cuatrocientos cincuenta y ocho.', lineas: ['<span class="math">a₇ = 2 · 3⁶ = 1458</span>'] } ] },
  { id: '1.18-c', titulo: 'Sumar términos sin sumarlos uno a uno', escenas: [
    { voz: '¿Sabías que puedes sumar los primeros términos de una geométrica con una sola fórmula?', enfasis: 'Una fórmula, cero sumas largas' },
    { voz: 'Tomemos dos, seis, dieciocho, cincuenta y cuatro. El primero es dos y la razón es tres. Queremos seis términos.', lineas: ['<span class="math">a₁ = 2,  r = 3,  n = 6</span>'] },
    { voz: 'La fórmula es el primer término por erre a la ene menos uno, entre erre menos uno.', lineas: ['<span class="math">Sₙ = a₁ · (rⁿ − 1)/(r − 1)</span>'] },
    { voz: 'Sustituye: dos por setecientos veintinueve menos uno, entre dos. El dos se cancela.', lineas: ['<span class="math">S₆ = 2 · (729 − 1)/2</span>', '<span class="math">S₆ = 728</span>'] },
    { voz: 'Verifica sumando: dos, seis, dieciocho, cincuenta y cuatro, ciento sesenta y dos y cuatrocientos ochenta y seis. Da setecientos veintiocho.', lineas: ['<span class="math">2 + 6 + 18 + 54 + 162 + 486 = 728</span>'] } ] },
  { id: '1.18-d', titulo: 'Interpolar medios geométricos', escenas: [
    { voz: '¿Sabías que puedes meter números entre dos extremos para formar una sucesión geométrica?', enfasis: 'Interpolar medios' },
    { voz: 'Pide tres medios entre dos y treinta y dos. Tres medios crean cuatro saltos, no tres.', lineas: ['3 medios = 4 saltos'] },
    { voz: 'Entonces la razón a la cuarta es treinta y dos entre dos, o sea dieciséis.', lineas: ['<span class="math">r⁴ = 32/2 = 16</span>', '<span class="math">r = 2  o  r = −2</span>'] },
    { voz: 'Con razón dos, la sucesión es dos, cuatro, ocho, dieciséis, treinta y dos.', lineas: ['<span class="math">2, 4, 8, 16, 32</span>'] },
    { voz: 'Con razón menos dos también funciona: dos, menos cuatro, ocho, menos dieciséis, treinta y dos. Hay dos respuestas.', lineas: ['<span class="math">2, −4, 8, −16, 32</span>'] } ] },
  { id: '1.18-e', titulo: 'Interés compuesto es una geométrica', escenas: [
    { voz: '¿Sabías que el dinero en una cuenta con interés compuesto crece como una sucesión geométrica?', enfasis: 'Interés compuesto = geométrica' },
    { voz: 'Cada año el saldo se multiplica por uno más la tasa. Esa es la razón de la sucesión.', lineas: ['<span class="math">M = C(1 + i)<sup>t</sup></span>', 'Razón: <span class="math">1 + i</span>'] },
    { voz: 'Ejemplo: mil dólares al cinco por ciento anual. La razón es uno punto cero cinco.', lineas: ['<span class="math">C = 1000,  i = 0.05</span>', '<span class="math">r = 1.05</span>'] },
    { voz: 'Después de tres años: mil por uno punto cero cinco al cubo.', lineas: ['<span class="math">M = 1000 · 1.05³</span>', '<span class="math">M ≈ 1157.63</span>'] },
    { voz: 'Una razón mayor que uno es crecimiento. Una razón entre cero y uno es decaimiento.', enfasis: 'r &gt; 1 crece, 0 &lt; r &lt; 1 decae' } ] }
];

window.CLIPS_2A['1.19'] = [
  { id: '1.19-a', titulo: 'Unión e intersección: cuenta sin repetir', escenas: [
    { voz: '¿Sabías que sumar los elementos de dos conjuntos casi siempre cuenta de más?', enfasis: 'Resta la intersección' },
    { voz: 'Sea A los pares del dos al ocho, y B los múltiplos de tres menores que veinte. Hay un elemento en común: el seis.', lineas: ['<span class="math">A = {2, 4, 6, 8}</span>', '<span class="math">B = {3, 6, 9, 12, 15, 18}</span>'] },
    { voz: 'La intersección es solo el seis. La unión junta todo sin repetir el seis.', lineas: ['<span class="math">A ∩ B = {6}</span>', '<span class="math">A ∪ B = {2, 3, 4, 6, 8, 9, 12, 15, 18}</span>'] },
    { voz: 'Cuatro más seis sería diez, pero la unión tiene nueve. Por eso restas la intersección.', lineas: ['<span class="math">n(A ∪ B) = 4 + 6 − 1 = 9</span>'] },
    { voz: 'Regla: antes de sumar, pregúntate si hay elementos comunes.', enfasis: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)' } ] },
  { id: '1.19-b', titulo: 'Leyes de De Morgan con un ejemplo', escenas: [
    { voz: '¿Sabías que el complemento de una unión es la intersección de los complementos?', enfasis: 'De Morgan' },
    { voz: 'Universo del uno al diez. A son los impares y B los números del uno al cinco.', lineas: ['<span class="math">A = {1, 3, 5, 7, 9}</span>', '<span class="math">B = {1, 2, 3, 4, 5}</span>'] },
    { voz: 'La unión tiene uno, dos, tres, cuatro, cinco, siete y nueve. Lo que falta del universo es seis, ocho y diez.', lineas: ['<span class="math">A ∪ B = {1, 2, 3, 4, 5, 7, 9}</span>', '<span class="math">(A ∪ B)<sup>c</sup> = {6, 8, 10}</span>'] },
    { voz: 'Ahora el otro camino: complemento de A es los pares, complemento de B es del seis al diez. Su intersección es seis, ocho y diez.', lineas: ['<span class="math">A<sup>c</sup> ∩ B<sup>c</sup> = {6, 8, 10}</span>'] },
    { voz: 'Son iguales. Al pasar el complemento, la unión se cambia por intersección, y viceversa.', lineas: ['<span class="math">(A ∪ B)<sup>c</sup> = A<sup>c</sup> ∩ B<sup>c</sup></span>'] } ] },
  { id: '1.19-c', titulo: 'Operaciones con intervalos', escenas: [
    { voz: '¿Sabías que con intervalos solo importa si cada extremo está incluido o no?', enfasis: 'Fíjate en los extremos' },
    { voz: 'Sea A el intervalo abierto en menos tres y cerrado en cinco. B es cerrado en uno y abierto en ocho.', lineas: ['<span class="math">A = ]−3, 5]</span>', '<span class="math">B = [1, 8[</span>'] },
    { voz: 'La intersección es lo que comparten: de uno a cinco, con ambos extremos incluidos.', lineas: ['<span class="math">A ∩ B = [1, 5]</span>'] },
    { voz: 'La unión cubre todo, desde menos tres hasta ocho, sin incluir los extremos.', lineas: ['<span class="math">A ∪ B = ]−3, 8[</span>'] },
    { voz: 'Las diferencias: A menos B termina antes del uno, y B menos A empieza después del cinco.', lineas: ['<span class="math">A − B = ]−3, 1[</span>', '<span class="math">B − A = ]5, 8[</span>'] } ] },
  { id: '1.19-d', titulo: 'Venn: empieza por el centro', escenas: [
    { voz: '¿Sabías que el error número uno en los diagramas de Venn es poner el total donde va solo un conjunto?', enfasis: 'Primero llena el centro' },
    { voz: 'En una pupusería de Santa Ana se encuestó a sesenta clientes. Treinta y cinco pidieron queso, veintiocho revueltas, y diez ambas.', lineas: ['Total: 60', 'Queso: 35  Revueltas: 28', 'Ambas: 10'] },
    { voz: 'El treinta y cinco incluye a los diez del centro. No lo escribas en solo queso. Resta primero.', lineas: ['Solo queso: <span class="math">35 − 10 = 25</span>', 'Solo revueltas: <span class="math">28 − 10 = 18</span>'] },
    { voz: 'Suma las tres regiones: veinticinco, diez y dieciocho, son cincuenta y tres.', lineas: ['<span class="math">25 + 10 + 18 = 53</span>'] },
    { voz: 'Los que no pidieron ninguna son sesenta menos cincuenta y tres, o sea siete.', lineas: ['<span class="math">60 − 53 = 7</span>'] } ] },
  { id: '1.19-e', titulo: 'Cuántos estudiantes no están en ningún club', escenas: [
    { voz: '¿Sabías que la fórmula de la unión sirve para saber a quién no está llegando una actividad escolar?', enfasis: 'Conjuntos en un instituto' },
    { voz: 'Un instituto de Santa Ana tiene doscientos cuarenta estudiantes. Ciento cincuenta están en ciencias, ciento veinte en arte y sesenta en ambos.', lineas: ['<span class="math">n(U) = 240</span>', '<span class="math">n(C) = 150,  n(A) = 120</span>', '<span class="math">n(C ∩ A) = 60</span>'] },
    { voz: 'En al menos un club: ciento cincuenta más ciento veinte menos sesenta, son doscientos diez.', lineas: ['<span class="math">n(C ∪ A) = 210</span>'] },
    { voz: 'Sin club hay doscientos cuarenta menos doscientos diez: treinta estudiantes.', lineas: ['<span class="math">240 − 210 = 30</span>'] },
    { voz: 'Comprobación: noventa solo ciencias, sesenta solo arte, sesenta en ambos y treinta sin club suman doscientos cuarenta.', lineas: ['<span class="math">90 + 60 + 60 + 30 = 240</span>'] } ] }
];
