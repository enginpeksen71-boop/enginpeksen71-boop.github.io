/* Mera Defteri Ankara – ortak çizimler (balık figürleri ve baraj manzaraları) */
(function () {
  let uid = 0;
  // Balıklar sağa bakar, merkez (0,0), boy ~120 birim
  function perch(id) {
    const c = 'pc' + id;
    return `<defs><clipPath id="${c}"><path d="M-48 0C-40-20-5-24 22-16C38-11 48-4 52 0C48 5 38 11 22 15C-5 22-40 18-48 0Z"/></clipPath>
      <linearGradient id="${c}g" x1="0" y1="-20" x2="0" y2="20" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6f7f2c"/><stop offset=".55" stop-color="#b7b544"/><stop offset="1" stop-color="#efe3a8"/></linearGradient></defs>
      <path d="M-22-19L-19-33L-15-21L-11-34L-7-22L-3-32L1-21L5-28L9-18Z" fill="#4c5824"/>
      <path d="M12-17C16-27 27-25 31-14Z" fill="#5d6a2b"/>
      <path d="M-46 0L-63-15C-58-5-58 5-63 15Z" fill="#e26a2c"/>
      <path d="M-4 15L2 27L9 14Z" fill="#e26a2c"/><path d="M18 13L22 23L29 11Z" fill="#e26a2c"/>
      <path d="M-48 0C-40-20-5-24 22-16C38-11 48-4 52 0C48 5 38 11 22 15C-5 22-40 18-48 0Z" fill="url(#${c}g)"/>
      <g clip-path="url(#${c})" fill="#2e3a14" opacity=".62"><path d="M-38-20h6l-4 26h-5z"/><path d="M-22-24h7l-4 30h-6z"/><path d="M-6-25h7l-3 28h-6z"/><path d="M10-22h6l-3 22h-5z"/><path d="M25-17h5l-2 14h-4z"/></g>
      <path d="M30-11C26-3 26 5 30 12" fill="none" stroke="#3b4419" stroke-width="1.4"/>
      <path d="M33 4L41 9L36 2Z" fill="#e26a2c" opacity=".9"/>
      <circle cx="40" cy="-4" r="3.6" fill="#f2cf4a" stroke="#2b3010" stroke-width="1"/><circle cx="40.8" cy="-4" r="1.7" fill="#111"/>`;
  }
  function pike(id) {
    const c = 'pk' + id;
    const spots = [[-38,-2],[-30,3],[-22,-4],[-14,2],[-6,-5],[2,3],[10,-4],[18,2],[26,-3],[-26,-1],[-10,-1],[6,0],[34,1]]
      .map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${2.6 - (i % 3) * .4}" ry="1.4" fill="#e4e6b4" opacity=".85"/>`).join('');
    return `<defs><linearGradient id="${c}g" x1="0" y1="-11" x2="0" y2="11" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3f5126"/><stop offset=".55" stop-color="#7d8f3e"/><stop offset="1" stop-color="#e6e2b8"/></linearGradient></defs>
      <path d="M-42-8C-38-19-28-19-25-10Z" fill="#6f5a26"/>
      <path d="M-42 8C-38 18-29 18-26 9Z" fill="#6f5a26"/>
      <path d="M-56 0L-70-13C-64-4-64 4-70 13Z" fill="#7b6128"/>
      <path d="M-57 0C-52-9-20-12 15-10C35-9 52-6 64-3L72-1.5C72 .8 70 2 64 3C50 6 35 9 15 10C-20 12-52 9-57 0Z" fill="url(#${c}g)"/>
      ${spots}
      <path d="M24 7L17 16L31 9Z" fill="#7b6128"/>
      <path d="M44-6C41-1 41 3 44 7" fill="none" stroke="#2f3a18" stroke-width="1.2"/>
      <path d="M58 1.2L72 .2" stroke="#2f3a18" stroke-width="1"/>
      <circle cx="52" cy="-3.6" r="2.7" fill="#f0d24e" stroke="#252a10" stroke-width=".8"/><circle cx="52.6" cy="-3.6" r="1.3" fill="#111"/>`;
  }
  function fish(kind, attrs) {
    const id = ++uid;
    const vb = kind === 'turna' ? '-74 -22 150 44' : '-66 -36 122 66';
    return `<svg viewBox="${vb}" ${attrs || ''} aria-hidden="true">${kind === 'turna' ? pike(id) : perch(id)}</svg>`;
  }
  function fishG(kind, x, y, s, flip) {
    const id = ++uid;
    return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${kind === 'turna' ? pike(id) : perch(id)}</g>`;
  }
  const PAL = {
    forest: { far: '#8fb3a5', near: '#4d7b68', tree: '#2c5646', shore: '#b9a77a' },
    steppe: { far: '#d7c9a0', near: '#b89c62', tree: '#6d7d44', shore: '#cdb98a' },
    cliff:  { far: '#e0c98e', near: '#c99a45', tree: '#5f7041', shore: '#d8c08a' }
  };
  function trees(path, pts, col) {
    return pts.map(([x, y, h]) => `<path d="M${x} ${y - h}L${x - h * .42} ${y}L${x + h * .42} ${y}Z" fill="${col}"/><path d="M${x} ${y - h * 1.35}L${x - h * .3} ${y - h * .45}L${x + h * .3} ${y - h * .45}Z" fill="${col}"/>`).join('');
  }
  function scene(o) {
    const id = ++uid, p = PAL[o.land || 'forest'];
    const W = 320, H = 150, wl = o.river ? 104 : 96;
    let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${o.label || ''}"><defs>
      <linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.dusk ? '#f6c79a' : '#cfe4e2'}"/><stop offset="1" stop-color="${o.dusk ? '#fbe9cf' : '#f3f6ef'}"/></linearGradient>
      <linearGradient id="wt${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a9690"/><stop offset=".35" stop-color="#2a6f6b"/><stop offset="1" stop-color="#123f3d"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#sk${id})"/>
      <circle cx="${o.sunX || 250}" cy="32" r="13" fill="${o.dusk ? '#ff9b54' : '#fff6d8'}" opacity=".9"/>`;
    // uzak ve yakın tepeler
    if (o.land === 'cliff') {
      s += `<path d="M0 70L30 52L52 60L80 40L110 58L140 46L176 62L210 44L246 58L280 42L320 56V${wl}H0Z" fill="${p.far}"/>
            <path d="M0 ${wl}V64L18 60L22 74L46 70L50 84L74 80V${wl}Z" fill="${p.near}"/>
            <path d="M0 74H40M4 84H60M8 92H70" stroke="#b07f2f" stroke-width="2" opacity=".5"/>
            <path d="M320 ${wl}V60L298 62L294 74L268 72L262 86L238 84V${wl}Z" fill="${p.near}"/>
            <path d="M320 72H284M316 82H262M312 90H246" stroke="#b07f2f" stroke-width="2" opacity=".5"/>`;
    } else {
      s += `<path d="M0 72C40 50 70 58 100 60S170 40 210 52S280 50 320 58V${wl}H0Z" fill="${p.far}"/>
            <path d="M0 ${wl}V70C30 64 55 70 80 82C95 89 110 92 128 ${wl}Z" fill="${p.near}"/>
            <path d="M320 ${wl}V66C290 62 262 70 238 80C222 87 205 92 190 ${wl}Z" fill="${p.near}"/>`;
    }
    if (o.trees) {
      s += trees('', [[12, 72, 13], [26, 76, 11], [40, 78, 14], [56, 84, 10], [70, 86, 12], [16, 88, 10], [44, 92, 9],
        [306, 70, 13], [290, 74, 12], [274, 76, 14], [258, 82, 11], [244, 86, 10], [300, 88, 10], [270, 92, 9]], p.tree);
      if (o.trees === 2) s += trees('', [[86, 64, 9], [100, 62, 8], [214, 56, 9], [228, 58, 8], [196, 60, 7], [120, 60, 7]], p.tree);
    }
    // su
    s += `<rect x="0" y="${wl}" width="${W}" height="${H - wl}" fill="url(#wt${id})"/>
      <path d="M0 ${wl}H${W}" stroke="${p.shore}" stroke-width="2.5"/>
      <g stroke="#bfe3dc" stroke-width="1.2" opacity=".45" stroke-linecap="round"><path d="M40 ${wl + 8}h26M120 ${wl + 6}h34M210 ${wl + 10}h22M80 ${wl + 16}h18M250 ${wl + 18}h30"/></g>`;
    if (o.dam) {
      const x = o.damX || 150;
      s += `<path d="M${x - 34} ${wl}L${x - 26} ${wl - 22}H${x + 26}L${x + 34} ${wl}Z" fill="#cfc9bb"/>
            <path d="M${x - 26} ${wl - 22}H${x + 26}V${wl - 19}H${x - 26}Z" fill="#9d978a"/>
            <path d="M${x - 14} ${wl - 19}V${wl}M${x} ${wl - 19}V${wl}M${x + 14} ${wl - 19}V${wl}" stroke="#aea89b" stroke-width="1"/>
            <path d="M${x - 34} ${wl}L${x - 26} ${wl - 22}" stroke="#8b8577" stroke-width="1.5"/>`;
    }
    if (o.bridge) {
      const y = wl - 10;
      s += `<path d="M60 ${y}H260V${y + 6}H60Z" fill="#b39673"/>` +
        [0, 1, 2, 3, 4].map(i => { const x = 70 + i * 40; return `<path d="M${x} ${y + 6}h40v${16 - (i === 2 ? 0 : 0)}h-4a16 14 0 0 0-32 0h-4Z" fill="#a8885f"/>`; }).join('') +
        `<path d="M60 ${y}H260" stroke="#8d7049" stroke-width="1.5"/>`;
    }
    if (o.reeds) {
      const reed = (x, n) => Array.from({ length: n }, (_, i) => { const xx = x + i * 3.2, h = 16 + (i * 7 % 11); return `<path d="M${xx} ${wl + 2}q${i % 2 ? 2 : -2} ${-h / 2} ${i % 2 ? 1 : -1} ${-h}" stroke="#7f8e34" stroke-width="1.6" fill="none"/><ellipse cx="${xx + (i % 2 ? 1 : -1)}" cy="${wl + 2 - h}" rx="1.4" ry="3.6" fill="#8a6a35"/>`; }).join('');
      s += reed(4, 9) + reed(46, 5) + reed(256, 6) + reed(290, 9);
    }
    // balıklar
    const f = o.fish || [];
    f.forEach((k, i) => {
      const big = o.trophy && k === 'turna';
      const x = f.length === 1 ? 160 : (i === 0 ? 108 : 214), y = wl + (k === 'turna' ? 28 : 30) + (i % 2) * 4;
      s += fishG(k, x, y, big ? .66 : (k === 'turna' ? .5 : .48), i === 1);
    });
    if (o.trophy) s += `<g transform="translate(${f.length === 1 ? 210 : 258} ${wl + 10})"><rect x="-22" y="-8" width="44" height="14" rx="7" fill="#ff5a1f"/><text x="0" y="2.6" text-anchor="middle" font-size="8" font-weight="700" fill="#fff" font-family="Barlow,sans-serif">TROFE</text></g>`;
    return s + '</svg>';
  }
  window.ART = { fish, scene };
})();
