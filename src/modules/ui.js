import { getDesign, setDesign, resetDesign } from './state.js';
import { buildCssVariables, generateCss } from './cssGenerator.js';

function applyVarsToRoot(design) {
  const vars = buildCssVariables(design);
  const root = document.documentElement;
  Object.entries(vars).forEach(([name, value]) => root.style.setProperty(name, value));
}

export function bindControls() {
  const $ = (sel) => document.querySelector(sel);
  const map = {
    colorBase: $('#input-color-base'),
    colorAccent: $('#input-color-accent'),
    colorText: $('#input-color-text'),
    colorBg: $('#input-color-bg'),
    fontFamily: $('#input-font-family'),
    fontSizeBasePx: $('#input-font-size-base'),
    radiusPx: $('#input-radius'),
    spacePx: $('#input-space'),
    shadowStrength: $('#input-shadow-strength')
  };

  const handleChange = () => {
    setDesign({
      colorBase: map.colorBase.value,
      colorAccent: map.colorAccent.value,
      colorText: map.colorText.value,
      colorBg: map.colorBg.value,
      fontFamily: map.fontFamily.value,
      fontSizeBasePx: Number(map.fontSizeBasePx.value),
      radiusPx: Number(map.radiusPx.value),
      spacePx: Number(map.spacePx.value),
      shadowStrength: Number(map.shadowStrength.value)
    });
    render();
  };

  Object.values(map).forEach((el) => {
    el.addEventListener('input', handleChange);
    el.addEventListener('change', handleChange);
  });

  $('#btn-reset').addEventListener('click', () => {
    const fresh = resetDesign();
    map.colorBase.value = fresh.colorBase;
    map.colorAccent.value = fresh.colorAccent;
    map.colorText.value = fresh.colorText;
    map.colorBg.value = fresh.colorBg;
    map.fontFamily.value = fresh.fontFamily;
    map.fontSizeBasePx.value = fresh.fontSizeBasePx;
    map.radiusPx.value = fresh.radiusPx;
    map.spacePx.value = fresh.spacePx;
    map.shadowStrength.value = fresh.shadowStrength;
    render();
  });

  $('#btn-randomize').addEventListener('click', () => {
    const randColor = () => '#' + Math.floor(Math.random()*0xffffff).toString(16).padStart(6, '0');
    const base = getDesign();
    setDesign({
      colorBase: randColor(),
      colorAccent: randColor(),
      colorText: ['#0b132b','#111827','#0f172a','#1f2937'][Math.floor(Math.random()*4)],
      colorBg: ['#f8fafc','#fafaf9','#f5f7fb','#ffffff'][Math.floor(Math.random()*4)],
      fontFamily: base.fontFamily,
      fontSizeBasePx: Math.min(22, Math.max(12, base.fontSizeBasePx + (Math.random() < .5 ? -1 : 1) * 2)),
      radiusPx: Math.min(32, Math.max(0, base.radiusPx + (Math.random() < .5 ? -1 : 1) * 2)),
      spacePx: Math.min(40, Math.max(2, base.spacePx + (Math.random() < .5 ? -1 : 1) * 2)),
      shadowStrength: Number(Math.min(1, Math.max(0, base.shadowStrength + (Math.random() < .5 ? -1 : 1) * 0.1)).toFixed(2))
    });
    const fresh = getDesign();
    map.colorBase.value = fresh.colorBase;
    map.colorAccent.value = fresh.colorAccent;
    map.colorText.value = fresh.colorText;
    map.colorBg.value = fresh.colorBg;
    map.fontFamily.value = fresh.fontFamily;
    map.fontSizeBasePx.value = fresh.fontSizeBasePx;
    map.radiusPx.value = fresh.radiusPx;
    map.spacePx.value = fresh.spacePx;
    map.shadowStrength.value = fresh.shadowStrength;
    render();
  });

  $('#btn-copy').addEventListener('click', async () => {
    const css = generateCss(getDesign());
    await navigator.clipboard.writeText(css);
    const btn = $('#btn-copy');
    const t = btn.textContent;
    btn.textContent = '¡Copiado!';
    setTimeout(() => btn.textContent = t, 1200);
  });

  render();
}

export function render() {
  const design = getDesign();
  applyVarsToRoot(design);
  const css = generateCss(design);
  document.querySelector('#output-css').value = css;
}
