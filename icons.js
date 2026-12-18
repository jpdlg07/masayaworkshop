/* Inline SVGs stay editable and animate without fetching external assets. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const drawings = {
    plus: '<path class="icon-horizontal" d="M12 24h24"/><path class="icon-vertical" d="M24 12v24"/>',
    close: '<path d="m14 14 20 20M34 14 14 34"/>',
    spark: '<g class="icon-rotor"><path d="M24 5v38M5 24h38M10.5 10.5l27 27M37.5 10.5l-27 27"/></g><circle cx="24" cy="24" r="5" class="icon-center"/>',
    screen: '<rect x="6" y="8" width="36" height="26" rx="3"/><path d="M24 34v7M16 41h16"/><path class="icon-scan" d="M12 20h24"/>',
    aperture: '<circle cx="24" cy="24" r="19"/><g class="icon-rotor"><path d="m24 5 11 19-11 19M40.5 14.5h-22l-11 19M40.5 33.5l-11-19h-22"/></g>',
    film: '<g class="icon-film-back"><rect x="6" y="6" width="29" height="29" rx="3"/></g><g class="icon-film-front"><rect x="13" y="13" width="29" height="29" rx="3"/><path d="M20 13v29M35 13v29M13 20h7M13 27.5h7M13 35h7M35 20h7M35 27.5h7M35 35h7"/><path d="m25 22 6 5.5-6 5.5Z"/></g>',
    eye: '<path d="M3 24s8-13 21-13 21 13 21 13-8 13-21 13S3 24 3 24Z"/><g class="icon-pupil"><circle cx="24" cy="24" r="7"/><circle cx="26" cy="22" r="1" class="icon-dot"/></g>',
    intent: '<circle cx="24" cy="24" r="16"/><circle class="icon-target" cx="24" cy="24" r="7"/><path d="M24 3v7M24 38v7M3 24h7M38 24h7"/>',
    network: '<path class="icon-links" d="m11 12 26 24M11 36l26-24M11 12v24M37 12v24"/><circle cx="11" cy="12" r="4"/><circle cx="37" cy="12" r="4"/><circle cx="11" cy="36" r="4"/><circle cx="37" cy="36" r="4"/><circle class="icon-packet" cx="24" cy="24" r="4"/>',
    timeline: '<rect x="5" y="7" width="38" height="34" rx="3"/><path d="M5 16h38M13 16v25"/><path class="icon-track-one" d="M18 23h11M18 34h5"/><path class="icon-track-two" d="M27 34h11M33 23h5"/><path class="icon-playhead" d="M25 12v25"/>'
  };
  function icon(name) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 48 48');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.6');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.classList.add('workshop-icon', `icon-${name}`);
    svg.innerHTML = drawings[name]; // Constant, authored SVG artwork only.
    return svg;
  }
  function replace(selector, name) {
    document.querySelectorAll(selector).forEach(el => {
      el.replaceChildren(icon(name));
      el.classList.add('has-svg');
    });
  }
  replace('.brand-star, .outline-star', 'spark');
  replace('.tiny-cross, .round-symbol, .idea-button > span[aria-hidden]', 'plus');
  replace('.present-icon', 'screen');
  replace('.tool-symbol', 'aperture');
  replace('.mini-film', 'film');
  replace('.human-mark', 'eye');
  replace('.dialog-close', 'close');
  const nodeIcons = ['intent', 'spark', 'network', 'timeline'];
  document.querySelectorAll('.connection .node-icon').forEach((el, i) => el.replaceChildren(icon(nodeIcons[i])));
  document.querySelectorAll('.step-toggle').forEach(el => el.classList.add('svg-toggle'));

  function linkIcons() {
    document.querySelectorAll('.text-link').forEach(link => {
      if (link.querySelector('.workshop-icon')) return;
      const decoration = link.querySelector('span[aria-hidden]');
      if (decoration) decoration.replaceChildren(icon('plus'));
      else {
        // The setup tabs create their resource link dynamically.
        const last = link.lastChild;
        if (last?.nodeType === Node.TEXT_NODE) last.textContent = last.textContent.replace(/\s*\+$/, '');
        link.append(icon('plus'));
      }
    });
  }
  linkIcons();
  const setupPanel = document.getElementById('setup-panel');
  if (setupPanel) new MutationObserver(linkIcons).observe(setupPanel, { childList: true });
})();
