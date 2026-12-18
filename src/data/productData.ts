export type FinishId = 'titanium' | 'sand' | 'terracotta';
export type DialModeId = 'focus' | 'audio' | 'edit' | 'rest';

export interface FinishConfig {
  id: FinishId;
  name: string;
  swatch: string;
  ringGradient: string;
  bodySurface: string;
  accentColor: string;
  glowColor: string;
  specLabel: string;
}

export const FINISHES: Record<FinishId, FinishConfig> = {
  titanium: {
    id: 'titanium',
    name: 'Titânio Escuro',
    swatch: '#3a3936',
    ringGradient: 'conic-gradient(from 40deg, #57534e, #292524, #78716c, #1c1917, #57534e)',
    bodySurface: 'linear-gradient(145deg, #2b2927 0%, #171615 100%)',
    accentColor: '#e7e5e4',
    glowColor: 'rgba(231, 229, 228, 0.16)',
    specLabel: 'Alumínio 6061 Anodizado · Grafite',
  },
  sand: {
    id: 'sand',
    name: 'Areia Mineral',
    swatch: '#d6cfc2',
    ringGradient: 'conic-gradient(from 40deg, #e7e2d8, #a8a29e, #f5f2eb, #8f887d, #e7e2d8)',
    bodySurface: 'linear-gradient(145deg, #dcd6ca 0%, #b4ac9e 100%)',
    accentColor: '#1c1917',
    glowColor: 'rgba(214, 207, 194, 0.25)',
    specLabel: 'Cerâmica Mate · Areia Natural',
  },
  terracotta: {
    id: 'terracotta',
    name: 'Terracota CNC',
    swatch: '#c2410c',
    ringGradient: 'conic-gradient(from 40deg, #ea580c, #7c2d12, #f97316, #431407, #ea580c)',
    bodySurface: 'linear-gradient(145deg, #c2410c 0%, #6c2409 100%)',
    accentColor: '#fed7aa',
    glowColor: 'rgba(234, 88, 12, 0.28)',
    specLabel: 'Edição Limitada · Terracota Anodizada',
  },
};

export interface DialModeConfig {
  id: DialModeId;
  label: string;
  angle: number;
  readout: string;
  unit: string;
  subtitle: string;
}

export const DIAL_MODES: DialModeConfig[] = [
  {
    id: 'focus',
    label: 'Foco',
    angle: -45,
    readout: '45:00',
    unit: 'SESSÃO PROFUNDA',
    subtitle: 'Bloqueio silencioso de notificações e luz ambiente quente.',
  },
  {
    id: 'audio',
    label: 'Áudio',
    angle: 45,
    readout: '-14 dB',
    unit: 'GANHO DE ESTÚDIO',
    subtitle: 'Controlo linear de volume com 64 passos magnéticos.',
  },
  {
    id: 'edit',
    label: 'Edição',
    angle: 135,
    readout: '24 FPS',
    unit: 'TIMELINE SCRUB',
    subtitle: 'Navegação frame a frame em vídeo e áudio sem lag.',
  },
  {
    id: 'rest',
    label: 'Pausa',
    angle: 225,
    readout: 'STANDBY',
    unit: '0.2 W CONSUMO',
    subtitle: 'Ecrã E-Ink mantém o estado visível sem gastar bateria.',
  },
];

export interface HardwareLayer {
  id: string;
  index: string;
  name: string;
  material: string;
  detail: string;
}

export const HARDWARE_LAYERS: HardwareLayer[] = [
  {
    id: 'dial',
    index: '01',
    name: 'Anel Rotativo CNC',
    material: 'Aço Inox Maquinado · 64 Detents',
    detail: 'Rolamento duplo selado com resistência magnética programável.',
  },
  {
    id: 'screen',
    index: '02',
    name: 'Visor E-Ink Circular',
    material: 'Vidro Safira Anti-Reflexo · 300 PPI',
    detail: 'Leitura nítida sob luz solar direta sem brilho cansativo.',
  },
  {
    id: 'ring',
    index: '03',
    name: 'Difusor Háptico & LED',
    material: 'Policarbonato Ótico · 24 Zonas',
    detail: 'Feedback visual periférico que acompanha a rotação do anel.',
  },
  {
    id: 'base',
    index: '04',
    name: 'Base Monobloco & USB-C',
    material: 'Alumínio Maciço · 420 g',
    detail: 'Base antiderrapante com estabilidade absoluta para uso com uma mão.',
  },
];
