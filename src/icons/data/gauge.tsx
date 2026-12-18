import { icon } from '../../icon.js';

/** The needle sweeps across the dial and settles. */
export default icon((m, cut) => (
  <>
    {cut(<path d="M6 19a8.5 8.5 0 1 1 12 0" />, { near: [17.46, 6.49] })}
    <path d="M12 13l3.5 -3.5" {...m('swing', { r: 30, o: [12, 13] })} />
    <circle cx="12" cy="13" r="1.2" />
  </>
));
