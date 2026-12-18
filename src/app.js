/* app.js — Timboteca (sitio estático, sin servidor).
 * Navegación por "#/…", buscador y asistente locales, progreso en el navegador. */
(function () {
  'use strict';

  var C = window.CENTRO;
  var vista = document.getElementById('vista');
  var nav = document.getElementById('nav-tema');
  var NIVELES = { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' };

  // ------------------------------------------------------------ utilidades
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // **negrita** y [[Ruta → del sistema]]
  function md(s) {
    return esc(s)
      .replace(/\{\{boton:([^}]+)\}\}/g, '<span class="boton-timbo">$1</span>')
      .replace(/\{\{subir\}\}/g, '<span class="icono-subir" title="Subir" aria-label="flecha subir"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M6 10l6-6 6 6"/><path d="M5 20h14"/></svg></span>')
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\[\[(.+?)\]\]/g, '<span class="ruta">$1</span>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, txt, url) {
        var externo = /^https?:/.test(url);
        return '<a href="' + url + '"' + (externo ? ' target="_blank" rel="noopener"' : '') + '>' + txt + '</a>';
      });
  }
  function plano(s) { return String(s || '').replace(/\{\{boton:([^}]+)\}\}/g, '$1').replace(/\{\{\w+\}\}/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|\[\[|\]\]/g, ''); }
  function normalizar(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ\s-]/g, ' ');
  }
  function etiquetaNivel(n) { return '<span class="etiqueta etiqueta--' + n + '">' + NIVELES[n] + '</span>'; }
  function toast(t) {
    var el = document.getElementById('toast');
    el.textContent = t; el.classList.add('visible');
    clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('visible'); }, 2400);
  }

  function tema(slug) { return C.temas.filter(function (t) { return t.slug === slug && t.estado === 'activo'; })[0]; }
  function lecciones(t) {
    var out = [];
    (t.tipo === 'pagina' ? [] : t.secciones).forEach(function (m) { if (m.proximo && C.publica) return; m.lecciones.forEach(function (l) { out.push({ l: l, m: m }); }); });
    return out;
  }
  function buscarLeccion(t, slug) { return lecciones(t).filter(function (x) { return x.l.slug === slug; })[0]; }

  // ------------------------------------------------------------ índice de búsqueda
  var VACIAS = 'a al algo como con cual cuales de del el en es esta este hacer hago hace la las lo los me mi mis no o para por puedo que quiero se si sin su sus un una uno y ya tengo necesito debo hay donde cuando pido pedir cuanto cuanta cuantos cuantas aparece aparecen tiene tienen hice estan'.split(' ');
  var indice = [];
  function textoBloque(b) {
    return Array.isArray(b.x) ? b.x.map(function (i) {
      if (Array.isArray(i)) return i.join(' ');
      if (i && i.bloques) return (i.titulo || '') + ' ' + (i.sub || '') + ' ' + i.bloques.map(textoBloque).join(' ');
      if (i && typeof i === 'object') return (i.titulo || i.c || '') + ' ' + (i.texto || i.t || []).join(' ');
      return i;
    }).join(' ') : b.x;
  }
  function construirIndice() {
    C.temas.forEach(function (t) {
      if (t.estado !== 'activo') return;
      if (t.tipo === 'pagina') {
        t.secciones.forEach(function (sec) {
          var texto = plano(sec.bloques.map(textoBloque).join(' '));
          indice.push({
            tipo: 'Información', tema: t, titulo: sec.titulo, url: '#/t/' + t.slug + '/s/' + sec.id, extracto: texto.slice(0, 160) + '…',
            campos: [[normalizar(sec.titulo), 6], [normalizar(sec.claves), 4], [normalizar(texto), 1]]
          });
        });
        (t.problemas || []).forEach(function (p, i) {
          indice.push({
            tipo: 'Problema', tema: t, titulo: p.titulo, url: '#/t/' + t.slug + '/problemas/' + i, extracto: [].concat(p.solucion).join(' ').replace(/\*\*/g, ''),
            campos: [[normalizar(p.titulo), 6], [normalizar((p.causa || '') + ' ' + [].concat(p.solucion).join(' ')), 1.5]]
          });
        });
        return;
      }
      lecciones(t).forEach(function (x) {
        var cuerpo = x.l.bloques.map(function (b) {
          return Array.isArray(b.x) ? b.x.map(function (i) { return Array.isArray(i) ? i.join(' ') : i; }).join(' ') : b.x;
        }).join(' ');
        indice.push({
          tipo: 'Guía', tema: t, titulo: x.l.titulo, url: '#/t/' + t.slug + '/l/' + x.l.slug,
          extracto: x.l.pregunta, leccion: x.l,
          campos: [[normalizar(x.l.titulo), 10], [normalizar(x.l.pregunta), 5], [normalizar(x.l.claves), 4], [normalizar(plano(cuerpo)), 1]]
        });
      });
      t.problemas.forEach(function (p, i) {
        indice.push({
          tipo: 'Problema', tema: t, titulo: p.titulo, url: '#/t/' + t.slug + '/problemas/' + i, extracto: [].concat(p.solucion).join(' ').replace(/\*\*/g, ''),
          campos: [[normalizar(p.titulo), 6], [normalizar((p.causa || '') + ' ' + [].concat(p.solucion).join(' ')), 1.5]]
        });
      });
      t.glosario.forEach(function (g) {
        indice.push({
          tipo: 'Glosario', tema: t, titulo: g[0], url: '#/t/glosario', extracto: g[1],
          campos: [[normalizar(g[0]), 5], [normalizar(g[1]), 1]]
        });
      });
    });
  }
  var SIN_GLOBAL = {};
  C.temas.forEach(function (t) { var sn = t.sinonimos || {}; Object.keys(sn).forEach(function (k) { SIN_GLOBAL[k] = (SIN_GLOBAL[k] ? SIN_GLOBAL[k] + ' ' : '') + sn[k]; }); });
  // proporción de palabras de la consulta que aparecen en una entrada
  function cobertura(e, ts) {
    if (!ts.base.length) return 0;
    var n = 0;
    var sin = SIN_GLOBAL;
    function esta(w) { var r = raiz(w); return e.campos.some(function (c) { return (' ' + c[0] + ' ').indexOf(' ' + r) >= 0; }); }
    ts.base.forEach(function (w) { if (esta(w) || (sin[w] && normalizar(sin[w]).split(/\s+/).some(esta))) n++; });
    return n / ts.base.length;
  }
  function terminos(q, t) {
    var sin = (t && t.sinonimos) || SIN_GLOBAL;
    var todas = normalizar(q).split(/\s+/).filter(function (w) { return w.length > 1 && VACIAS.indexOf(w) < 0; });
    // "timbo" aparece en casi todo: solo cuenta si es la única palabra (por ejemplo, "¿qué es timbó?")
    var base = todas.filter(function (w) { return w !== 'timbo'; });
    if (!base.length) base = todas;
    var extra = [];
    base.forEach(function (w) { if (sin[w]) extra = extra.concat(normalizar(sin[w]).split(/\s+/)); });
    return { base: base, extra: extra };
  }
  // coincidencia por raíz: "firmo" encuentra "firmar", "expedientes" encuentra "expediente"
  function raiz(w) { return w.length > 5 ? w.slice(0, w.length - 2) : (w.length > 3 ? w.slice(0, 4) : w); }
  function puntaje(entrada, ts) {
    var total = 0, encontrados = 0;
    function sumar(lista, peso) {
      lista.forEach(function (w) {
        var r = raiz(w), mejor = 0;
        // suma por campo: una palabra que aparece en el título y en las claves pesa más
        entrada.campos.forEach(function (c) {
          var texto = ' ' + c[0] + ' ';
          if (texto.indexOf(' ' + w + ' ') >= 0) mejor += c[1] * 2;
          else if (texto.indexOf(' ' + r) >= 0) mejor += c[1];
        });
        if (mejor > 0 && peso === 1) encontrados++;
        total += mejor * peso;
      });
    }
    sumar(ts.base, 1);
    sumar(ts.extra, 0.5);
    // premio a la cobertura: más palabras de la pregunta encontradas, mejor
    if (ts.base.length) total *= (0.5 + encontrados / ts.base.length);
    return total;
  }
  function buscar(q, temaActual) {
    var ts = terminos(q, temaActual);
    if (!ts.base.length) return [];
    return indice.map(function (e) { var cv = cobertura(e, ts); return { e: e, p: puntaje(e, ts) * cv * cv * cv }; })
      .filter(function (r) { return r.p > 0 && (!temaActual || r.e.tema === temaActual); })
      .sort(function (a, b) { return b.p - a.p; });
  }
  function resaltar(texto, q) {
    var ws = terminos(q).base.map(raiz).filter(function (w) { return w.length > 2; });
    var html = esc(texto);
    if (!ws.length) return html;
    var n = normalizar(texto), marcas = [];
    ws.forEach(function (w) {
      var i = n.indexOf(w);
      while (i >= 0) { marcas.push([i, i + w.length]); i = n.indexOf(w, i + 1); }
    });
    if (!marcas.length) return html;
    marcas.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', pos = 0;
    marcas.forEach(function (m) {
      if (m[0] < pos) return;
      out += esc(texto.slice(pos, m[0])) + '<mark>' + esc(texto.slice(m[0], m[1])) + '</mark>';
      pos = m[1];
    });
    return out + esc(texto.slice(pos));
  }

  // ------------------------------------------------------------ navegación del tema
  function pintarNav(t, actual) {
    if (!t) { nav.innerHTML = ''; return; }
    var items = [['', 'Guías']].concat(t.problemas && t.problemas.length ? [['problemas', 'Problemas frecuentes']] : []);
    nav.innerHTML = items.map(function (i) {
      return '<a href="#/t/' + t.slug + (i[0] ? '/' + i[0] : '') + '"' + (actual === i[0] ? ' class="activo"' : '') + '>' + i[1] + '</a>';
    }).join('');
  }
  // Botón "Volver": lleva al nivel anterior (el último elemento con link)
  function migas(partes) {
    var padre = partes.filter(function (p) { return p[1]; }).pop();
    if (!padre) return '';
    return '<a class="volver" href="' + padre[1] + '"><span class="volver__flecha" aria-hidden="true"></span>' + (padre[0] === 'inicio' ? 'Volver al inicio' : 'Volver a ' + esc(padre[0])) + '</a>';
  }
  function filaLeccion(t, l, extra) {
    return '<a class="fila" href="#/t/' + t.slug + '/l/' + l.slug + '">' +
      '<span class="fila__flecha" aria-hidden="true"></span>' +
      '<span class="fila__texto"><span class="fila__titulo">' + esc(extra || l.titulo) + '</span></span></a>';
  }

  // ------------------------------------------------------------ vistas
  // Color de identidad de cada módulo (gama de la Provincia: violeta → magenta → naranja → amarillo)
  var COLOR_MODULO = {
    'introduccion': ['#4A3275', '#F1EFF4', '#382658'],
    'expediente-electronico': ['#69388B', '#F3EFF6', '#4C2864'],
    'documentos-oficiales': ['#8B3584', '#F6EFF5', '#64265F'],
    'comunicaciones-oficiales': ['#AC4A7D', '#F8F1F5', '#753255'],
    'compras': ['#C34873', '#FAF0F4', '#883250'],
    'atencion-virtual': ['#D9637A', '#FCF3F4', '#873D4C'],
    'id-ciudadana': ['#E85E4C', '#FDF2F1', '#8B382E'],
    'domicilio-digital': ['#EE7A4F', '#FEF4F1', '#8A472E'],
    'atencion-virtual-kit': ['#F2924A', '#FEF6F1', '#834F28'],
    'firmador-digital': ['#EA8A2E', '#FDF6EE', '#7E4B19'],
    'app-mi-santa-fe': ['#E5A13C', '#FDF7EF', '#72501E']
  };
  var DEGRADE_FAMILIA = { timbo: 'linear-gradient(135deg,#4A3275,#AC4A7D,#D9637A)', kit: 'linear-gradient(135deg,#E85E4C,#EE7A4F,#E5A13C)' };
  function colorModulo(t) { if (!t) return null; return COLOR_MODULO[t.padre || t.slug] || null; }
  function estiloModulo(t) { var c = colorModulo(t); return c ? ' style="--mod:' + c[0] + ';--mod-fondo:' + c[1] + ';--mod-tinta:' + c[2] + '"' : ''; }

  function tarjetaInicio(t) {
        var activo = t.estado === 'activo';
        var ls = activo ? lecciones(t) : [];
        var cm = colorModulo(t) ? ' tarjeta--mod' : '';
        var abre = activo ? '<a class="tarjeta tarjeta--tema' + cm + (t.complementario || t.destacado ? ' tarjeta--normativa' : '') + '"' + estiloModulo(t) + ' href="#/t/' + t.slug + '">' : '<div class="tarjeta tarjeta--proximo' + cm + '"' + estiloModulo(t) + '>';
        var cierra = activo ? '</a>' : '</div>';
        return abre + '<div class="tarjeta__icono tarjeta__icono--emoji">' + t.icono + '</div>' +
          '<h3>' + esc(t.nombre) + '</h3><p>' + esc(t.descripcion) + '</p>' +
          (activo ? ''
            : '<p class="texto-tenue" style="margin-top:.6rem"><span class="etiqueta">Próximamente</span></p>') + cierra;
      }
  function vInicio() {
    pintarNav(null);
    var de = function (g) { return C.temas.filter(function (t) { return !t.padre && t.grupo === g; }).map(tarjetaInicio).join(''); };
    var icoApp = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/></svg>';
    var icoCiu = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.6c3 .1 5.5 2 5.5 5.4"/></svg>';
    var cab = function (ico, tit, sub) { return '<div class="zona__cab"><span class="zona__ico">' + ico + '</span><div><h2 class="zona__tit">' + tit + '</h2><p class="zona__sub">' + sub + '</p></div></div>'; };
    return '<div class="hero hero--portada"><div class="hero__eyebrow">Ministerio de Salud</div>' +
      '<h1>Timboteca</h1>' +
      '<p>Información, guías breves, tutoriales y videos sobre los sistemas digitales de la Provincia de Santa Fe.</p></div>' +
      '<section class="zona zona--app">' + cab(icoApp, 'Para agentes de la Administración Pública Provincial', 'Todo lo que necesitás para trabajar en TIMBÓ.') +
      portadaArriba() +
      '<div class="primera-vez primera-vez--modulos"><span class="m-pill m-pill--timbo">Módulos de TIMBÓ</span><em>Elegí el módulo sobre el cual necesitás trabajar</em></div>' +
      '<div class="grilla">' + de('timbo') + '</div></section>' +
      '<section class="zona zona--kit">' + cab(icoCiu, 'Para toda la ciudadanía', 'No hace falta trabajar en la Administración Pública: cualquier ciudadano puede usarlas con su ID Ciudadana.') +
      '<div class="primera-vez primera-vez--modulos"><span class="m-pill m-pill--naranja">Kit Digital</span><em>La caja de herramientas digitales de la Provincia de Santa Fe</em></div>' +
      '<div class="grilla">' + de('kit') + '</div></section>' +
      '<div class="primera-vez primera-vez--modulos consulta-pill-sep"><span class="m-pill m-pill--consulta">Material de consulta</span><em>Normativa y términos clave</em></div>' +
      '<div class="consulta-franja">' + C.temas.filter(function (t) { return !t.padre && t.grupo === 'consulta'; }).map(function (t) { return '<a class="consulta-item" href="#/t/' + t.slug + '"><span class="consulta-item__ico">' + t.icono + '</span><span><b>' + esc(t.nombre) + '</b><span>' + esc(t.descripcion) + '</span></span><span class="consulta-item__fl" aria-hidden="true">→</span></a>'; }).join('') + '</div>' +
      portadaAbajo();
  }

  function portadaArriba() {
    var P = C.portada; if (!P) return '';
    var primera = P.primeraVez ? '<div class="primera-vez"><span class="m-pill">¿Primera vez en TIMBÓ?</span><em>Empezá por acá</em></div><div class="primera-caja"><ol class="m-linea m-linea--links">' + P.primeraVez.map(function (p, n) {
        var slug = p[2].replace('#/t/', ''), c = COLOR_MODULO[slug];
        return '<li class="m-linea__paso"' + (c ? ' style="--c:' + c[0] + '"' : '') + '><span class="m-linea__num">' + (n + 1) + '</span><a class="m-linea__tit" href="' + p[2] + '">' + esc(p[0]) + ' →</a><span class="m-linea__txt">' + md(p[1]) + '</span></li>'; }).join('') + '</ol>' : '';
    if (P.primeraVez) primera += (P.antesDeEmpezar ? '<div class="aviso aviso--info aviso--portada">' + md(P.antesDeEmpezar) + '</div>' : '') + '</div>';
    var consultados = P.consultados ? '<div class="primera-vez"><span class="m-pill m-pill--magenta">Lo más consultado</span><em>Encontrá rápido las dudas más frecuentes</em></div><div class="atajos-caja"><div class="atajos">' + P.consultados.map(function (c) {
        return '<a class="atajo" href="' + c[1] + (c[1].indexOf('?') < 0 ? '?' : '&') + 'desde=inicio">' + esc(c[0]) + ' <span aria-hidden="true">→</span></a>'; }).join('') + '</div></div>' : '';
    return primera + consultados;
  }

  function portadaAbajo() {
    var P = C.portada; if (!P) return '';
    return '<div class="portada-pie">' +
      (P.novedades ? '<section class="portada-caja"><h2>Novedades</h2><ul class="novedades">' + P.novedades.map(function (n) {
        return '<li><span class="novedades__fecha">' + esc(n[0]) + '</span><span>' + md(n[1]) + '</span></li>'; }).join('') + '</ul></section>' : '') +
      (P.contacto ? '<section class="portada-caja"><h2>¿No encontraste lo que buscabas?</h2>' + P.contacto.split('\n\n').map(function (x) { return '<p>' + md(x) + '</p>'; }).join('') + '</section>' : '') + '</div>';
  }

  function grupoInicio(titulo, filtro) {
    var ts = C.temas.filter(function (t) { return !t.padre && filtro(t); });
    return ts.length ? '<div class="primera-vez primera-vez--modulos"><span class="m-pill m-pill--amarillo">' + titulo + '</span><em>Herramientas y material de consulta</em></div><div class="grilla">' + ts.map(tarjetaInicio).join('') + '</div>' : '';
  }

  function vTema(t) {
    pintarNav(t, '');
    var ls = lecciones(t);
    return migas([['inicio', '#/'], [t.nombre]]) +
      '<div class="hero"><div class="hero__eyebrow">' + t.icono + ' Módulo</div><h1>' + esc(t.nombre) + '</h1><p>' + esc(t.descripcion) + '</p></div>' +
      alcanceHtml(t) +
      (t.consejo ? '<div class="aviso aviso--info">' + t.consejo.split('\n\n').map(function (x, i) { return '<p style="margin:' + (i ? '.6rem' : '0') + ' 0 0">' + md(x) + '</p>'; }).join('') + '</div>' : '') +
      (t.aviso ? '<div class="aviso">' + md(t.aviso) + '</div>' : '') +
      ls.filter(function (x) { return x.l.enPortada; }).map(function (x) {
        return '<section class="leccion portada-modulo"><h2>' + esc(x.l.titulo) + '</h2>' + x.l.bloques.map(bloque).join('') + '</section>';
      }).join('') +
      (t.reglas && t.reglas.length ? '<h2>Reglas básicas</h2><ul class="reglas">' + t.reglas.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '') +
      (t.submodulos ? '<div class="grilla grilla--sub">' + t.secciones.map(function (s) {
        var unica = guiaUnica(s);
        var medio = (t.medio && t.medio.tras === s.slug) ? '</div><section class="leccion portada-modulo" style="margin:1.5rem 0">' + (t.medio.titulo ? '<h2>' + esc(t.medio.titulo) + '</h2>' : '') + t.medio.bloques.map(bloque).join('') + '</section><div class="grilla grilla--sub">' : '';
        var cab = (s.etiqueta ? '<div class="tarjeta__cab"><div class="tarjeta__icono tarjeta__icono--emoji">' + (s.icono || t.icono) + '</div><span class="tarjeta__tipo">' + esc(s.etiqueta) + '</span></div>' : '<div class="tarjeta__icono tarjeta__icono--emoji">' + (s.icono || t.icono) + '</div>') + '<h3>' + esc(s.nombre) + '</h3><p>' + esc(s.descripcion) + '</p>';
        if (s.proximo && C.publica) return '<div class="tarjeta tarjeta--tema tarjeta--proximo" aria-disabled="true">' + cab + '<p style="margin-top:.6rem"><span class="etiqueta">Próximamente</span></p></div>' + medio;
        return '<a class="tarjeta tarjeta--tema' + (s.destacado ? ' tarjeta--normativa' : '') + '" href="#/t/' + t.slug + (unica ? '/l/' + unica.slug : '/g/' + s.slug) + '">' + cab + (s.proximo ? '<p style="margin-top:.6rem"><span class="etiqueta etiqueta--intermedio">No visible en la versión pública</span></p>' : '') + '</a>' + medio;
      }).join('') + '</div>' : t.secciones.map(function (s, i) {
        return '<h2 id="' + s.slug + '">' + (i + 1) + '. ' + esc(s.nombre) + ' <span class="texto-tenue" style="font-weight:400">· ' + esc(s.descripcion) + '</span></h2>' +
          '<div class="lista">' + s.lecciones.filter(function (l) { return !l.enPortada && !l.oculta; }).map(function (l) { return filaLeccion(t, l); }).join('') + '</div>';
      }).join('')) +
      (t.alFinal ? '<section class="leccion portada-modulo" style="margin-top:2rem"><h2>' + esc(t.alFinal.titulo) + '</h2>' + t.alFinal.bloques.map(bloque).join('') + '</section>' : '') +
      (t.problemas.length ? '<div class="grilla" style="margin-top:2rem">' +
      '<a class="tarjeta" href="#/t/' + t.slug + '/problemas"><div class="tarjeta__icono">!</div><h3>Problemas frecuentes</h3><p>Situaciones habituales y cómo resolverlas.</p></a>' +
      '</div>' : '') +
      '';
  }

  // texto corto por líneas: "* " = viñeta, "### " = subtítulo, lo demás = párrafo
  function mini(lineas) {
    var html = '', enLista = false;
    (lineas || []).forEach(function (l) {
      var esItem = l.indexOf('* ') === 0;
      if (esItem && !enLista) { html += '<ul>'; enLista = true; }
      if (!esItem && enLista) { html += '</ul>'; enLista = false; }
      if (esItem) html += '<li>' + md(l.slice(2)) + '</li>';
      else if (l.indexOf('### ') === 0) html += '<h4>' + md(l.slice(4)) + '</h4>';
      else if (l.indexOf('@img ') === 0) { var im = l.slice(5).split('|'); html += '<img class="img-inline" src="' + im[0] + '" alt="' + esc(im[1] || '') + '">'; }
      else if (l.indexOf('! ') === 0) html += '<div class="aviso aviso--chico">' + md(l.slice(2)) + '</div>';
      else html += '<p>' + md(l) + '</p>';
    });
    return html + (enLista ? '</ul>' : '');
  }

  function bloque(b) {
    switch (b.t) {
      case 'p': return '<p' + (b.clase ? ' class="' + b.clase + '"' : '') + '>' + md(b.x) + '</p>';
      case 'tarjetas': return '<div class="grilla grilla--sub">' + b.x.map(function (slug) {
        var d = tema(slug); if (!d) return '';
        return '<a class="tarjeta tarjeta--tema" href="#/t/' + d.slug + '"><div class="tarjeta__icono tarjeta__icono--emoji">' + d.icono + '</div><h3>' + esc(d.nombre) + '</h3><p>' + esc(d.descripcion) + '</p></a>';
      }).join('') + '</div>';
      case 'opciones': return '<div class="m-comparar m-comparar--sep">' + b.x.map(function (o, n) {
        return (n ? '<div class="m-sep" aria-hidden="true">' + esc(b.separador || 'o') + '</div>' : '') +
          '<div class="m-comp' + (o.tono ? ' m-comp--' + o.tono : '') + '"><div class="m-comp__cab">' + (o.icono ? '<span class="m-comp__ico">' + (ICONOS[o.icono] || '') + '</span>' : '') + '<div><b>' + md(o.titulo) + '</b>' +
          (o.etiqueta ? '<span class="m-comp__etiqueta">' + esc(o.etiqueta) + '</span>' : '') + '</div></div>' +
          (o.sub ? '<p class="m-comp__sub">' + md(o.sub) + '</p>' : '') + '<div class="m-comp__cuerpo">' + o.bloques.map(bloque).join('') + '</div></div>';
      }).join('') + '</div>';
      case 'requisitos': return '<div class="requisitos"><b>Antes de empezar, necesitás:</b><ul>' + b.x.map(function (i) { return '<li>' + md(i) + '</li>'; }).join('') + '</ul></div>';
      case 'pasos':
        if (b.estilo === 'tarjetas') return '<div class="pasos-cards">' + b.x.map(function (i, n) {
          return '<div class="paso-fila"><span class="paso-fila__num">' + (n + 1) + '</span><div class="paso-card"><div class="paso-card__cab"><span class="paso-card__titulo">' + esc((b.titulos && b.titulos[n]) || 'Paso ' + (n + 1)) + '</span></div>' +
            '<div class="paso-card__cuerpo">' + (Array.isArray(i) ? mini(i) : '<p>' + md(i) + '</p>') + '</div></div></div>';
        }).join('') + '</div>';
        return '<ol class="pasos' + (b.estilo === 'tarjetas' ? ' pasos--tarjetas' : '') + '"' + (b.inicio ? ' style="counter-reset:paso ' + (b.inicio - 1) + '"' : '') + '>' + b.x.map(function (i) {
        return '<li>' + (Array.isArray(i) ? md(i[0]) + mini(i.slice(1)) : md(i)) + '</li>';
      }).join('') + '</ol>';
      case 'conceptos':
        if (b.estilo === 'acordeon') return '<div class="acordeon">' + b.x.map(function (i) { return '<details><summary>' + md(i[0]) + '</summary><div class="acordeon__cuerpo">' + md(i[1]) + '</div></details>'; }).join('') + '</div>';
        if (b.estilo === 'contacto') return b.x.map(function (i) { return '<div class="contacto"><span class="contacto__icono">' + (b.icono || '📩') + '</span><div><b>' + md(i[0]) + '</b><p>' + md(i[1]) + '</p></div></div>'; }).join('');
        return '<div class="conceptos">' + b.x.map(function (i) { return '<div><b>' + md(i[0]) + ':</b> ' + md(i[1]) + '</div>'; }).join('') + '</div>';
      case 'corte': return '';
      case 'aviso': return '<div class="aviso">' + (Array.isArray(b.x) ? b.x.map(function (x) { return '<p>' + md(x) + '</p>'; }).join('') : md(b.x)) + '</div>';
      case 'problemas': return b.x.map(function (p) {
        return '<details class="problema"><summary>' + esc(p.titulo) + '</summary><div class="problema__cuerpo"><h4>Por qué pasa</h4><p>' + md(p.causa) + '</p><h4>Qué hacer</h4><p>' + md(p.solucion) + '</p></div></details>';
      }).join('');
      case 'info': return '<div class="aviso aviso--info">' + md(b.x) + '</div>';
      case 'campos': return '<div class="campos">' + b.x.map(function (f) {
        return '<div class="campo-item"><div class="campo-item__nombre">' + md(f.c) + '</div><div class="campo-item__texto">' + mini(f.t) + (f.bloques ? f.bloques.map(bloque).join('') : '') + '</div></div>';
      }).join('') + '</div>';
      case 'fichas': return '<div class="pasos-cards fichas">' + b.x.map(function (f) {
        return '<div class="paso-card"><div class="paso-card__cab"><span class="paso-card__titulo">' + md(f.titulo) + '</span></div><div class="paso-card__cuerpo"><p>' + md(f.x) + '</p>' +
          f.datos.map(function (d) { return '<p><b>' + esc(d[0]) + ':</b> ' + md(d[1]) + '</p>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
      case 'etiqueta': return '<div class="m-etiqueta m-etiqueta--' + (b.color || 'violeta') + '"><span class="m-pill">' + esc(b.x) + '</span>' + (b.pregunta ? '<em>' + esc(b.pregunta) + '</em>' : '') + '<span class="m-etiqueta__linea"></span></div>';
      case 'comparar': var sinTonos = !b.vs && b.x.length >= 3 && !b.x.some(function (c) { return c.tono; }); return '<div class="m-comparar' + (b.vs ? ' m-comparar--sep' : '') + '" data-n="' + b.x.length + '">' + b.x.map(function (c, n) { var autoTono = sinTonos ? ['fuerte', 'ok', ''][n % 3] : '';
        return (b.vs && n ? '<div class="m-sep" aria-hidden="true">' + esc(b.vs === true ? 'vs' : b.vs) + '</div>' : '') + '<div class="m-comp' + ((c.tono || autoTono) ? ' m-comp--' + (c.tono || autoTono) : '') + '"><div class="m-comp__cab">' + (c.icono ? '<span class="m-comp__ico">' + (ICONOS[c.icono] || '') + '</span>' : '') + '<b>' + esc(c.titulo) + '</b></div>' +
          (c.x ? '<p>' + md(c.x) + '</p>' : '') + (c.lista ? '<ul>' + c.lista.map(function (i) { return '<li>' + md(i) + '</li>'; }).join('') + '</ul>' : '') + (c.nota ? '<p class="m-comp__nota">' + md(c.nota) + '</p>' : '') + '</div>';
      }).join('') + '</div>';
      case 'linea': return '<ol class="m-linea">' + b.x.map(function (p, n) {
        return '<li class="m-linea__paso"><span class="m-linea__num">' + (n + 1) + '</span><b class="m-linea__tit">' + esc(p[0]) + '</b><span class="m-linea__txt">' + md(p[1]) + '</span></li>';
      }).join('') + '</ol>';
      case 'cadena': return '<div class="m-cadena">' + b.x.map(function (c, n) {
        return (n ? '<span class="m-cadena__flecha" aria-hidden="true">›</span>' : '') + '<div class="m-cadena__eslabon"><b>' + esc(c[0]) + '</b>' + (c[1] ? '<span>' + esc(c[1]) + '</span>' : '') + '</div>';
      }).join('') + '</div>';
      case 'decision': return '<div class="m-decision"><div class="m-decision__pregunta">' + md(b.pregunta) + '</div><div class="m-decision__opciones">' + b.x.map(function (o, n) {
        return '<div class="m-decision__op m-decision__op--' + (b.x.length === 2 ? (n ? 'b' : 'a') : 'n' + (n % 4)) + '"><span class="m-decision__chip">' + esc(o[0]) + '</span><p>' + md(o[1]) + '</p></div>';
      }).join('') + '</div></div>';
      case 'fila': return '<ol class="m-fila">' + b.x.map(function (p, n) { return '<li><span class="m-fila__num">' + (n + 1) + '</span><p>' + md(p) + '</p></li>'; }).join('') + '</ol>';
      case 'vigencia':
        var fv = esc(C.vigencia || '');
        return b.corto
          ? '<div class="vigencia vigencia--corta">' + ICONOS.alerta + '<p><b>Chequeá la vigencia:</b> normativa vigente a ' + fv + '. Verificá si se actualizó o si hay normas adicionales que apliquen.</p></div>'
          : '<div class="vigencia">' + ICONOS.alerta + '<p><b>Chequeá la vigencia:</b> esta es la normativa vigente al momento de armar este material (' + fv + '). Verificá siempre si se actualizó o si hay normas adicionales que apliquen a tu caso.</p></div>';
      case 'definicion': return '<div class="m-def"><span class="m-def__ico">' + (ICONOS[b.icono] || ICONOS.documento) + '</span><div>' + (b.titulo ? '<p class="m-def__tit">' + esc(b.titulo) + '</p>' : '') + '<p>' + md(b.x) + '</p></div></div>';
      case 'lista': return '<ul class="lista-simple">' + b.x.map(function (i) { return '<li>' + md(i) + '</li>'; }).join('') + '</ul>';
      case 'filtrable': return '<div class="filtrable" data-filtrable>' +
        '<input class="input" type="search" placeholder="Filtrar: licencia, compra, renuncia…" aria-label="Filtrar la lista">' +
        '<p class="texto-tenue filtrable__cuenta">' + b.x.length + ' gestiones</p>' +
        '<ul class="filtrable__lista">' + b.x.map(function (i) { return '<li data-norm="' + esc(normalizar(i)) + '">' + esc(i) + '</li>'; }).join('') + '</ul></div>';
      case 'tabla': return '<div class="tabla-wrap"><table class="tabla"><thead><tr>' + b.cabecera.map(function (c) { return '<th>' + md(c) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + b.filas.map(function (f) { return '<tr>' + f.map(function (c) { return '<td>' + md(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      case 'plantilla': return '<div class="plantilla"><div class="plantilla__cabecera"><b>' + esc(b.titulo) + '</b>' +
        '<button type="button" class="boton boton--contorno boton--chico" data-copiar>Copiar</button></div>' +
        '<pre class="plantilla__texto">' + esc(b.x.join('\n')) + '</pre></div>';
      case 'flujo': return '<ol class="flujo">' + b.x.map(function (f) {
        var rol = function (r) { return '<span class="rol rol--' + normalizar(r).replace(/\s+/g, '-') + '">' + esc(r) + '</span>'; };
        return '<li class="flujo__paso"><span class="flujo__num">' + f.n + '</span><div class="flujo__cuerpo">' +
          '<div class="flujo__cabecera">' + rol(f.rol) + (f.guia ? '<a href="#/t/' + (temaActual ? temaActual.slug : '') + '/l/' + f.guia + '">' + esc(f.titulo) + '</a>' : '<b>' + esc(f.titulo) + '</b>') + '</div>' +
          '<p>' + md(f.x) + '</p>' +
          (f.vuelta ? '<p class="flujo__vuelta">↺ ' + md(f.vuelta) + '</p>' : '') +
          (f.sistema ? '<p class="flujo__nota">' + rol('Sistema') + md(f.sistema) + '</p>' : '') +
          (f.expediente ? '<p class="flujo__nota">' + rol('Expediente') + md(f.expediente) + '</p>' : '') +
          '</div></li>';
      }).join('') + '</ol>';
      case 'html': return '<div class="flujo-original-wrap"><div class="flujo-original">' + (b.css ? '<style>' + b.css + '</style>' : '') + b.x + '</div></div>';
      case 'enlaces': return '<div class="enlaces"><b>' + esc(b.titulo) + '</b><div class="enlaces__lista">' + b.x.map(function (e) { return '<a href="' + e[1] + '">' + esc(e[0]) + '</a>'; }).join('') + '</div></div>';
      case 'circulares': return '<div class="docs">' + b.x.map(function (d) {
        var pdf = 'assets/normativas/' + d.archivo + '.pdf';
        return '<article class="doc"><div class="doc__cab"><span class="doc__num">' + esc(d.titulo) + '</span><span class="doc__fecha">' + esc(d.fecha) + '</span></div>' +
          '<p class="doc__asunto">' + md(d.texto[0]) + '</p>' +
          '<div class="doc__acciones"><button type="button" class="boton boton--prim" data-visor="' + esc(d.archivo) + '" data-paginas="' + d.paginas + '" data-titulo="' + esc(d.titulo) + '">' + esc(d.boton || 'Ver circular') + '</button>' +
          '<a class="boton boton--sec" data-pdf="1" href="' + pdf + '" download target="_blank" rel="noopener">Descargar PDF</a></div></article>';
      }).join('') + '</div>';
      case 'normas': return '<div class="normas">' + b.x.map(function (n) {
        return '<a class="norma" href="' + esc(n[2]) + '" target="_blank" rel="noopener"><span class="norma__nombre">' + esc(n[0]) + '</span><span class="norma__desc">' + esc(n[1]) + '</span><span class="norma__ir" aria-hidden="true">↗</span></a>';
      }).join('') + '</div>';
      case 'iconos': return '<div class="iconos">' + b.x.map(function (i) {
        return '<div class="icono-fila"><span class="icono-fila__ico">' + (ICONOS[i[0]] || '') + '</span><div><b>' + esc(i[1]) + '</b><p>' + md(i[2]) + '</p></div></div>';
      }).join('') + '</div>';
      case 'h3': return '<h3 class="subtitulo-guia">' + md(b.x) + '</h3>';
      case 'drive':
        var dUrl = 'https://docs.google.com/document/d/' + b.id + '/edit?usp=sharing';
        return '<div class="drive"><p class="drive__nota">Este documento se actualiza de forma permanente. Siempre vas a ver la última versión.</p>' +
          '<a class="boton-drive" href="' + dUrl + '" target="_blank" rel="noopener">Abrir en Google Drive ↗</a>' +
          (window.claude ? '' : '<iframe class="drive__marco" src="https://docs.google.com/document/d/' + b.id + '/preview" title="' + esc(b.titulo) + '" loading="lazy"></iframe>') + '</div>';
      case 'imagen': return '<figure class="figura"><img src="' + b.src + '" alt="' + esc(b.alt || '') + '" loading="lazy"' + (b.ancho ? ' style="max-width:' + b.ancho + '"' : '') + '>' + (b.x ? '<figcaption>' + md(b.x) + '</figcaption>' : '') + '</figure>';
      case 'video':
        if (b.partes) return '<figure class="video-local" data-partes=\'' + esc(JSON.stringify(b.partes)) + '\'><video controls preload="metadata" playsinline' + (b.imagen ? ' poster="' + b.imagen + '"' : '') + ' src="' + esc(b.partes[0]) + '"></video>' +
          '<figcaption><span class="video-card__titulo">' + esc(b.titulo) + '</span>' + (b.desc ? '<span class="video-card__meta">' + esc(b.desc) + '</span>' : '') +
          '<span class="video-partes">' + b.partes.map(function (x, n) { return '<button type="button" class="video-parte' + (n ? '' : ' activo') + '" data-parte="' + n + '">Parte ' + (n + 1) + '</button>'; }).join('') + '</span></figcaption></figure>';
        if (b.archivo) return '<figure class="video-local"><video controls preload="metadata" playsinline' + (b.imagen ? ' poster="' + b.imagen + '"' : '') + ' src="' + esc(b.archivo) + '"></video>' +
          '<figcaption><span class="video-card__titulo">' + esc(b.titulo) + '</span>' + (b.desc ? '<span class="video-card__meta">' + esc(b.desc) + '</span>' : '') + '</figcaption></figure>';
        var ytid = !b.imagen && b.url && (String(b.url).match(/(?:youtu\.be\/|[?&]v=|shorts\/)([\w-]{11})/) || [])[1];
        if (b.imagen || ytid) return '<a class="video-preview' + (ytid ? ' video-preview--yt' : '') + '" href="' + esc(b.url) + '" target="_blank" rel="noopener">' +
          '<img src="' + (b.imagen || 'https://i.ytimg.com/vi/' + ytid + '/hqdefault.jpg') + '" alt="Vista previa del video: ' + esc(b.titulo) + '"><span class="video-preview__play" aria-hidden="true"></span>' +
          '<span class="video-preview__pie"><span class="video-card__titulo">' + esc(b.titulo) + '</span><span class="video-card__meta">Se abre en el canal de YouTube de la Secretaría de Gestión Pública</span></span></a>';
        return '<a class="video-card" href="' + esc(b.url) + '" target="_blank" rel="noopener">' +
        '<span class="video-card__play" aria-hidden="true"></span>' +
        '<span><span class="video-card__titulo">' + esc(b.titulo) + '</span><span class="video-card__meta">' + (b.desc ? esc(b.desc) + ' · ' : '') + 'Se abre en el canal de YouTube de la Secretaría de Gestión Pública</span></span></a>';
      case 'pendiente': return '<div class="aviso aviso--pendiente">' + md(b.x) + '</div>';
      case 'reglas':
        if (b.iconos) return '<div class="reglas-tarjetas">' + b.x.map(function (r, n) { return '<div class="regla"><span class="regla__icono">' + b.iconos[n] + '</span><p>' + md(r) + '</p></div>'; }).join('') + '</div>';
        return '<ul class="reglas">' + b.x.map(function (r) { return '<li>' + md(r) + '</li>'; }).join('') + '</ul>';
      case 'modulos':
        if (b.estilo === 'acordeon') return '<div class="mod-grilla">' + b.x.map(function (m) {
          var dest = m.destino && tema(m.destino);
          return '<details class="mod-tile"><summary><span class="mod-tile__icono">' + (m.icono || '•') + '</span><span class="mod-tile__titulo">' + esc(m.titulo) + '</span><span class="mod-tile__mas" aria-hidden="true"></span></summary><div class="mod-tile__cuerpo">' + mini(m.texto) +
            (dest ? '<a class="mod-tile__link" href="#/t/' + dest.slug + '">Ver guías de ' + esc(dest.nombre) + ' →</a>' : '') + '</div></details>';
        }).join('') + '</div>';
        return '<div class="modulos-lista">' + b.x.map(function (m, i) {
        var dest = m.destino && tema(m.destino);
        return '<div class="modulo-item"><span class="modulo-item__num">' + (i + 1) + '</span><div><b>' + esc(m.titulo) + '</b>' + mini(m.texto) +
          (dest ? '<a href="#/t/' + dest.slug + '">Ver guías de ' + esc(dest.nombre) + ' →</a>'
            : (m.mostrarProximo ? '<span class="link-proximo">Ver guías — próximamente</span>' : '')) + '</div></div>';
      }).join('') + '</div>';
      case 'practica': return '<div class="aviso aviso--practica"><b>Ejemplo:</b> ' + md(b.x) + '</div>';
      default: return '';
    }
  }

  function alcanceHtml(t) { return (t.alcance ? '<section class="alcance"><div class="primera-vez"><span class="m-pill m-pill--naranja">' + esc(t.alcance.etiqueta) + '</span>' + (t.alcance.sub ? '<em>' + esc(t.alcance.sub) + '</em>' : '') + '</div><h2 class="alcance__preg">' + esc(t.alcance.pregunta) + '</h2>' + (t.alcance.texto ? '<p class="alcance__texto">' + md(t.alcance.texto) + '</p>' : '') + '<div class="alcance__ops">' + t.alcance.opciones.map(function (o) {
        var c = COLOR_MODULO[o.modulo];
        return '<div class="alcance__op" style="--c:' + c[0] + ';--cf:' + c[1] + ';--ct:' + c[2] + '"><div class="alcance__que">' + (o.lista.length === 1 ? '<p>' + md(o.lista[0]) + '</p>' : '<ul>' + o.lista.map(function (i) { return '<li>' + md(i) + '</li>'; }).join('') + '</ul>') + '</div><div class="alcance__donde"><span class="alcance__flecha">→</span><div><span class="alcance__en">' + esc(o.en || 'Se tramita en') + '</span>' + (o.enlace ? '<a class="alcance__chip alcance__chip--link" href="' + o.enlace + '">' + esc(o.chip) + ' →</a>' : '<span class="alcance__chip">' + esc(o.chip) + '</span>') + (o.aqui ? '<span class="alcance__aqui"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>' + esc(o.aqui) + '</span>' : '') + (o.nota ? '<p>' + md(o.nota) + '</p>' : '') + '</div></div></div>';
      }).join('') + '</div>' + (t.alcance.nota ? '<p class="alcance__nota">' + md(t.alcance.nota) + '</p>' : '') + '</section>' : ''); }
  function vPagina(t) {
    pintarNav(null);
    var padre = t.padre && tema(t.padre);
    return migas(padre ? [[padre.nombre, '#/t/' + padre.slug], [t.nombre]] : [['inicio', '#/'], [t.nombre]]) +
      '<div class="hero"><div class="hero__eyebrow">' + t.icono + ' ' + esc(t.etiqueta || 'Módulo') + '</div><h1>' + esc(t.nombre) + '</h1><p>' + esc(t.descripcion) + '</p></div>' +
      alcanceHtml(t) +
      (t.sinIndice ? '' : t.secciones.some(function (s) { return s.icono; })
        ? '<nav class="mapa" aria-label="Contenido de la página">' + t.secciones.filter(function (s) { return s.titulo; }).map(function (s) {
          return '<a href="#/t/' + t.slug + '/s/' + s.id + '"><span class="mapa__icono">' + (s.icono || '') + '</span><span>' + esc(s.corto || s.titulo) + '</span></a>';
        }).join('') + '</nav>'
        : '<nav class="indice-pagina" aria-label="Contenido de la página">' + t.secciones.filter(function (s) { return s.titulo; }).map(function (s) {
        return '<a href="#/t/' + t.slug + '/s/' + s.id + '">' + esc(s.titulo) + '</a>';
      }).join('') + '</nav>') +
      t.secciones.map(function (s) {
        var tarjetaProb = (t.problemasAntes === s.id && t.problemas && t.problemas.length) ? '<div class="grilla" style="margin:0 0 1.5rem"><a class="tarjeta" href="#/t/' + t.slug + '/problemas"><div class="tarjeta__icono">!</div><h3>Problemas frecuentes</h3><p>Situaciones habituales y cómo resolverlas.</p></a></div>' : '';
        if (s.suelta) { var hs = s.bloques.map(bloque).join(''); if (s.conProblemas && t.problemas && t.problemas.length) hs = hs.replace(/<\/div>\s*$/, '<a class="tarjeta" href="#/t/' + t.slug + '/problemas"><div class="tarjeta__icono">!</div><h3>Problemas frecuentes</h3><p>Situaciones habituales y cómo resolverlas.</p></a></div>'); return tarjetaProb + '<div class="seccion-suelta" id="sec-' + s.id + '">' + hs + '</div>'; }
        return tarjetaProb + '<section class="leccion seccion-pagina" id="sec-' + s.id + '">' + (s.titulo ? '<h2>' + (s.icono ? '<span class="h2-icono">' + s.icono + '</span>' : '') + esc(s.titulo) + '</h2>' : '') + s.bloques.map(bloque).join('') + '</section>';
      }).join('') +
      (t.problemas && t.problemas.length && !t.sinTarjetaProblemas && !t.problemasAntes && !t.secciones.some(function (x) { return x.conProblemas; }) ? '<div class="grilla" style="margin-top:2rem"><a class="tarjeta" href="#/t/' + t.slug + '/problemas"><div class="tarjeta__icono">!</div><h3>Problemas frecuentes</h3><p>Situaciones habituales y cómo resolverlas.</p></a></div>' : '') +
      '';
  }

  // Submódulo con una sola guía y sin introducción: la tarjeta lleva directo a la guía.
  function guiaUnica(s) {
    var ls = s.lecciones.filter(function (l) { return !l.enPortada && !l.oculta; });
    return (ls.length === 1 && !s.intro) ? ls[0] : null;
  }

  function vSubmodulo(t, s) {
    pintarNav(t, '');
    return migas([[t.nombre, '#/t/' + t.slug], [s.nombre]]) +
      '<div class="hero"><div class="hero__eyebrow">' + (s.icono || t.icono) + ' ' + esc(t.nombre) + '</div><h1>' + esc(s.nombre) + '</h1><p>' + esc(s.descripcion) + '</p></div>' +
      (s.intro ? '<section class="leccion seccion-pagina">' + s.intro.map(bloque).join('') + '</section>' : '') +
      '<div class="grilla grilla--sub">' + s.lecciones.filter(function (l) { return !l.enPortada && !l.oculta; }).map(function (l) {
        return '<a class="tarjeta tarjeta--tema tarjeta--guia" href="#/t/' + t.slug + '/l/' + l.slug + '"><h3>' + esc(l.titulo) + '</h3><p>' + esc(l.pregunta) + '</p></a>';
      }).join('') + '</div>' +
      (s.alFinal ? '<section class="leccion portada-modulo" style="margin-top:2rem"><h2>' + esc(s.alFinal.titulo) + '</h2>' + s.alFinal.bloques.map(bloque).join('') + '</section>' : '');
  }

  function vLeccion(t, x) {
    pintarNav(t, '');
    var l = x.l, ls = lecciones(t), i = ls.map(function (y) { return y.l.slug; }).indexOf(l.slug), ant = ls[i - 1], sig = ls[i + 1];
    return migas(t.submodulos && !guiaUnica(x.m) ? [[x.m.nombre, '#/t/' + t.slug + '/g/' + x.m.slug], [l.titulo]] : [[t.nombre, '#/t/' + t.slug], [l.titulo]]) +
      '<div class="hero"><div class="hero__eyebrow">' + esc(x.m.etiqueta || x.m.nombre) + '</div><h1>' + esc(l.titulo) + '</h1>' +
      '<p>' + esc(l.pregunta) + '</p></div>' +
      partesLeccion(l.bloques) +
      '<div class="navegacion-leccion"><span>' + (ant ? '<a href="#/t/' + t.slug + '/l/' + ant.l.slug + '">← ' + esc(ant.l.titulo) + '</a>' : '') + '</span>' +
      '<span>' + (sig ? '<a href="#/t/' + t.slug + '/l/' + sig.l.slug + '">' + esc(sig.l.titulo) + ' →</a>' : '<a href="#/t/' + t.slug + '">Volver al módulo →</a>') + '</span></div>';
  }

  // una guía puede dividirse en recuadros con bloques {t:'corte', x:'Título'}
  function partesLeccion(bl) {
    var partes = [{ tit: '', b: [] }];
    bl.forEach(function (b) { if (b.t === 'corte') partes.push({ tit: b.x, id: b.id, b: [] }); else partes[partes.length - 1].b.push(b); });
    return partes.filter(function (p) { return p.b.length; }).map(function (p) {
      return '<article class="leccion"' + (p.id ? ' id="parte-' + p.id + '"' : '') + '>' + (p.tit ? '<h2 class="leccion__parte">' + esc(p.tit) + '</h2>' : '') + p.b.map(bloque).join('') + '</article>';
    }).join('');
  }

  function activarLeccion() { /* sin interacciones propias */ }

  function vProblemas(t, abierto) {
    pintarNav(t, 'problemas');
    var grupos = [];
    var sinGrupos = !!t.problemasSinGrupos;
    if (sinGrupos) grupos = [null]; else t.problemas.forEach(function (p) { if (grupos.indexOf(p.grupo) < 0) grupos.push(p.grupo); });
    return migas([[t.nombre, '#/t/' + t.slug], ['Problemas frecuentes']]) +
      '<div class="hero"><h1>Problemas frecuentes</h1><p>Elegí la situación.</p></div>' +
      grupos.map(function (g) {
        return (sinGrupos ? '' : '<h2>' + esc(g) + '</h2>') + t.problemas.map(function (p, i) {
          if (!sinGrupos && p.grupo !== g) return '';
          return '<details class="problema" id="problema-' + i + '"' + (String(abierto) === String(i) ? ' open' : '') + '><summary>' + esc(p.titulo) + '</summary>' +
            '<div class="problema__cuerpo">' + (p.causa ? '<h4>Por qué pasa</h4><p>' + md(p.causa) + '</p>' : '') + '<h4>Qué hacer</h4>' + mini([].concat(p.solucion)) +
            (p.imagen ? '<figure class="figura"><img src="' + p.imagen + '" alt="' + esc(p.titulo) + '" loading="lazy"></figure>' : '') +
            (p.leccion ? '<p style="margin-top:.6rem"><a href="#/t/' + t.slug + '/l/' + p.leccion + '">Ver el procedimiento →</a></p>' : '') + (p.drive ? '<p style="margin-top:.6rem"><a href="https://docs.google.com/document/d/' + p.drive + '/edit?usp=sharing" target="_blank" rel="noopener">Ver en el instructivo ↗</a></p>' : '') + '</div></details>';
        }).join('');
      }).join('');
  }

  function vGlosario(t) {
    pintarNav(null);
    var orden = t.glosario.slice().sort(function (a, b) { return normalizar(a[0]).localeCompare(normalizar(b[0])); });
    return migas([['inicio', '#/'], ['Glosario']]) +
      '<div class="hero"><div class="hero__eyebrow">' + t.icono + ' Material de consulta</div><h1>Glosario</h1><p>' + esc(t.descripcion) + '</p></div>' +
      '<section class="leccion seccion-pagina glosario-modulo"><div class="grilla">' +
      orden.map(function (g) { return '<div class="termino"><h3>' + esc(g[0]) + '</h3><p>' + esc(g[1]) + '</p></div>'; }).join('') + '</div></section>';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-ir]');
    if (!a) return;
    e.preventDefault();
    var el = document.getElementById(a.getAttribute('data-ir'));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function vBuscar(q) {
    pintarNav(null);
    var rs = buscar(q).slice(0, 25);
    return migas([['inicio', '#/']]) + '<div class="hero"><h1>Resultados para "' + esc(q) + '"</h1><p>' + rs.length + ' resultado' + (rs.length === 1 ? '' : 's') + '.</p></div>' +
      (rs.length ? '<div class="lista">' + rs.map(function (r) {
        return '<a class="resultado" href="' + r.e.url + '"><div class="resultado__tipo">' + r.e.tipo + ' · ' + esc(r.e.tema.nombre) + '</div>' +
          '<div class="resultado__titulo">' + resaltar(r.e.titulo, q) + '</div><div class="resultado__extracto">' + resaltar(plano(r.e.extracto), q) + '</div></a>';
      }).join('') + '</div>'
        : '<div class="aviso aviso--info">Sin resultados. Probá con otras palabras. Si es una consulta puntual, comunicate con la <b>Dirección Provincial de Control de Procesos y Planificación Estratégica</b> del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti.</div>');
  }

  function v404() {
    pintarNav(null);
    return '<div class="hero"><h1>No encontramos esa página</h1><p><a href="#/">Volver al inicio</a></p></div>';
  }

  function activarCopiar() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-copiar]'), function (btn) {
      btn.addEventListener('click', function () {
        var texto = btn.closest('.plantilla').querySelector('pre').textContent;
        try {
          navigator.clipboard.writeText(texto).then(function () { toast('Texto copiado'); }, function () { toast('No se pudo copiar: seleccioná el texto y copialo a mano'); });
        } catch (e) { toast('No se pudo copiar: seleccioná el texto y copialo a mano'); }
      });
    });
  }

  // Descarga de PDF: dentro de Claude usa la capacidad "downloads"; en GitHub Pages, el enlace normal.
  var DESCARGAS = null;
  try { if (window.claude && typeof window.claude.use === 'function') window.claude.use('downloads').then(function (d) { DESCARGAS = d; }, function () {}); } catch (e) {}
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-pdf]');
    if (!a || !DESCARGAS) return;
    e.preventDefault();
    var url = a.getAttribute('href'), nombre = url.split('/').pop();
    fetch(url).then(function (r) { if (!r.ok) throw new Error(); return r.blob(); })
      .then(function (b) { return DESCARGAS.save({ filename: nombre, data: b }); })
      .then(function () { toast('PDF descargado'); }, function (err) { if (!err || err.code !== 'declined') toast('No se pudo descargar el PDF'); });
  });

  var SVG = function (d) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var ICONOS = {
    token: SVG('<circle cx="7.5" cy="12" r="3.5"/><path d="M11 12h10M17 12v3M20 12v2"/>'),
    conjunta: SVG('<circle cx="12" cy="8" r="2.6"/><circle cx="5.5" cy="10" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M7.5 18c0-2.6 2-4.3 4.5-4.3s4.5 1.7 4.5 4.3M2.5 18c0-2 1.3-3.3 3-3.3M21.5 18c0-2-1.3-3.3-3-3.3"/>'),
    aviso: SVG('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
    comunicable: SVG('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>'),
    embeber: SVG('<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M4 14v5h16v-5"/>'),
    reservado: SVG('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    consulta: SVG('<rect x="3.5" y="4" width="17" height="13" rx="2"/><path d="M8 21l3-4M10 9.2a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3M12 14.3v.1"/>'),
    megafono: SVG('<path d="M3.5 10v4h3l7 4V6l-7 4z"/><path d="M17 9.5a3.5 3.5 0 0 1 0 5M7 14l1 5h2.5l-1-4.5"/>'),
    foco: SVG('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'),
    lapiz: SVG('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4M12 20h8"/>'),
    alerta: SVG('<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.1"/>'),
    check: SVG('<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.7"/>'),
    usuario: SVG('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>'),
    reloj: SVG('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    enlace: SVG('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    fusion: SVG('<path d="M6 4v5a6 6 0 0 0 6 6M18 4v5a6 6 0 0 1-6 6v5"/>'),
    rayo: SVG('<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>'),
    ojo: SVG('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
    rechazo: SVG('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'),
    enviar: SVG('<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>'),
        tablero: SVG('<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>'),
    carrito: SVG('<path d="M3 4h2l2.2 10.5h10.6L20 7H6.3"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>'),
    documento: SVG('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>')
  };

  function activarPortadas() {
    Array.prototype.forEach.call(document.querySelectorAll('.video-preview--yt img'), function (img) {
      var fallo = function () { img.closest('.video-preview').classList.add('sin-portada'); };
      if (img.complete && !img.naturalWidth) fallo(); else img.addEventListener('error', fallo);
    });
  }

  function activarVideos() {
    Array.prototype.forEach.call(document.querySelectorAll('figure[data-partes]'), function (f) {
      var partes = JSON.parse(f.getAttribute('data-partes')), v = f.querySelector('video'), actual = 0;
      var ir = function (n, play) {
        actual = n; v.src = partes[n]; if (play) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        Array.prototype.forEach.call(f.querySelectorAll('.video-parte'), function (bt, i) { bt.classList.toggle('activo', i === n); });
      };
      v.addEventListener('ended', function () { if (actual < partes.length - 1) ir(actual + 1, true); });
      Array.prototype.forEach.call(f.querySelectorAll('.video-parte'), function (bt) {
        bt.addEventListener('click', function () { ir(+bt.getAttribute('data-parte'), true); });
      });
    });
  }

  // ampliar imágenes de las guías al hacer clic
  document.addEventListener('click', function (ev) {
    var img = ev.target.closest('.figura img');
    var ov = document.getElementById('ampliar');
    if (img) {
      if (!ov) { ov = document.createElement('div'); ov.id = 'ampliar'; ov.className = 'ampliar'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Imagen ampliada'); document.body.appendChild(ov); }
      ov.innerHTML = '<img src="' + img.getAttribute('src') + '" alt="' + esc(img.alt || '') + '"><button type="button" class="ampliar__cerrar" aria-label="Cerrar">×</button>';
      ov.hidden = false; return;
    }
    if (ov && !ov.hidden && ev.target.closest('#ampliar')) ov.hidden = true;
  });
  document.addEventListener('keydown', function (ev) { var ov = document.getElementById('ampliar'); if (ev.key === 'Escape' && ov) ov.hidden = true; });

  function activarVisor() {
    var botones = document.querySelectorAll('[data-visor]');
    if (!botones.length) return;
    var v = document.getElementById('visor');
    if (!v) {
      v = document.createElement('div'); v.id = 'visor'; v.className = 'visor'; v.hidden = true;
      v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true');
      v.innerHTML = '<div class="visor__caja"><div class="visor__barra"><b class="visor__titulo"></b><a class="boton boton--sec visor__bajar" data-pdf="1" download target="_blank" rel="noopener">Descargar PDF</a><button type="button" class="visor__cerrar" aria-label="Cerrar">×</button></div><div class="visor__paginas"></div></div>';
      document.body.appendChild(v);
      var cerrar = function () { v.hidden = true; document.body.style.overflow = ''; };
      v.querySelector('.visor__cerrar').addEventListener('click', cerrar);
      v.addEventListener('click', function (e) { if (e.target === v) cerrar(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !v.hidden) cerrar(); });
      window.addEventListener('hashchange', cerrar);
    }
    Array.prototype.forEach.call(botones, function (bt) {
      bt.addEventListener('click', function () {
        var a = bt.getAttribute('data-visor'), n = +bt.getAttribute('data-paginas'), h = '';
        for (var i = 1; i <= n; i++) h += '<img loading="lazy" src="assets/normativas/' + a + '-' + i + '.jpg" alt="' + esc(bt.getAttribute('data-titulo')) + ' — página ' + i + ' de ' + n + '">';
        v.querySelector('.visor__titulo').textContent = bt.getAttribute('data-titulo');
        v.querySelector('.visor__bajar').setAttribute('href', 'assets/normativas/' + a + '.pdf');
        var pg = v.querySelector('.visor__paginas'); pg.innerHTML = h; pg.scrollTop = 0;
        v.hidden = false; document.body.style.overflow = 'hidden';
        v.querySelector('.visor__cerrar').focus();
      });
    });
  }

  function activarFiltrables() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-filtrable]'), function (caja) {
      var input = caja.querySelector('input'), items = caja.querySelectorAll('li'), cuenta = caja.querySelector('.filtrable__cuenta');
      input.addEventListener('input', function () {
        var q = normalizar(input.value).trim(), n = 0;
        Array.prototype.forEach.call(items, function (li) {
          var ok = !q || q.split(/\s+/).every(function (w) { return li.dataset.norm.indexOf(w) >= 0; });
          li.hidden = !ok; if (ok) n++;
        });
        cuenta.textContent = n + (n === 1 ? ' gestión' : ' gestiones');
      });
    });
  }

  // ------------------------------------------------------------ router
  var temaActual = null;
  // ------------------------------------------------------------ franja de opinión (Google Form)
  var FORM_OPINION = 'https://docs.google.com/forms/d/e/1FAIpQLScXmqjsPCQj6j39IvSCOXR6B3dqrhmHVn-Oj5MhiSCehIAbzQ/viewform';
  function franjaOpinion() {
    return '<aside class="opinion" aria-label="Opinión sobre la Timboteca"><div class="opinion__txt"><b>¿Te sirvió la Timboteca?</b>' +
      '<span>Contanos tu opinión para seguir mejorándola. Si preferís, es anónima.</span></div>' +
      '<a class="opinion__btn" id="opinion-link" href="' + FORM_OPINION + '" target="_blank" rel="noopener">Dejar mi opinión →</a></aside>';
  }
  function completarOpinion() {}

  function router() {
    var hash = location.hash.replace(/^#\/?/, '');
    var partes = hash.split('?'), ruta = partes[0].split('/').filter(Boolean);
    var params = {};
    (partes[1] || '').split('&').forEach(function (p) { var kv = p.split('='); if (kv[0]) params[kv[0]] = decodeURIComponent(kv[1] || ''); });
    var html, post = null;
    temaActual = null;

    if (!ruta.length) html = vInicio();
    else if (ruta[0] === 'buscar') html = vBuscar(params.q || '');
    else if (ruta[0] === 't' && tema(ruta[1])) {
      var t = tema(ruta[1]); temaActual = t;
      var sec = ruta[2] || '';
      if (t.tipo === 'glosario') html = sec ? v404() : vGlosario(t);
      else if (t.tipo === 'pagina' && (!sec || sec === 's')) { html = vPagina(t); if (ruta[3]) post = function () { var el = document.getElementById('sec-' + ruta[3]); if (el) el.scrollIntoView({ block: 'start' }); }; }
      else if (t.tipo === 'pagina' && sec === 'problemas' && t.problemas && t.problemas.length) { html = vProblemas(t, ruta[3]); post = function () { var el = document.getElementById('problema-' + ruta[3]); if (el) el.scrollIntoView({ block: 'center' }); }; }
      else if (t.tipo === 'pagina') html = v404();
      else if (!sec) html = vTema(t);
      else if (sec === 'g') { var sm = t.submodulos && t.secciones.filter(function (y) { return y.slug === ruta[3]; })[0]; html = sm && !(sm.proximo && C.publica) ? vSubmodulo(t, sm) : v404(); }
      else if (sec === 'l') { var x = buscarLeccion(t, ruta[3]); html = x ? vLeccion(t, x) : v404(); if (x) post = function () { activarLeccion(t, x); var el = ruta[4] && document.getElementById('parte-' + ruta[4]); if (el) [0, 300, 900].forEach(function (ms) { setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, ms); }); }; }
      else if (sec === 'problemas') { html = vProblemas(t, ruta[3]); post = function () { var el = document.getElementById('problema-' + ruta[3]); if (el) el.scrollIntoView({ block: 'center' }); }; }
      else html = v404();
    } else html = v404();

    var cmod = colorModulo(temaActual);
    if (cmod) {
      var raiz = temaActual.padre ? tema(temaActual.padre) || temaActual : temaActual;
      document.body.classList.add('con-mod');
      document.body.style.setProperty('--mod', cmod[0]); document.body.style.setProperty('--mod-fondo', cmod[1]); document.body.style.setProperty('--mod-tinta', cmod[2]); document.body.style.setProperty('--fam', DEGRADE_FAMILIA[raiz.grupo] || 'linear-gradient(135deg,' + cmod[2] + ',' + cmod[0] + ')');
      var chip = '<div class="estas-en"><span class="estas-en__ico" aria-hidden="true">' + (raiz.icono || '') + '</span>Estás en: <b>' + esc(raiz.nombre) + '</b></div>';
      var mv = html.match(/^\s*(<a class="volver"[\s\S]*?<\/a>)/);
      html = '<div class="nav-modulo">' + (mv ? mv[1] : '<span></span>') + chip + '</div>' + (mv ? html.slice(mv[0].length) : html);
    } else {
      document.body.classList.remove('con-mod');
      ['--mod', '--mod-fondo', '--mod-tinta', '--fam'].forEach(function (k) { document.body.style.removeProperty(k); });
    }
    if (params.desde === 'inicio') html = html.replace(/<a class="volver" href="[^"]*">([\s\S]*?)<\/a>/, '<a class="volver" href="#/"><span class="volver__flecha" aria-hidden="true"></span>Volver al inicio</a>');
    vista.innerHTML = html + franjaOpinion();
    if (post) post();
    activarFiltrables();
    activarCopiar();
    activarVisor();
    activarVideos();
    activarPortadas();
    completarOpinion();
    if (!/problemas\/\d|\/s\/|\/l\/[\w-]+\/[\w-]+/.test(hash)) window.scrollTo(0, 0);
    var _h1 = vista.querySelector('h1'), _t = _h1 ? _h1.textContent.trim() : '';
    document.title = (_t && _t !== 'Timboteca' ? _t + ' — ' : '') + 'Timboteca — Ministerio de Salud';
  }

  // ------------------------------------------------------------ buscador de la barra
  document.getElementById('form-buscar').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var q = document.getElementById('input-buscar').value.trim();
    if (q) location.hash = '#/buscar?q=' + encodeURIComponent(q);
  });

  // ------------------------------------------------------------ asistente
  var fab = document.getElementById('asistente-fab'), panel = document.getElementById('asistente');
  var msgs = document.getElementById('asistente-mensajes'), form = document.getElementById('asistente-form'), input = document.getElementById('asistente-input');
  var saludado = false;
  var CONTACTO_SIN_RESPUESTA = 'No encontré una respuesta para eso en la Timboteca. Probá con otras palabras o, si es una consulta puntual, comunicate con la <b>Dirección Provincial de Control de Procesos y Planificación Estratégica</b> del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti.';
  function burbuja(html, quien) {
    var d = document.createElement('div'); d.className = 'msg msg--' + quien; d.innerHTML = html; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
  }
  function sugerencias(lista) {
    return '<div class="sugerencias">' + lista.map(function (s) { return '<button type="button" data-preg="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>';
  }
  function abrir() {
    panel.classList.add('abierto'); fab.style.display = 'none'; fab.setAttribute('aria-expanded', 'true');
    if (!saludado) {
      burbuja('Hola. Escribí tu duda con tus palabras y te llevo a la guía que corresponde.' +
        sugerencias(['¿Cómo hago un pase?', 'Me rechazaron la carátula', '¿Cómo subo un archivo?', 'Incorporé un documento equivocado']), 'bot');
      saludado = true;
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function cerrar() { panel.classList.remove('abierto'); fab.style.display = ''; fab.setAttribute('aria-expanded', 'false'); }
  function responder(q) {
    burbuja(esc(q), 'yo');
    var t = temaActual || C.temas.filter(function (x) { return x.estado === 'activo'; })[0];
    var nq = normalizar(q);
    if (/\b(permiso|permisos|alta|altas|baja|bajas)\b/.test(nq) && /\b(usuario|usuarios|timbo|cuenta|modulo|modulos|rol|roles|oficina)\b/.test(nq) && !/articulo|bienes|servicio|cabys/.test(nq)) {
      burbuja('Las solicitudes de <b>altas, bajas y permisos</b> de TIMBÓ se recepcionan ante la <b>Dirección Provincial de Control de Procesos y Planificación Estratégica</b> del Ministerio de Salud de la Provincia de Santa Fe: Juan Malano o Candela Tognotti.', 'bot');
      return;
    }
    var rs = buscar(q, temaActual);
    var tsq = terminos(q, temaActual);
    if (!rs.length || rs[0].p < 4 || cobertura(rs[0].e, tsq) < 0.6) {
      burbuja(CONTACTO_SIN_RESPUESTA, 'bot');
      return;
    }
    // si un problema frecuente está casi tan cerca como la mejor lección, se muestra primero
    var prob = rs.slice(0, 3).filter(function (r) { return r.e.tipo === 'Problema' && r.p >= rs[0].p * 0.7; })[0];
    if (prob) { rs.splice(rs.indexOf(prob), 1); rs.unshift(prob); }
    var mejor = rs[0].e, otros = rs.slice(1, 4).filter(function (r) { return r.p >= rs[0].p * 0.45 && r.e.url !== mejor.url; });
    var html;
    var donde = temaActual ? '' : '<div class="texto-tenue">' + esc(mejor.tema.icono + ' ' + mejor.tema.nombre) + '</div>';
    if (mejor.tipo === 'Problema') html = '<b>' + esc(mejor.titulo) + '</b><br>' + esc(mejor.extracto) + '<a href="' + mejor.url + '">Ver el problema completo →</a>';
    else if (mejor.tipo === 'Información') html = '<b>' + esc(mejor.titulo) + '</b><br>' + esc(mejor.extracto) + '<a href="' + mejor.url + '">Ver la información →</a>';
    else if (mejor.tipo === 'Glosario') html = '<b>' + esc(mejor.titulo) + ':</b> ' + esc(mejor.extracto) + '<a href="' + mejor.url + '">Ir al glosario →</a>';
    else html = 'Te sugiero la guía <b>' + esc(mejor.titulo) + '</b>.<a href="' + mejor.url + '">Ver la guía →</a>';
    if (otros.length) html += '<div class="texto-tenue" style="margin-top:.5rem">También puede servirte:</div>' + otros.map(function (r) { return '<a href="' + r.e.url + '">' + esc(r.e.tipo) + ': ' + esc(r.e.titulo) + '</a>'; }).join('');
    burbuja(donde + html, 'bot');
  }
  fab.addEventListener('click', abrir);
  document.getElementById('asistente-cerrar').addEventListener('click', cerrar);
  form.addEventListener('submit', function (ev) { ev.preventDefault(); var q = input.value.trim(); if (!q) return; input.value = ''; responder(q); });
  msgs.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-preg]'); if (b) { responder(b.dataset.preg); return; }
    if (ev.target.closest('a') && window.matchMedia('(max-width: 40rem)').matches) cerrar();
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && panel.classList.contains('abierto')) cerrar(); });

  // ------------------------------------------------------------ inicio
  function versionActual() {
    var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    var nov = (C.portada && C.portada.novedades) || [], mejor = null;
    nov.forEach(function (n) { var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(n[0]); if (m) { var k = m[3] + m[2] + m[1]; if (!mejor || k > mejor.k) mejor = { k: k, mes: +m[2], anio: m[3] }; } });
    if (/actualizado: \d+ de /.test(C.version)) return C.version;
    var base = C.version.split(' · ')[0];
    return mejor ? base + ' · Contenido actualizado: ' + MESES[mejor.mes - 1] + ' de ' + mejor.anio : C.version;
  }
  document.getElementById('pie').innerHTML = esc(C.organismo + ' · ' + C.provincia + ' · ' + versionActual()) +
    '<br>Material de apoyo. Ante diferencias, prevalece la normativa vigente y las indicaciones del área responsable.';
  construirIndice();
  window.addEventListener('hashchange', router);
  router();

  // para pruebas automáticas
  window.__centro = { buscar: buscar };
})();
