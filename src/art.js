const icons = {
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 sound:'<path d="M11 4 5.5 9H2.8v6h2.7l5.5 5ZM15 8q4 4 0 8M18 5q7 7 0 14"/>',
 quiet:'<path d="M11 4 5.5 9H2.8v6h2.7l5.5 5ZM16 10l5 5m0-5-5 5"/>',
 gear:'<path d="M9.5 4 10 2h4l.5 2 2.7 1.6 2.1-.6 2 3.5-1.6 1.7v3.6l1.6 1.7-2 3.5-2.1-.6-2.7 1.6-.5 2h-4l-.5-2-2.7-1.6-2.1.6-2-3.5 1.6-1.7v-3.6L2.7 8.5l2-3.5 2.1.6Z"/><circle cx="12" cy="12" r="3.4"/>',
 play:'<path d="M5 4q0-2 2-1l13 8q1.6 1 0 2L7 21q-2 1-2-1Z" fill="currentColor" stroke="none"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 people:'<circle cx="9" cy="8" r="3.7"/><path d="M2 20v-2a7 5 0 0 1 14 0v2M16 4.5q6 2.5 0 7M18 14q4 1 4 6"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/>',
 back:'<path d="M20 12H4l7-7m-7 7 7 7"/>',next:'<path d="M4 12h16l-7-7m7 7-7 7"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 pen:'<path d="M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1ZM14 5l5 5"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 lock:'<rect x="4.5" y="10" width="15" height="11" rx="2"/><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14v3"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
 eye:'<path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3.5"/>',
 home:'<path d="M2 11 12 2 22 11M5 9v12h5v-7h4v7h5V9"/>',
 redo:'<path d="M4 5v6h6M4 11a8 8 0 1 1 1.6 6"/>',
 vote:'<path d="m8 7 3 3 5-6M5 11l-3 5v5h20v-5l-3-5M6 16h12"/>'
};
function icon(name) {
  return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
}
// Small prints for the word decks
const prints=[
`<path fill="#bc662f" d="M18 50H78L66 78H30Z"/><path d="M26 68H70M23 62H73" stroke="#f5bf5a" stroke-width="4"/>
<ellipse cx="48" cy="41" rx="42" ry="25" fill="#d58936"/>
<ellipse cx="48" cy="39" rx="38" ry="21" fill="#e4ba80"/>
<path d="M15 35Q18 25 39 22L55 28 59 21 74 26 80 34 73 39 79 45 61 52 20 46 26 41Z" fill="#efcb91" stroke-width="1.5"/>
<g stroke-width="1.6"><ellipse cx="34" cy="32" rx="10" ry="6" fill="#54804a"/><ellipse cx="60" cy="32" rx="11" ry="6" fill="#e6a72c"/>
<ellipse cx="46" cy="41" rx="16" ry="8" fill="#ac3822"/><ellipse cx="49" cy="38" rx="6" ry="5" fill="#fff1cc"/></g>
<path d="M24 60l6 6 6-4 6 6 6-4 6 4 6-6 6 3 6-6" stroke="#22563d" stroke-width="3"/>`,
`<path d="M56 33Q84 24 77 48L64 62" stroke-width="7"/><path d="M31 49Q21 48 16 26L9 22 16 19 39 40" fill="#744332"/>
<path d="M39 13H60L54 20 55 35C84 51 69 78 48 78S12 51 40 35L42 20Z" fill="#87402d"/>
<path d="M43 19H55M41 25H54M29 48Q48 56 67 48M26 54Q48 63 70 54M27 63Q48 73 69 63" stroke="#e3a754" stroke-width="3"/>
<path d="M38 33Q27 38 24 47M42 12Q33 9 39 3M52 10Q61 6 55 1" stroke="#bc7037"/>
<path d="M61 72Q76 79 92 72L86 79H67Z" fill="#d69940"/><path d="M64 57H89L85 72Q77 77 68 72Z" fill="#fff7dd"/><path d="M66 62H88M68 66H86" stroke="#a53a26"/>`,
`<path d="M10 75H88M16 73V39H35V73M61 73V28H76V73" fill="#b87942"/><path d="M24 40V26M19 47H31M19 54H31M19 61H31M69 29V18"/>
<path d="M31 74V19Q44 1 57 19L62 74Z" fill="#dcaa5a"/>
<path d="M36 24H53M37 30H54M37 39H54M37 47H55M37 55H56M42 23L43 54M49 23L50 54M43 74V62H51V74"/>
<path d="M71 75L72 52 61 46H80L75 54 78 75" fill="#5a422a"/><path d="M49 47Q45 38 55 37Q58 28 68 33Q81 26 86 38Q96 37 92 47Z" fill="#467147"/>`,
`<path d="M47 5L59 12 72 9 78 22 89 30 84 44 89 58 74 66 68 79 51 76 39 81 27 71 13 66 14 53 6 41 14 29 17 16 31 14Z" fill="#a53f28"/>
<circle cx="28" cy="31" r="10" fill="#df9236"/><circle cx="68" cy="31" r="10" fill="#df9236"/>
<path d="M27 40Q32 17 48 20Q66 17 70 41L60 60Q49 81 35 60Z" fill="#f5b944"/>
<path d="M33 47Q48 41 63 47L59 61 50 68 36 61Z" fill="#f9db92" stroke="none"/>
<path d="M42 45H54L48 51Z" fill="#24241a"/><path d="M48 51Q45 58 38 55M48 51Q51 58 58 55M34 36L40 38M56 38L62 36" stroke-width="3.8"/>`,
`<path d="M41 7L46 19 60 21 49 30 52 43 41 36 29 43 32 30 22 21 36 19Z" fill="#efb044"/>
<path d="M72 7V22M65 15H79M16 43V55M10 49H22" stroke="#b34125"/>
<g transform="rotate(36 53 49)"><path d="M45 39L48 79H60L62 39Z" fill="#a7492c"/><circle cx="54" cy="32" r="18" fill="#244c3a"/>
<path d="M39 27H69M39 34H69M42 41H66M48 19V40M55 18V40M62 19V40M49 56H59" stroke="#e5ad57" stroke-width="2"/></g>`,
`<path d="M15 27L76 4M23 28V18H68V28" stroke-width="4"/>
<rect x="7" y="26" width="82" height="51" rx="7" fill="#b6482c"/>
<rect x="14" y="33" width="67" height="11" rx="2" fill="#ffc55e"/>
<path d="M24 34V40M32 34V38M40 34V40M48 34V38M56 34V40M64 34V38M72 34V40" stroke-width="2"/>
<path d="M16 52H52M16 59H52M16 66H52" stroke-width="4"/>
<circle cx="70" cy="59" r="11" fill="#efd490"/><path d="M70 59L74 52" stroke-width="4"/>`,
`<path d="M26 77V56L43 49 63 53 78 71 76 78Z" fill="#a43a23"/>
<path d="M36 39L42 58Q49 67 57 56L59 38Z" fill="#9a4c31"/>
<path d="M29 30L32 42Q38 53 50 54Q66 54 69 31Z" fill="#c37340"/>
<path d="M38 39H41M54 39H57M45 46Q49 49 53 46"/>
<path d="M15 33L24 29Q23 10 45 9L46 5H56L57 10Q72 12 75 29L83 33Z" fill="#f0ac36"/>
<path d="M45 9V22M56 9V22M24 29H75M38 58L47 76 60 60" stroke="#784728"/>
<path d="M14 78L28 64 15 51 30 36 35 41 29 48 37 56 25 70 31 76Z" fill="#4e775d"/>`
];
const allPrint=`<g transform="rotate(-23 45 70)"><rect x="26" y="15" width="40" height="60" rx="5" fill="#ac4329"/>
<path d="M32 22H60V68H32Z" stroke="#f6cf87"/></g>
<g transform="rotate(23 51 70)"><rect x="30" y="15" width="40" height="60" rx="5" fill="#e6a33e"/>
<path d="M36 22H64V68H36Z" stroke="#fce3a4"/></g>
<rect x="27" y="6" width="42" height="67" rx="5" fill="#164637"/>
<path d="M33 13H63V66H33Z M48 18 61 39 48 60 35 39Z" stroke="#f5c364"/>
<path d="M48 29 55 39 48 49 41 39Z" fill="#cc4528" stroke="#ffe8a5"/>`;
const customPrint=
`<path d="M15 19L71 11 79 68 23 78Z" fill="#a93d2b"/><path d="M23 11L77 17 71 78 17 71Z" fill="#fff0cc"/>
<path d="M32 28L60 31M30 40L56 43M28 52L48 54" stroke="#b4833c"/><path d="M41 65L47 50 78 20 88 31 55 61Z" fill="#f0b142"/>
<path d="M47 51L55 61M71 28L80 37M44 60L49 63"/>`;
function print(id){
 const art=id==='custom'?customPrint:prints[id]??allPrint;
 return `<svg aria-hidden="true" class="print" viewBox="0 0 96 86" fill="none" stroke="#30261b" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`;
}
const seal=`<svg viewBox="0 0 200 210" fill="none" stroke="currentColor" aria-hidden="true">
<path d="M100 2 197 105 100 208 3 105Z M100 11 188 105 100 199 12 105Z M100 20 181 105 100 190 19 105Z" stroke-width="2"/>
<path d="M100 28L172 105 100 182 28 105Z" stroke-width="5" stroke-dasharray="3 4"/>
<path d="M100 35 136 105 100 175 64 105Z M100 45 124 105 100 165 76 105Z" fill="#a63d32" stroke-width="3"/>
<path d="M38 105Q100 34 162 105Q100 176 38 105Z" fill="#f7e9bb" stroke-width="3"/>
<circle cx="100" cy="105" r="28" fill="#123b32" stroke-width="4"/>
<path d="M100 87 113 105 100 123 87 105Z" fill="currentColor"/><path d="M100 97 106 105 100 113 94 105Z" stroke="none" fill="#993121"/>
</svg>`;
