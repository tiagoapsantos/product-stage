import { useEffect, useRef, useState } from 'react';
import { Layers, RotateCw, Sliders } from 'lucide-react';
import { DeviceStage } from './components/DeviceStage';
import {
  DIAL_MODES,
  FINISHES,
  HARDWARE_LAYERS,
  type DialModeId,
  type FinishId,
} from './data/productData';

export function App() {
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualExplode, setManualExplode] = useState<number | null>(null);
  const [finish, setFinish] = useState<FinishId>('titanium');
  const [dialMode, setDialMode] = useState<DialModeId>('focus');
  const [activeLayer, setActiveLayer] = useState<string | null>(null);

  useEffect(() => {
    function handleScroll() {
      const el = scrollSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const explodeProgress = manualExplode !== null ? manualExplode : scrollProgress;
  const currentFinish = FINISHES[finish];
  const currentMode = DIAL_MODES.find((m) => m.id === dialMode) ?? DIAL_MODES[0];

  return (
    <div className="min-h-screen bg-[#111110] text-[#f4f1ea]">
      {/* Minimal Studio Header */}
      <header className="sticky top-0 z-40 border-b border-stone-800/80 bg-[#111110]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-lg tracking-tight text-[#f4f1ea]">
              Krono One
            </span>
            <span className="rounded border border-stone-700 bg-stone-900 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-stone-400">
              Product Stage · PoC
            </span>
          </div>

          <nav className="flex items-center gap-5 text-xs font-medium text-stone-400">
            <a href="#palco" className="transition hover:text-white">
              Palco 3D
            </a>
            <a href="#camadas" className="transition hover:text-white">
              Camadas
            </a>
            <a href="#ficha" className="hidden transition hover:text-white sm:inline">
              Especificações
            </a>
          </nav>
        </div>
      </header>

      {/* Scroll-Driven Sticky Reveal Stage */}
      <section id="palco" ref={scrollSectionRef} className="relative min-h-[165vh] border-b border-stone-800/80">
        <div className="sticky top-14 flex min-h-[calc(100vh-3.5rem)] items-center py-8 sm:py-12">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            {/* Left Editorial Narrative & Controls */}
            <div className="space-y-7 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d95d24]">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d95d24]" />
                  <span>Hardware Conceitual · 01</span>
                </div>
                <h1 className="font-editorial mt-3 text-4xl leading-[1.08] tracking-tight text-[#f4f1ea] sm:text-5xl">
                  Controlo tátil, zero distrações.
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-stone-400 sm:text-base">
                  {currentMode.subtitle} Desça na página para separar as 4 camadas maquinadas ou rode o anel diretamente no palco.
                </p>
              </div>

              {/* Finish Switcher */}
              <div className="rounded-lg border border-stone-800 bg-[#181715] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-stone-400">
                    Acabamento
                  </span>
                  <span className="font-mono text-[11px] text-stone-300">
                    {currentFinish.specLabel}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(FINISHES) as FinishId[]).map((id) => {
                    const item = FINISHES[id];
                    const active = id === finish;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setFinish(id)}
                        className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'border-[#f4f1ea] bg-stone-800 text-white'
                            : 'border-stone-800 bg-stone-950/60 text-stone-400 hover:border-stone-600'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/20"
                          style={{ backgroundColor: item.swatch }}
                        />
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mode Dial + Explode Control */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-stone-800 bg-[#181715] p-4">
                  <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-stone-400">
                    <RotateCw className="h-3 w-3 text-[#d95d24]" />
                    <span>Modo do Anel</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {DIAL_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setDialMode(m.id)}
                        className={`rounded border px-2 py-1.5 text-xs font-medium transition ${
                          dialMode === m.id
                            ? 'border-[#d95d24] bg-[#d95d24]/15 text-white'
                            : 'border-stone-800 bg-stone-950/60 text-stone-400 hover:border-stone-600'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-stone-800 bg-[#181715] p-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-stone-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3 w-3 text-[#d95d24]" />
                      Vista Explodida
                    </span>
                    <span className="text-stone-200">{Math.round(explodeProgress * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(explodeProgress * 100)}
                    onChange={(e) => setManualExplode(Number(e.target.value) / 100)}
                    className="mt-2 w-full accent-[#d95d24]"
                  />
                  {manualExplode !== null && (
                    <button
                      type="button"
                      onClick={() => setManualExplode(null)}
                      className="mt-2 font-mono text-[10px] text-stone-400 underline hover:text-white"
                    >
                      Voltar a controlar pelo scroll
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Stage */}
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl border border-stone-800/90 bg-gradient-to-b from-[#1b1a18] to-[#121110] p-4 sm:p-8">
                <div className="flex items-center justify-between border-b border-stone-800/80 pb-3 font-mono text-[11px] text-stone-500">
                  <span>CAMADAS SEPARADAS: {Math.round(explodeProgress * 100)}%</span>
                  <span>MODO: {currentMode.label.toUpperCase()}</span>
                </div>

                <DeviceStage
                  explodeProgress={explodeProgress}
                  finish={finish}
                  dialMode={dialMode}
                  onSelectMode={setDialMode}
                  activeLayer={activeLayer}
                  onSelectLayer={setActiveLayer}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layer Architecture Breakdown */}
      <section id="camadas" className="border-b border-stone-800/80 bg-[#151413] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#d95d24]">
                02 / Engenharia Interna
              </span>
              <h2 className="font-editorial mt-1 text-3xl text-[#f4f1ea]">
                Quatro camadas, zero parafusos visíveis.
              </h2>
            </div>
            <p className="text-sm text-stone-400">
              Clique numa camada para a destacar no palco acima.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HARDWARE_LAYERS.map((layer) => {
              const selected = activeLayer === layer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => {
                    setActiveLayer(selected ? null : layer.id);
                    if (explodeProgress < 0.6) setManualExplode(0.85);
                  }}
                  className={`rounded-lg border p-5 text-left transition ${
                    selected
                      ? 'border-[#d95d24] bg-[#d95d24]/10'
                      : 'border-stone-800 bg-[#1b1a18] hover:border-stone-600'
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-[#d95d24]">
                    {layer.index}
                  </span>
                  <h3 className="mt-2 font-editorial text-lg text-[#f4f1ea]">{layer.name}</h3>
                  <p className="mt-1 font-mono text-[11px] text-stone-400">{layer.material}</p>
                  <p className="mt-3 text-xs leading-relaxed text-stone-400">{layer.detail}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Spec Strip */}
      <section id="ficha" className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-stone-400">
            <Sliders className="h-3.5 w-3.5 text-[#d95d24]" />
            <span>03 / Ficha Técnica &amp; Stack da PoC</span>
          </div>

          <div className="grid gap-6 border-t border-stone-800 pt-8 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-stone-500">
                Dimensões &amp; Peso
              </p>
              <p className="mt-2 font-editorial text-2xl text-[#f4f1ea]">Ø 88 mm × 26 mm</p>
              <p className="mt-1 text-xs text-stone-400">420 g de alumínio maquinado.</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-stone-500">
                Conectividade &amp; Autonomia
              </p>
              <p className="mt-2 font-editorial text-2xl text-[#f4f1ea]">BLE 5.3 · 90 dias</p>
              <p className="mt-1 text-xs text-stone-400">USB-C rápido com modo contínuo.</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-stone-500">
                Implementação Web
              </p>
              <p className="mt-2 font-editorial text-2xl text-[#f4f1ea]">CSS 3D + Scroll</p>
              <p className="mt-1 text-xs text-stone-400">
                Zero WebGL pesado — 60 fps nativos em React + Tailwind.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-800/80 py-8 text-center text-xs text-stone-500">
        Krono One · Product Stage — Prova de Conceito desenvolvida para portfólio.
      </footer>
    </div>
  );
}

export default App;
