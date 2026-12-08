import type { Metadata } from 'next';
import Link from 'next/link';
import { DatosTitular, PaginaLegal } from '@/components/layout/pagina-legal';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Qué datos recogemos cuando pides presupuesto, para qué y cuáles son tus derechos.',
  alternates: { canonical: '/privacidad' },
  robots: { index: false, follow: true },
};

export default function PaginaPrivacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad" revision="8 de diciembre de 2026">
      <section>
        <h2>Responsable</h2>
        <DatosTitular />
      </section>

      <section>
        <h2>Qué datos recogemos</h2>
        <ul>
          <li>
            <strong>Formulario de contacto:</strong> nombre, correo, teléfono (si lo pones) y lo
            que nos cuentes en el mensaje.
          </li>
          <li>
            <strong>Correo o WhatsApp:</strong> los datos que nos mandes al escribirnos. WhatsApp
            es un servicio de Meta con su propia política de privacidad; la web solo abre el
            enlace.
          </li>
          <li>
            <strong>Analítica:</strong> solo si aceptas las cookies, datos anónimos de navegación.
            Se explica en la página de <Link href="/cookies">cookies</Link>.
          </li>
        </ul>
      </section>

      <section>
        <h2>Para qué y con qué base</h2>
        <p>
          Usamos tus datos para contestarte, preparar el presupuesto que pides y, si lo
          aceptas, organizar el trabajo. La base legal es tu consentimiento al enviar la
          consulta y la aplicación de medidas precontractuales a petición tuya (art. 6.1.a y
          6.1.b del RGPD). No enviamos publicidad ni vendemos ni cedemos tus datos a nadie.
        </p>
      </section>

      <section>
        <h2>Cuánto tiempo los guardamos</h2>
        <p>
          El tiempo necesario para atender tu consulta. Si haces un trabajo con nosotros, lo que
          obliguen las leyes fiscales y de garantía. Si no, los borramos cuando ya no hagan falta
          o cuando nos lo pidas.
        </p>
      </section>

      <section>
        <h2>Quién nos ayuda a tratarlos</h2>
        <p>
          Algunos proveedores tratan datos por nuestra cuenta, solo para prestar su servicio:
        </p>
        <ul>
          <li>
            <strong>Vercel</strong>, el alojamiento de la web.
          </li>
          <li>
            <strong>Resend</strong>, que envía los mensajes del formulario a nuestro correo.
          </li>
          <li>
            <strong>Google</strong> (Analytics y Tag Manager) y <strong>Microsoft</strong>{' '}
            (Clarity), solo si aceptas las cookies.
          </li>
        </ul>
        <p>
          Algunos están en Estados Unidos y se acogen al Marco de Privacidad de Datos UE-EE. UU.,
          que la Comisión Europea reconoce como garantía adecuada.
        </p>
      </section>

      <section>
        <h2>Tus derechos</h2>
        <p>
          Puedes pedirnos ver tus datos, corregirlos, borrarlos, limitar su uso, oponerte a él o
          llevártelos, y retirar tu consentimiento cuando quieras. Escríbenos a{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a> y te contestamos en menos de un mes.
        </p>
        <p>
          Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española
          de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">aepd.es</a>).
        </p>
      </section>
    </PaginaLegal>
  );
}
