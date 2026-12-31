/* clips-2a-e.js — clips de 2.º año, temas 1.20 a 1.24 (clave = id del tema). */
window.CLIPS_2A = window.CLIPS_2A || {};

window.CLIPS_2A['1.20'] = [
  { id: '1.20-a', titulo: 'Multiplicar o sumar al contar', escenas: [
    { voz: '¿Sabías que puedes contar miles de opciones sin listar ninguna? Solo necesitas saber cuándo multiplicar y cuándo sumar.', enfasis: 'Contar sin listar' },
    { voz: 'Si haces varias elecciones una tras otra, se multiplica. Tres camisas, cuatro pantalones y dos pares de zapatos.', lineas: ['<span class="math">3 · 4 · 2 = 24</span>', 'Pasos sucesivos: multiplica'] },
    { voz: 'Son veinticuatro maneras de vestirte, y ni tuviste que dibujarlas.', enfasis: '24 maneras' },
    { voz: 'Si en cambio eliges una cosa o la otra, se suma. Tres rutas de bus o dos de microbús: cinco formas de llegar.', lineas: ['<span class="math">3 + 2 = 5</span>', 'Alternativas excluyentes: suma'] },
    { voz: 'Regla rápida: varios pasos seguidos, multiplica. Una opción o la otra, suma.', enfasis: 'Pasos: ×. Opciones: +' } ] },
  { id: '1.20-b', titulo: 'Factorial y podio de 8 corredores', escenas: [
    { voz: 'En una carrera hay ocho corredores. ¿De cuántas formas pueden quedar primero, segundo y tercero?', enfasis: '8 corredores, 3 lugares' },
    { voz: 'Aquí el orden importa y nadie se repite. Es una permutación de ocho tomados de tres.', lineas: ['<span class="math">P(8, 3) = 8!/5!</span>'] },
    { voz: 'Primer lugar, ocho opciones. Segundo, siete. Tercero, seis. Eso es lo que queda al simplificar el factorial.', lineas: ['<span class="math">8 · 7 · 6</span>'] },
    { voz: 'Ocho por siete por seis da trescientos treinta y seis podios distintos.', enfasis: '<span class="math">336</span> podios' },
    { voz: 'Y si ordenas a las cinco personas completas, es cinco factorial: ciento veinte filas.', lineas: ['<span class="math">5! = 120</span>'] } ] },
  { id: '1.20-c', titulo: 'Error: cancelar mal los factoriales', escenas: [
    { voz: '¿Sabías que muchos estudiantes calculan mal ocho factorial entre seis factorial?', enfasis: '<span class="math">8!/6!</span>' },
    { voz: 'El error típico es cancelar y dejar ocho sextos, como si el factorial se pudiera quitar.', lineas: ['<span class="math">8!/6! = 8/6</span>', 'Incorrecto'] },
    { voz: 'Hay que expandir. Ocho factorial es ocho por siete por seis factorial, y el seis factorial se cancela.', lineas: ['<span class="math">8!/6! = 8 · 7 · 6!/6!</span>'] },
    { voz: 'Lo que sobrevive es ocho por siete: cincuenta y seis.', enfasis: '<span class="math">8 · 7 = 56</span>' },
    { voz: 'Truco: expande solo el factorial grande hasta llegar al pequeño, y cancela.', enfasis: 'Expande hasta el menor' } ] },
  { id: '1.20-d', titulo: 'Candado de 4 dígitos y restricciones', escenas: [
    { voz: '¿Cuántos códigos puede tener un candado de cuatro dígitos? Depende de las reglas.', enfasis: 'Candado de 4 dígitos' },
    { voz: 'Si puedes repetir dígitos, cada posición tiene diez opciones: diez a la cuatro, diez mil códigos.', lineas: ['<span class="math">10⁴ = 10 000</span>'] },
    { voz: 'Si no se repite ninguno, bajan las opciones en cada posición: diez, nueve, ocho, siete. Son cinco mil cuarenta.', lineas: ['<span class="math">10 · 9 · 8 · 7 = 5040</span>'] },
    { voz: 'Ahora el primer dígito no puede ser cero. Empieza por la posición con restricción: nueve opciones. Luego nueve, ocho y siete.', lineas: ['<span class="math">9 · 9 · 8 · 7 = 4536</span>'] },
    { voz: 'Regla útil: llena primero la posición que tiene la condición.', enfasis: 'Primero la restricción' } ] }
];

