# Precálculo 67

Sitio web interactivo para aprender, practicar y evaluarte en **Precálculo (1.º y 2.º año)** y **Cálculo (3.er año)** de Bachillerato.

> **Esta página está basada en el programa de estudio del MINED de El Salvador, con el fin de ayudar a los estudiantes a aprender más fácilmente la materia de matemática. Creada por Brandon de Jesús y Jimena con ayuda de Claude.**
>
> **Esta página no contiene respuestas ni soluciones de exámenes: solo busca ayudar a aprender los temas.**

Todo en una sola página, sin dependencias ni instalación: https://chuzin29.github.io/67/

## 📌 Nota para quien mantiene el repo: nuevas mascotas (25/11/2026, Jimena)

Se agregó un equipo de mascotas que ayudan en los tres años. Cheuscita se mantiene.

| Mascota | Oficio | Dónde ayuda | Qué hace |
| --- | --- | --- | --- |
| Pugsito | Constructor | Ejercicios | Muestra la solución un paso cada vez |
| Rockytos | Bomberos | Ejemplos, ejercicios, examen | Errores comunes; en examen apaga 2 opciones o da el primer paso |
| Mamoi | Cocinera | Ejemplos, ejercicios, examen | Fórmulas del tema |
| Rovin | Detective | Ejemplos, ejercicios | Datos del enunciado y primera pista |
| Manchita | Auditora | Ejercicios | Lista para revisar tu respuesta |
| Manchita y Rovin | Agentes | Examen | Mensajes durante la pregunta y el resultado |

**Ampliación (v3):** botón flotante «Ayuda» dentro de cada tema (actúa sobre el ejercicio en pantalla o lleva a Práctica), sonidos distintos por acción, y Manchita permite comparar la respuesta y marcar el ejercicio como dominado. Versiones actuales: `mascotas.js?v=3`, `style.css?v=32`.

**Resumen de Cheuscita (v4):** en la pestaña Video, Cheuscita muestra el resumen, puntos importantes, fórmulas y errores comunes. Se genera con los datos de cada tema (no es una transcripción del video). Versiones actuales: `mascotas.js?v=4`, `style.css?v=33`.

**Resúmenes de video (v5):** `assets/js/resumenes-video.js` guarda lo que explica cada video (clave = id de YouTube). Por ahora hay resumen de `BuCSeFMTiOE` (1.er año, 1.8) y `PbvKVSWyvpI` (1.er año, 1.10); los demás muestran solo el resumen del tema.

**Temas de 1.er año:** esta nota quedó reemplazada por la sección «Cambios del 25/11/2026» de más abajo (los temas 1.15 a 1.18 que se habían puesto aquí ahora son otros).

**Archivos**

- Nuevos: `assets/js/mascotas.js` (lógica, frases y sonidos con Web Audio) y `assets/img/mascotas/*.webp`.
- Cambiados: `assets/css/style.css` (bloque «Equipo de mascotas», `?v=31`), `assets/js/app.js` (el botón de sonido también silencia a Cheuscita, `?v=14`) e `index.html` (script y versiones).

**A tener en cuenta**

- `mascotas.js` se apoya en las clases `.s2-prob`, `.s2-ex`, `.s2-q`, `.s2-fb`, `.s2-result-card`, `.s2-num` y `.s2-head .s2-tile`; si cambian, hay que actualizarlo.
- La ayuda de Rockytos en el examen no resta puntos.
- Rovin es el siamés de la mancha blanca en la cara; Manchita, el de la nariz y cara más oscuras. Si cambias un retrato, sube el `?v=` de la imagen en `mascotas.js`.

## 🔄 Cambios (registro) — 25/11/2026 (Brandon y Claude), para Jimena y quien siga

> **Regla del proyecto:** cada vez que alguien (con o sin Claude) cambie algo, debe dejar anotado el cambio en esta sección «Cambios», con fecha, quién lo hizo, qué archivos tocó y qué quedó pendiente. Así el resto del equipo siempre sabe qué hay de nuevo. Las entradas nuevas van arriba.


### Cambios del 01/01/2027 (1) · Feed: guía inicial, doble toque y teclado (Brandon y Claude)
- Primera vez: tarjeta breve que explica deslizar, pausar y doble toque (se guarda en `localStorage`, aparece una sola vez).
- Doble toque sobre el clip = «me sirvió» con un corazón que sube. En PC: flechas arriba/abajo y Re Pág/Av Pág para cambiar de clip, espacio para pausar.
- Archivos: `feed.js` (v8), `clips.css` (v13), `index.html`, `sw.js` (p67-v34).

### Cambios del 31/12/2026 (10) · Clips: accesorios, subtítulo animado, me sirvió/guardar/compartir (Brandon y Claude)
- El muñeco lleva gafas, birrete, gorra o nada (fijo por clip) y salta al celebrar.
- El subtítulo se ilumina palabra por palabra mientras se habla.
- Botones laterales en el feed: «Me sirvió», «Guardar» y «Compartir» (enlace `#clip=año|id` que abre el feed en ese clip; usa Web Share o copia al portapapeles). Filtro «Guardados». Todo en `localStorage` `p67.clips.v1`.
- Archivos: `clips.js` (v11), `clips.css` (v12), `clips-gfx.js` (v4), `feed.js` (v7), `index.html`, `sw.js` (p67-v33).

### Cambios del 31/12/2026 (9) · Fondos de escena para los clips (Brandon y Claude)
- Cinco escenarios dibujados en SVG, uno por clip (fijo según su id): cielo con nubes y colinas, atardecer con ciudad, noche con estrellas y luna, pizarra de tiza con marco de madera y hoja de cuaderno con anillas. En noche y pizarra los colores del clip se invierten para que el texto se lea.
- Archivos: `clips-gfx.js` (v3), `clips.css` (v11), `clips.js` (v10), `index.html`, `sw.js` (p67-v32).

### Cambios del 31/12/2026 (8) · Clips más gráficos: dibujos que se trazan, marcador y confeti (Brandon y Claude)
- Cada clip dibuja una ilustración animada junto al muñeco, elegida por palabras clave del tema (parábola, triángulo, circunferencia, seno, derivada, integral, dados, barras, vectores, matriz, elipse, etc.; si no hay coincidencia, una cuadrícula con curva). Nuevo `clips-gfx.js`.
- Fondo punteado con 4 paletas que cambian por escena, fórmulas con resaltador animado, notas con ligera inclinación, transición lateral entre escenas y confeti en la escena final.
- La barra inferior se oculta mientras el feed está abierto (tapaba los botones).
- Archivos: `clips-gfx.js` (nuevo), `clips.js` (v9), `clips.css` (v9), `feed.js` (v6), `index.html`, `sw.js` (p67-v31).

