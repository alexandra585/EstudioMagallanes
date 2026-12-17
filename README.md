# Abogados & Asociados Magallanes – Web corporativa

Astro 7 + React 19 (solo para partes interactivas) + Tailwind 3. Cada página se genera como HTML estático, así Google lee todo el contenido.

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # genera dist/

## Dónde se edita cada cosa
- Datos del estudio, servicios, equipo: `src/config/site.js`
- Textos SEO y preguntas frecuentes de cada especialidad: `src/config/services-content.js`
- Datos estructurados para Google (dirección, horario, redes): `src/config/schema.js`
- Artículos del blog: un archivo `.md` por artículo en `src/content/blog/` (con `draft: true` no se publica)
- URL del sitio (cambiar al comprar dominio): `astro.config.mjs` y `public/robots.txt`

## Formulario de contacto
Crear una clave gratis en https://web3forms.com con el correo del estudio y agregarla en Vercel
(Settings → Environment Variables) como `PUBLIC_WEB3FORMS_KEY`. Sin la clave, el formulario abre WhatsApp con la consulta escrita.

## Despliegue en Vercel
Vercel detecta Astro automáticamente. Usar Node 22 o superior (Settings → Build and Deployment → Node.js Version).

## Google Search Console
En Search Console elegir "Prefijo de la URL", método "Etiqueta HTML", copiar solo el código del atributo `content`
y guardarlo en Vercel como `PUBLIC_GOOGLE_SITE_VERIFICATION`. Volver a desplegar y pulsar "Verificar".
Luego enviar el sitemap: `sitemap-index.xml`.

## Google Business Profile
En el campo "Sitio web" de cada ficha usar el enlace de su sede:
- Independencia: `/contacto#independencia`
- Cercado de Lima: `/contacto#cercado`
