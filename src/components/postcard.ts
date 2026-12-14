// Render only on demand. The preview and the downloaded print share the same canvas.
class BlissPostcard extends HTMLElement {
  connectedCallback() {
    if (this.dataset.bound) return;
    this.dataset.bound = 'true';
    const dialog = this.querySelector('dialog')!;
    const turn = this.querySelector<HTMLButtonElement>('[data-turn]')!;
    const save = this.querySelector<HTMLButtonElement>('[data-save]')!;
    const canvas = this.querySelector('canvas')!;
    const room = this.querySelector<HTMLElement>('.card-room')!;
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    let preparing = false;
    const portrait = matchMedia('(max-width:640px) and (orientation:portrait)');
    dialog.addEventListener('close', () => {
      if (room.classList.contains('portrait-print') !== portrait.matches) save.disabled = true;
    });
    portrait.addEventListener('change', () => {
      if (!dialog.open) save.disabled = true;
    });
    function flip(back: boolean) {
      room.classList.toggle('turned', back);
      turn.setAttribute('aria-pressed', String(back));
      turn.querySelector('span')!.textContent = back ? 'See picture' : 'Turn over';
      room.querySelector('.front')!.setAttribute('aria-hidden', String(back));
      room.querySelector('.reverse')!.setAttribute('aria-hidden', String(!back));
    }
    this.querySelector('.souvenir')!.addEventListener('click', async () => {
      flip(false);
      dialog.showModal();
      if (!reduced.matches)
        room.animate(
          [
            { opacity: 0, transform: 'translate(10%,16%) rotate(8deg) scale(.78)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 520, easing: 'cubic-bezier(.18,.82,.21,1)' },
        );
      if (!save.disabled || preparing) return;
      preparing = true;
      const status = this.querySelector<HTMLElement>('.developing')!;
      status.textContent = 'Preparing your postcard…';
      try {
        room.classList.toggle('portrait-print', portrait.matches);
        canvas.height = portrait.matches ? 2600 : 1440;
        await this.printFront(canvas);
        status.hidden = true;
        save.disabled = false;
      } catch {
        status.textContent = 'The photograph could not load. Reopen the postcard to retry.';
      } finally {
        preparing = false;
      }
    });
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    this.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
    turn.addEventListener('click', () => flip(!room.classList.contains('turned')));
    save.addEventListener('click', () => {
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = 'Bliss-Tours-' + this.dataset.slug + '.jpg';
          link.href = url;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 30000);
        },
        'image/jpeg',
        0.95,
      );
    });
  }
  private async printFront(canvas: HTMLCanvasElement) {
    const data = this.dataset;
    const art = new Image();
    const seal = new Image();
    art.src = data.file!;
    seal.src = '/brand/stamp.svg';
    await Promise.all([
      art.decode(),
      seal.decode(),
      document.fonts.load('italic 160px "Instrument Serif"'),
      document.fonts.load('500 28px "DM Sans"'),
    ]);
    const c = canvas.getContext('2d')!;
    const paper = '#fff7e3',
      ink = '#193e32';
    const x = 48,
      y = 48,
      w = 2064,
      h = canvas.height - 302;
    c.fillStyle = paper;
    c.fillRect(0, 0, 2160, canvas.height);
    const scale = Math.max(w / art.naturalWidth, h / art.naturalHeight);
    const sw = w / scale,
      sh = h / scale;
    c.drawImage(
      art,
      (art.naturalWidth - sw) / 2,
      (art.naturalHeight - sh) * (data.slug === 'kerala' ? 1 : 0.5),
      sw,
      sh,
      x,
      y,
      w,
      h,
    );
    c.translate(0, h - 1138);
    const wash = c.createLinearGradient(0, 680, 0, 1186);
    wash.addColorStop(0, '#0e221900');
    wash.addColorStop(1, '#0c241fe0');
    c.fillStyle = wash;
    c.fillRect(x, 680, w, 506);
    c.fillStyle = paper;
    c.font = '500 28px "DM Sans"';
    c.letterSpacing = '6px';
    c.fillText('GREETINGS FROM', 122, 906);
    c.font = 'italic 218px "Instrument Serif"';
    c.letterSpacing = '-3px';
    let size = 218;
    while (c.measureText(data.name!).width > 1890 && size > 60)
      c.font = 'italic ' + (size -= 4) + 'px "Instrument Serif"';
    c.fillText(data.name!, 110, 1110, 1900);
    c.fillStyle = ink;
    c.letterSpacing = '4px';
    c.font = '500 29px "DM Sans"';
    c.fillText(
      'BLISS TOURS    /    ' + data.region!.toUpperCase() + ' INDIA    ·    NO. ' + data.serial,
      56,
      1261,
    );
    c.letterSpacing = '0px';
    c.font = '500 21px "DM Sans"';
    c.fillText(
      data.title +
        '   ·   ' +
        data.artist +
        '   ·   Cropped & lettered   ·   ' +
        data.license +
        '   ' +
        data.licenseUrl,
      56,
      1338,
      1790,
    );
    c.fillText(data.source!, 56, 1377, 1790);
    c.save();
    c.translate(1968, 1282);
    c.rotate(0.19);
    c.fillStyle = paper;
    c.beginPath();
    c.arc(0, 0, 135, 0, Math.PI * 2);
    c.fill();
    c.drawImage(seal, -132, -132, 264, 264);
    c.restore();
  }
}
if (!customElements.get('bliss-postcard')) customElements.define('bliss-postcard', BlissPostcard);
