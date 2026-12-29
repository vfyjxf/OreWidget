export type OreBackgroundPattern =
  | 'dirt'
  | 'stone'
  | 'deepslate'
  | 'planks'
  | 'nether-brick'
  | 'grid'
  | 'panorama';

export const PATTERN_STYLES = {
  panorama: {
    background: 'linear-gradient(180deg, #4b8fe8 0%, #86bff5 48%, #b9dcff 68%, #4c8c32 68%, #3c7325 82%, #5c4026 82%)',
  },
  dirt: {
    backgroundColor: '#5c3f27',
    backgroundImage:
      'linear-gradient(90deg, rgba(0,0,0,0.16) 50%, transparent 50%), linear-gradient(rgba(255,255,255,0.06) 50%, rgba(0,0,0,0.18) 50%)',
    backgroundSize: '16px 16px',
  },
  stone: {
    backgroundColor: '#6f7278',
    backgroundImage:
      'repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0 4px, transparent 4px 16px), repeating-linear-gradient(90deg, rgba(255,255,255,0.09) 0 8px, rgba(0,0,0,0.09) 8px 16px)',
    backgroundSize: '24px 24px',
  },
  deepslate: {
    backgroundColor: '#2c2f38',
    backgroundImage:
      'repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0 2px, transparent 2px 12px), repeating-linear-gradient(90deg, rgba(255,255,255,0.05) 0 12px, transparent 12px 24px)',
  },
  planks: {
    backgroundColor: '#8f6940',
    backgroundImage:
      'repeating-linear-gradient(0deg, rgba(0,0,0,0.24) 0 2px, transparent 2px 16px), repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 48px)',
  },
  'nether-brick': {
    backgroundColor: '#30171f',
    backgroundImage:
      'repeating-linear-gradient(0deg, #17090e 0 2px, transparent 2px 14px), repeating-linear-gradient(90deg, #17090e 0 2px, transparent 2px 28px)',
  },
  grid: {
    backgroundColor: 'var(--ore-bg-page)',
    backgroundImage:
      'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
    backgroundSize: '16px 16px',
  },
} as const;
