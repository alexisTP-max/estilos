export function buildCssVariables(design) {
  const px = (n) => `${Math.round(Number(n))}px`;
  return {
    '--color-base': design.colorBase,
    '--color-accent': design.colorAccent,
    '--color-text': design.colorText,
    '--color-bg': design.colorBg,
    '--font-family': design.fontFamily,
    '--font-size': px(design.fontSizeBasePx),
    '--radius': px(design.radiusPx),
    '--space': px(design.spacePx),
    '--shadow': `0 6px 18px rgba(0,0,0,${Number(design.shadowStrength).toFixed(2)})`
  };
}

export function generateCss(design) {
  const vars = buildCssVariables(design);
  const varsBlock = Object.keys(vars).sort().map((k) => `  ${k}: ${vars[k]};`).join('\n');
  return `/* === Variables de diseño (copiar en tu proyecto) === */
:root {
${varsBlock}
}

/* === Estilos base de ejemplo (opcionales) === */
body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1.5;
}

.button {
  display: inline-block;
  padding: calc(var(--space) * .75) var(--space);
  background: var(--color-base);
  color: #fff;
  border: none;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  cursor: pointer;
}

.button.is-accent {
  background: var(--color-accent);
  color: var(--color-text);
}

.input {
  padding: calc(var(--space) * .6) var(--space);
  border: 1px solid color-mix(in oklab, var(--color-text) 15%, #fff);
  border-radius: var(--radius);
  background: #fff;
  color: var(--color-text);
}
`;
}
