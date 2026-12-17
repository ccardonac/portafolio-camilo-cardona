import './styles.css';

const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function activeTheme() {
  return document.documentElement.dataset.theme ?? (systemTheme.matches ? 'dark' : 'light');
}

function labelThemeButton() {
  const label = activeTheme() === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro';
  themeButton?.setAttribute('aria-label', label);
  themeButton?.setAttribute('title', label);
}

themeButton?.addEventListener('click', () => {
  const theme = activeTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch {
    // The theme remains active on this page when storage is unavailable.
  }
  labelThemeButton();
});
systemTheme.addEventListener('change', labelThemeButton);
labelThemeButton();

const mobileNav = document.querySelector<HTMLDetailsElement>('.mobile-nav');
mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.open = false;
}));
mobileNav?.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileNav.open) {
    mobileNav.open = false;
    mobileNav.querySelector('summary')?.focus();
  }
});

document.querySelectorAll<HTMLElement>('[data-gallery]').forEach(gallery => {
  const filters = gallery.querySelector<HTMLElement>('[data-filters]');
  const buttons = gallery.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const cards = [...gallery.querySelectorAll<HTMLElement>('[data-project]')].map(element => ({
    element,
    categories: JSON.parse(element.dataset.categories ?? '[]') as string[],
  }));
  const empty = gallery.querySelector<HTMLElement>('[data-empty]');
  const results = gallery.querySelector<HTMLElement>('[data-results]');
  if (!filters || !empty || !results) return;
  filters.hidden = false;

  // Si otro filtro ocultó el proyecto destacado, el enlace del perfil debe volver a mostrarlo.
  for (const { element } of cards) {
    if (!element.id) continue;
    document.querySelectorAll(`a[href="#${CSS.escape(element.id)}"]`).forEach(link => {
      link.addEventListener('click', () => {
        if (element.hidden) filters.querySelector<HTMLButtonElement>('[data-filter=""]')?.click();
      });
    });
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const filter of buttons) filter.setAttribute('aria-pressed', String(filter === button));
      const selected = button.dataset.filter ?? '';
      for (const { element, categories } of cards) element.hidden = selected !== '' && !categories.includes(selected);
      const count = cards.filter(({ element }) => !element.hidden).length;
      empty.hidden = count > 0;
      results.textContent = count === 1 ? '1 proyecto visible.' : `${count} proyectos visibles.`;
    });
  }
});

const form = document.querySelector<HTMLFormElement>('[data-contact]');
if (form) enableContact(form);

function enableContact(form: HTMLFormElement) {
  const fields = form.querySelector('fieldset');
  const status = form.querySelector<HTMLElement>('[data-contact-status]');
  const fallback = form.querySelector<HTMLElement>('[data-contact-fallback]');
  const draft = form.querySelector<HTMLTextAreaElement>('[data-draft]');
  const copy = form.querySelector<HTMLButtonElement>('[data-copy]');
  const recipient = form.dataset.recipient;
  if (!fields || !status || !fallback || !draft || !copy || !recipient) return;

  fields.disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('website')) return;
    const name = String(data.get('name') ?? '').trim().replace(/[\r\n]+/g, ' ');
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim().replace(/[\r\n]+/g, ' ');
    const message = String(data.get('message') ?? '').trim();
    if (!name || !email || !subject || !message || data.get('consent') !== 'on') {
      status.textContent = 'Completa todos los campos y marca la autorización para preparar el correo.';
      return;
    }
    const consent = `Autorizo el tratamiento de estos datos para atender y dar seguimiento a mi solicitud. Versión de la política ${form.dataset.policyVersion}.`;
    const body = `Nombre: ${name}\r\nCorreo: ${email}\r\n\r\n${message.replace(/\r?\n/g, '\r\n')}\r\n\r\n${consent}`;
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    draft.value = `Para: ${recipient}\nAsunto: ${subject}\n\n${body}`;
    fallback.hidden = false;
    if (mailto.length > 8000) {
      status.textContent = 'El borrador es largo. Cópialo y pégalo en tu aplicación de correo para enviarlo.';
      return;
    }
    status.textContent = 'Borrador preparado. Revisa tu aplicación de correo o copia el texto para enviarlo.';
    window.location.assign(mailto);
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      status.textContent = 'Borrador copiado.';
    } catch {
      draft.focus();
      draft.select();
      status.textContent = 'El borrador está seleccionado. Usa la opción de copiar de tu dispositivo.';
    }
  });
}