window.CLIPS_2A['1.21'] = [
  { id: '1.21-a', titulo: 'Combinación o permutación', escenas: [
    { voz: '¿Sabías que formar un comité de tres personas se cuenta distinto que repartir presidente, secretario y tesorero?', enfasis: 'El orden decide' },
    { voz: 'Si los cargos son distintos, el orden importa: es una permutación. Con diez estudiantes serían setecientas veinte.', lineas: ['<span class="math">P(10, 3) = 720</span>'] },
    { voz: 'Pero en un comité sin cargos, Ana, Luis y Marta es el mismo grupo en cualquier orden. Cada grupo se contó seis veces.', lineas: ['<span class="math">3! = 6</span> órdenes por grupo'] },
    { voz: 'Divide entre tres factorial y obtienes la combinación: ciento veinte comités.', lineas: ['<span class="math">C(10, 3) = 720/6 = 120</span>'] },
    { voz: 'Pregúntate siempre: si cambio el orden, ¿es el mismo resultado? Si sí, combinación.', enfasis: '¿Importa el orden?' } ] },
  { id: '1.21-b', titulo: 'Partidos de un torneo de 8 equipos', escenas: [
    { voz: 'Ocho equipos de fútbol, y cada pareja juega un solo partido. ¿Cuántos partidos son?', enfasis: '8 equipos' },
    { voz: 'Un partido es una pareja sin orden: Águilas contra Tigres es lo mismo que Tigres contra Águilas.', lineas: ['<span class="math">C(8, 2)</span>'] },
    { voz: 'Calcula ocho por siete entre dos.', lineas: ['<span class="math">C(8, 2) = (8 · 7)/2</span>', '<span class="math">= 28</span>'] },
    { voz: 'Son veintiocho partidos. Con ida y vuelta se duplica: cincuenta y seis.', lineas: ['<span class="math">2 · 28 = 56 = P(8, 2)</span>'] },
    { voz: 'Fíjate: con ida y vuelta el orden indica quién es local, y por eso vuelve la permutación.', enfasis: 'Ida y vuelta: orden importa' } ] },
  { id: '1.21-c', titulo: 'Comités con composición exacta', escenas: [
    { voz: 'Un club tiene seis hombres y cinco mujeres. ¿Cuántos comités de cuatro, con dos hombres y dos mujeres?', enfasis: '2 hombres y 2 mujeres' },
    { voz: 'Primero elige a los hombres: seis tomados de dos, quince formas.', lineas: ['<span class="math">C(6, 2) = 15</span>'] },
    { voz: 'Después las mujeres: cinco tomadas de dos, diez formas.', lineas: ['<span class="math">C(5, 2) = 10</span>'] },
    { voz: 'Eliges hombres y mujeres a la vez, así que se multiplica. No se suma.', lineas: ['<span class="math">15 · 10 = 150</span>', 'Error: <span class="math">15 + 10</span>'] },
    { voz: 'Ciento cincuenta comités. Grupos distintos que se eligen juntos, multiplican.', enfasis: '150 comités' } ] },
  { id: '1.21-d', titulo: 'Al menos uno: usa el complemento', escenas: [
    { voz: 'De doce estudiantes, siete chicas y cinco chicos, se escogen cuatro. Debe haber al menos una chica.', enfasis: 'Al menos una chica' },
    { voz: 'Contar uno, dos, tres y cuatro chicas es largo. Mejor cuenta lo contrario: cero chicas.', lineas: ['Total − ninguna'] },
    { voz: 'El total sin condición es doce tomados de cuatro: cuatrocientos noventa y cinco.', lineas: ['<span class="math">C(12, 4) = 495</span>'] },
    { voz: 'Cero chicas significa cuatro chicos de cinco: solo cinco casos.', lineas: ['<span class="math">C(5, 4) = 5</span>'] },
    { voz: 'Resta y listo: cuatrocientas noventa formas.', enfasis: '<span class="math">495 − 5 = 490</span>' } ] },
  { id: '1.21-e', titulo: 'Brigada de emergencia cerca del volcán', escenas: [
    { voz: 'Una comunidad cerca del volcán de San Miguel forma una brigada de cinco. Hay ocho adultos y seis jóvenes.', enfasis: 'Brigada de 5 personas' },
    { voz: 'El reglamento pide al menos dos jóvenes. Calcula el total y resta lo que no cumple.', lineas: ['<span class="math">C(14, 5) = 2002</span>'] },
    { voz: 'No cumplen cero jóvenes, que son cincuenta y seis, y un joven, que son seis por setenta: cuatrocientas veinte.', lineas: ['0 jóvenes: <span class="math">C(8, 5) = 56</span>', '1 joven: <span class="math">6 · 70 = 420</span>'] },
    { voz: 'Dos mil dos menos cincuenta y seis menos cuatrocientas veinte da mil quinientas veintiséis brigadas válidas.', enfasis: '<span class="math">2002 − 56 − 420 = 1526</span>' },
    { voz: 'Comprobación: sumando los casos de dos a cinco jóvenes también sale mil quinientos veintiséis.', lineas: ['<span class="math">840 + 560 + 120 + 6</span>'] } ] }
];