### Cambios del 31/12/2026 (7) · Barra inferior en el APK, «Para ti» a mano y muñeco que camina (Brandon y Claude)
- La barra inferior de la app (Inicio, Mi panel, Buscar, Para ti, Más) no salía en el APK porque el WebView de Capacitor no cuenta como «instalada»: ahora se detecta con `Capacitor.isNativePlatform()` y también sale en el celular desde el navegador (≤ 760 px). «Reto» pasó a «Para ti» (el reto sigue en Mi panel/Más). En el APK ya no ofrece «Descargar la app».
- El muñeco entra caminando en cada escena, parpadea y asiente al hablar.
- Quitada la línea vertical de cuaderno en PC (salía verde en modo oscuro).
- Archivos: `herramientas.js`, `clips.js` (v7), `clips.css` (v7), `style.css`, `index.html`, `sw.js` (p67-v30).

### Cambios del 31/12/2026 (6) · Clips con muñeco (stickman), voz nativa en el APK y sin navegación duplicada (Brandon y Claude)
- Cada clip lleva un muñeco de palitos (con bufanda morada) que cambia de pose según la escena (pregunta, señala, explica, ojo, celebra), mueve la boca al hablar y muestra «?», «!» o «★». Se puede forzar la pose con `pose:` en una escena.
- Voz: en el APK el WebView no trae `speechSynthesis`, así que se usa el plugin nativo `@capacitor-community/text-to-speech` (añadido a `app/package.json`; el flujo del APK agrega `<queries>` de TTS al manifiesto). Si la voz falla, la escena avanza por tiempo en vez de saltar.
- Quitada la navegación «Anterior/Siguiente» de `mejoras.js` porque cada año ya trae la suya (salía duplicada).
- Archivos: `clips.js` (v6), `clips.css` (v6), `mejoras.js` (v7), `app/package.json`, `.github/workflows/apk.yml`, `index.html`, `sw.js` (p67-v28).
- Pendiente: comprobar la voz en el APK nuevo (no se puede probar sin un Android); el plugin es de la rama 5.x para Capacitor 6.

### Cambios del 31/12/2026 (5) · Acceso a los clips desde cada tema (Brandon y Claude)
- En la pestaña «Video» de cada tema aparece «Ver clips cortos de este tema», que abre el feed filtrado a ese tema (chip «Este tema»).
- Archivos: `feed.js` (v5), `index.html`, `sw.js` (p67-v27).

### Cambios del 31/12/2026 (4) · Feed: velocidad de voz, aviso sin voz, pausa y acceso en portada (Brandon y Claude)
- Botón «Voz N×» (0,9 / 1 / 1,25 / 1,5) guardado en `localStorage`; aviso si el dispositivo no tiene voz en español; indicador «En pausa»; botón «Ver clips: Para ti» en la portada; barra superior en dos filas para que quepa en móvil.
- Corregido: tocar la tarjeta no pausaba el clip.
- Archivos: `feed.js` (v4), `clips.js` (v4), `clips.css` (v4), `index.html`, `sw.js` (p67-v26).

### Cambios del 31/12/2026 (3) · Escenas de clip con poco texto en grande (Brandon y Claude)
- Las escenas con 1–2 líneas y sin título grande ahora muestran el texto más grande (`.cl-xl`).
- Archivos: `clips.js` (v3), `clips.css` (v2), `index.html`, `sw.js` (p67-v25).

### Cambios del 31/12/2026 (2) · Carga diferida de clips y dato corregido (Brandon y Claude)
- Los 13 archivos de clips (~400 KB) ya no se cargan al abrir la página: se piden al abrir «Para ti» y quedan en el precache sin conexión.
- Corregido en 3.er año 1.21: (e<sup>−π</sup> + 1)/2 ≈ 0.522 (decía 0.524).
- Archivos: `feed.js`, `index.html`, `data-3a-u4.js`, `sw.js` (p67-v24).

### Cambios del 31/12/2026 (1) · Clips de 2.º año: ya hay clips en los 84 temas (Brandon y Claude)
- Se suman 120 clips de 2.º año (24 temas), 4–5 por tema. El feed «Para ti» queda con 416 clips.
- Archivos: `clips-2a-a.js` … `clips-2a-e.js`, `index.html`, `sw.js` (p67-v23).
- Pendiente: oír la voz en un celular real; corregir en 3.er año 1.21 el dato (e<sup>−π</sup>+1)/2 ≈ 0.522 (decía 0.524).

### Cambios del 30/12/2026 (1) · Feed «Para ti» con clips con voz (Brandon y Claude)
- Clips verticales de ~30 s: escenas animadas narradas con la voz en español del dispositivo (`speechSynthesis`), 4–5 por tema. Hay 302: 9.º (70), 1.er año (92), 3.er año (134) y 2.º año solo el tema 1.17 (6).
- Feed `Para ti` (botón en el menú): scroll vertical, filtro por año, con/sin voz, «Abrir tema», pasa solo al siguiente y marca los vistos (`localStorage` `p67.clips.v1`).
- Archivos: `clips.js`, `feed.js`, `clips.css`, `clips-*.js` (datos), `index.html`, `sw.js` (p67-v22).
- Pendiente: clips de 2.º año (temas 1.1–1.16 y 1.18–1.24); oír la voz en un celular real; en PC la voz depende del navegador.

### Cambios del 29/12/2026 (1) · Video en todos los temas (Brandon y Claude)
- Los 84 temas ya tienen video: 1.er año suma 1.16–1.19 y 9.º grado estrena `videos-9.js` (14 temas) con su reproductor en `noveno-ui.js`.
- IDs tomados de resultados reales de YouTube; no se pudo comprobar la inserción desde el entorno de pruebas. Algunos son coincidencia parcial (p. ej. 9.º 1.11 solo cubre la diagonal del cubo).
- Archivos: `videos-9.js` (nuevo), `videos-1a.js`, `noveno-ui.js`, `index.html`, `sw.js` (p67-v21).
- Pendiente: probar los videos en un celular real.

### Cambios del 28/12/2026 (11) · Logo nuevo: parábola con su tangente (Brandon y Claude)
- El logo ahora es una parábola con la tangente en el vértice (línea lima y punto), más gruesa y clara en tamaños pequeños. Reemplaza el trazo fino anterior en el encabezado, el favicon y los íconos de la app (192, 512, maskable y iPhone, hechos desde el mismo dibujo).
- El nombre de la marca pasa de MAYÚSCULAS a «Precálculo».
- Archivos: `index.html`, `style.css` (?v=84), `assets/img/app/*`, `sw.js` (`p67-v20`). Pendiente: ver el ícono en la pantalla de inicio de un teléfono real (hay que reinstalar la app o el APK para verlo).

