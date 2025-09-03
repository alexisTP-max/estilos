(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))t(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&t(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();const f={colorBase:"#0ea5e9",colorAccent:"#f59e0b",colorText:"#111827",colorBg:"#f8fafc",fontFamily:"system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",fontSizeBasePx:16,radiusPx:10,spacePx:12,shadowStrength:.25};let l={...f};function c(){return{...l}}function u(e){return l={...l,...e},c()}function x(){return l={...f},c()}function d(e){const o=n=>`${Math.round(Number(n))}px`;return{"--color-base":e.colorBase,"--color-accent":e.colorAccent,"--color-text":e.colorText,"--color-bg":e.colorBg,"--font-family":e.fontFamily,"--font-size":o(e.fontSizeBasePx),"--radius":o(e.radiusPx),"--space":o(e.spacePx),"--shadow":`0 6px 18px rgba(0,0,0,${Number(e.shadowStrength).toFixed(2)})`}}function p(e){const o=d(e);return`/* === Variables de diseño (copiar en tu proyecto) === */
:root {
${Object.keys(o).sort().map(t=>`  ${t}: ${o[t]};`).join(`
`)}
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
`}function h(e){const o=d(e),n=document.documentElement;Object.entries(o).forEach(([t,r])=>n.style.setProperty(t,r))}function m(){const e=t=>document.querySelector(t),o={colorBase:e("#input-color-base"),colorAccent:e("#input-color-accent"),colorText:e("#input-color-text"),colorBg:e("#input-color-bg"),fontFamily:e("#input-font-family"),fontSizeBasePx:e("#input-font-size-base"),radiusPx:e("#input-radius"),spacePx:e("#input-space"),shadowStrength:e("#input-shadow-strength")},n=()=>{u({colorBase:o.colorBase.value,colorAccent:o.colorAccent.value,colorText:o.colorText.value,colorBg:o.colorBg.value,fontFamily:o.fontFamily.value,fontSizeBasePx:Number(o.fontSizeBasePx.value),radiusPx:Number(o.radiusPx.value),spacePx:Number(o.spacePx.value),shadowStrength:Number(o.shadowStrength.value)}),s()};Object.values(o).forEach(t=>{t.addEventListener("input",n),t.addEventListener("change",n)}),e("#btn-reset").addEventListener("click",()=>{const t=x();o.colorBase.value=t.colorBase,o.colorAccent.value=t.colorAccent,o.colorText.value=t.colorText,o.colorBg.value=t.colorBg,o.fontFamily.value=t.fontFamily,o.fontSizeBasePx.value=t.fontSizeBasePx,o.radiusPx.value=t.radiusPx,o.spacePx.value=t.spacePx,o.shadowStrength.value=t.shadowStrength,s()}),e("#btn-randomize").addEventListener("click",()=>{const t=()=>"#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0"),r=c();u({colorBase:t(),colorAccent:t(),colorText:["#0b132b","#111827","#0f172a","#1f2937"][Math.floor(Math.random()*4)],colorBg:["#f8fafc","#fafaf9","#f5f7fb","#ffffff"][Math.floor(Math.random()*4)],fontFamily:r.fontFamily,fontSizeBasePx:Math.min(22,Math.max(12,r.fontSizeBasePx+(Math.random()<.5?-1:1)*2)),radiusPx:Math.min(32,Math.max(0,r.radiusPx+(Math.random()<.5?-1:1)*2)),spacePx:Math.min(40,Math.max(2,r.spacePx+(Math.random()<.5?-1:1)*2)),shadowStrength:Number(Math.min(1,Math.max(0,r.shadowStrength+(Math.random()<.5?-1:1)*.1)).toFixed(2))});const a=c();o.colorBase.value=a.colorBase,o.colorAccent.value=a.colorAccent,o.colorText.value=a.colorText,o.colorBg.value=a.colorBg,o.fontFamily.value=a.fontFamily,o.fontSizeBasePx.value=a.fontSizeBasePx,o.radiusPx.value=a.radiusPx,o.spacePx.value=a.spacePx,o.shadowStrength.value=a.shadowStrength,s()}),e("#btn-copy").addEventListener("click",async()=>{const t=p(c());await navigator.clipboard.writeText(t);const r=e("#btn-copy"),a=r.textContent;r.textContent="¡Copiado!",setTimeout(()=>r.textContent=a,1200)}),s()}function s(){const e=c();h(e);const o=p(e);document.querySelector("#output-css").value=o}window.addEventListener("DOMContentLoaded",m);