window.CLIPS_2A['1.22'] = [
  { id: '1.22-a', titulo: 'La probabilidad es casos favorables entre posibles', escenas: [
    { voz: '¿Sabías que casi toda la probabilidad básica se reduce a una división? Casos favorables entre casos posibles.', enfasis: 'Favorables ÷ posibles' },
    { voz: 'Lanzas un dado. El espacio muestral tiene seis resultados: del uno al seis.', lineas: ['<span class="math">S = {1, 2, 3, 4, 5, 6}</span>'] },
    { voz: '¿Cuál es la probabilidad de un número primo? Los primos son dos, tres y cinco. El uno no es primo.', lineas: ['Primos: 2, 3, 5', '<span class="math">n(A) = 3</span>'] },
    { voz: 'Tres entre seis es un medio. Cincuenta por ciento de probabilidad.', lineas: ['<span class="math">P(A) = 3/6 = 1/2</span>'] },
    { voz: 'Recuerda: una probabilidad siempre está entre cero y uno. Si te sale mayor que uno, revisa.', enfasis: '<span class="math">0 ≤ P ≤ 1</span>' } ] },
  { id: '1.22-b', titulo: 'As o corazón: no cuentes dos veces', escenas: [
    { voz: 'Sacas una carta de la baraja de cincuenta y dos. ¿Probabilidad de que sea as o corazón?', enfasis: 'As o corazón' },
    { voz: 'Hay cuatro ases y trece corazones. Si sumas cuatro y trece, te falta algo.', lineas: ['<span class="math">4/52 + 13/52</span>'] },
    { voz: 'El as de corazones está en los dos grupos y lo contaste dos veces. Hay que restarlo una vez.', lineas: ['<span class="math">P(as y corazón) = 1/52</span>'] },
    { voz: 'Entonces cuatro más trece menos uno, entre cincuenta y dos. Dieciséis cincuenta y dosavos.', lineas: ['<span class="math">4/52 + 13/52 − 1/52 = 16/52</span>'] },
    { voz: 'Simplificado es cuatro trece avos, casi treinta y uno por ciento. Siempre resta la intersección.', enfasis: '<span class="math">4/13 ≈ 0.308</span>' } ] },
  { id: '1.22-c', titulo: 'Dos dados: 36 casos, no 11', escenas: [
    { voz: '¿Sabías que al lanzar dos dados las sumas no tienen la misma probabilidad?', enfasis: 'Sumas no equiprobables' },
    { voz: 'Hay seis por seis, treinta y seis resultados igual de probables. La suma siete tiene seis formas; la suma dos, solo una.', lineas: ['Suma 7: 6 casos', 'Suma 2: 1 caso'] },
    { voz: 'Veamos suma ocho o dobles. Suma ocho tiene cinco casos y los dobles tienen seis.', lineas: ['Suma 8: 5 casos', 'Dobles: 6 casos'] },
    { voz: 'El cuatro cuatro cuenta en ambos, así que se resta una vez: cinco más seis menos uno, diez casos.', lineas: ['<span class="math">5 + 6 − 1 = 10</span>'] },
    { voz: 'Diez entre treinta y seis es cinco dieciochoavos. Cuenta siempre sobre los treinta y seis pares.', enfasis: '<span class="math">P = 5/18</span>' } ] },
  { id: '1.22-d', titulo: 'Truco: al menos uno es uno menos ninguno', escenas: [
    { voz: 'En un grupo hay seis mujeres y cuatro hombres. Eliges tres al azar. ¿Probabilidad de al menos una mujer?', enfasis: 'Al menos una mujer' },
    { voz: 'Calcular uno, dos y tres mujeres es largo. El complemento es ninguna mujer: tres hombres.', lineas: ['<span class="math">P = 1 − P(ninguna)</span>'] },
    { voz: 'Casos posibles: diez tomados de tres, ciento veinte. Tres hombres: cuatro tomados de tres, cuatro casos.', lineas: ['<span class="math">C(10, 3) = 120</span>', '<span class="math">C(4, 3) = 4</span>'] },
    { voz: 'Cuatro entre ciento veinte es un treinta avos. Entonces uno menos un treinta avos.', lineas: ['<span class="math">1 − 1/30 = 29/30</span>'] },
    { voz: 'Casi noventa y siete por ciento. Cada vez que veas al menos uno, piensa en el complemento.', enfasis: '<span class="math">29/30 ≈ 0.967</span>' } ] },
  { id: '1.22-e', titulo: 'Control de calidad de lámparas', escenas: [
    { voz: 'Una ferretería recibe veinte lámparas LED y cuatro están defectuosas. El encargado prueba tres.', enfasis: '20 lámparas, 4 defectuosas' },
    { voz: 'Rechaza la caja si encuentra al menos una defectuosa. ¿Qué tan probable es? Usa el complemento.', lineas: ['P(rechazar) = 1 − P(aceptar)'] },
    { voz: 'Aceptar significa que las tres sean buenas. Hay dieciséis buenas: dieciséis tomadas de tres, quinientas sesenta, entre mil ciento cuarenta.', lineas: ['<span class="math">C(16, 3)/C(20, 3)</span>', '<span class="math">560/1140 = 28/57</span>'] },
    { voz: 'Entonces rechazar es uno menos veintiocho cincuenta y sieteavos: veintinueve cincuenta y sieteavos, cerca de cincuenta y uno por ciento.', lineas: ['<span class="math">29/57 ≈ 0.509</span>'] },
    { voz: 'Con veinte por ciento de lámparas malas, revisar solo tres detecta el problema apenas la mitad de las veces.', enfasis: 'Revisar más piezas ayuda' } ] }
];

