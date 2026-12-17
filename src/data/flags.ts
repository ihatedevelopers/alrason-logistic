// Küçük SVG bayraklar (Windows'ta emoji bayrak görünmediği için SVG). 3:2 oran.
const h3 = (a: string, b: string, c: string) =>
  `<rect width="30" height="7" fill="${a}"/><rect y="7" width="30" height="6" fill="${b}"/><rect y="13" width="30" height="7" fill="${c}"/>`;
const v3 = (a: string, b: string, c: string) =>
  `<rect width="10" height="20" fill="${a}"/><rect x="10" width="10" height="20" fill="${b}"/><rect x="20" width="10" height="20" fill="${c}"/>`;
const star = (x: number, y: number) =>
  `<path transform="translate(${x} ${y}) scale(.9)" d="M0-1.2.35-.37 1.14-.37.5.14.71.97 0 .5-.71.97-.5.14-1.14-.37-.35-.37z" fill="#ffcc00"/>`;
const eu = `<rect width="30" height="20" fill="#003399"/>${Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  return star(15 + Math.sin(a) * 6, 10 - Math.cos(a) * 6);
}).join('')}`;

export const flags: Record<string, string> = {
  eu,
  de: h3('#000', '#dd0000', '#ffce00'),
  fr: v3('#002395', '#fff', '#ed2939'),
  nl: h3('#ae1c28', '#fff', '#21468b'),
  be: v3('#000', '#fdda24', '#ef3340'),
  it: v3('#009246', '#fff', '#ce2b37'),
  pl: `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/>`,
  ro: v3('#002b7f', '#fcd116', '#ce1126'),
  bg: h3('#fff', '#00966e', '#d62612'),
  hu: h3('#ce2939', '#fff', '#477050'),
};
export const flagSvg = (code: string) =>
  `<svg viewBox="0 0 30 20" aria-hidden="true">${flags[code]}</svg>`;