### Cambios del 28/12/2026 (10) · Pizarra en la paleta del sitio (Brandon y Claude)
- La pizarra pierde el marco de madera y el fondo verde: ahora tiene marco de pizarra oscuro, fondo violeta tinta, bandeja del mismo tono y tiza lima. Se ve igual en claro y oscuro.
- Archivos: `style.css` (?v=82), `index.html`, `sw.js` (`p67-v19`). Pendiente: probar la pizarra con el dedo y con voz en un teléfono real.

### Cambios del 28/12/2026 (9) · Vuelven los morados y accesos a la app y herramientas en el navegador (Brandon y Claude)
- Colores: se devuelven los morados de antes (oscuro: violeta con lima; claro: hoja cuadriculada con tinte lila y violeta intenso). Se conserva lo nuevo: tipografía, botones planos, barra flotante, cuadrícula. Se quitó el azul tinta y el verde pizarra; el logo y los íconos de la app ahora son violeta con el vértice en lima.
- Antes las herramientas solo se abrían desde la racha. Ahora en el navegador hay: una tarjeta «Descarga la app» en la portada (botones Descargar y Herramientas) y dos entradas en el menú de hamburguesa («Herramientas» y «Descargar la app»). «Descargar» abre la pestaña App del Kit con el APK de Android, la instalación en iPhone y la descarga sin conexión. Dentro de la app instalada la tarjeta no se muestra.
- Archivos: `style.css` (?v=81), `herramientas.js` (?v=18), `app.js` (?v=17), `index.html`, `manifest.webmanifest`, `assets/img/app/*`, `sw.js` (`p67-v18`).

### Cambios del 28/12/2026 (8) · Cambio de sección con desplazamiento (Brandon y Claude)
- Al cambiar de sección (Inicio, 9.º, 1.º, 2.º, 3.er año…) la pantalla se desliza: hacia adelante la nueva entra por la derecha y la anterior sale por la izquierda; hacia atrás, al revés. La barra superior se queda quieta. Usa la API de transiciones de vista (Chrome/Android y Safari recientes); donde no exista, la sección nueva entra deslizándose desde la derecha. Respeta el interruptor «Activar / quitar animaciones».
- Se corrigió el color de la barra del navegador (`theme-color`) al cambiar de tema: ahora usa los colores nuevos.
- Archivos: `app.js` (?v=16), `style.css` (?v=79), `index.html`, `sw.js` (`p67-v16`).

### Cambios del 28/12/2026 (7) · Simbionte mejorado y detalles tomados de dos referencias (Brandon y Claude)
- Simbionte de los botones: vuelve sobre una base plana de tinta. La mancha ahora es amarillo resaltador (color del sitio) y también funciona con el dedo: al tocar, el tentáculo sale hacia el punto de contacto, salpica y se retrae al soltar. Se apaga solo con el interruptor «Activar / quitar animaciones» (ya no depende de la opción del sistema).
- De las referencias: barra superior flotante con borde y sombra plana, botón principal con la flecha en una celda separada, y marcas de esquina (dos cuadros de color) en la tarjeta de portada y en la de cada año. Los colores siguen siendo los del sitio.
- Archivos: `symbiote.js` (?v=10), `style.css` (?v=78), `index.html`, `sw.js` (`p67-v15`). Pendiente: probar el simbionte con el dedo en un teléfono real.

### Cambios del 28/12/2026 (6) · Rediseño: identidad de cuaderno y pizarra, logo nuevo (Brandon y Claude)
- Skills usadas: `frontend-design` y `ui-ux-pro-max`. Plugins de diseño encontrados en el directorio (VectorLab anti-slop, Design, Apple Design, UI/UX Behaves) no están habilitados en esta cuenta.
- Idea: modo claro = hoja cuadriculada con tinta azul y resaltador amarillo; modo oscuro = pizarra verde con tiza. Sale de la función central del sitio (la pizarra). Se quitó el crema con morado del diseño anterior.
- Tokens (HSL) cambiados en `style.css`: colores claro/oscuro, radios más rectos (4/8/14 px). Una sola cuadrícula (la del cuaderno) y margen rojo solo en pantallas anchas.
- Tipografía: títulos en Bricolage Grotesque, texto en Archivo. Sin etiquetas en mayúsculas ni palabra de color en el título; se quitaron dos etiquetas sobre el título de la portada.
- Botones planos con borde inferior de tinta (sin brillo ni resplandor); tarjetas y panel de inicio con colores del sitio; el Kit usa los mismos colores.
- Logo: ejes con una parábola y su vértice marcado, en lugar del «67». Íconos de la app (192, 512, maskable, iPhone) y favicon rehechos. El nombre visible ahora es «Precálculo» (el nombre del archivo del APK y las claves guardadas no cambian).
- Verificado en PC (1280), Android (360) e iPhone (390), claro y oscuro, sin errores. Archivos: `style.css` (?v=75), `index.html`, `manifest.webmanifest`, `app/capacitor.config.json`, `assets/img/app/*`, `sw.js` (`p67-v13`). Segunda pasada: unidades en tintas y tizas (sin morados), tarjeta de cada año sólida (sin degradado). `style.css` pasa a ?v=77 y `sw.js` a `p67-v14`. Pendiente: pizarra de madera, revisar ejercicios y examen en un teléfono real.

### Cambios del 28/12/2026 (5) · Arreglo: manchas blancas flotando (Brandon y Claude)
- Causa: la animación que añadí a `.toast` y `.bubble` (fill `both`) los dejaba siempre visibles: burbujas de la mascota vacías por toda la pantalla. Se quitó; vuelven a aparecer solo con su clase `.show`. Archivos: `style.css` (?v=71), `index.html`, `sw.js` (`p67-v12`).

### Cambios del 28/12/2026 (4) · Se quita el banner superior (Brandon y Claude)
- Se eliminó la franja blanca de arriba («9.º grado, Precálculo… Empezar»): robaba atención. El encabezado con el menú queda arriba del todo. Archivos: `index.html`, `sw.js` (`p67-v11`).

### Cambios del 28/12/2026 (3) · Despliegue y contracción animados (Brandon y Claude)
- Los acordeones (teoría, ejemplos, preguntas…) se abren y se cierran animando la altura; «Expandir todo» y «Contraer todo» lo hacen uno tras otro. Se respeta el interruptor «Activar / quitar animaciones» del Kit.
- Probado en los 4 años: abrir, cerrar, expandir y contraer todo; sin errores en consola.
- Archivos: `mejoras.js` (?v=6), `style.css` (?v=70), `index.html`, `sw.js` (`p67-v10`).

