import { icon } from '../../icon.js';

/** Announces: the horn buzzes and its sound goes out a beat behind. */
export default icon((m, cut) => (
  <>
    <g {...m('shake', { r: 6, o: [7, 11] })}>
      {cut(
        <path d="M12 8l4.5 -3.8a.9 .9 0 0 1 1.5 .7v12.2a.9 .9 0 0 1 -1.5 .7L12 14H4a1 1 0 0 1 -1 -1V9a1 1 0 0 1 1 -1z" />,
        { near: [8, 8] },
      )}
      <path d="M7 14v5a1 1 0 0 0 1 1h1a1 1 0 0 0 1 -1v-5" />
    </g>
    <path d="M20.5 9a3 3 0 0 1 0 4" {...m('draw', { d: 80 })} />
  </>
));
