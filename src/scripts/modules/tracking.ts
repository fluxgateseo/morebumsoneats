/**
 * Pushes conversion events to the GTM dataLayer. GTM forwards them to GA4 and the Meta pixel.
 * Events: whatsapp_click, booking_click, email_click, generate_lead (from lead-forms.ts).
 */
type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function track(event: string, params: Record<string, unknown> = {}): void {
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, page_path: location.pathname, ...params });
}

export function initTracking(): void {
  document.addEventListener('click', (e) => {
    const link = (e.target as Element | null)?.closest?.('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (/wa\.me|api\.whatsapp\.com/.test(href)) track('whatsapp_click', { link_location: link.dataset.track || 'page' });
    else if (/\/booking\/?/.test(href) || /tidycal\.com/.test(href)) track('booking_click', { link_text: link.textContent?.trim().slice(0, 60) });
    else if (href.startsWith('tel:')) track('phone_click', { link_location: link.dataset.track || 'page' });
    else if (href.startsWith('mailto:')) track('email_click');
  });
}
