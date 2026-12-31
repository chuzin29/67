/* clips-gfx.js — ilustraciones animadas (trazo que se dibuja) para los clips, elegidas por palabras clave. */
(function (global) {
  'use strict';
  function P(d, c, extra) { return '<path d="' + d + '" pathLength="1" class="g ' + (c || '') + '" ' + (extra || '') + '/>'; }
  var AX = P('M20 120H185', 'ax') + P('M40 130V15', 'ax') + '<path d="M185 120l-6-3v6zM40 15l-3 6h6z" class="ax-p"/>';
  function T(x, y, t, c) { return '<text x="' + x + '" y="' + y + '" class="gt ' + (c || '') + '">' + t + '</text>'; }
  var ART = {
    parabola: AX + P('M55 28Q112 190 170 28', 'pri') + '<circle cx="112" cy="109" r="4.5" class="dot"/>' + P('M112 109V120', 'ax dash') + T(118, 106, 'vértice'),
    triangulo: P('M35 115H160V35Z', 'pri') + P('M150 115V105H160', 'ax') + T(92, 130, 'a') + T(166, 78, 'b') + T(86, 66, 'c', 'acc') + '<path d="M35 115H160V35Z" class="fillp"/>',
    circulo: '<circle cx="100" cy="72" r="52" pathLength="1" class="g pri"/><circle cx="100" cy="72" r="3.5" class="dot"/>' + P('M100 72L148 52', 'acc') + P('M100 72L62 106', 'acc') + P('M62 106L148 52', 'ax dash') + T(112, 70, 'θ'),
    seno: AX + P('M40 120C60 20 80 20 100 70S140 130 160 70', 'pri') + P('M40 70H185', 'ax dash') + T(150, 58, 'sen x'),
    unidad: '<circle cx="100" cy="72" r="52" pathLength="1" class="g ax"/>' + P('M30 72H170', 'ax') + P('M100 12V132', 'ax') + P('M100 72L137 35', 'pri') + P('M137 35V72', 'acc') + P('M100 72H137', 'acc dash') + T(120, 62, 'θ'),
    recta: AX + P('M50 112L170 32', 'pri') + P('M90 85H130V58', 'acc') + T(104, 99, 'Δx') + T(134, 80, 'Δy'),
    exponencial: AX + P('M45 115C95 112 135 98 165 22', 'pri') + '<circle cx="45" cy="115" r="4" class="dot"/>' + T(50, 30, 'e', 'acc') + '<text x="58" y="27" class="gt">ˣ</text>',
    derivada: AX + P('M45 112C80 20 120 20 175 100', 'pri') + P('M85 58L145 40', 'acc') + '<circle cx="113" cy="49" r="4.5" class="dot"/>',
    integral: AX + '<path d="M55 120V88C80 40 120 40 160 85V120Z" class="fillp"/>' + P('M55 88C80 40 120 40 160 85', 'pri') + P('M55 120V88M160 120V85', 'ax dash') + T(100, 108, '∫', 'acc'),
    dados: '<rect x="30" y="38" width="62" height="62" rx="10" pathLength="1" class="g pri"/><rect x="108" y="46" width="62" height="62" rx="10" pathLength="1" class="g pri" style="transform:rotate(9deg);transform-origin:139px 77px"/>' +
      '<g class="dots"><circle cx="48" cy="56" r="4.5"/><circle cx="74" cy="82" r="4.5"/><circle cx="61" cy="69" r="4.5"/><circle cx="48" cy="82" r="4.5"/><circle cx="74" cy="56" r="4.5"/><circle cx="127" cy="64" r="4.5"/><circle cx="151" cy="90" r="4.5"/><circle cx="139" cy="77" r="4.5"/></g>',
    barras: AX + '<rect x="55" y="70" width="20" height="50" class="bar b1"/><rect x="86" y="40" width="20" height="80" class="bar b2"/><rect x="117" y="86" width="20" height="34" class="bar b3"/><rect x="148" y="58" width="20" height="62" class="bar b4"/>',
    vectores: AX + '<path d="M40 120L120 50" pathLength="1" class="g pri"/><path d="M120 50l-9 2 4 8z" class="ax-p acc"/>' + P('M120 50L165 85', 'acc') + P('M40 120L165 85', 'pri dash') + T(70, 76, 'u') + T(150, 62, 'v'),
    complejo: AX + P('M40 120L130 50', 'pri') + '<circle cx="130" cy="50" r="4.5" class="dot"/>' + P('M130 50V120M40 50H130', 'ax dash') + T(136, 46, 'a+bi'),
    matriz: P('M62 20H48V124H62', 'pri') + P('M138 20H152V124H138', 'pri') + '<g class="dots"><circle cx="72" cy="42" r="5"/><circle cx="100" cy="42" r="5"/><circle cx="128" cy="42" r="5"/><circle cx="72" cy="72" r="5"/><circle cx="100" cy="72" r="5"/><circle cx="128" cy="72" r="5"/><circle cx="72" cy="102" r="5"/><circle cx="100" cy="102" r="5"/><circle cx="128" cy="102" r="5"/></g>',
    elipse: '<ellipse cx="100" cy="72" rx="68" ry="38" pathLength="1" class="g pri"/>' + P('M32 72H168', 'ax dash') + '<circle cx="66" cy="72" r="4" class="dot"/><circle cx="134" cy="72" r="4" class="dot"/>',
    ecuacion: P('M35 70H165', 'ax') + P('M100 40V100', 'ax') + '<path d="M60 40l24 30-24 30M140 40l-24 30 24 30" pathLength="1" class="g pri"/>' + T(94, 34, '=', 'acc'),
    raiz: P('M40 84L56 100L80 42H165', 'pri') + T(98, 78, 'x', 'acc'),
    defecto: P('M20 40H185M20 80H185M20 120H185M55 15V130M105 15V130M155 15V130', 'ax faint') + P('M30 108C60 40 90 130 120 62S160 70 178 30', 'pri') + '<circle cx="178" cy="30" r="4.5" class="dot"/>'
  };
  var MAP = [
    [/vertice|parabola|cuadratica|funcion cuadratica|discriminante|formula general/, 'parabola'],
    [/pitagoras|triangulo|tales|semejan|razones trigonometricas|hipotenusa|catet/, 'triangulo'],
    [/circunferencia|angulo central|inscrito|circulo|radian|arco/, 'circulo'],
    [/circulo unitario|ejes? trigonometric|reduccion/, 'unidad'],
    [/seno|coseno|tangente|trigonom|periodic|onda/, 'seno'],
    [/derivad|limite|tasa de cambio|recta tangente|optimiz/, 'derivada'],
    [/integral|area bajo|antiderivad|riemann/, 'integral'],
    [/exponencial|logaritm|crecimiento|interes compuesto|potencias/, 'exponencial'],
    [/probabilidad|dado|azar|combinatoria|permutacion|bayes|binomial/, 'dados'],
    [/estadistic|varianza|desviacion|media|mediana|muestr|dispersion|frecuenc|histograma|poblacion/, 'barras'],
    [/vector|producto escalar|producto cruz|recta en el espacio|plano/, 'vectores'],
    [/complej|imaginari/, 'complejo'],
    [/matri|determinante|sistema de ecuaciones|gauss/, 'matriz'],
    [/elipse|hiperbola|conica/, 'elipse'],
    [/recta|pendiente|lineal|afin/, 'recta'],
    [/radical|racionaliz|raiz/, 'raiz'],
    [/ecuacion|inecuacion|factoriz|productos notables|polinomio/, 'ecuacion']
  ];
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function pick(texto) {
    var t = norm(texto);
    for (var i = 0; i < MAP.length; i++) if (MAP[i][0].test(t)) return MAP[i][1];
    return 'defecto';
  }
  function svg(nombre) { return '<svg class="cl-art-svg" viewBox="0 0 200 140" aria-hidden="true" focusable="false">' + (ART[nombre] || ART.defecto) + '</svg>'; }
  global.ClipsGfx = { pick: pick, svg: svg, ART: ART };
})(window);
