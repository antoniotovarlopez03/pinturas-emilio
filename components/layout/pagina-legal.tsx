import { site } from '@/lib/site';

/** Marco común de las páginas legales (mismo estilo que /cookies). */
export function PaginaLegal({
  titulo,
  revision,
  children,
}: {
  titulo: string;
  revision: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-titulo">{titulo}</h1>
      <p className="mt-3 text-sm text-texto/70">Última revisión: {revision}.</p>
      <div className="mt-10 space-y-8 leading-relaxed text-texto [&_a]:text-titulo [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-titulo [&_li]:mt-1.5 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}

/** Ficha del titular. Los datos que aún falten en `site.titular` no se
 *  muestran (pendiente: pedírselos a Emilio, ver ESTADO.md). */
export function DatosTitular() {
  const t = site.titular;
  return (
    <ul>
      <li>Titular: {t.nombre || site.nombre}</li>
      {t.nif && <li>NIF: {t.nif}</li>}
      {t.domicilio && <li>Domicilio: {t.domicilio}</li>}
      {t.registro && <li>{t.registro}</li>}
      <li>
        Correo: <a href={`mailto:${site.email}`}>{site.email}</a>
      </li>
      <li>Teléfono y WhatsApp: {site.whatsappVisible}</li>
    </ul>
  );
}
