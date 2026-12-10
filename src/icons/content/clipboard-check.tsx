import { icon } from '../../icon.js';

/** A job sheet signed off: the tick redraws itself. */
export default icon((m, cut) => (
  <>
    {cut(
      <path d="M9 4H7a2 2 0 0 0 -2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2V6a2 2 0 0 0 -2 -2h-2" />,
      { near: [19, 7.5] },
    )}
    <rect x="9" y="2.5" width="6" height="3.5" rx="1" />
    <path d="M9 14l2 2l4 -4.5" {...m('draw', { d: 60 })} />
  </>
));
