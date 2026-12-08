import Image from 'next/image';
import Link from 'next/link';
import { site, whatsappUrl } from '@/lib/site';
import { SERVICIOS } from '@/content/servicios';

export function SiteFooter() {
  return (
    <footer className="border-t border-texto/10 bg-fondo text-texto">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="relative h-24 w-36">
            <Image
              src="/images/logo-nuevo-recortado.png"
              alt={`Logotipo de ${site.nombre}`}
              fill
              sizes="144px"
              className="object-contain object-left"
            />
          </div>
          <p className="mt-3 text-lg font-semibold text-titulo">{site.nombre}</p>
          <p className="mt-2 text-sm text-texto/70">
            Pintores profesionales en {site.zona}. Reparación de grietas,
            pintura interior y exterior, y acabados decorativos, con un
            trabajo limpio y garantizado.
          </p>
        </div>

        <nav aria-label="Pie de página" className="flex flex-col gap-2 text-sm">
          <Link href="/" className="hover:text-titulo">
            Inicio
          </Link>
          <Link href="/#servicios" className="hover:text-titulo">
            Servicios
          </Link>
          {SERVICIOS.map((servicio) => (
            <Link key={servicio.slug} href={`/servicios/${servicio.slug}`} className="pl-3 text-texto/70 hover:text-titulo">
              {servicio.nombre}
            </Link>
          ))}
          <Link href="/zonas" className="hover:text-titulo">
            Zonas de trabajo
          </Link>
          <Link href="/sobre-nosotros" className="hover:text-titulo">
            Sobre nosotros
          </Link>
          <Link href="/contacto" className="hover:text-titulo">
            Contacto
          </Link>
          <Link href="/aviso-legal" className="hover:text-titulo">
            Aviso legal
          </Link>
          <Link href="/privacidad" className="hover:text-titulo">
            Privacidad
          </Link>
          <Link href="/cookies" className="hover:text-titulo">
            Cookies
          </Link>
        </nav>

        <div className="text-sm">
          <p className="text-texto/70">{site.zona}</p>
          <a
            href={whatsappUrl('Hola, quería pedir presupuesto')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block font-medium text-titulo hover:underline"
          >
            WhatsApp: {site.whatsappVisible}
          </a>
          <a href={`mailto:${site.email}`} className="mt-1 block text-texto/70 hover:text-titulo">
            {site.email}
          </a>
          <a
            href={site.enlaceResena}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-texto/70 hover:text-titulo"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6-5.9-3.3-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
            </svg>
            Danos tu opinión en Google
          </a>
        </div>
      </div>
    </footer>
  );
}
