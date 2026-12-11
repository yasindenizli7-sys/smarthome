import glassCss from './glass.css' with { type: 'text' };
import onyxCss from './onyx.css' with { type: 'text' };

/*
 * The shared material, appended after every card's own CSS: Liquid Glass plus the "Onyx" finish.
 * Onyx rules are written once with the stand-in `.ONYX` and apply wherever the card's host carries
 * data-finish="onyx" (the home card sets it on itself and on every card it shows).
 */
export const ONYX_HOST = ':host([data-finish="onyx"])';
export const glass = glassCss + onyxCss.replaceAll('.ONYX', ONYX_HOST);
