// Celular colombiano: 57 + 10 dígitos. Sin el 57, wa.me abriría el chat de otra persona.
const numeroValido = (n) => /^573\d{9}$/.test(n ?? '');

export const enlaceWa = (numero, texto) =>
  `https://wa.me/${numeroValido(numero) ? numero : ''}?text=${encodeURIComponent(texto)}`;

export const tourListo = (t) => Boolean(Number.isInteger(t.precio) && t.precio > 0 && t.por && t.incluye);

export const textoPrecio = (t) => (t.precio && t.por ? `$${t.precio.toLocaleString('es-CO')} por ${t.por}` : null);

/** Lo que impide publicar. Vacío = se puede publicar. */
export function bloqueos(d) {
  const f = [];
  if (!d.nombre) f.push('nombre del negocio');
  if (!/^https:\/\/\S+\.\S+$/.test(d.sitio ?? '')) f.push('dirección del sitio (https://...)');
  if (!numeroValido(d.whatsapp)) f.push('WhatsApp: celular con 57 adelante, solo dígitos (573001234567)');
  if (!d.rnt) f.push('número de RNT');
  for (const t of d.tours) if (!tourListo(t)) f.push(`${t.nombre}: precio en número, "por" y qué incluye`);
  // Título, H1 y textos anuncian los tres.
  if (!['compartido', 'privado', 'lancha'].every((id) => d.tours.some((t) => t.id === id))) f.push('los tres tours que anuncian los textos (si uno no se ofrece, cambia también los textos)');
  return f;
}

/** En público se omite lo que falta; en la vista previa se deja marcado. */
export function paraPublicar(d) {
  return {
    ...d,
    preguntas: d.preguntas.filter((p) => p.a && !p.falta),
  };
}
