import { icon } from '../../icon.js';

/** A card tied with a bow; the bow springs about its knot. */
export default icon((m, cut) => (
  <>
    {cut(<rect x="3" y="5" width="18" height="14" rx="2.5" />, { near: [17, 5] })}
    <g {...m('pop', { r: -8, s: 1.12, o: [12, 13] })}>
      <path d="M12 13c-.6 -2.6 -1.9 -4.5 -3.25 -4.5a2.25 2.25 0 0 0 0 4.5h6.5a2.25 2.25 0 0 0 0 -4.5c-1.35 0 -2.65 1.9 -3.25 4.5" />
      <path d="M9 16.5l3 -3.5l3 3.5" />
    </g>
  </>
));
