export const tokens = Object.freeze({"space.group": "16px", "space.field": "4px", "color.text": "#202020",
  "color.canvas": "#ffffff", "color.action": "#203b63", "color.on-action": "#ffffff", "color.error": "#8f231a"});
export const CollectionLayout = (heading, fields) => `<main><h1>${heading}</h1><form>${fields}</form></main>`;
export const RequestCode = label => `<div class="field"><label for="code">${label}</label><input id="code" autocomplete="off" required></div>`;
export const PrimaryAction = label => `<button type="submit">${label}</button>`;
export const StatusRegion = () => '<p id="feedback" role="status" aria-live="polite"></p>';
