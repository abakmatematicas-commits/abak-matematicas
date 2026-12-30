import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface RowConfig {
  label: string;
  multiplier: number;
  activeColor: string;
  shadowColor: string;
  initialCount: number;
}

const ROWS: RowConfig[] = [
  {
    label: 'Centenas',
    multiplier: 100,
    activeColor: 'bg-gradient-to-b from-[#00E1FF] to-[#0062FF] border-[#00E1FF]/70',
    shadowColor: 'shadow-md shadow-[#0094FF]/40',
    initialCount: 2,
  },
  {
    label: 'Decenas',
    multiplier: 10,
    activeColor: 'bg-gradient-to-b from-[#FF9D33] to-[#FF6E00] border-[#FF9D33]/70',
    shadowColor: 'shadow-md shadow-[#FF6E00]/40',
    initialCount: 4,
  },
  {
    label: 'Unidades',
    multiplier: 1,
    activeColor: 'bg-gradient-to-b from-[#A78BFA] to-[#7C3AED] border-[#A78BFA]/70',
    shadowColor: 'shadow-md shadow-[#7C3AED]/40',
    initialCount: 5,
  },
];

const TOTAL_BEADS = 9;

export function InteractiveAbacus() {
  const [counts, setCounts] = useState<number[]>(ROWS.map((r) => r.initialCount));

  const total = counts.reduce((sum, count, idx) => sum + count * ROWS[idx].multiplier, 0);

  const handleSetCount = (rowIndex: number, beadIndex: number) => {
    setCounts((prev) => {
      const next = [...prev];
      const target = beadIndex + 1;
      next[rowIndex] = prev[rowIndex] === target ? target - 1 : target;
      return next;
    });
  };

  const handleReset = () => {
    setCounts([0, 0, 0]);
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-3xl border border-[#00D2FF]/35 bg-[#070C1A]/92 p-6 shadow-[0_14px_40px_-14px_rgba(0,166,255,0.3)] backdrop-blur-sm sm:p-8">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#00D2FF]">Pruébalo aquí · Ábaco interactivo</p>
            <h3 className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
              Visualiza los números en acción
            </h3>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-[#00D2FF]/30 bg-[#0B1F4F] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D2FF] hover:text-white"
            aria-label="Reiniciar ábaco a cero"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
          Toca las cuentas para moverlas. Así tus hijos comprenden el valor posicional y ganan
          agilidad mental sin memorizar a ciegas.
        </p>
      </div>

      {/* Interactive rods */}
      <div className="my-7 space-y-5">
        {ROWS.map((row, rowIndex) => {
          const activeCount = counts[rowIndex];
          return (
            <div key={row.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">{row.label}</span>
                <span className="tabular-nums text-slate-300">
                  {activeCount} × {row.multiplier} ={' '}
                  <strong className="font-bold text-white">
                    {activeCount * row.multiplier}
                  </strong>
                </span>
              </div>

              <div className="relative flex items-center gap-1.5 py-1.5 sm:gap-2">
                {/* Rod line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-[#1E3A78] via-[#2B4E9A] to-[#1E3A78]"
                />
                {Array.from({ length: TOTAL_BEADS }).map((_, beadIndex) => {
                  const isActive = beadIndex < activeCount;
                  return (
                    <button
                      key={beadIndex}
                      type="button"
                      onClick={() => handleSetCount(rowIndex, beadIndex)}
                      aria-label={`${row.label}: seleccionar ${beadIndex + 1}`}
                      aria-pressed={isActive}
                      className={`relative z-10 h-8 flex-1 rounded-full border transition-all duration-150 ease-out hover:scale-110 active:scale-95 sm:h-9 ${
                        isActive
                          ? `${row.activeColor} ${row.shadowColor}`
                          : 'border-[#2B4680] bg-[#040814] hover:border-[#00D2FF]/60'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sum readout */}
      <div className="flex items-baseline justify-between border-t border-white/15 pt-5">
        <span className="text-sm font-medium text-slate-200">Número formado</span>
        <span className="font-display tabular-nums bg-gradient-to-r from-[#00E1FF] via-white to-[#FF8C1A] bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
          {total.toLocaleString('es-MX')}
        </span>
      </div>
    </div>
  );
}
