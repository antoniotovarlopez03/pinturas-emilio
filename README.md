# Pinturas Emilio

Web de un pintor profesional de Granada y su área metropolitana, pensada para conseguir peticiones de presupuesto desde Google.

**Web:** [www.pinturasgranadaemilio.es](https://www.pinturasgranadaemilio.es)

<p>
  <img src="docs/capturas/escritorio.webp" alt="Portada de Pinturas Emilio en escritorio" width="560">
  <img src="docs/capturas/movil-portada.webp" alt="Portada en el móvil" width="200">
  <img src="docs/capturas/movil-servicio.webp" alt="Página de un servicio en el móvil" width="200">
</p>

## Qué hace

El problema: el negocio tenía una web de plantilla genérica de WordPress, sin páginas pensadas para las búsquedas locales ni forma de saber de dónde llegaban los contactos.

- **Páginas de servicio orientadas a búsquedas locales** («pintura de fachadas en Granada», «empresa de pintura en Granada»), una por servicio, generadas en estático.
- **Página de zonas** con los municipios donde trabaja, también marcados en los datos estructurados.
- **Confianza**: fotos de trabajos reales, comparador de antes y después y reseñas reales de Google en portada.
- **Contacto en un toque**: botón flotante de WhatsApp, teléfono, correo y formulario de presupuesto.
- **Medición de contactos**: cada clic en WhatsApp, teléfono o correo y cada envío del formulario se registra como evento en GA4, con la página y la ubicación del botón.

No es una tienda ni un catálogo con precios: es una web de pocas páginas para generar contactos.

## Cómo está hecho

| Parte | Tecnología |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Estilos | Tailwind CSS 4 |
| Formulario | Server Action validada con Zod y enviada con Resend |
| SEO | Metadatos y canónicas por página, `sitemap.ts`, `robots.ts`, imagen Open Graph generada, datos estructurados (`HousePainter`, `Service`, `FAQPage`) |
| Analítica | Google Tag Manager con modo de consentimiento v2 (denegado hasta aceptar), GA4, Microsoft Clarity solo tras aceptar, Vercel Analytics |
| Despliegue | Vercel |

Decisiones técnicas:

- **Formulario sin base de datos y difícil de abusar**: validación con Zod en servidor, campo trampa oculto contra robots y límite de 5 envíos por hora y por IP. El cliente recibe un correo de confirmación.
- **Nunca finge un envío**: si falta la clave de Resend, el formulario avisa y ofrece WhatsApp y correo en lugar de mostrar un falso «enviado».
- **Datos del negocio en un solo sitio** (`lib/site.ts`): teléfono, WhatsApp, municipios e identificadores de medición; cambiar un dato no obliga a buscarlo por todo el código.
- **Contenido separado del código** (`content/`): servicios, textos del equipo y reseñas se editan sin tocar componentes.
- **Eventos de contacto en el `dataLayer`** (`lib/medicion.ts`): GTM los reenvía a GA4, donde `clic_whatsapp` está marcado como evento clave.

## Estructura

```
app/
  page.tsx            inicio (datos estructurados del negocio)
  servicios/[slug]/   una página por servicio, generada en el build
  zonas/              municipios donde trabaja
  sobre-nosotros/     quién está detrás
  contacto/           formulario + Server Action (acciones.ts)
  aviso-legal, privacidad, cookies
components/
  inicio/             carrusel, antes y después, reseñas
  layout/             cabecera, pie, WhatsApp, aviso de cookies, medición de clics
content/              servicios, equipo y reseñas
lib/                  datos del negocio, validación del formulario, consentimiento, medición, plantillas de correo
public/images/        fotos de trabajos reales, optimizadas
```

`scripts/` y los comandos `catalogo:generar`, `media:recuperar` y `media:auditar` vienen del proyecto del que partió esta web y no se usan aquí.

## Ejecutar en local

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # compila para producción
npm run typecheck    # comprueba los tipos
npm run lint         # ESLint
```

Para que el formulario envíe correo, copia `.env.example` a `.env.local` y rellena `RESEND_API_KEY`, `CONTACTO_REMITENTE` y `CONTACTO_DESTINO`. Sin ellas la web funciona igual y el formulario ofrece las otras vías de contacto.

---

Hecho por Antonio Tovar · AT Desarrollo Web — [www.atdesarrolloweb.es](https://www.atdesarrolloweb.es)
