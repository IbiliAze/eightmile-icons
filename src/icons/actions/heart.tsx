import { icon } from '../../icon.js';

/** Beats: the heart swells about its centre and settles. */
export default icon((m, cut) => (
  <>
    <g {...m('pop', { y: 0, s: 1.15, o: [12, 12.5] })}>
      {cut(<path d="M12 20l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572z" />, {
        near: [19.4, 5.4],
      })}
    </g>
  </>
));