### Cambios del 28/12/2026 (2) · Videos y más transiciones (Brandon y Claude)
- Videos: los iframes de YouTube ahora envían `referrerpolicy="strict-origin-when-cross-origin"` (sin Referer, YouTube puede rechazar el video con error 153, sobre todo en la app). El reproductor se verificó en 1.º, 2.º y 3.º (se crea el iframe de 16:9). 9.º grado no tiene videos porque no hay IDs verificados; muestra los botones de búsqueda en YouTube.
- Transiciones nuevas: tarjetas y encabezados entran al desplazar, pestañas con rebote, enlaces del menú, cajón lateral, avisos, respuestas del examen (acierto/fallo), videos, hover de tarjetas.
- Archivos: `style.css` (?v=69), `mejoras.js` (?v=5), `primero-ui.js` (?v=11), `segundo.js` (?v=15), `tercero-ui.js` (?v=14), `noveno-ui.js` (?v=6), `index.html`, `sw.js` (`p67-v9`). Pendiente: confirmar en un teléfono real que los videos reproducen; IDs reales para 9.º.

### Cambios del 28/12/2026 · Mascota menos estorbosa en móvil (Brandon y Claude)
- En pantallas de hasta 640 px la mascota es más pequeña (32 px), queda pegada a la esquina inferior izquierda y la página deja espacio al final para que no tape contenido. Además se oculta con la página arriba del todo (donde tapaba los filtros) y aparece con una transición al desplazar. Archivos: `style.css` (?v=68), `mejoras.js` (?v=4), `index.html`, `sw.js` (`p67-v8`).

### Cambios del 27/12/2026 (5) · Revisión del APK automático y modo oscuro (Brandon y Claude)
- Comprobado: el APK se recompiló solo tras el push anterior (1 min 43 s, correcto). Se quitó una línea duplicada de `apk.yml`.
- Revisado el modo oscuro en los 4 años en móvil y las líneas de la pizarra se animan en 9.º, 1.º y 3.º. Sin errores en consola.
- Archivos: `.github/workflows/apk.yml`. Pendiente: la mascota tapa un poco el primer filtro de 9.º en móvil.

### Cambios del 27/12/2026 (4) · Menú y pasos de la pizarra con transición fluida (Brandon y Claude)
- Causa: la opción «reducir animaciones» del teléfono desactivaba todo el movimiento del sitio. Ahora se ignora y hay un interruptor propio en Kit → App («Activar / quitar animaciones»).
- Menú de hamburguesa: baja con un rebote suave, los enlaces entran uno tras otro y el ícono gira.
- Pizarra: cada línea entra con desenfoque y desplazamiento, la nota del profe sube suavemente.
- El APK se recompila solo en cada push a `main` (excepto cambios solo de README/descargas) y reemplaza `descargas/precalculo67.apk`; la gente que lo descargue de la página siempre obtiene la última versión. `.github/workflows/apk.yml`.
- Archivos: `style.css` (?v=66), `pizarra.js` (?v=12), `mejoras.js` (?v=3), `herramientas.js` (?v=17), `index.html`, `sw.js` (`p67-v7`). Pendiente: probar en el Android real.

### Cambios del 27/12/2026 (3) · Transiciones al tocar y al cambiar de pantalla (Brandon y Claude)
- Todo lo pulsable (botones, tarjetas de temas, pestañas, opciones del examen, resúmenes) responde al toque: se hunde un poco y vuelve; con ratón, las tarjetas suben al pasar el cursor.
- Las tarjetas de temas aparecen escalonadas; el contenido de cada pestaña del Kit entra con un deslizamiento corto; los acordeones se abren con fundido; las barras de progreso crecen suavemente y el cambio claro/oscuro no es brusco.
- Todo va dentro de `prefers-reduced-motion: no-preference`: quien lo desactive en su sistema no ve movimiento.
- Archivos: `assets/css/style.css` (?v=65), `index.html`, `sw.js` (`p67-v6`). Pendiente: probar en dispositivos reales.

### Cambios del 27/12/2026 (2) · Modo sin conexión verificado (Brandon y Claude)
- Se probó de verdad: con el service worker activo y la descarga previa hecha, sin internet la página carga, tiene los 27 temas de 3.er año y abre un tema (88 archivos en caché). Las fuentes de Google no se guardan: sin internet se usa la tipografía del sistema.
- La descarga previa ahora incluye las imágenes de las mascotas (se cargan desde el código y antes solo se guardaban si ya se habían visto). `sw.js` sube a `p67-v5`.

### Cambios del 27/12/2026 · Voz de la pizarra, transiciones y mascotas con ayuda específica (Brandon y Claude)
- **Error de la reproducción con voz corregido** (`pizarra.js`): al cambiar de paso se cancelaba la lectura anterior y ese «aviso de cancelación» hacía saltar la reproducción al siguiente paso en menos de un segundo, encadenando todos. Ahora cada lectura lleva un número de turno (se ignoran las canceladas), el siguiente paso espera a que terminen la lectura y la animación, hay un tiempo máximo estimado por si el navegador nunca avisa el final, y al pausar se calla la voz. Comprobado con una voz simulada: antes pasaba 5 pasos en 5 s; ahora cada paso espera su lectura completa.
- **Transiciones más fluidas**: la figura anterior se desvanece antes de dibujar la nueva, desplazamiento suave hacia el paso nuevo, puntos de progreso animados y pasos anteriores atenuados con transición (`pizarra.js`, `style.css`).
- **Mascotas con ayuda específica de cada ejercicio** (`mascotas.js`): antes decían siempre lo mismo. Ahora Rovin cita la pregunta real del ejercicio, sus datos, la fórmula del tema que más se parece y el tipo de respuesta esperado; Mamoi muestra primero las 2 fórmulas más afines al problema (las demás quedan plegadas); Manchita arma una lista de control con la pregunta, el primer paso y el tipo de comprobación según la respuesta, y el error del tema más relacionado; Rockytos muestra solo los errores afines; Pugsito ya no repite el mismo encabezado. Cada mascota tiene 8 frases (antes 3) y no repite la misma dos veces seguidas.
- Se sube `sw.js` a `p67-v4`. Pendiente: probar la voz con una voz real en un celular.

