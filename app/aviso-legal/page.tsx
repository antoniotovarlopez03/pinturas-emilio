import type { Metadata } from 'next';
import Link from 'next/link';
import { DatosTitular, PaginaLegal } from '@/components/layout/pagina-legal';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description: 'Datos del titular de la web y condiciones de uso.',
  alternates: { canonical: '/aviso-legal' },
  robots: { index: false, follow: true },
};

export default function PaginaAvisoLegal() {
  return (
    <PaginaLegal titulo="Aviso legal" revision="8 de diciembre de 2026">
      <section>
        <h2>Quién está detrás de esta web</h2>
        <p>
          En cumplimiento de la Ley 34/2002 de servicios de la sociedad de la información (LSSI),
          estos son los datos del titular de {site.url.replace('https://', '')}:
        </p>
        <DatosTitular />
      </section>

      <section>
        <h2>Para qué sirve la web</h2>
        <p>
          Esta web informa de los servicios de pintura y reparación de {site.nombre} en{' '}
          {site.zona} y permite pedir presupuesto por WhatsApp, correo o formulario. No se vende
          nada a través de ella: los precios y condiciones de cada trabajo se acuerdan en el
          presupuesto.
        </p>
      </section>

      <section>
        <h2>Uso de la web</h2>
        <p>
          Quien visita la web se compromete a usarla de forma lícita y a no enviar por el
          formulario contenidos falsos, ofensivos o que no tengan que ver con una consulta.
        </p>
      </section>

      <section>
        <h2>Textos y fotos</h2>
        <p>
          Los textos, el logotipo y las fotos de trabajos son de {site.nombre} o se usan con
          permiso. No se pueden copiar ni reutilizar sin autorización. Las reseñas que aparecen
          son de clientes y están publicadas en Google.
        </p>
      </section>

      <section>
        <h2>Responsabilidad y enlaces</h2>
        <p>
          Procuramos que la información esté al día, pero puede contener errores u omisiones que
          corregiremos en cuanto los conozcamos. Los enlaces a otras webs (Google, WhatsApp) se
          ponen por comodidad; no somos responsables de su contenido.
        </p>
      </section>

      <section>
        <h2>Datos personales y cookies</h2>
        <p>
          Cómo tratamos tus datos se explica en la <Link href="/privacidad">política de privacidad</Link>,
          y las cookies, en la página de <Link href="/cookies">cookies</Link>.
        </p>
      </section>

      <section>
        <h2>Ley aplicable</h2>
        <p>
          Este aviso se rige por la ley española. Para cualquier conflicto, y salvo que la ley
          diga otra cosa (por ejemplo, si eres consumidor), son competentes los juzgados de
          Granada.
        </p>
      </section>
    </PaginaLegal>
  );
}
