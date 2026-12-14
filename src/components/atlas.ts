interface AtlasEntry {
  slug: string;
  name: string;
  type: string;
  region: string;
  teaser: string;
  image: string;
  imageAlt: string;
  places: string[];
  interests: string[];
  season: string;
}

class BlissAtlas extends HTMLElement {
  connectedCallback() {
    if (this.dataset.ready) return;
    this.dataset.ready = 'true';

    const one = <T extends Element>(selector: string) => this.querySelector<T>(selector)!;
    const all = <T extends Element>(selector: string) => [...this.querySelectorAll<T>(selector)];
    const entries: AtlasEntry[] = JSON.parse(one('[data-atlas-data]').textContent || '[]');
    const bySlug = new Map(entries.map((entry) => [entry.slug, entry]));
    const featured = bySlug.get(this.dataset.featured!)!;
    const search = one<HTMLInputElement>('.at-search input');
    const finder = one<HTMLElement>('.at-finder');
    const results = one<HTMLElement>('.at-results');
    const raised = one<SVGPathElement>('[data-raised-outline]');
    const card = one<HTMLElement>('.at-card');
    const hint = one('[data-map-hint]');
    const announcement = one('[data-announcement]');
    const shapes = all<SVGPathElement>('[data-shape]');
    const buttons = all<HTMLButtonElement>('[data-pick]');
    const islands = all<HTMLButtonElement>('[data-island]');
    const labels = all<SVGTextElement>('[data-map-label]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let selected = '';
    const ordered = [...bySlug.keys()];
    const raisedLayer = one<SVGGElement>('.at-raised');
    let anim: Animation | undefined;

    function updateHint(slug?: string) {
      hint.textContent = bySlug.get(slug ?? '')?.name ?? '';
    }

    function show(entry: AtlasEntry, committed: boolean, animate: boolean) {
      selected = committed ? entry.slug : '';
      const outline = shapes.find((path) => path.dataset.shape === selected);
      raised.setAttribute('d', outline?.getAttribute('d') ?? '');
      for (const element of [...shapes, ...buttons, ...islands]) {
        const slug = element.dataset.shape ?? element.dataset.pick ?? element.dataset.island;
        element.setAttribute('aria-pressed', String(slug === selected));
      }
      for (const label of labels)
        label.classList.toggle('at-light-label', label.dataset.mapLabel === selected);
      const photo = one<HTMLImageElement>('[data-photo]');
      const thumbnail = `/images/thumbs/${entry.slug}.webp`;
      photo.srcset = `${thumbnail} 620w, ${entry.image} 1280w`;
      photo.src = thumbnail;
      photo.alt = entry.imageAlt;
      one('[data-card-label]').textContent = committed
        ? `${entry.region} · ${entry.type}`
        : 'Featured destination';
      one('[data-card-name]').textContent = entry.name;
      one('[data-card-teaser]').textContent = entry.teaser;
      one('[data-card-places]').textContent = entry.places.slice(0, 5).join(' · ');
      one('[data-card-season]').textContent = entry.season;
      one('[data-card-interests]').textContent = entry.interests.join(' · ');
      const link = one<HTMLAnchorElement>('[data-card-link]');
      link.href = `/destinations/${entry.slug}/`;
      link.querySelector('span')!.textContent = `Explore ${entry.name}`;
      updateHint();
      if (animate && !reducedMotion.matches) {
        for (const layer of [raisedLayer, one<SVGTextElement>('.at-light-label')]) {
          if (!layer) continue;
          layer.getAnimations().forEach((motion) => motion.cancel());
          layer.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }], {
            duration: 290,
            easing: 'cubic-bezier(.22,1,.36,1)',
          });
        }
        anim?.cancel();
        anim = card.animate([{ opacity: 0.55 }, { opacity: 1 }], {
          duration: 220,
          easing: 'ease-out',
        });
      }
    }

    function writeUrl(slug: string) {
      const url = new URL(location.href);
      if ((url.searchParams.get('state') || '') === slug) return;
      if (slug) url.searchParams.set('state', slug);
      else url.searchParams.delete('state');
      history.pushState(null, '', url);
    }

    function select(slug?: string) {
      if (!slug || !bySlug.has(slug)) return;
      dismiss();
      const entry = bySlug.get(slug)!;
      show(entry, true, true);
      writeUrl(slug);
      announcement.textContent = `${entry.name} selected. Destination guide updated.`;
      if (window.matchMedia('(max-width: 740px)').matches) {
        card.scrollIntoView({
          block: 'start',
          behavior: reducedMotion.matches ? 'instant' : 'smooth',
        });
      }
    }

    function dismiss() {
      results.hidden = true;
      search.value = '';
    }
    function filter() {
      const query = search.value.trim().toLowerCase().replaceAll('&', 'and');
      results.hidden = !query;
      if (!query) return;
      let count = 0;
      for (const button of buttons) {
        const e = bySlug.get(button.dataset.pick!)!;
        const match =
          e.region.toLowerCase() === query ||
          [e.name, ...e.places].some((value) =>
            value.toLowerCase().replaceAll('&', 'and').includes(query),
          );
        button.hidden = !match;
        if (match) count++;
      }
      one('[data-results]').textContent = count + ' destination' + (count === 1 ? '' : 's');
      one<HTMLElement>('.at-empty').hidden = count > 0;
    }

    function restore() {
      dismiss();
      const linked = bySlug.get(new URL(location.href).searchParams.get('state') ?? '');
      show(linked ?? featured, Boolean(linked), false);
    }

    for (const button of buttons)
      button.addEventListener('click', () => {
        search.focus({ preventScroll: true });
        select(button.dataset.pick);
      });
    for (const button of islands)
      button.addEventListener('click', () => select(button.dataset.island));
    for (const shape of shapes) {
      const slug = shape.dataset.shape!;
      shape.addEventListener('pointerenter', () => {
        updateHint(slug);
      });
      shape.addEventListener('pointerleave', () => updateHint());
      shape.addEventListener('focus', () => {
        updateHint(slug);
        for (const other of shapes) other.setAttribute('tabindex', other === shape ? '0' : '-1');
      });
      shape.addEventListener('blur', () => updateHint());
      shape.addEventListener('click', () => select(slug));
      shape.addEventListener('keydown', (event: KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          select(slug);
          return;
        }
        const forward = ['ArrowRight', 'ArrowDown'].includes(event.key);
        if (!forward && !['ArrowLeft', 'ArrowUp'].includes(event.key)) return;
        event.preventDefault();

        const next =
          ordered[(ordered.indexOf(slug) + (forward ? 1 : -1) + ordered.length) % ordered.length];
        shapes.find((p) => p.dataset.shape === next)?.focus({ preventScroll: true });
      });
    }
    search.addEventListener('input', filter);
    finder.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        dismiss();
        search.focus();
        return;
      }
      if (results.hidden) return;
      const choices = buttons.filter((button) => !button.hidden);
      if (!choices.length) return;
      if (event.key === 'Enter' && event.target === search) {
        event.preventDefault();
        select(choices[0].dataset.pick);
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const index = choices.indexOf(event.target as HTMLButtonElement);
        const step = event.key === 'ArrowDown' ? 1 : -1;
        const target = choices[index + step] ?? search;
        target.focus();
      }
    });
    finder.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !finder.contains(event.relatedTarget as Node)) dismiss();
    });
    document.addEventListener('pointerdown', (event) => {
      if (!results.hidden && !finder.contains(event.target as Node)) dismiss();
    });
    one('[data-clear]').addEventListener('click', () => {
      dismiss();
      search.focus();
    });
    this.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !finder.contains(event.target as Node)) {
        writeUrl('');
        restore();
      }
    });
    window.addEventListener('popstate', restore);
    restore();
  }
}

if (!customElements.get('bliss-atlas')) customElements.define('bliss-atlas', BlissAtlas);
