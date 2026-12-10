import { icon } from '../../icon.js';

/** The arrow nudges in through the door. */
export default icon((m, cut) => (
  <>
    {cut(
      <path d="M10 8V6a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-2" />,
      { near: [15, 4] },
    )}
    <path d="M3 12h12M12 9l3 3l-3 3" {...m('shift', { x: 1.6 })} />
  </>
));
