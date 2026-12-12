const precios = { diesel: 16.45, g90: 15.20, g95: 16.40 };
const preciosNombre = { 'Diésel B5': 16.45, 'Gasohol 90': 15.20, 'Gasohol 95': 16.40 };

const estaciones = {
  norte: [
    { nombre: 'Estación Ancón', lugar: 'Km 42 Panamericana Norte', stock: 'ok' },
    { nombre: 'Estación Huacho', lugar: 'Km 148 Panamericana Norte', stock: 'poco' },
    { nombre: 'Estación Chimbote', lugar: 'Km 429 Panamericana Norte', stock: 'ok' }
  ],
  sur: [
    { nombre: 'Estación Lurín', lugar: 'Km 36 Panamericana Sur', stock: 'ok' },
    { nombre: 'Estación Ica', lugar: 'Km 303 Panamericana Sur', stock: 'ok' },
    { nombre: 'Estación Nasca', lugar: 'Km 450 Panamericana Sur', stock: 'poco' }
  ],
  centro: [
    { nombre: 'Estación Chosica', lugar: 'Km 34 Carretera Central', stock: 'ok' },
    { nombre: 'Estación La Oroya', lugar: 'Km 175 Carretera Central', stock: 'poco' },
    { nombre: 'Estación Huancayo', lugar: 'Km 300 Carretera Central', stock: 'ok' }
  ]
};

function soles(n) {
  return 'S/ ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function mostrar(id) {
  document.getElementById(id).classList.remove('oculto');
}

function ocultar(id) {
  document.getElementById(id).classList.add('oculto');
}

function mostrarEstaciones() {
  const ruta = document.getElementById('ruta').value;
  const producto = document.getElementById('producto').value;
  const caja = document.getElementById('estaciones');
  caja.innerHTML = '';
  estaciones[ruta].forEach(function (e) {
    const chip = e.stock === 'ok'
      ? '<span class="chip chip-ok">Disponible</span>'
      : '<span class="chip chip-poco">Poco stock</span>';
    caja.innerHTML += '<article class="estacion"><h3>' + e.nombre + '</h3><p class="lugar">' + e.lugar +
      '</p><p class="precio">' + soles(precios[producto]) + ' <span>por galón</span></p>' + chip + '</article>';
  });
}

if (document.getElementById('estaciones')) {
  mostrarEstaciones();
  document.getElementById('btn-buscar').addEventListener('click', mostrarEstaciones);

  document.getElementById('btn-voz').addEventListener('click', function () {
    const btn = this;
    btn.textContent = 'Escuchando...';
    setTimeout(function () {
      btn.textContent = 'Hablar';
      document.getElementById('texto-voz').textContent = 'Encontré Diésel B5 a S/ 16.45 en Estación Ancón, Km 42 de tu ruta. Tiene stock disponible.';
      mostrar('respuesta-voz');
    }, 1200);
  });

  document.getElementById('btn-apagar-voz').addEventListener('click', function () {
    const btnVoz = document.getElementById('btn-voz');
    btnVoz.disabled = !btnVoz.disabled;
    this.textContent = btnVoz.disabled ? 'Encender voz' : 'Apagar voz';
    ocultar('respuesta-voz');
  });

  document.getElementById('btn-voz-ok').addEventListener('click', function () {
    document.getElementById('texto-voz').textContent = 'Listo. Abriendo la ruta a Estación Ancón.';
  });

  document.getElementById('btn-voz-manual').addEventListener('click', function () {
    ocultar('respuesta-voz');
    document.getElementById('ruta').focus();
  });

  document.getElementById('btn-alerta').addEventListener('click', function () {
    this.disabled = true;
    mostrar('msg-alerta');
  });
}

const form = document.getElementById('form-cotizar');

function calcular() {
  const vol = Number(document.getElementById('volumen').value) || 0;
  const comb = vol * preciosNombre[document.getElementById('combustible').value];
  const flete = vol * 0.35;
  document.getElementById('costo-comb').textContent = soles(comb);
  document.getElementById('costo-flete').textContent = soles(flete);
  document.getElementById('costo-total').textContent = soles(comb + flete);
}

if (form) {
  calcular();
  document.getElementById('volumen').addEventListener('input', calcular);
  document.getElementById('combustible').addEventListener('change', calcular);

  document.getElementById('btn-usar').addEventListener('click', function () {
    document.getElementById('combustible').value = 'Diésel B5';
    document.getElementById('volumen').value = 2000;
    calcular();
    ocultar('sugerencia');
  });

  document.getElementById('btn-descartar').addEventListener('click', function () {
    ocultar('sugerencia');
  });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    const vol = Number(document.getElementById('volumen').value);
    if (vol < 500) {
      document.getElementById('error-volumen').textContent = 'El mínimo es 500 galones.';
      return;
    }
    document.getElementById('error-volumen').textContent = '';
    const btn = document.getElementById('btn-enviar');
    btn.disabled = true;
    btn.textContent = 'Solicitud enviada';
    mostrar('msg-enviado');
  });
}

const recomendaciones = {
  auto: 'Para tu auto te recomendamos Gasohol 90. Es el que pide la mayoría de fabricantes.',
  camioneta: 'Para tu camioneta diésel te recomendamos Diésel B5. No uses gasohol.',
  moto: 'Para tu moto te recomendamos Gasohol 90. Rinde bien y cuesta menos.'
};

const otras = {
  auto: 'Otra opción es Gasohol 95 si el manual de tu auto lo pide.',
  camioneta: 'No hay otra opción segura. Tu camioneta solo usa diésel.',
  moto: 'Otra opción es Gasohol 95 si tu moto es de alto rendimiento.'
};

if (document.getElementById('btn-recomendar')) {
  document.getElementById('btn-recomendar').addEventListener('click', function () {
    const marca = document.getElementById('marca').value;
    const tipo = document.getElementById('modelo').value;
    document.getElementById('texto-ia').textContent = marca + '. ' + recomendaciones[tipo];
    mostrar('respuesta-ia');
  });

  document.getElementById('btn-otra').addEventListener('click', function () {
    document.getElementById('texto-ia').textContent = otras[document.getElementById('modelo').value];
  });

  document.getElementById('btn-asesor').addEventListener('click', function () {
    document.getElementById('texto-ia').textContent = 'Un asesor te escribirá en unos minutos.';
  });
}
