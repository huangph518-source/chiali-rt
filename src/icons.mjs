const mint = '#00c999';

// Use the same clinician on the team and shared decision-making links.
const clinician = `
  <path fill="currentColor" stroke="none" d="M-10.6 13.8V8.4Q-10.6 3.5-7.3 3.1C-5.2-.7 4.6-1.2 7 2.5Q11 2.7 10.6 9.8L10.3 14 8.3 13.4 5.9 8C3 9.6-1 10.6-6.4 9.3L-8 14Z"/>
  <path d="M-9.9 13.3C-12.4 12-12.1 18.8-8.9 18.8C-7 28.7 7 28.7 8.9 18.8C12.1 18.8 12.4 12 9.9 13.3"/>
  <path d="M-5.5 24.1V27C-16.3 29.8-22 33-22 44V49M5.5 24.1V27C16.3 29.8 22 33 22 44V49"/>
  <path d="M-4.7 32Q0 34.6 4.7 32L0 40.5Z" fill="${mint}" stroke="none"/>
  <path d="M-6.6 27.5 0 40.9 6.6 27.5M-8.5 28Q-11.2 30.7-11.2 38M-14.9 44.6V42A3.7 4 0 0 1-7.5 42V44.6M8.5 28Q10.8 30.8 10.8 39"/>
  <circle cx="10.8" cy="42.1" r="3"/>
`;

const drawings = {
  hospital: `
    <path d="M9 52.5V23A2.5 2.5 0 0 1 11.5 20.5H26.5V10A2.5 2.5 0 0 1 29 7.5H47A2.5 2.5 0 0 1 49.5 10V20.5H64.5A2.5 2.5 0 0 1 67 23V52.5Z"/>
    <path fill="${mint}" stroke="none" d="M35.7 13H40.3V17.3H44.6V21.9H40.3V26.2H35.7V21.9H31.4V17.3H35.7Z"/>
    <path fill="currentColor" stroke="none" d="M17 30H23V35H17ZM17 37H23V42H17ZM53 30H59V35H53ZM53 37H59V42H53Z"/>
    <path d="M38 40.5V50.8" stroke="${mint}" stroke-width="1.5"/>
    <path d="M31 52V39.5H45V52" stroke-width="2.5"/>
  `,
  team: `
    <g stroke-width="2.15">
      <g transform="translate(23.6 5.1)">${clinician}</g>
      <path fill="currentColor" stroke="none" d="M42.7 33.6C45.4 27.9 41.1 12 56 12S66.6 27.9 69.3 33.6Q70.7 38.2 60.9 38.5L60.5 35.7Q65.5 32.3 64.5 25.5C61.4 24.9 58.1 21.9 56.2 18.6Q53 24 47.5 25.5C46.6 30.1 48.2 33.8 51.5 35.7L51.1 38.5Q41.3 38.2 42.7 33.6Z"/>
      <path d="M47 26.1C47 39.1 65 39.1 65 26.1M51.1 34.6V37.3L43.9 40.4M60.9 34.6V37.3C70.5 40.1 74 42.4 74 51V54.1M62.7 49.4H68V54.1"/>
      <path stroke="${mint}" stroke-width="2.7" d="M50.7 38 56 49.1 61.3 38M52.7 41.4Q56 43.1 59.3 41.4"/>
    </g>
  `,
  trophy: `
    <path d="M20 10H13.5Q12 10 12 12C12 21.6 18 28.3 25.5 30M56 10H62.5Q64 10 64 12C64 21.6 58 28.3 50.5 30"/>
    <path d="M23 5.5H53Q56 5.5 56 8.5C56 21 52 33 41.7 37.2V41.8Q41.7 46 46.1 49H29.9Q34.3 46 34.3 41.8V37.2C24 33 20 21 20 8.5Q20 5.5 23 5.5Z"/>
    <rect x="26.5" y="49" width="23" height="5.5" rx="1.5"/>
    <path stroke="${mint}" fill="${mint}" stroke-width="1.45" d="M38 12.1 40.4 16.9 45.8 17.7 41.9 21.5 42.8 26.8 38 24.3 33.2 26.8 34.1 21.5 30.2 17.7 35.6 16.9Z"/>
  `,
  book: `
    <path d="M9 14H3.5V49H30C34.6 49 34.3 52 38 52S41.4 49 46 49H72.5V14H67"/>
    <path d="M38 14V50C30.1 42.4 20.4 40.6 9.4 43V9.5C18.8 6.2 30.1 7.4 38 14C45.9 7.4 57.2 6.2 66.6 9.5V43C55.6 40.6 45.9 42.4 38 50"/>
    <path stroke-width="2.4" d="M16.9 18Q23.4 17 30.5 19.9M16.9 25.5Q23.4 24.5 30.5 27.4M16.9 33Q23.4 32 30.5 34.9"/>
    <path stroke-width="2.4" stroke="${mint}" d="M59.1 18Q52.6 17 45.5 19.9M59.1 25.5Q52.6 24.5 45.5 27.4M59.1 33Q52.6 32 45.5 34.9"/>
  `,
  shield: `
    <path stroke-width="3.2" d="M38 5.8Q27.5 11.9 16.2 13.5V26.2C16.2 39.3 25.7 49 38 54.2C50.3 49 59.8 39.3 59.8 26.2V13.5Q48.5 11.9 38 5.8Z"/>
    <path stroke="${mint}" stroke-width="4.6" d="M29.1 30 35.3 36.3 47.8 22.8"/>
  `,
  graduation: `
    <path d="M6.2 20.6 37 8.6Q38 8.2 39 8.6L69.8 20.6Q71.5 21.4 69.8 22.1L39 33.8Q38 34.2 37 33.8L6.2 22.1Q4.5 21.4 6.2 20.6Z"/>
    <path d="M18 26.8V42Q18 43.8 20 44.7Q38 53 56 44.7Q58 43.8 58 42V26.8M67.5 23.1V35.5"/>
    <circle fill="${mint}" stroke="none" cx="67.5" cy="35.5" r="2.9"/>
    <path stroke="${mint}" stroke-width="2.9" d="M64.8 47.3 65.6 39A1.9 1.9 0 0 1 69.4 39L70.2 47.3Z"/>
  `,
  video: `
    <path d="M11 43V14.5A4.5 4.5 0 0 1 15.5 10H60.5A4.5 4.5 0 0 1 65 14.5V43M6.5 44H69.5V45.5A4.5 4.5 0 0 1 65 50H11A4.5 4.5 0 0 1 6.5 45.5Z"/>
    <path stroke="${mint}" fill="${mint}" stroke-width="2.4" d="M34 20.1 45.8 27 34 33.9Z"/>
  `,
  consult: `
    <g transform="translate(23 7.5) scale(.92)" stroke-width="2.65">${clinician}</g>
    <circle cx="59" cy="26" r="9"/>
    <path d="M43.25 52V49C43.25 40.2 50 35 59 35S74 40.2 74 49V52"/>
  `,
};

export function pictogram(name) {
  if (!Object.hasOwn(drawings, name)) throw new RangeError(`Unknown pictogram: ${name}`);
  return `<svg class="picto" width="76" height="60" viewBox="0 0 76 60" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${drawings[name]}</svg>`;
}
