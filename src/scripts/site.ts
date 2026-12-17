/** Comportamento comum: navbar, menu, revelar ao rolar, pedido pelo WhatsApp. */

const html = document.documentElement;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];

export const cfg: { wa: string; ig: string } = (() => {
  try {
    return JSON.parse($('#duo-config')?.textContent || '{}');
  } catch {
    return { wa: '', ig: '' };
  }
})();

/** Abre o WhatsApp com a mensagem; sem número configurado, copia a mensagem e avisa. */
export async function sendWhatsApp(message: string, note?: HTMLElement | null): Promise<void> {
  if (cfg.wa) {
    window.open(`https://wa.me/${cfg.wa}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    if (note) note.textContent = 'Abrimos o WhatsApp com a sua mensagem pronta.';
    return;
  }
  let copied = false;
  try {
    await navigator.clipboard.writeText(message);
    copied = true;
  } catch {
    /* sem permissão de cópia */
  }
  if (note)
    note.textContent = copied
      ? 'O WhatsApp da DUO ainda não foi configurado no site. Copiamos a sua mensagem para você colar quando tiver o número.'
      : 'O WhatsApp da DUO ainda não foi configurado no site.';
}

/* ---------- navbar: some ao descer, volta ao subir ---------- */
const nav = $('[data-nav]');
if (nav) {
  let last = scrollY;
  let ticking = false;
  addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY;
        const menuOpen = $('[data-menu]')?.classList.contains('is-open');
        if (!menuOpen) nav.classList.toggle('is-hidden', y > last && y > 160);
        last = y;
        ticking = false;
      });
    },
    { passive: true },
  );
  nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
}

/* ---------- menu do celular ---------- */
const toggle = $<HTMLButtonElement>('[data-menu-toggle]');
const menu = $('[data-menu]');
if (toggle && menu) {
  const set = (open: boolean) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only')!.textContent = open ? 'Fechar menu' : 'Abrir menu';
  };
  toggle.addEventListener('click', () => set(!menu.classList.contains('is-open')));
  $$<HTMLAnchorElement>('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      set(false);
      toggle.focus();
    }
  });
}

/* ---------- revelar ao rolar ---------- */
const reveals = $$('[data-reveal]');
if (reveals.length && 'IntersectionObserver' in window && !html.classList.contains('rm')) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-in'));
}

/* ---------- formulário de pedido ---------- */
const form = $<HTMLFormElement>('[data-order]');
if (form) {
  const note = $('[data-order-note]', form);
  const nome = $<HTMLInputElement>('#f-nome', form)!;
  const err = $('#f-nome-err', form)!;
  nome.addEventListener('input', () => {
    if (nome.value.trim()) {
      nome.removeAttribute('aria-invalid');
      nome.removeAttribute('aria-describedby');
      err.hidden = true;
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const n = String(data.get('nome') || '').trim();
    if (!n) {
      nome.setAttribute('aria-invalid', 'true');
      nome.setAttribute('aria-describedby', 'f-nome-err');
      err.hidden = false;
      nome.focus();
      return;
    }
    const peca = String(data.get('peca') || 'Camiseta');
    const qtd = Math.max(1, parseInt(String(data.get('qtd') || '1'), 10) || 1);
    const ideia = String(data.get('ideia') || '').trim();
    const lines = [
      `Oi, DUO! Aqui é ${n}.`,
      `Quero um orçamento: ${qtd} ${peca.toLowerCase()}${qtd > 1 ? 's' : ''}.`,
      ideia ? `A ideia: ${ideia}` : '',
    ].filter(Boolean);
    sendWhatsApp(lines.join('\n'), note);
  });
}