### Cambios del 26/12/2026 · Simulacro y hoja de fórmulas imprimible (Brandon y Claude)
- **Simulacro** (Kit → Simulacro): examen mixto de 10, 15 o 20 preguntas tomadas de los años que elijas, con cronómetro, corrección inmediata con pasos, resultado con porcentaje y lista de temas a repasar por donde fallaste. Usa el banco de 840 preguntas de examen; el corrector acepta números, fracciones a/b, raíces, pares y listas (se comprobó que acepta la respuesta correcta de las 840).
- **Hoja de fórmulas** (Kit → Fórmulas): botones por año que abren una hoja a dos columnas lista para imprimir o guardar en PDF.
- Archivos: `herramientas.js`, `style.css`, `index.html`. Pendiente: probar la impresión en un celular real (requiere permitir ventanas emergentes).

### Cambios del 25/12/2026 (4) · Arreglo: menú de hamburguesa fuera de pantalla en Android (Brandon y Claude)
- Causa: los botones nuevos de la llama y de herramientas ensanchaban el encabezado y el menú quedaba fuera de pantalla (a 360 px terminaba en 383 px). Ahora el encabezado se ajusta: botones de 38 px, el nombre «Precálculo» se recorta o se oculta en pantallas muy angostas, y en ≤430 px el botón de herramientas se oculta (se abre desde la llama → Mi panel, o desde la barra inferior de la app).
- Verificado a 320, 360, 375 y 412 px: el menú queda dentro de la pantalla y abre. Archivos: `style.css`, `index.html`.

### Cambios del 25/12/2026 (3) · Diseño exclusivo para iPhone/iPad (Brandon y Claude)
- Con iPhone/iPad se activa `html.kit-ios` (`herramientas.js`, `style.css`): tipografía del sistema (SF), barra inferior translúcida, panel de herramientas como «sheet» de iOS con asa y arrastre hacia abajo para cerrar, título grande, listas agrupadas, interruptor verde para el recordatorio y botones de 48 px.
- La guía de instalación se oculta mientras el panel está abierto; insignias de número con ancho uniforme.
- Probado emulando el agente de usuario de iPhone (390×844); no en un iPhone real.

### Cambios del 25/12/2026 (2) · iPhone: guía de instalación y ajustes de diseño (Brandon y Claude)
- iPhone (guía y diseño): en Safari de iPhone/iPad aparece una guía con los pasos «Compartir → Añadir a pantalla de inicio» (se puede cerrar y vuelve a salir a los 7 días); en Chrome de iPhone avisa que hay que abrirla en Safari. No hay `.ipa`: eso requiere Mac con Xcode y cuenta Apple Developer.
- Ajustes iOS en `style.css`: sin zoom al escribir (inputs a 16 px), altura real de pantalla (`dvh`), zona segura del notch en modo instalado, toques sin retraso, desplazamiento suave en el Kit.
- Pestaña Errores y uso: tarjetas neutras con ícono de aviso en círculo (antes fondo rojo completo).
- Probado con el agente de usuario de iPhone en el navegador de la sesión; no en un iPhone real.

### Cambios del 25/12/2026 · Modo app: botones flotantes sobre la barra inferior (Brandon y Claude)
- Con la barra inferior de la app, la cotorra, el botón «Ayuda», los avisos y el botón de temas se suben para no quedar tapados (`style.css`, solo con `html.kit-app`). Probado en celular (390 px).
- Pendiente: rediseñar las pestañas Preguntas y Errores y revisar el modo oscuro de las vistas de cada año.

### Cambios del 24/12/2026 (5) · Mi panel, racha real, recordatorios y barra de app (Brandon y Claude)
- **Racha nueva**: un día cuenta si llegas a la meta diaria (5, 10 o 20 min; se elige en el panel). Cada 7 días seguidos ganas un escudo (máx. 2) que perdona un día. Se calcula mejor racha, días activos y escudos. Se guarda en el dispositivo (`localStorage`, clave `app67.v1`) y entra en la copia de seguridad.
- **Mi panel** (Kit → «Mi panel», botón de llama con la racha en el encabezado): tarjeta de racha con meta de hoy, calendario de 15 semanas, temas vistos/dominados, ejercicios hechos, tiempo total, 12 logros, temas a repasar y progreso por año.
- **Barra inferior de app** (Inicio · Mi panel · Buscar · Reto · Más): aparece cuando la página está instalada o se abre con `?app=1` (APK).
- **Recordatorio diario** (Mi panel): hora configurable. Web: aviso con la lección sugerida si no cumpliste la meta (con la app abierta/instalada; con la app cerrada solo donde el navegador soporte Periodic Sync, p. ej. Chrome en Android). APK: aviso nativo diario con `@capacitor/local-notifications`. iPhone: sin servidor no hay avisos con la app cerrada.
- Archivos: `herramientas.js`, `style.css`, `sw.js` (`p67-v3`, guarda config en caché `p67-cfg`), `app/package.json`, `index.html`.
- Pendiente: comprobar en un celular real el aviso con la app cerrada y que el APK compile con el plugin nuevo.

### Cambios del 24/12/2026 (4) · Rediseño de ejercicios y ejemplos (Brandon y Claude)
- Tarjeta de ejercicio: número en bloque oscuro, nivel (fácil/intermedio/difícil) con color propio también en modo oscuro, enunciado más grande (1,28 rem), botón «Dominado» en verde al marcarlo.
- El panel «¿Necesitas ayuda? Toca a un compañero» (ocupaba media pantalla en cada ejercicio) pasó a una sola fila compacta de chips con avatar y nombre; texto ahora «Ayuda de los compañeros» (`mascotas.js`, `style.css`).
- Probado en 3.er año (escritorio, claro) y 1.er año (celular, oscuro). Falta revisar 2.º y 9.º.
- Pendiente: rediseñar la pestaña Ejemplos y la de Preguntas/Errores con el mismo estilo.

### Cambios del 24/12/2026 (3) · Arreglos del Kit de herramientas (Brandon y Claude)
- La pestaña activa se desplaza a la vista (antes quedaba cortada en la fila de pestañas).
- El panel se cierra al tocar fuera (fondo atenuado) además de la ✕ y Esc.
- Buscador: las coincidencias solo en el cuerpo del tema se limitan a 5 y van después de las de título/resumen.
- Se quitaron símbolos sueltos de los botones del pomodoro. Archivos: `herramientas.js`, `style.css`, `index.html`.

### Cambios del 24/12/2026 (2) · Repaso inteligente y diseño (Brandon y Claude)
- Kit → Mi progreso: nueva lista «Te conviene repasar» con los temas cuyo mini-examen salió por debajo de 6/10, de los 4 años (`herramientas.js`).
- Diseño: franjas de color en el borde de fórmulas, notas y pasos → borde fino uniforme; radios de esquina menos uniformes en tarjetas y botones de navegación (`style.css`).
- Pendiente: revisar el modo oscuro tras estos cambios y probar el Kit con progreso de 2.º, 3.er y 9.º.

