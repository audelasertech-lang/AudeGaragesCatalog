/**
 * Carte et « Près de moi » sur /garages/. Rien n'est chargé ni demandé avant un clic :
 * Leaflet et les tuiles OpenStreetMap à l'ouverture de la carte, la position au clic sur « Près de moi ».
 * La position reste dans le navigateur.
 */
import type * as Leaflet from 'leaflet';

const tools = document.querySelector<HTMLElement>('[data-map-tools]');

if (tools) {
  const list = document.getElementById('results')!;
  const cards = Array.from(list.querySelectorAll<HTMLElement>('[data-garage]'));
  const box = document.getElementById('map-box')!;
  const mapBtn = tools.querySelector<HTMLButtonElement>('[data-map-toggle]')!;
  const nearBtn = tools.querySelector<HTMLButtonElement>('[data-near]')!;
  const status = tools.querySelector<HTMLElement>('[data-near-status]')!;
  const m = JSON.parse(tools.dataset.msgs!) as Record<string, string>;
  const nf = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 });

  let L: typeof Leaflet;
  let map: Leaflet.Map | undefined;
  let layer: Leaflet.LayerGroup;
  let me: [number, number] | undefined;

  const point = (el: HTMLElement): [number, number] | undefined =>
    el.dataset.lat ? [Number(el.dataset.lat), Number(el.dataset.lon)] : undefined;

  function draw() {
    if (!map || box.hidden) return;
    layer.clearLayers();
    const shown: [number, number][] = [];
    for (const el of cards) {
      const p = point(el);
      if (el.hidden || !p) continue;
      shown.push(p);
      const link = el.querySelector<HTMLAnchorElement>('h3 a')!;
      // Construit en DOM (textContent) : aucune injection possible depuis les données.
      const pop = document.createElement('div');
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.textContent;
      a.style.fontWeight = '700';
      const sub = document.createElement('div');
      sub.textContent = el.querySelector('article p')?.textContent ?? '';
      pop.append(a, sub);
      const color = el.dataset.verified !== undefined ? '#c57419' : '#0474ba';
      L.circleMarker(p, { radius: 7, weight: 2, color: '#fff', fillColor: color, fillOpacity: 0.95 }).bindPopup(pop).addTo(layer);
    }
    if (me) {
      L.circleMarker(me, { radius: 9, weight: 4, color: '#0474ba', fillColor: '#fff', fillOpacity: 1 }).bindTooltip(m.you).addTo(layer);
      // Autour de la personne : les dix garages les plus proches (les cartes sont déjà triées).
      const near = cards.filter((el) => !el.hidden && point(el)).sort((a, b) => Number(a.dataset.km) - Number(b.dataset.km)).slice(0, 10).map((el) => point(el)!);
      map.fitBounds([me, ...near], { padding: [30, 30], maxZoom: 14 });
    } else if (shown.length) map.fitBounds(shown, { padding: [30, 30], maxZoom: 14 });
  }

  async function open() {
    box.hidden = false;
    mapBtn.setAttribute('aria-expanded', 'true');
    mapBtn.textContent = m.hide;
    if (!map) {
      L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      if (map) return;
      map = L.map(box.querySelector<HTMLElement>('[data-map]')!, { preferCanvas: true, scrollWheelZoom: false }).setView([43.1, 2.4], 9);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      layer = L.layerGroup().addTo(map);
    }
    map.invalidateSize();
    draw();
  }

  function close() {
    box.hidden = true;
    mapBtn.setAttribute('aria-expanded', 'false');
    mapBtn.textContent = m.show;
  }

  // Distance à vol d'oiseau (haversine), en km.
  function km([a, b]: [number, number], [c, d]: [number, number]) {
    const r = Math.PI / 180;
    const h = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(h));
  }

  function sortByDistance(from: [number, number]) {
    for (const el of cards) {
      const p = point(el);
      const dist = p ? km(from, p) : Infinity;
      el.dataset.km = String(dist);
      const label = el.querySelector<HTMLElement>('[data-distance]')!;
      label.hidden = !p;
      if (p) label.textContent = m.km.replace('{n}', nf.format(dist));
    }
    list.append(...[...cards].sort((a, b) => Number(a.dataset.km) - Number(b.dataset.km)));
  }

  mapBtn.addEventListener('click', () => (box.hidden ? void open() : close()));
  nearBtn.addEventListener('click', () => {
    if (!navigator.geolocation) { status.textContent = m.failed; return; }
    status.textContent = m.locating;
    nearBtn.disabled = true;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        me = [pos.coords.latitude, pos.coords.longitude];
        sortByDistance(me);
        status.textContent = m.sorted;
        nearBtn.disabled = false;
        void open();
      },
      (err) => {
        status.textContent = err.code === err.PERMISSION_DENIED ? m.denied : m.failed;
        nearBtn.disabled = false;
      },
      { timeout: 15000, maximumAge: 300000 },
    );
  });
  document.addEventListener('garages:filtered', draw);
  // Depuis la carte « Carte » de l'accueil : ouvrir directement.
  if (new URLSearchParams(location.search).get('map') === '1') void open().then(() => tools.scrollIntoView());
}
