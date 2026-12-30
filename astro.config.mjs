import { rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { datos } from './src/datos.js';
import { bloqueos } from './src/reglas.js';

const publicar = process.env.PUBLICAR === '1';
if (publicar) {
  const faltan = bloqueos(datos);
  if (faltan.length) throw new Error(`No se puede publicar. Falta:\n- ${faltan.join('\n- ')}`);
}

// Ocultar el reel no basta: sin permiso, el archivo tampoco puede quedar descargable.
const sinEquipo = {
  name: 'sin-equipo',
  hooks: {
    'astro:build:done': ({ dir }) =>
      Promise.all(['video/equipo.mp4', 'img/reel-equipo.webp'].map((f) => rm(new URL(f, dir), { force: true }))),
  },
};

export default defineConfig({
  site: datos.sitio ?? 'http://localhost:4321',
  integrations: publicar ? [sitemap(), ...(datos.permisoEquipo ? [] : [sinEquipo])] : [],
  devToolbar: { enabled: false },
});