### Cambios del 24/12/2026 · Estado «Dominado» y documentación (Brandon y Claude)
- Las tarjetas de tema muestran «Dominado» cuando el mini-examen del tema tiene 8/10 o más (`primero-ui.js`, `segundo.js`, `tercero-ui.js`, `noveno-ui.js`).
- Se comprobó en navegador que el examen (puntos, repaso, «repetir falladas») funciona en los 4 años.
- `CLAUDE.md` documenta ahora el kit, la PWA, el APK, la regla de commits a nombre de Brandon y los criterios de diseño.

### Cambios del 14/12/2026 (2) · Menos aspecto de «plantilla de IA» (Brandon y Claude)
Se revisó el sitio contra la lista de señales de webs hechas con IA y se corrigió:
- Cifras gigantes de la portada → una frase sobria; titular y textos de marketing («Aprende y domina», «Gratis y sin instalar nada») reescritos y específicos.
- Etiquetas «Nuevo» en todas las tarjetas (actividad ficticia) → quitadas; solo se muestra «Visto».
- Emojis genéricos (herramientas, resultados de examen) → texto e ícono de línea propio.
- Efecto cristal (blur) en encabezado y tarjetas → fondos sólidos; entradas animadas `.reveal` desactivadas.
- Archivos: `index.html`, `style.css`, `herramientas.js`, `primero-ui.js`, `segundo.js`, `tercero-ui.js`, `noveno-ui.js`.
- Pendiente: variar radios de esquina y revisar las franjas de color en tarjetas.

### Cambios del 14/12/2026 · Navegación entre temas (Brandon y Claude)
- Al final de cada tema (9.º, 1.º, 2.º y 3.er año) aparece la barra «← Anterior / Siguiente →» con el título del tema vecino (`mejoras.js`, `style.css`, `index.html` con versiones nuevas).
- El zip `67-rediseno.zip` adjunto era una versión antigua del sitio (122 recursos); no se usó.
- Pendiente: más mejoras de diseño por vista de año.

### Cambios del 11/12/2026 · Commits siempre a nombre de Brandon (Brandon y Claude)
- `apk.yml` ahora guarda el APK con el autor `chuzin29` (antes salía como `github-actions` y no sumaba a la racha de contribuciones).
- Regla: todo commit se hace con `-c user.name=chuzin29 -c user.email=brandonespinoza562@gmail.com`, sin trailers de Claude.

### Cambios del 07/12/2026 · Caja de herramientas en el encabezado y APK descargable (Brandon y Claude)
- El botón 🧰 pasó de flotante (tapaba las pestañas del tema y la mascota) al encabezado, junto al botón de tema (`herramientas.js`, `style.css`).
- El flujo `apk.yml` ahora guarda el APK en `descargas/precalculo67.apk` (lo sirve la propia página); la pestaña «App» del Kit muestra el botón de descarga cuando el archivo existe.
- Pendiente: confirmar que la primera compilación del APK termine bien.

### Cambios del 06/12/2026 (2) · APK de Android por GitHub Actions (Brandon y Claude)
- Nuevo `app/` (Capacitor) y `.github/workflows/apk.yml`: en Actions → «Compilar APK (Android)» → Run workflow se genera `app-debug.apk`. Instrucciones en `app/LEEME.md`. No se pudo probar aquí (sin Android SDK): la primera ejecución puede necesitar ajustes.

### Cambios del 06/12/2026 · Rendimiento y portada (Brandon y Claude)
- `cheuscita.png` (1,3 MB) pasó a `cheuscita.webp` (17 KB) con carga diferida; ahorra ~1,3 MB en la primera visita. `sw.js` subió a `p67-v2`.
- Cifras de la portada corregidas (84 temas, 1375 ejercicios y ejemplos, 840 preguntas de examen, 84 calculadoras).
- Nuevo panel «Para ti hoy» en la portada: seguir donde quedaste, reto del día, tarjetas y racha (`herramientas.js`, `style.css`).
- Pendiente: proyecto APK (Capacitor), rediseño de las vistas de cada año.

### Cambios del 05/12/2026 (noche, 2) · Soporte iPhone (Brandon y Claude)
- Ícono `apple-touch-icon.png`, título y barra de estado para iOS, `viewport-fit=cover`, y guía de instalación con Safari en la pestaña «App» del Kit. Archivos: `index.html`, `herramientas.js`, `assets/img/app/`.
- Un `.ipa` real requiere Mac con Xcode y cuenta Apple Developer; pendiente si se quiere publicar en la App Store.

### Cambios del 05/12/2026 (noche) · Versión app: PWA + Kit de herramientas (Brandon y Claude)
- La página ahora es instalable y funciona sin internet: `manifest.webmanifest`, `sw.js` (service worker; sube `VERSION` al publicar cambios), iconos en `assets/img/app/`.
- Botón 🧰 (abajo a la izquierda) con el **Kit**: buscador de temas y fórmulas (Ctrl+K), favoritos, progreso con racha y gráfica semanal, fórmulas de los 84 temas, tarjetas con repetición espaciada, reto del día con solución en pizarra, calculadora científica, pomodoro, notas, copia de seguridad del progreso, modo claro/oscuro y letra grande (`assets/js/herramientas.js`, estilos al final de `style.css`).
- Archivos: `index.html` (manifest, registro del SW, script), `sw.js`, `manifest.webmanifest`, `assets/js/herramientas.js`, `assets/css/style.css`.
- Pendiente: proyecto del APK (Capacitor/TWA), rendimiento (carga diferida por año) y rediseño visual.

### Cambios del 05/12/2026 · Gráficas y exámenes mejorados (Brandon y Claude)
- Gráficas: cursor con coordenadas `(x ; y)` sobre la curva, botón «↺ Restablecer», curva que se dibuja al abrirse, controles con valor visible (`assets/js/mejoras.js` nuevo, `primero-graf.js`, `tercero-graf.js`).
- Exámenes (los 4 años): puntos de progreso, solución en pizarra tras cada respuesta, tiempo y récord, repaso de respuestas y «Repetir solo las falladas» (`primero-ui.js`, `tercero-ui.js`, `noveno-ui.js`, `segundo.js`, `style.css`, `index.html`).
- Pendiente: probar 2.º, 3.er y 9.º en navegador; rendimiento, rediseño y app (PWA/APK).

