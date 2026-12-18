import { icon } from '../../icon.js';

/** An event passes from node to node: each pops in turn. */
export default icon((m, cut) => (
  <>
    <g {...m('pop', { o: [12, 6] })}>
      {cut(<circle cx="12" cy="6" r="2.5" />, { near: [14.2, 4.6], gap: 2 })}
    </g>
    <circle cx="18" cy="17.5" r="2.5" {...m('pop', { o: [18, 17.5], d: 80 })} />
    <circle cx="6" cy="17.5" r="2.5" {...m('pop', { o: [6, 17.5], d: 160 })} />
    <path d="M13.2 8.2c2.4 1.8 3.9 4.2 4.4 6.8" />
    <path d="M15.5 17.5h-7" />
    <path d="M10.8 8.2c-2.4 1.8 -3.9 4.2 -4.4 6.8" />
  </>
));
