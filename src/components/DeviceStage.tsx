import { useState } from 'react';
import {
  DIAL_MODES,
  FINISHES,
  HARDWARE_LAYERS,
  type DialModeId,
  type FinishId,
} from '../data/productData';

interface DeviceStageProps {
  explodeProgress: number; // 0 to 1
  finish: FinishId;
  dialMode: DialModeId;
  onSelectMode: (mode: DialModeId) => void;
  activeLayer: string | null;
  onSelectLayer: (id: string | null) => void;
}

export function DeviceStage({
  explodeProgress,
  finish,
  dialMode,
  onSelectMode,
  activeLayer,
  onSelectLayer,
}: DeviceStageProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const currentFinish = FINISHES[finish];
  const currentMode = DIAL_MODES.find((m) => m.id === dialMode) ?? DIAL_MODES[0];

  const isLightBody = finish === 'sand';

  // Layer offsets driven smoothly by explodeProgress (0 = assembled, 1 = exploded)
  const baseZ = -48 * explodeProgress;
  const ringZ = 18 * explodeProgress;
  const screenZ = 82 * explodeProgress;
  const dialZ = 148 * explodeProgress;

  const baseRotateX = 56 - explodeProgress * 6;
  const rotateX = baseRotateX + tilt.y;
  const rotateZ = -18 + explodeProgress * 10 + tilt.x;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 10, y: -ny * 8 });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0 });
  }

  function cycleMode() {
    const idx = DIAL_MODES.findIndex((m) => m.id === dialMode);
    const next = DIAL_MODES[(idx + 1) % DIAL_MODES.length];
    onSelectMode(next.id);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="perspective-stage relative flex h-[390px] w-full items-center justify-center select-none sm:h-[460px]"
    >
      {/* Ambient Stage Glow */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl transition-colors duration-500"
        style={{ backgroundColor: currentFinish.glowColor }}
      />

      {/* 3D Isometric Stack */}
      <div
        className="preserve-3d relative flex h-64 w-64 items-center justify-center transition-transform duration-200 ease-out sm:h-72 sm:w-72"
        style={{
          transform: `rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`,
        }}
      >
        {/* Layer 04: Solid Aluminum Base */}
        <button
          type="button"
          onClick={() => onSelectLayer(activeLayer === 'base' ? null : 'base')}
          aria-label="Camada 04: Base Monobloco"
          className={`preserve-3d absolute h-64 w-64 rounded-full border transition-all duration-300 sm:h-72 sm:w-72 ${
            activeLayer === 'base' ? 'ring-2 ring-[#d95d24]' : ''
          }`}
          style={{
            transform: `translateZ(${baseZ}px)`,
            background: currentFinish.bodySurface,
            borderColor: isLightBody ? 'rgba(28,25,23,0.22)' : 'rgba(255,255,255,0.12)',
            boxShadow: '0 32px 60px rgba(0,0,0,0.65), inset 0 2px 6px rgba(255,255,255,0.12)',
          }}
        >
          {/* Side chamfer shadow ring */}
          <span
            className="pointer-events-none absolute inset-2 rounded-full border border-white/10"
          />
          {explodeProgress > 0.25 && (
            <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] tracking-widest text-stone-400">
              04 · BASE CNC
            </span>
          )}
        </button>

        {/* Layer 03: Haptic LED Diffuser Ring */}
        <button
          type="button"
          onClick={() => onSelectLayer(activeLayer === 'ring' ? null : 'ring')}
          aria-label="Camada 03: Difusor Háptico"
          className={`preserve-3d absolute h-56 w-56 rounded-full border transition-all duration-300 sm:h-64 sm:w-64 ${
            activeLayer === 'ring' ? 'ring-2 ring-[#d95d24]' : ''
          }`}
          style={{
            transform: `translateZ(${ringZ}px)`,
            background:
              'radial-gradient(circle, transparent 58%, rgba(217,93,36,0.22) 64%, rgba(244,241,234,0.12) 72%, transparent 74%)',
            borderColor: 'rgba(217, 93, 36, 0.45)',
            boxShadow: '0 0 26px rgba(217, 93, 36, 0.25)',
          }}
        >
          {explodeProgress > 0.25 && (
            <span className="pointer-events-none absolute -right-14 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] tracking-widest text-[#f59e0b]">
              03 · ANEL HÁPTICO
            </span>
          )}
        </button>

        {/* Layer 02: Circular E-Ink Display */}
        <button
          type="button"
          onClick={() => {
            cycleMode();
            onSelectLayer('screen');
          }}
          aria-label="Camada 02: Visor E-Ink Circular (clique para alternar modo)"
          className={`preserve-3d absolute flex h-40 w-40 flex-col items-center justify-center rounded-full border transition-all duration-300 sm:h-44 sm:w-44 ${
            activeLayer === 'screen' ? 'ring-2 ring-[#d95d24]' : ''
          }`}
          style={{
            transform: `translateZ(${screenZ}px)`,
            background: 'radial-gradient(circle at 35% 30%, #262523 0%, #0d0d0c 100%)',
            borderColor: 'rgba(255,255,255,0.18)',
            boxShadow: '0 14px 30px rgba(0,0,0,0.6), inset 0 0 18px rgba(0,0,0,0.8)',
          }}
        >
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#d95d24]">
            {currentMode.unit}
          </span>
          <span className="mt-1 font-editorial text-2xl text-[#f4f1ea] sm:text-3xl">
            {currentMode.readout}
          </span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-widest text-stone-400">
            {currentMode.label} · Clique p/ rodar
          </span>
        </button>

        {/* Layer 01: Precision Machined Outer Rotary Ring */}
        <button
          type="button"
          onClick={() => {
            cycleMode();
            onSelectLayer('dial');
          }}
          aria-label="Camada 01: Anel Rotativo CNC"
          className={`preserve-3d absolute h-52 w-52 rounded-full border transition-all duration-300 sm:h-56 sm:w-56 ${
            activeLayer === 'dial' ? 'ring-2 ring-[#d95d24]' : ''
          }`}
          style={{
            transform: `translateZ(${dialZ}px) rotateZ(${currentMode.angle}deg)`,
            background: currentFinish.ringGradient,
            WebkitMask:
              'radial-gradient(circle, transparent 67%, black 68%, black 100%)',
            mask: 'radial-gradient(circle, transparent 67%, black 68%, black 100%)',
            borderColor: 'rgba(255,255,255,0.2)',
            boxShadow: '0 12px 28px rgba(0,0,0,0.45)',
          }}
        >
          {/* Machined tactile notch indicator */}
          <span className="absolute left-1/2 top-2.5 h-3 w-1.5 -translate-x-1/2 rounded-full bg-[#d95d24] shadow-[0_0_8px_#d95d24]" />
        </button>
      </div>

      {/* Subtle Layer Legend pill when exploded */}
      <div className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-stone-800 bg-stone-950/80 px-3 py-1 font-mono text-[10px] text-stone-400 backdrop-blur-sm">
        <span>
          {activeLayer
            ? HARDWARE_LAYERS.find((l) => l.id === activeLayer)?.name
            : 'Passe o rato para inclinar · Clique no visor para rodar'}
        </span>
      </div>
    </div>
  );
}
