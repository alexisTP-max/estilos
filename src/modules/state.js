export const defaultDesign = {
  colorBase: '#0ea5e9',
  colorAccent: '#f59e0b',
  colorText: '#111827',
  colorBg: '#f8fafc',
  fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
  fontSizeBasePx: 16,
  radiusPx: 10,
  spacePx: 12,
  shadowStrength: 0.25
};

let design = { ...defaultDesign };

export function getDesign() { return { ...design }; }
export function setDesign(next) { design = { ...design, ...next }; return getDesign(); }
export function resetDesign() { design = { ...defaultDesign }; return getDesign(); }