### Cambios del 26/11/2026 (noche) · Las mascotas hablan y suenan como su animal (Brandon y Claude)
- **Voz:** al abrir una respuesta, la mascota la lee en voz alta (Web Speech API, español), cada una con su tono: Pugsito grave, Rovin muy grave, Manchita aguda, Rockytos rápido y agudo, Mamoi muy aguda. Fórmulas, fracciones y potencias se leen con palabras («x al cuadrado», «6 sobre 2»). Botón **🔊 Escuchar otra vez** en cada panel; también hablan las frases de la casa y del dúo.
- **Sonidos de animal:** al pedir ayuda siempre suena el animal de la mascota (Pugsito ladra, Rockytos/Rovin/Manchita maúllan con distinto tono, Mamoi hace chillidos de conejo con golpecito de pata); antes sonaban sirena, campana, lupa y martillo.
- El botón de la casa pasó a «Sonido y voz encendidos/apagados» y apaga ambos. Archivos: `mascotas.js`, `pizarra.js` (`PZ.aVoz`).
- **Pendiente:** la voz depende de las voces en español del dispositivo; con pocas voces, varias mascotas suenan parecidas (solo cambia el tono).

### Cambios del 26/11/2026 (tarde) · Mascotas con respuestas en pizarra (Brandon y Claude)
- Las respuestas de las mascotas (`assets/js/mascotas.js`, `style.css`) ahora se ven como una **mini pizarra** con marco de madera y tiza: **Mamoi** muestra cada fórmula centrada y grande en su recuadro; **Rovin** la pista con los datos en tiza; **Pugsito** los pasos numerados (cada bloque nuevo se escribe solo); **Manchita** la lista de control, el error común en rojo y la **respuesta en recuadro con ✓**; **Rockytos** los errores comunes con ✗.
- Las líneas se «escriben» con la misma animación de la pizarra (`PZ.escribir()` en `pizarra.js`, con límite de 1,6 s para no hacer esperar).
- **Pendiente:** que las mascotas puedan «hablar» (voz) como el botón 🔊 de la pizarra.

### Cambios del 26/11/2026 · Pizarra animada y verificación de 9.º (Brandon y Claude)
- **Pizarra mejorada en todos los años** (`assets/js/pizarra.js` y `style.css`; afecta a 9.º, 1.º, 2.º y 3.er año):
  - Cada línea se «escribe» con tiza, una tras otra; las figuras SVG se dibujan trazo a trazo y la respuesta brilla.
  - Cada lección termina con un paso automático **«Repasemos lo que hicimos»** (lista numerada de los pasos). Se desactiva con `sinRepaso: true`.
  - Botón **🔊 Voz**: el profe lee cada nota en voz alta (Web Speech, español); con ▶ Reproducir avanza cuando termina de hablar.
  - ▶ Reproducir ahora espera según el largo de cada paso; «Ver todo» no anima; respeta `prefers-reduced-motion`.
- **9.º grado comparado con el MINED** (guía metodológica y libro ESMATE de 9.º): las 8 unidades (polinomios, raíz cuadrada, ecuación cuadrática, función ax²+c, figuras semejantes, Pitágoras, ángulo inscrito y central, medidas de dispersión) están cubiertas. Faltaba la lección «Aplicaciones de la ecuación cuadrática»: se agregó como 1.14 (ver abajo). Portada: 84 temas.
- **Pendiente:** videos de 9.º y de 1.16–1.19; pizarras hechas a mano para 9.º (hoy usa la automática).

### Cambios del 26/11/2026 · 9.º grado, tema 1.14

**Quién:** Brandon, con ayuda de Claude.

**Qué se cambió:** nuevo tema 1.14 «Aplicaciones de la ecuación cuadrática» (Unidad 3 MINED, lección 2; trimestre II, después de 1.7): consecutivos, áreas y perímetros, cuadrado de un número. Usa la calculadora `cuadformula`. Textos «13 temas» pasan a 14.

**Archivos:** nuevo `assets/js/data-9-u4.js`; cambiados `index.html` (script `data-9-u4.js?v=1`, `noveno-ui.js?v=2`) y `assets/js/noveno-ui.js`.

**Pendiente:** pizarra propia y video del 1.14 (por ahora la pizarra se arma sola con los ejemplos).
### Correcciones del 26/11/2026

**Quién:** Jimena, con ayuda de Claude.

**Qué se arregló:**
- 1.er año: no funcionaban los botones «Modo examen» y «volver», ni las flechas del teclado.
- 1.er año: gráficos que fallaban con a = 0, y preguntas que mostraban comillas invertidas.
- Se reemplazó `^` por superíndices o texto en calculadoras, gráficos y datos.
- 3.er año: títulos de teoría que mostraban etiquetas HTML y el gráfico 1.17 con exponentes negativos.
- Textos con cantidades atrasadas (1.er año tiene 19 temas; simulacro de 3.er año, 27).

**Archivos:** `index.html`, `README.md` y los JS de `assets/js` con su `?v=` actualizado.

**Pendiente:** revisión matemática del contenido por un docente.

### Cambios del 26/11/2026 · 9.º grado (Nivelación)

**Quién:** Jimena, con ayuda de Claude.

**Qué se agregó:** pestaña **9.º grado · Nivelación** antes de 1.er año (`index.html#noveno`), con 13 temas en 3 trimestres, insignia «Ruta al Cálculo» (1.2, 1.3, 1.5, 1.8), filtro Todos / 9.º Básico / 9.º Avanzado, práctica por niveles con progreso en `localStorage`, modo examen (tolerancia ±0.1), gráficos, calculadora de parábolas (Canvas) y simplificador/racionalizador de radicales. Portada: 83 temas, 915 ejercicios resueltos, 830 preguntas de examen y 83 calculadoras. Los contadores de ejercicios y preguntas se recalcularon desde los datos (los anteriores, 718 y 690, estaban atrasados).

**Archivos:** nuevos `assets/js/data-9-base.js`, `data-9-u1.js` a `data-9-u3.js`, `noveno-ui.js`, `noveno-calc.js`, `noveno-graf.js`; cambiados `index.html`, `assets/css/style.css`, `assets/js/app.js`, `assets/js/mascotas.js`, `CLAUDE.md`, `README.md`.

**Pendiente:** que un docente revise el contenido; 9.º no tiene videos ni pizarras dibujadas a mano (usa la pizarra automática de los ejemplos).

### Cambios anteriores (25/11/2026)

Resumen de lo que se modificó después de las mascotas. Si vas a tocar algo de esto, léelo primero.