window.CLIPS_2A['1.23'] = [
  { id: '1.23-a', titulo: 'Condicional: cambia el universo', escenas: [
    { voz: '¿Sabías que saber algo de antemano cambia una probabilidad? Eso es la probabilidad condicional.', enfasis: 'Información que cambia todo' },
    { voz: 'Lanzas dos dados y te dicen que la suma fue ocho. Solo quedan cinco casos posibles.', lineas: ['(2,6) (3,5) (4,4) (5,3) (6,2)'] },
    { voz: '¿Probabilidad de que sean dobles? De esos cinco casos, solo el cuatro cuatro cumple.', lineas: ['<span class="math">P(A | B) = 1/5</span>'] },
    { voz: 'Sin la pista, la probabilidad de dobles era uno entre seis. Con la pista sube a un quinto.', lineas: ['<span class="math">1/6 → 1/5</span>'] },
    { voz: 'La probabilidad condicional se calcula dividiendo entre el total de lo que ya sabes.', enfasis: 'Divide entre lo dado' } ] },
  { id: '1.23-b', titulo: 'Con reemplazo y sin reemplazo', escenas: [
    { voz: 'Una urna tiene cinco bolas rojas y tres azules. Sacas dos seguidas. ¿Probabilidad de que ambas sean rojas?', enfasis: '5 rojas, 3 azules' },
    { voz: 'Sin reemplazo, la urna cambia. La primera roja es cinco octavos. Luego quedan cuatro rojas de siete bolas.', lineas: ['<span class="math">5/8 · 4/7 = 5/14</span>'] },
    { voz: 'Con reemplazo, devuelves la bola y la urna queda igual: cinco octavos otra vez.', lineas: ['<span class="math">5/8 · 5/8 = 25/64</span>'] },
    { voz: 'Cinco catorceavos contra veinticinco sesenta y cuatroavos. Sin reemplazo es un poco menos probable.', lineas: ['<span class="math">0.357</span> frente a <span class="math">0.391</span>'] },
    { voz: 'Regla: al segundo factor ponle la urna ya actualizada.', enfasis: 'Actualiza la urna' } ] },
  { id: '1.23-c', titulo: 'Error: P(A dado B) no es P(B dado A)', escenas: [
    { voz: 'En un grupo de ciento cincuenta estudiantes, cincuenta mujeres y cuarenta hombres prefieren pupusas. Ojo con lo que se pide.', enfasis: 'Mujer dado pupusas' },
    { voz: 'Si prefiere pupusas, el espacio son los noventa que las prefieren. De ellos, cincuenta son mujeres.', lineas: ['<span class="math">P(mujer | pupusas) = 50/90 = 5/9</span>'] },
    { voz: 'Pero si es mujer, el espacio son las ochenta mujeres. Cincuenta de ellas prefieren pupusas.', lineas: ['<span class="math">P(pupusas | mujer) = 50/80 = 5/8</span>'] },
    { voz: 'Cinco novenos no es cinco octavos. Son preguntas distintas con totales distintos.', enfasis: '<span class="math">5/9 ≠ 5/8</span>' },
    { voz: 'Truco: lo que va después de la barra es el total por el que divides.', lineas: ['Después de la barra: total'] } ] },
  { id: '1.23-d', titulo: 'Independientes no es lo mismo que excluyentes', escenas: [
    { voz: '¿Sabías que independiente y excluyente casi son opuestos? Mucha gente los confunde.', enfasis: 'No son lo mismo' },
    { voz: 'Excluyentes significa que no pueden ocurrir juntos. Independientes significa que uno no afecta al otro.', lineas: ['Excluyentes: no ocurren juntos', 'Independientes: no se afectan'] },
    { voz: 'Para probar independencia compara la intersección con el producto. Con dos dados, A es primer dado par y B es suma siete.', lineas: ['<span class="math">P(A ∩ B) = 3/36 = 1/12</span>', '<span class="math">P(A) · P(B) = 1/2 · 1/6 = 1/12</span>'] },
    { voz: 'Coinciden: independientes. Con suma ocho no coinciden: tres treinta y seis contra cinco setenta y dos.', lineas: ['<span class="math">6/72 ≠ 5/72</span>', 'Suma 8: dependientes'] },
    { voz: 'Si dos eventos con probabilidad positiva son excluyentes, nunca son independientes.', enfasis: 'No ambas a la vez' } ] },
  { id: '1.23-e', titulo: 'Dos sensores en un volcán', escenas: [
    { voz: 'En el volcán de Santa Ana hay dos sensores independientes. Uno detecta con probabilidad cero punto noventa; el otro, cero punto ochenta y cinco.', enfasis: '0.90 y 0.85' },
    { voz: 'Que ambos detecten: por independencia se multiplica. Cero punto noventa por cero punto ochenta y cinco.', lineas: ['<span class="math">0.90 · 0.85 = 0.765</span>'] },
    { voz: 'Para al menos uno, usa el complemento: ninguno detecta es cero punto diez por cero punto quince.', lineas: ['<span class="math">0.10 · 0.15 = 0.015</span>', '<span class="math">1 − 0.015 = 0.985</span>'] },
    { voz: 'Un sensor solo falla diez o quince por ciento. El sistema doble falla solo uno punto cinco por ciento.', enfasis: 'Falla: 1.5 %' },
    { voz: 'Por eso los sistemas de seguridad usan varios sensores independientes.', lineas: ['Redundancia = más seguridad'] } ] }
];

