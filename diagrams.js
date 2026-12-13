import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
const colors = getComputedStyle(document.documentElement);
const color = name => colors.getPropertyValue('--' + name).trim();
mermaid.initialize({
  startOnLoad: false, theme: 'base',
  themeVariables: {
    background: color('paper'), primaryColor: color('paper'), primaryTextColor: color('ink'),
    primaryBorderColor: color('blue'), lineColor: color('soft'), edgeLabelBackground: color('paper'),
    fontFamily: 'Arial, sans-serif'
  }
});
await mermaid.run({querySelector:'.mermaid'});
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
