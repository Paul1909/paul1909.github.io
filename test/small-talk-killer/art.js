// Vector spot illustrations. Shared by the deck and the exported PNG.
const stars='<path fill="#14120f" d="M51 44q15 1 16-18 2 18 15 18-15 2-15 18-2-16-16-18M246 109q12 0 14-16 1 16 13 16-12 2-13 15-2-14-14-15"/><path d="M33 100h15m-7-8v16m178-81h13m-6-7v14"/>'
const eyes='<g fill="#14120f"><ellipse cx="149" cy="65" rx="5" ry="11"/><ellipse cx="175" cy="65" rx="5" ry="11"/></g><path d="M151 84q12 15 24-2" fill="none"/>'
const drawings=[
`<path d="M20 78h58M55 90h18M51 135h48M42 145h70M137 111l-27 24m64-25 24 20" fill="none" stroke-width="6"/>
<path d="M113 129q-19 10-28-4-10-17-19-3-8 12 21 31l18 3zM183 137q7-20 17-19 14-15 22-2l4 20q-22 9-43 1Z"/>
<path fill="#14120f" d="M102 126q-22 10-28-11l-6 5q8 23 32 13M185 131h40v6h-40"/>
<path d="M120 78Q77 40 72 101M189 82q33 24 47-10" fill="none" stroke-width="7"/>
<path d="M77 91q-17-8-19 6-9 8 4 12 8 12 17 1 15-4-2-19M220 78l72-21" stroke-width="6"/>
<path fill="#14120f" d="M243 69q25 17 49-12z"/>
<path d="M251 62C231 42 268 42 255 12Q282 26 271 48L286 29Q292 54 266 61l1-9Z"/>
<path d="M104 58Q69 47 92 32q3-16 20-9 12-24 28-7 18-19 30 1 21-6 24 12 26 10 5 28Z"/>
<path d="M103 46q2-26 29-15t42 5q16-9 20 10M120 43q15-9 31 1M141 17l18 9" fill="none"/>
<path d="M91 50h119q-3 57-44 62v7h-37v-8Q98 105 91 50Z"/><path d="M99 53v16q6 13 10-2v12q8 11 10-7V53" fill="#ffb740"/>
${eyes}<path d="M145 82q17 32 36-3l-13 5Z" fill="#14120f"/>`,
`<circle cx="150" cy="74" r="61"/><path d="M98 47q-11 90 97 68-73 54-102-21Z" fill="#14120f"/>
<path fill="none" d="M130 65q9 12 18 0m16 0q9 12 18 0M152 79q6 6 12 0"/>
<path d="M90 73C-36 158 322 76 205 42l4 11C285 61 11 144 90 84Z"/><circle cx="51" cy="105" r="12"/><circle cx="218" cy="23" r="7"/>`,
`<path d="M90 95Q64 69 91 49 79 21 115 27q9-31 36-10 26-20 38 13 37-1 24 33 23 32-11 42-9 29-47 13-34 20-43-10Z"/>
${eyes}<path d="M120 114l-8 21q-30-9-28 11h34l9-19m42-5 9 24h36q-4-17-30-11l-5-15"/>
<path d="M210 88l27 32" stroke-width="13"/><circle cx="190" cy="60" r="40" stroke-width="8"/><circle cx="190" cy="60" r="25"/><ellipse cx="196" cy="60" rx="13" ry="18" fill="#14120f"/><circle cx="200" cy="53" r="6" stroke="none"/><path d="M240 41l17-10m-13 25 26-2m-29 14 14 7"/>`]
export const art=drawings.map(d=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 164" stroke="#14120f" fill="#fff6df" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><ellipse cx="148" cy="155" rx="65" ry="4" fill="#14120f" stroke="none"/>${stars}${d}</svg>`)
