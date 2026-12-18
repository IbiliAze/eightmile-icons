import { icon } from '../../icon.js';

/** Lifts off up and to the right, its exhaust drawn out behind it. */
export default icon((m, cut) => (
  <>
    <g {...m('shift', { x: 1.5, y: -1.5 })}>
      {cut(<path d="M7.5 12.5L13 7c2.5 -2.5 5.5 -3 7 -3c0 1.5 -.5 4.5 -3 7l-5.5 5.5z" />, {
        near: [18, 9.9],
      })}
      <circle cx="15" cy="9" r="1.5" />
      <path d="M10.5 9.5H7l-2.5 2.5" />
      <path d="M14.5 13.5V17L12 19.5" />
    </g>
    <path d="M8.5 15.5L4.5 19.5" {...m('draw', { d: 60 })} />
  </>
));
