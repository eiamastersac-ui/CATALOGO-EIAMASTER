 
const C = { amar: '#ffe13a', rosa: '#ff48b0', azul: '#0068ba' }, T = '#1b215c';
const d = (fondo, color, linea) => `<g transform="translate(4 3)" fill="${C[color]}">${fondo}</g><g fill="none" stroke="${T}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${linea}</g>`;
export const dibujos = {
  luz: d('<path d="M60 6a25 25 0 0 1 14 46v10H46V52A25 25 0 0 1 60 6z"/>', 'amar', '<path d="M60 6a25 25 0 0 1 14 46v10H46V52A25 25 0 0 1 60 6zM48 69h24M52 76h16M52 34l8 8 8-8M60 42v20"/><path d="M22 30h-9M27 12l-7-5M98 30h9M93 12l7-5"/>'),
  pasaje: d('<path d="M12 18h92a6 6 0 0 1 6 6v36H8V24a6 6 0 0 1 4-6z"/>', 'azul', '<path d="M14 16h88c6 0 8 4 8 10v34H8V24c0-5 2-8 6-8zM8 42h102M34 16v26M58 16v26M84 16v26"/><circle cx="32" cy="62" r="9" fill="#fff"/><circle cx="88" cy="62" r="9" fill="#fff"/>'),
  laptop: d('<path d="M28 10h64v44H28zM14 62h92l6 10H8z"/>', 'rosa', '<path d="M28 10h64v46H28zM14 62h92l6 11H8zM50 67h20M38 44l12-12 10 7 18-18"/>'),
  almuerzo: d('<circle cx="60" cy="42" r="32"/>', 'rosa', '<circle cx="60" cy="42" r="32"/><circle cx="60" cy="42" r="20"/><path d="M14 10v18c0 8 10 8 10 0V10M19 10v64M102 74V10c-9 4-11 20-9 34h9"/><path d="M52 44c4-9 14-9 17-2"/>'),
  mercado: d('<path d="M26 30h68l-8 46H34z"/>', 'amar', '<path d="M26 30h68l-8 46H34zM42 30c0-30 36-30 36 0M44 42l4 24M60 42v24M76 42l-4 24"/><path d="M56 22c-4-12 8-14 8-14"/>'),
  taxi: d('<path d="M10 44l14-4 12-18h44l16 18 14 5v19H10z"/>', 'amar', '<path d="M10 44l14-4 12-18h44l16 18 14 5v19H10zM30 40h62M60 22v18M48 22v-9h24v9"/><circle cx="32" cy="64" r="9" fill="#fff"/><circle cx="90" cy="64" r="9" fill="#fff"/><path d="M54 52h8M66 52h8"/>'),
  honorarios: d('<path d="M18 62l8-22 56-34 14 20-56 34z"/>', 'azul', '<path d="M18 62l8-22 54-32 14 20-54 32zM26 40l14 20M70 14l14 20M18 62l8-5M30 74c12-8 18 6 30-2s18 4 30-2"/>'),
  alquiler: d('<path d="M20 38L60 8l40 30v36H20z"/>', 'rosa', '<path d="M20 38L60 8l40 30v36H20zM10 44l10-7M110 44l-10-7M50 74V50h20v24M30 46h11v11H30zM79 46h11v11H79z"/>'),
  gasolina: d('<path d="M26 10h40v64H26z"/>', 'azul', '<path d="M26 10h40v64H26zM18 74h56M34 18h24v16H34zM66 36h10v22c0 10 14 10 14 0V28L78 14"/><path d="M46 44c-10 13 10 13 0 0z"/>'),
  multa: d('<path d="M60 6l46 68H14z"/>', 'rosa', '<path d="M60 6l46 68H14zM60 28v24M60 61v2"/>'),
};
