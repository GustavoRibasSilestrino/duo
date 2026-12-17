/**
 * A arara: camisetas penduradas de lado num cano em perspectiva.
 * Passar o mouse ou o dedo escolhe a peça mais próxima, que gira de frente.
 */
import { sendWhatsApp } from './site';

type Shirt = { id: string; name: string; note: string; colors: { name: string; hex: string }[] };

const stage = document.querySelector<HTMLElement>('[data-stage]');
const scene = document.querySelector<HTMLElement>('[data-scene]');
const data: Shirt[] = JSON.parse(document.getElementById('arara-data')?.textContent || '[]');

if (stage && scene && data.length) {
  const pieces = [...scene.querySelectorAll<HTMLButtonElement>('[data-piece]')];
  const n = pieces.length;
  const reduce = document.documentElement.classList.contains('rm');

  const SCENE_RY = 48; // giro do cano no espaço
  const IDLE_RY = -110; // de lado, olhando para a frente da arara
  const FRONT_RY = -SCENE_RY; // de frente para quem olha

  let active = 0;
  let W = 300;
  let gap = 130;
  let centers: number[] = [];

  const $ = (s: string) => document.querySelector<HTMLElement>(s);
  const pIndex = $('[data-p-index]');
  const pName = $('[data-p-name]');
  const pNote = $('[data-p-note]');
  const pColors = $('[data-p-colors]');
  const pad = (v: number) => String(v).padStart(2, '0');

  function size() {
    const sw = stage!.clientWidth;
    const sh = stage!.clientHeight;
    // a peça cabe na altura do palco e não toma a largura toda
    W = Math.round(Math.min(sw * (sw < 640 ? 0.6 : 0.42), sh * 0.72, 440));
    gap = Math.round(W * 0.42);
    stage!.style.setProperty('--w', `${W}px`);
    scene!.style.setProperty('--rail-len', `${gap * (n - 1) + W * 4}px`);
    scene!.style.setProperty('--scene-ry', `${SCENE_RY}deg`);
  }

  /** Posição de cada peça ao longo do cano, com espaço aberto para a escolhida. */
  function layout(sel: number | null) {
    pieces.forEach((p, i) => {
      let x = i * gap;
      let ry = IDLE_RY;
      let tz = 0;
      if (sel !== null) {
        if (i === sel) {
          ry = FRONT_RY;
          tz = W * 0.6;
        } else if (i > sel) {
          x += W * 0.62;
        } else {
          x -= W * 0.18;
        }
      }
      p.style.setProperty('--x', String(Math.round(x)));
      p.style.setProperty('--ry', `${ry}deg`);
      p.style.setProperty('--tz', `${Math.round(tz)}px`);
    });
  }

  /** Mede onde cada peça aparece na tela quando estão todas de lado. */
  function measure() {
    pieces.forEach((p) => (p.style.transition = 'none'));
    layout(null);
    const left = stage!.getBoundingClientRect().left;
    centers = pieces.map((p) => {
      const r = p.querySelector('img')!.getBoundingClientRect();
      return r.left + r.width / 2 - left;
    });
    layout(active);
    void scene!.offsetWidth;
    pieces.forEach((p) => (p.style.transition = ''));
    spot();
  }

  function nearest(clientX: number): number {
    const x = clientX - stage!.getBoundingClientRect().left;
    let best = 0;
    let d = Infinity;
    centers.forEach((c, i) => {
      const dd = Math.abs(c - x);
      if (dd < d) {
        d = dd;
        best = i;
      }
    });
    return best;
  }

  function render() {
    const s = data[active];
    if (pIndex) pIndex.textContent = pad(active + 1);
    if (pName) {
      pName.textContent = s.name;
      if (!reduce) {
        pName.classList.remove('is-swap');
        void pName.offsetWidth;
        pName.classList.add('is-swap');
      }
    }
    if (pNote) pNote.textContent = s.note;
    if (pColors) {
      pColors.replaceChildren(
        ...s.colors.map((c) => {
          const li = document.createElement('li');
          const sw = document.createElement('span');
          sw.className = 'swatch';
          sw.style.setProperty('--c', c.hex);
          li.append(sw, c.name);
          return li;
        }),
      );
    }
    const st = $('[data-buy-note]');
    if (st) st.textContent = '';
  }

  /** Leva a luz da parede para trás da peça escolhida. */
  function spot() {
    const x = centers[active];
    if (x !== undefined) stage!.style.setProperty('--spot-x', `${Math.round(x)}px`);
  }

  function setActive(i: number) {
    i = (i + n) % n;
    if (i === active) return;
    active = i;
    pieces.forEach((p, k) => p.setAttribute('aria-pressed', String(k === i)));
    layout(active);
    render();
    spot();
  }

  /* ---------- entrada: as peças chegam deslizando pelo cano ---------- */
  size();
  layout(active);
  const enter = () => {
    measure();
    if (reduce) {
      scene.removeAttribute('data-enter');
      return;
    }
    requestAnimationFrame(() => {
      scene.classList.add('is-entering');
      scene.removeAttribute('data-enter');
      setTimeout(() => scene.classList.remove('is-entering'), 1600);
    });
  };
  const firstImg = pieces[0].querySelector('img')!;
  if (firstImg.complete) enter();
  else firstImg.addEventListener('load', enter, { once: true });
  // nunca deixa a arara vazia se a imagem demorar
  setTimeout(() => scene.hasAttribute('data-enter') && enter(), 1500);

  let rz = 0;
  addEventListener('resize', () => {
    cancelAnimationFrame(rz);
    rz = requestAnimationFrame(() => {
      size();
      measure();
    });
  });

  /* ---------- mouse e dedo ---------- */
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || e.buttons || e.pointerType === 'touch' || e.pointerType === 'pen') {
      setActive(nearest(e.clientX));
    }
  });
  stage.addEventListener('pointerdown', (e) => {
    stage.classList.add('is-touched');
    setActive(nearest(e.clientX));
  });
  stage.addEventListener('pointerenter', () => stage.classList.add('is-touched'));

  /* ---------- teclado ---------- */
  pieces.forEach((p, i) => {
    p.addEventListener('focus', () => setActive(i));
    p.addEventListener('click', () => setActive(i));
  });
  stage.addEventListener('keydown', (e) => {
    const k = e.key;
    let to = -1;
    if (k === 'ArrowRight' || k === 'ArrowDown') to = active + 1;
    else if (k === 'ArrowLeft' || k === 'ArrowUp') to = active - 1;
    else if (k === 'Home') to = 0;
    else if (k === 'End') to = n - 1;
    if (to < 0 && k !== 'ArrowLeft' && k !== 'ArrowUp') return;
    e.preventDefault();
    setActive(Math.max(0, Math.min(n - 1, to)));
    pieces[active].focus({ preventScroll: true });
  });
  document.querySelector('[data-prev]')?.addEventListener('click', () => setActive(active - 1));
  document.querySelector('[data-next]')?.addEventListener('click', () => setActive(active + 1));

  /* ---------- pedido ---------- */
  const size_ = () =>
    (document.querySelector<HTMLInputElement>('input[name="tamanho"]:checked')?.value || '').trim();
  const note = $('[data-buy-note]');
  $('[data-buy]')?.addEventListener('click', () => {
    const s = data[active];
    sendWhatsApp(
      `Oi, DUO! Vi na arara do site a camiseta "${s.name}" e quero uma igual, tamanho ${size_()}. Pode me passar o valor e o prazo?`,
      note,
    );
  });
  $('[data-buy-custom]')?.addEventListener('click', () => {
    const s = data[active];
    sendWhatsApp(
      `Oi, DUO! Gostei da camiseta "${s.name}" da arara do site e quero uma parecida, com a minha cara (tamanho ${size_()}). Posso contar a ideia?`,
      note,
    );
  });
}
