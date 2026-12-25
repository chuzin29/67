# Guía para Claude Code — Precálculo 67

Sitio estático (HTML + CSS + JS vanilla, sin build ni dependencias). Idioma de todo el contenido: **español**. Probar en local: `python3 -m http.server 8000`.

## Estructura
- `index.html`: portada, menú, una `<section id="noveno|primero|segundo|tercero" class="view">` por año y los `<script>` en orden. Al cambiar un JS/CSS, sube el número `?v=N` de su `<script>`/`<link>` para evitar la caché de GitHub Pages.
- **9.º grado** (nivelación, 13 temas, `#noveno`): `data-9-*`, `noveno-ui.js`, `noveno-calc.js` (`T9Calc`), `noveno-graf.js` (`T9Graf`), `Noveno.mount`, datos en `window.CURSO_9`. Los temas se arman con `N9.tema()` de `data-9-base.js` (las claves `calc` pueden tener una herramienta propia `custom(caja)`). Filtro Básico/Avanzado y progreso en `localStorage` (`c9.v1`).
- Tres años: **1.er** (`primero-*`, `data-1a-*`, 19 temas), **2.º** (`segundo*`, `data-2a-*`, 24 temas), **3.er** (`tercero-*`, `data-3a-*`, 27 temas). Cada uno se monta una vez al cargar: `Primero.mount(...)`, `Segundo`, `Tercero` (script inline al final de `index.html`).
- `assets/js/pizarra.js`: motor de la pizarra (`PZ.*`) y `Pizarra.auto(ejercicio)`, que arma una pizarra con los `pasos` de cualquier ejemplo o ejercicio.

## Contrato de datos de un tema
`window.CURSO_1A | CURSO_2A | CURSO_3A .temas['1.X']` (en `data-Na-uN.js`):
`id, unidad, titulo, resumen (≤160 car.), objetivos[3-4], teoria[{titulo,html}×5-9], formulas[{label,html}×4-9], ejemplos[{titulo,enunciado,pasos[≥2],respuesta}×4-6], ejercicios[{nivel:'facil'|'intermedio'|'dificil',enunciado,pasos[≥2],respuesta}×10-12 (≥3 fáciles, ≥3 intermedios, ≥2 difíciles)], teoricas[{q,a}×7-8], errores[3-4], aplicacion{titulo,html}, calc:'clave', examen[10]`.
Examen: `{tipo:'opt',q,opciones[4],correcta,pasos[≥2]}`, `{tipo:'num',q,r,tol,pasos}` o `{tipo:'par',q,r:[x,y],tol,pasos}`; al menos 6 de 10 deben ser `num`/`par`.

## Reglas de escritura (importante)
- **Nunca uses `^`** para potencias: usa `<sup>` (o ² ³). Raíces con `√`. Fracciones `a/b` o `<span class="math">a/b</span>`. Signo menos `−`.
- Sin `<script>`, `<img>` ni `style=` dentro del contenido; todo `<span>` bien cerrado.
- No inventes datos ni enlaces: los videos van en `videos-Na.js` solo si el ID de YouTube es real y verificado.
- Esta página **no incluye soluciones de exámenes reales**, solo ayuda a aprender.

## Pizarra (método paso a paso)
`pizarra-Na-N.js` define `window.PIZARRA_1A|2A|3A['1.X'] = [{titulo,intro,pasos:[{nota,html,reemplaza?}]}]`. Cada paso agrega líneas; `reemplaza:true` redibuja la figura anterior. Ayudantes en `pizarra.js`: `PZ.row, PZ.c(color,…), PZ.box, PZ.tach, PZ.flecha, PZ.ambos, PZ.llave, PZ.tabla, PZ.f(n,d), PZ.say, PZ.tijeras, PZ.ruffini`. Las figuras son `<svg>` en línea con trazos de tiza; **dentro de un svg el texto va en texto plano unicode** (el renderizador matemático no actúa ahí).

## Calculadoras y gráficos
`*-calc.js` (`T1Calc|S2Calc|T3Calc`): `{titulo, vars:[{id,label,min,max,step,def}], run(v) → {tipo,resultado,extra,pasos}}`. `*-graf.js` dibuja el gráfico interactivo con la misma clave. La clave `calc` del tema debe existir en ambos.

## Antes de subir cambios
1. Carga la página en local y revisa la consola (sin errores) y que cada pestaña del tema abra.
2. Comprueba a mano la matemática de cualquier ejemplo que cambies.
3. Sube los `?v=` de lo modificado.

## Registro de cambios (obligatorio)
Cada vez que cambies algo, agrega una entrada al principio de la sección «Cambios» del `README.md`: fecha, quién (persona y si fue con Claude), qué se cambió, archivos tocados y pendientes. Hazlo en el mismo commit que el cambio.

## App, kit y APK (desde 12/2026)
- **PWA**: `manifest.webmanifest` + `sw.js` + iconos en `assets/img/app/`. Al publicar cambios de assets, sube `VERSION` en `sw.js` (`p67-vN`) además de los `?v=` de `index.html`.
- **Kit de herramientas** (`assets/js/herramientas.js`, botón en el encabezado `#kitBtn`, Ctrl+K): buscador, favoritos, progreso/racha, fórmulas, tarjetas (Leitner), reto del día, calculadora (analizador propio, sin `eval`), pomodoro, notas, copia de seguridad. Estado en `localStorage` clave `app67.v1`. Lee los datos de `window.CURSO_9|1A|2A|3A.temas`; abrir un tema = `showSection(año)` + clic en `[data-open]`.
- **Mejoras compartidas** (`assets/js/mejoras.js`): cursor con coordenadas en gráficas, «Restablecer», navegación anterior/siguiente entre temas. Se activa solo con un `MutationObserver`; no requiere tocar cada año.
- **APK**: `.github/workflows/apk.yml` (Capacitor en `app/`) se lanza a mano en Actions o con una etiqueta `v*`; guarda `descargas/precalculo67.apk` (lo sirve la página). No se compila aquí (sin Android SDK). iPhone: se instala desde Safari.
- Un tema se marca «Visto» al abrirlo y «Dominado» con ≥ 8/10 en su mini-examen (`store.best['t:'+id]`).

## Commits (importante)
Siempre a nombre de Brandon: `git -c user.name=chuzin29 -c user.email=brandonespinoza562@gmail.com commit …` y `git push origin main`. Sin trailers de Claude. Los commits de bots no suman a su racha: el flujo del APK también usa su nombre.

## Diseño: evitar el aspecto de «web hecha con IA»
Sin cifras gigantes decorativas, sin etiquetas falsas («Nuevo», actividad ficticia), sin emojis como íconos, sin efecto cristal ni fundidos en todo, sin textos de marketing genérico, sin numeración decorativa, sin franjas de color repetidas. Textos concretos y verificables (p. ej. «84 temas, según el programa del MINED»). Las animaciones de la pizarra son la excepción porque explican.

## Cómo probar rápido
`python3 -m http.server 8765` y Playwright (chromium): recorrer los 4 años (`showSection`), abrir un tema (`[data-open]`), pestañas (`[data-tab]`), examen (`[data-exam-start]`, `.s2-opt`, `[data-next]`) y revisar `pageerror`. Las fuentes de Google están bloqueadas en el sandbox (error esperable).
