import { icon } from '../../icon.js';

/** A store under a pitched roof: the top crate hops onto the stack. */
export default icon((m, cut) => (
  <>
    {cut(<path d="M3.5 20.5V9l8.5 -5l8.5 5v11.5" />, { near: [16.25, 6.5] })}
    <rect x="7.5" y="15.5" width="4" height="5" rx=".5" />
    <rect x="12.5" y="15.5" width="4" height="5" rx=".5" />
    <rect x="10" y="10.5" width="4" height="5" rx=".5" {...m('hop', { y: -1.3 })} />
  </>
));
