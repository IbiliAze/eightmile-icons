import { icon } from '../../icon.js';

/** Its three lines nudge right in turn, as a menu about to slide open. */
export default icon((m, cut) => (
  <>
    {cut(<path d="M4 6h16" {...m('hop', { x: 1.5 })} />, { near: [14, 6] })}
    <path d="M4 12h16" {...m('hop', { x: 1.5, d: 60 })} />
    <path d="M4 18h16" {...m('hop', { x: 1.5, d: 120 })} />
  </>
));
