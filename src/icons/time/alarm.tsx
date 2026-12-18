import { icon } from '../../icon.js';

/** Rings: the clock shakes on its feet, its bells a beat behind. */
export default icon((m, cut) => (
  <>
    <g {...m('shake', { r: 8, o: [12, 13] })}>
      {cut(<circle cx="12" cy="13" r="7.5" />, { near: [18.85, 9.95] })}
      <path d="M12 13V9.5" />
      <path d="M12 13l2 1.5" />
    </g>
    <g {...m('shake', { r: 12, o: [12, 13], d: 60 })}>
      <path d="M3.5 7.5a3 3 0 0 1 4 -4" />
      <path d="M20.5 7.5a3 3 0 0 0 -4 -4" />
    </g>
    <path d="M7 19.5L5.5 21" />
    <path d="M17 19.5l1.5 1.5" />
  </>
));
