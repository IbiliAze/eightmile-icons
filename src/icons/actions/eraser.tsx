import { icon } from '../../icon.js';

/** Rubs out: the eraser scrubs back and forth along its line. */
export default icon((m, cut) => (
  <>
    <g {...m('shake', { x: 0.8, r: 6, o: [12, 20] })}>
      {cut(
        <path d="M8.5 20l-4.2 -4.3a1 1 0 0 1 0 -1.4l10 -10a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4L12 20z" />,
        { near: [18.2, 6.8] },
      )}
      <path d="M17.8 13.3L11.5 7" />
    </g>
    <path d="M12 20h8" />
  </>
));
