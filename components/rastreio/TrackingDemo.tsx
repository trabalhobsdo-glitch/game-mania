'use client';

import { FormEvent, useState } from 'react';
import { TriangleAlert } from 'lucide-react';

const DEMO_CODE = 'DW813941790BR';

const steps = [
  { title: 'Objeto em trânsito – a caminho', current: true },
  { title: 'Objeto encaminhado', current: false },
  { title: 'Objeto postado', current: false },
  { title: 'Pedido confirmado', current: false },
];

export function TrackingDemo() {
  const [value, setValue] = useState(DEMO_CODE);
  const [found, setFound] = useState(true);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFound(value.trim().toUpperCase() === DEMO_CODE);
  }

  return (
    <div className="container-x pb-8 pt-8 lg:pt-14">
      <div className="mx-auto max-w-2xl">
        <p className="flex items-start gap-3 rounded-card border border-accent/30 bg-accent/[0.06] p-4 text-sm text-white/80">
          <TriangleAlert className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
          Demonstração. Esta página é fictícia: os dados abaixo não vêm dos Correios nem de nenhuma transportadora.
        </p>

        <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">Rastreio de pedido</h1>
        <p className="mt-2 text-white/60">Digite o código de rastreio para ver o andamento.</p>

        <form onSubmit={onSubmit} className="mt-6 flex gap-2">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            maxLength={13}
            aria-label="Código de rastreio"
            className="min-w-0 flex-1 rounded-control border border-white/15 bg-white/5 px-4 py-3 uppercase text-white outline-none focus-visible:border-accent"
          />
          <button type="submit" className="btn btn-primary">
            Rastrear
          </button>
        </form>

        {!found && (
          <p role="alert" className="mt-4 text-sm font-semibold text-red-400">
            Código não encontrado. Confira os 13 caracteres e tente de novo.
          </p>
        )}

        {found && (
          <div className="mt-8">
            <div className="rounded-card border border-white/10 bg-white/[0.03] p-5">
              <p className="font-mono text-lg tracking-wider">{DEMO_CODE}</p>
              <span className="mt-2 inline-block rounded-full bg-accent px-3 py-1 text-sm font-semibold text-black">
                Pedido a caminho
              </span>
              <div className="mt-5 h-2 overflow-hidden rounded bg-white/10" aria-hidden>
                <div className="h-full w-[60%] bg-accent" />
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-white/50">Origem</dt>
                  <dd>São Paulo/SP</dd>
                </div>
                <div>
                  <dt className="text-xs text-white/50">Previsão de entrega</dt>
                  <dd>Em até 3 dias úteis</dd>
                </div>
              </dl>
            </div>

            <ol className="mt-4 rounded-card border border-white/10 bg-white/[0.03] px-5">
              {steps.map((s) => (
                <li key={s.title} className="relative border-b border-white/10 py-4 pl-7 last:border-b-0">
                  <span
                    className={`absolute left-0 top-[22px] size-3 rounded-full ${s.current ? 'bg-accent shadow-glow' : 'bg-white/40'}`}
                    aria-hidden
                  />
                  <strong className="font-semibold">{s.title}</strong>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
