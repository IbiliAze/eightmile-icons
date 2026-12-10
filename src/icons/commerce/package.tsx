import { icon } from '../../icon.js';

/** A parcel: it hops, as if set down. */
export default icon((m, cut) => (
  <>
    <g {...m('hop', { y: -1.3 })}>
      {cut(<path d="M12 3l8 4.5v9L12 21l-8 -4.5v-9z" />, { near: [20, 12] })}
      <path d="M4 7.5l8 4.5l8 -4.5" />
      <path d="M12 12v9" />
      <path d="M16 5.25l-8 4.5" />
    </g>
  </>
));