window.CLIPS_2A['1.24'] = [
  { id: '1.24-a', titulo: 'Bayes: de efecto a causa', escenas: [
    { voz: '¿Sabías que el teorema de Bayes sirve para ir hacia atrás? Del efecto observado a su causa más probable.', enfasis: 'Del efecto a la causa' },
    { voz: 'Casi siempre te dan la probabilidad del efecto dada la causa. Por ejemplo, el porcentaje de piezas defectuosas de cada máquina.', lineas: ['Dato: <span class="math">P(efecto | causa)</span>'] },
    { voz: 'Pero lo que quieres saber es lo contrario: encontré una pieza defectuosa, ¿de qué máquina vino?', lineas: ['Pides: <span class="math">P(causa | efecto)</span>'] },
    { voz: 'Eso se calcula con el camino de la causa dividido entre todos los caminos que llevan al efecto.', lineas: ['<span class="math">P(A | B) = P(A) · P(B | A)/P(B)</span>'] },
    { voz: 'Antes de empezar, escribe cuál es dato y cuál es incógnita.', enfasis: 'Dato e incógnita' } ] },
  { id: '1.24-b', titulo: 'Dos máquinas, una pieza defectuosa', escenas: [
    { voz: 'La máquina A hace sesenta por ciento de las piezas y falla dos por ciento. La B hace cuarenta por ciento y falla cinco.', enfasis: 'A: 60 % y 2 %. B: 40 % y 5 %' },
    { voz: 'Saca una pieza defectuosa. Primero calcula cada camino del árbol.', lineas: ['<span class="math">0.6 · 0.02 = 0.012</span>', '<span class="math">0.4 · 0.05 = 0.020</span>'] },
    { voz: 'La suma de los caminos es la probabilidad total de defectuosa: cero punto cero treinta y dos.', lineas: ['<span class="math">P(D) = 0.032</span>'] },
    { voz: 'Ahora divide cada camino entre el total. La máquina A: tres octavos. La B: cinco octavos.', lineas: ['<span class="math">P(A | D) = 0.012/0.032 = 3/8</span>', '<span class="math">P(B | D) = 5/8</span>'] },
    { voz: 'Aunque A produce más, la B es más probable culpable. Y las dos suman uno.', enfasis: '<span class="math">3/8 + 5/8 = 1</span>' } ] },
  { id: '1.24-c', titulo: 'Filtro de spam', escenas: [
    { voz: 'Treinta por ciento de los correos de una empresa son spam. El filtro marca como spam el ochenta por ciento de ellos.', enfasis: '30 % spam' },
    { voz: 'Pero también marca por error cinco por ciento de los legítimos. Si un correo fue marcado, ¿es de verdad spam?', lineas: ['Marca spam: 80 %', 'Marca legítimos: 5 %'] },
    { voz: 'Camino spam marcado: cero punto tres por cero punto ocho. Camino legítimo marcado: cero punto siete por cero punto cero cinco.', lineas: ['<span class="math">0.3 · 0.8 = 0.24</span>', '<span class="math">0.7 · 0.05 = 0.035</span>'] },
    { voz: 'El total de marcados es cero punto doscientos setenta y cinco. Dividiendo, sale ochenta y siete por ciento.', lineas: ['<span class="math">0.24/0.275 ≈ 0.873</span>'] },
    { voz: 'Entonces casi nueve de cada diez correos marcados sí son spam.', enfasis: '87.3 %' } ] },
  { id: '1.24-d', titulo: 'Error de la tasa base', escenas: [
    { voz: '¿Sabías que una prueba con noventa y cinco por ciento de acierto puede equivocarse la mayoría de las veces al dar positivo?', enfasis: 'Prueba de 95 %, ¿pero y la tasa base?' },
    { voz: 'Una enfermedad afecta al uno por ciento. La prueba da positivo al noventa y cinco por ciento de enfermos y al diez por ciento de sanos.', lineas: ['Enfermos: 1 %', 'Falsos positivos: 10 %'] },
    { voz: 'Enfermo y positivo: cero punto cero cero noventa y cinco. Sano y positivo: cero punto noventa y nueve por cero punto diez.', lineas: ['<span class="math">0.01 · 0.95 = 0.0095</span>', '<span class="math">0.99 · 0.10 = 0.099</span>'] },
    { voz: 'Dividiendo el camino del enfermo entre el total de positivos, sale apenas ocho punto setenta y seis por ciento.', enfasis: '<span class="math">0.0095/0.1085 ≈ 8.76 %</span>' },
    { voz: 'Si la enfermedad es rara, hay muchos más sanos que enfermos, y los falsos positivos pesan. No ignores la tasa base.', lineas: ['Enfermedad rara: pesa la tasa base'] } ] },
  { id: '1.24-e', titulo: 'Prueba de dengue: lluvia contra sequía', escenas: [
    { voz: 'Una unidad de salud usa una prueba rápida de dengue. Da positivo en noventa por ciento de enfermos y en cinco por ciento de sanos.', enfasis: 'Misma prueba, dos épocas' },
    { voz: 'En la época lluviosa, doce por ciento de los pacientes con fiebre tienen dengue. Un positivo es casi setenta y uno por ciento confiable.', lineas: ['<span class="math">0.108/0.152 ≈ 0.711</span>'] },
    { voz: 'En la época seca, solo dos por ciento tienen dengue. Ahora un positivo es apenas veintisiete por ciento confiable.', lineas: ['<span class="math">0.018/0.067 ≈ 0.269</span>'] },
    { voz: 'La prueba es la misma. Cambió la probabilidad previa, la prevalencia del momento.', enfasis: 'Cambió la prevalencia' },
    { voz: 'Por eso, en época seca, un positivo se confirma con otra prueba antes de actuar.', lineas: ['Interpreta según el contexto'] } ] }
];
