import { icon } from '../../icon.js';

/** A ledger: its entries are written in again, one after the other. */
export default icon((m, cut) => (
  <>
    {cut(
      <path d="M6 3.5h11a2 2 0 0 1 2 2v13a2 2 0 0 1 -2 2H6a1 1 0 0 1 -1 -1v-15a1 1 0 0 1 1 -1z" />,
      {
        near: [15, 3.5],
      },
    )}
    <path d="M9 3.5v17" />
    <path d="M12.5 8h3" {...m('draw')} />
    <path d="M12.5 11.5h3" {...m('draw', { d: 70 })} />
    <path d="M12.5 15h2" {...m('draw', { d: 140 })} />
  </>
));
