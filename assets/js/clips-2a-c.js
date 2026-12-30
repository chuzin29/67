/* clips-2a-c.js — clips de 2.º año, temas 1.17 a 1.24 (clave = id del tema). */
window.CLIPS_2A = window.CLIPS_2A || {};

window.CLIPS_2A['1.17'] = [
  { id: '1.17-a', titulo: 'Sucesión aritmética: suma siempre lo mismo', escenas: [
    { voz: '¿Sabías que puedes hallar el término 15 de una sucesión sin escribir los 14 anteriores?', enfasis: 'Sin escribirlos todos' },
    { voz: 'Mira 5, 9, 13, 17. Resta cada término menos el anterior. Siempre da 4.', lineas: ['<span class="math">9 − 5 = 4</span>', '<span class="math">13 − 9 = 4</span>', '<span class="math">17 − 13 = 4</span>'] },
    { voz: 'Ese número fijo se llama diferencia, d. Si siempre es igual, la sucesión es aritmética.', lineas: ['<span class="math">d = aₙ − aₙ₋₁</span>', 'Aquí <span class="math">d = 4</span>'] },
    { voz: 'El término general es el primero, más d por n menos 1.', lineas: ['<span class="math">aₙ = a₁ + d(n − 1)</span>'] },
    { voz: 'Para el término 15: 5 más 4 por 14, que da 61. Un solo cálculo.', lineas: ['<span class="math">a₁₅ = 5 + 4(14) = 61</span>'] } ] },
  { id: '1.17-b', titulo: 'Ejemplo: a₃ = 11 y a₇ = 27', escenas: [
    { voz: 'Te dan el tercer término, 11, y el séptimo, 27. Hay que hallar el primero, d y el término 20.', enfasis: '<span class="math">a₃ = 11</span> y <span class="math">a₇ = 27</span>' },
    { voz: 'Entre la posición 3 y la 7 hay 4 saltos. El valor subió 16.', lineas: ['<span class="math">7 − 3 = 4</span> saltos', '<span class="math">27 − 11 = 16</span>'] },
    { voz: 'Entonces cada salto vale 16 entre 4: d es 4.', lineas: ['<span class="math">d = 16/4 = 4</span>'] },
    { voz: 'Retrocede desde el tercer término dos saltos: 11 menos 8 es 3.', lineas: ['<span class="math">a₁ = 11 − 2(4) = 3</span>'] },
    { voz: 'Ahora el término 20: 3 más 4 por 19, que son 79.', lineas: ['<span class="math">a₂₀ = 3 + 4(19) = 79</span>'] } ] },
  { id: '1.17-c', titulo: '¿Está el 100 en la sucesión 7, 12, 17…?', escenas: [
    { voz: '¿Es 102 un término de la sucesión 7, 12, 17, 22? ¿Y el 100?', enfasis: '<span class="math">7, 12, 17, 22, …</span>' },
    { voz: 'Primero los datos: el primer término es 7 y la diferencia es 5.', lineas: ['<span class="math">a₁ = 7</span>, <span class="math">d = 5</span>'] },
    { voz: 'Para 102 despejas n. Da 20. Es entero, así que sí es el término 20.', lineas: ['<span class="math">102 = 7 + 5(n − 1)</span>', '<span class="math">n = 20</span>'] },
    { voz: 'Para 100 sale n igual a 19.6. La posición debe ser un entero, así que el 100 no pertenece.', lineas: ['<span class="math">100 = 7 + 5(n − 1)</span>', '<span class="math">n = 19.6</span>', 'No es entero: no pertenece'] },
    { voz: 'Regla: si n sale con decimales, ese número no está en la sucesión.', enfasis: 'n debe ser entero' } ] },
  { id: '1.17-d', titulo: 'Suma de los primeros 25 términos', escenas: [
    { voz: 'Sumar 25 términos uno por uno es una locura. Hay una fórmula que lo resuelve rápido.', enfasis: '<span class="math">Sₙ = n/2 · (a₁ + aₙ)</span>' },
    { voz: 'Tomemos 4, 7, 10, 13. El primero es 4, d es 3 y n es 25.', lineas: ['<span class="math">a₁ = 4</span>, <span class="math">d = 3</span>, <span class="math">n = 25</span>'] },
    { voz: 'Primero el último término: 4 más 3 por 24, que da 76.', lineas: ['<span class="math">a₂₅ = 4 + 3(24) = 76</span>'] },
    { voz: 'Ahora la suma: 25 medios por 4 más 76, o sea 25 medios por 80.', lineas: ['<span class="math">S₂₅ = 25/2 · 80</span>', '<span class="math">S₂₅ = 1000</span>'] },
    { voz: 'Truco: suma extremos, multiplica por n y divide entre 2.', enfasis: 'Extremos × n ÷ 2' } ] },
  { id: '1.17-e', titulo: 'Error común: usar n en vez de n − 1', escenas: [
    { voz: 'El error número uno en sucesiones aritméticas: escribir a1 más d por n.', enfasis: '<span class="math">aₙ = a₁ + dn</span> ✗' },
    { voz: 'Con esa fórmula, todos los términos se corren una posición. Ya no coincide con la sucesión.', lineas: ['Correcta: <span class="math">aₙ = a₁ + d(n − 1)</span>'] },
    { voz: 'Prueba rápida: pon n igual a 1. Debe darte exactamente el primer término.', lineas: ['<span class="math">n = 1 ⇒ a₁ + d(0) = a₁</span>'] },
    { voz: 'Otro error: restar al revés. Siempre el de adelante menos el de atrás.', lineas: ['<span class="math">d = aₙ − aₙ₋₁</span>'] },
    { voz: 'Haz la prueba con n igual a 1 y te ahorras puntos perdidos.', enfasis: 'Prueba con n = 1' } ] },
  { id: '1.17-f', titulo: 'Ahorro que crece: de 10 en 10… de 5 en 5', escenas: [
    { voz: 'Mario ahorra 10 dólares el primer mes y cada mes deposita 5 más. ¿Cuánto lleva en dos años?', enfasis: '10, 15, 20, …' },
    { voz: 'Es aritmética con primer término 10 y d igual a 5. El mes 24 deposita 125 dólares.', lineas: ['<span class="math">a₂₄ = 10 + 5(23) = 125</span>'] },
    { voz: 'Suma de 24 meses: 24 medios por 10 más 125, o sea 12 por 135.', lineas: ['<span class="math">S₂₄ = 12 · 135 = 1620</span>'] },
    { voz: 'Y supera los 500 dólares al mes 13: en el mes 12 lleva 450, en el 13 lleva 520.', lineas: ['<span class="math">S₁₂ = 450</span>', '<span class="math">S₁₃ = 520</span>'] },
    { voz: 'Lo mismo sirve para filas de butacas o escalones que aumentan igual.', enfasis: 'Aumento fijo: aritmética' } ] }
];
