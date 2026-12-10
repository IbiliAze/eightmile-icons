import { icon } from '../../icon.js';

/** A signature on its line: it is written out again. */
export default icon((m, cut) => (
  <>
    <path
      d="M3 16c3.3 -3.3 5 -6 5 -8c0 -3 -1 -3 -2 -3s-2 1.1 -2 3c0 2 1.7 4.9 2.5 6c1.5 2 2.5 2.5 3.5 1l2 -3c.3 2.7 1.3 4 3 4c.5 0 2.6 -2 3 -2c.5 0 1.5 .7 3 2"
      {...m('draw')}
    />
    {cut(<path d="M4 20.5h16" />, { near: [12, 20.5] })}
  </>
));
