import { icon } from '../../icon.js';

/** Picked up: the folder lifts and tips back about its lower left corner, then settles. */
export default icon((m, cut) => (
  <g {...m('hop', { y: -1.2, r: -6, o: [3, 19] })}>
    {cut(
      <path d="M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2z" />,
      { near: [17, 7] },
    )}
  </g>
));
