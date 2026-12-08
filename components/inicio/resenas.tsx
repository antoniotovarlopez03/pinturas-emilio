import { site } from '@/lib/site';
import { NOTA_GOOGLE, RESENAS } from '@/content/resenas';

function Estrellas({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-[#F4B400]" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={`${className} fill-current`}>
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}

export function Resenas() {
  return (
    <section id="opiniones" className="border-t border-titulo/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold text-titulo sm:text-3xl">
            Lo que dicen nuestros clientes
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="text-3xl font-semibold text-titulo">{NOTA_GOOGLE.nota}</span>
            <Estrellas className="h-5 w-5" />
          </div>
          <p className="mt-1 text-sm text-texto/70">
            {NOTA_GOOGLE.total} reseñas en Google
          </p>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RESENAS.map((resena) => (
            <li
              key={resena.nombre}
              className="flex flex-col rounded-lg border border-texto/10 bg-white/60 p-6"
            >
              <Estrellas />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-texto">
                «{resena.texto}»
              </blockquote>
              <p className="mt-4 text-sm font-semibold text-titulo">{resena.nombre}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={site.perfilGoogle}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-texto/20 px-5 py-2.5 text-sm font-medium text-texto transition-colors hover:border-titulo hover:text-titulo"
          >
            Ver todas en Google
          </a>
          <a
            href={site.enlaceResena}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-titulo underline decoration-titulo/40 underline-offset-4"
          >
            ¿Ya has trabajado con nosotros? Déjanos tu reseña
          </a>
        </div>
      </div>
    </section>
  );
}
