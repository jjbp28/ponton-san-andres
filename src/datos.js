// Único archivo que hay que editar. null = dato pendiente del cliente.
export const datos = {
  nombre: null,
  sitio: null, // dirección final, por ejemplo https://midominio.com
  whatsapp: null, // celular con 57 adelante, solo dígitos: 573001234567
  rnt: null,
  direccion: null, // solo si hay local que recibe público; no es el punto de salida
  atencion: null, // { texto: 'Todos los días, 8:00 a. m. a 6:00 p. m.', dias: ['Monday', ...], abre: '08:00', cierra: '18:00' }
  instagram: null, // dirección completa
  tiktok: null, // dirección completa
  permisoEquipo: false, // true solo con permiso escrito de las dos personas del reel
  pago: null, // frase para el paso 3
  salida: { lugar: null, horario: null, minutos: null, mapa: null },
  tours: [
    { id: 'compartido', nombre: 'Pontón compartido', descripcion: 'Tour colectivo: compartes el pontón y el recorrido con otros viajeros.', mensaje: 'Hola, quiero reservar el pontón compartido. Fecha: ___ . Somos ___ personas.' },
    { id: 'privado', nombre: 'Pontón privado', descripcion: 'El pontón es solo para tu grupo.', mensaje: 'Hola, quiero reservar el pontón privado. Fecha: ___ . Somos ___ personas.' },
    { id: 'lancha', nombre: 'Lancha privada', descripcion: 'La lancha es solo para tu grupo.', mensaje: 'Hola, quiero reservar la lancha privada. Fecha: ___ . Somos ___ personas.' },
  ].map((t) => ({ duracion: null, capacidad: null, paradas: null, incluye: null, noIncluye: null, precio: null, por: null, ...t })), // precio: 180000 (pesos, sin puntos); por: 'persona' o 'grupo',
  preguntas: [
    { q: '¿Qué diferencia hay entre privado y compartido?', a: 'En el privado, la embarcación es solo para tu grupo. En el compartido viajas con otras personas.' },
    { q: '¿Qué se paga aparte?', a: null, falta: 'tasa de muelle, comida, bebidas y careta' },
    { q: '¿Es seguro para niños y personas que no saben nadar?', a: null, falta: 'chalecos y tallas, seguro, edad mínima' },
    { q: '¿Qué pasa si hay mal clima o tengo que cancelar?', a: null, falta: 'cambio de fecha o devolución' },
    { q: '¿Con cuánta anticipación reservo?', a: null, falta: 'anticipación' },
    { q: '¿Cómo pago?', a: null, falta: 'medios de pago y anticipo' },
    { q: '¿Qué llevo?', a: 'Vestido de baño, toalla, protector solar y zapatos de agua.', falta: 'el cliente confirma la lista' }, // al confirmar, borrar "falta"
  ],
};

export const mensajes = {
  hero: 'Hola, quiero reservar un tour en San Andrés. Fecha: ___ . Somos ___ personas.',
  pasos: 'Hola, ya vi los tours y quiero reservar. Fecha: ___ . Somos ___ personas.',
  flotante: 'Hola, quiero información para reservar un tour. Fecha: ___ . Somos ___ personas.',
  ayuda: 'Hola, quiero que me ayuden a elegir un tour. Somos ___ personas.',
  salida: 'Hola, tengo una pregunta sobre el punto de salida.',
  preguntas: 'Hola, tengo una pregunta sobre los tours.',
};