**1.er año alineado con el programa del MINED** (se comparó con el índice del libro ESMATE de 1.º de bachillerato)
- **Se quitaron** los temas 1.15 a 1.18 que había (cónicas, exponenciales y logaritmos, sucesiones, combinatoria y probabilidad): son de 2.º año y ya están allí. Se quitaron también sus videos y pizarras.
- **Temas nuevos** (con teoría, ejemplos, práctica, pizarra a mano, calculadora/gráfico y examen):
  - 1.15 Ecuación cuadrática y números complejos (`data-1a-u6a.js`, `pizarra-1a-6a.js`)
  - 1.16 Razones trigonométricas de ángulos no agudos (`…6b`)
  - 1.17 Ecuaciones trigonométricas (`…6c`)
  - 1.18 Producto escalar de vectores (`…6d`)
  - 1.19 Muestreo, estadísticos y parámetros (`…6e`)
- 1.14 (estadística descriptiva) se mantiene en `data-1a-u5.js`. Los períodos de 1.er año están en `PER` de `primero-ui.js`: I álgebra (1.1–1.4, 1.15, 1.5), II funciones, III trigonometría (1.9–1.11, 1.16, 1.17), IV vectores y complejos (1.12, 1.18, 1.13), V estadística (1.14, 1.19).
- **Videos:** 1.1 a 1.15 tienen video (1.14 y 1.15 son de Matemáticas profe Alex). **Faltan 1.16 a 1.19**: no se encontró un ID verificable; no inventar enlaces, mostrar el enlace de búsqueda.
- 2.º año se verificó contra el índice del libro de 2.º y coincide (24 temas), sin cambios.

**3.er año reordenado** (los 27 temas y sus números no cambian, solo el orden y los nombres)
- Ciclo I · Cálculo diferencial: 1.1–1.7 y 1.10–1.16.
- Ciclo II · Cálculo integral: 1.17–1.24, más 1.8 y 1.9 (complejos).
- Software · Matemática discreta para software: 1.25–1.27.
- Se cambió la palabra «período» por «ciclo» en la vista de 3.er año (`PER` en `tercero-ui.js`).

**Pizarra con nuevo diseño** (`pizarra.js`, `style.css`)
- Marco de madera, bandeja con tizas y borrador, puntos de progreso y globo del profe.
- Las soluciones de ejemplos y ejercicios (`Pizarra.auto`) ahora tienen pasos numerados, flechas entre líneas, botón ▶ Reproducir (avanza solo) y flechas del teclado.
- En 1.er año, un tema sin pizarra hecha a mano muestra la pizarra automática de sus ejemplos.

**Créditos:** ya no dice «Colegio Don Bosco»; dice «basada en el programa de estudio del MINED de El Salvador» (portada, pie y este README). No se afirma que el MINED la avale.

**Otros:** se añadió `CLAUDE.md` con la guía para trabajar con Claude Code (estructura, contrato de datos, reglas de escritura). Total: 70 temas (19 + 24 + 27).

**Pendiente**
- Videos de 1.16 a 1.19 y, si se quiere, las versiones más nuevas de Profe Alex en 3.er año.
- Un docente debería revisar los temas nuevos de 1.er año (1.15 a 1.19) antes de usarlos en clase.

## Qué incluye

Tres años, una misma metodología (70 temas):

| Año | Curso | Temas |
| --- | --- | --- |
| 1.er año | Precálculo (programa MINED): álgebra, ecuación cuadrática, funciones, trigonometría, vectores, complejos y estadística | 19 (1.1–1.19) |
| 2.º año | Precálculo: ecuaciones, rectas, cónicas, funciones, logaritmos, sucesiones, conteo y probabilidad | 24 (1.1–1.24) |
| 3.er año | Cálculo de ingeniería: Ciclo I (cálculo diferencial), Ciclo II (cálculo integral) y módulo de matemática discreta para software | 27 (1.1–1.27) |

Cada tema tiene:

- **Teoría** en acordeones y **fórmulas clave**.
- **Pizarra**: el método explicado paso a paso, como en clase (tijeras, Ruffini, árboles, figuras…).
- **Video** de YouTube y **gráficos interactivos** con deslizadores.
- **Ejemplos** y **práctica** por niveles (fácil, intermedio, difícil); las soluciones también se ven en la pizarra.
- **Preguntas teóricas**, errores comunes y una aplicación real.
- **Calculadora** y **mini‑examen** autocorregible, más modo examen por tema, unidad o período.

## Estructura

```
.
├── index.html                       # Portada, menú, secciones de cada año y scripts
├── CLAUDE.md                        # Guía para modificar el proyecto con Claude Code
└── assets
    ├── css/style.css
    └── js
        ├── app.js                   # Navegación, tema claro/oscuro, portada
        ├── math-render.js, format.js
        ├── pizarra.js               # Motor de la pizarra (PZ.*) y pizarra automática
        ├── symbiote.js              # Botones con efecto líquido
        ├── mascotas.js              # Equipo de mascotas (ayudas y sonidos)
        ├── data-1a-u1…u6e.js        # Contenido de 1.er año
        ├── pizarra-1a-1…5, 6a…6e.js # Pizarras hechas a mano de 1.er año
        ├── primero-ui.js, primero-calc.js, primero-graf.js, videos-1a.js
        ├── data-2a-u1…u8.js, pizarra-2a-1…6.js
        ├── segundo.js, segundo-calc.js, videos-2a.js
        ├── data-3a-u1…u6.js, pizarra-3a-1…5.js
        └── tercero-ui.js, tercero-calc.js, tercero-graf.js, videos-3a.js
```

HTML, CSS y JavaScript sin frameworks ni compilación.

## ¿Quieres cambiar o mejorar algo?

Es un proyecto abierto y pensado para modificarse, con o sin Claude:

1. Haz un *fork* o clona el repositorio.
2. Abre la carpeta con [Claude Code](https://claude.com/claude-code) y descríbele lo que quieres («agrega un tema», «mejora la pizarra del tema 1.7 de 2.º año», «cambia los colores»). Claude lee `CLAUDE.md` y ya sabe cómo está organizado.
3. Pruébalo en local (abajo) y abre un *pull request*.

Ideas que aún faltan: videos para los temas que aún no tengan, más pizarras hechas a mano para los ejercicios, y modos de práctica interactivos.

## Uso local

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Características

- Diseño responsive, tema claro y oscuro (con predominio del morado) y progreso guardado en `localStorage`.
- Gráficos SVG generados en tiempo real; accesibilidad por teclado y etiquetas ARIA.
- Respeta `prefers-reduced-motion`.

## Créditos

Contenido basado en el programa de estudio del MINED de El Salvador. Diseño inspirado en el proyecto [TORNUTI](https://github.com/chuzin29/TORNUTI).

Creada por Brandon de Jesús y Jimena con ayuda de Claude, para ayudar a más estudiantes a aprender.

Esta página no contiene respuestas ni soluciones de exámenes: solo busca ayudar a aprender los temas.
