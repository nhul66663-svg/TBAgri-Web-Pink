// Lead form: kiểm tra dữ liệu phía trình duyệt + gửi.

export interface Lead {
  name: string;
  company: string;
  type: string;
  phone: string;
  email: string;
  province: string;
  interest: string[];
  message: string;
  lang: string;
  page: string;
  submittedAt: string;
}

/**
 * Gửi lead. Bước frontend: chỉ giả lập (chờ 0,8 giây rồi báo thành công).
 * TODO(backend): thay phần thân hàm bằng lệnh gọi API / Google Sheet / email, ví dụ:
 *   const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
 *   if (!res.ok) throw new Error(await res.text());
 */
export async function submitLead(data: Lead): Promise<void> {
  if (import.meta.env.DEV) console.info('[lead] dữ liệu sẽ gửi:', data);
  await new Promise((r) => setTimeout(r, 800));
}

const PHONE_RE = /^\+?[\d\s().-]{7,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initLeadForms() {
  document.querySelectorAll<HTMLFormElement>('[data-lead-form]').forEach((form) => {
    const msg = form.dataset;
    const status = form.querySelector<HTMLElement>('[data-status]');
    const submitBtn = form.querySelector<HTMLButtonElement>('[data-submit]');
    const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]');
    const success = form.parentElement?.querySelector<HTMLElement>('[data-success]');

    const setError = (input: HTMLInputElement, text: string) => {
      const err = form.querySelector<HTMLElement>(`#${input.id}-error`);
      input.setAttribute('aria-invalid', text ? 'true' : 'false');
      if (err) {
        err.textContent = text;
        if (text) input.setAttribute('aria-describedby', err.id);
        else input.removeAttribute('aria-describedby');
      }
    };

    const validate = (input: HTMLInputElement): boolean => {
      let text = '';
      if (input.type === 'checkbox') {
        if (input.required && !input.checked) text = msg.msgConsent ?? '';
        setError(input, text);
        return !text;
      }
      const value = input.value.trim();
      if (input.required && !value) text = msg.msgRequired ?? '';
      else if (value && input.dataset.validate === 'phone' && !PHONE_RE.test(value)) text = msg.msgPhone ?? '';
      else if (value && input.dataset.validate === 'email' && !EMAIL_RE.test(value)) text = msg.msgEmail ?? '';
      setError(input, text);
      return !text;
    };

    const fields = Array.from(form.querySelectorAll<HTMLInputElement>('input[required], input[data-validate]'));
    fields.forEach((input) => {
      input.addEventListener('blur', () => {
        if (input.type !== 'checkbox') validate(input);
      });
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') validate(input);
      });
      input.addEventListener('change', () => {
        if (input.type === 'checkbox') validate(input);
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (status) status.textContent = '';
      const invalid = fields.filter((f) => !validate(f));
      if (invalid.length) {
        invalid[0].focus();
        return;
      }

      const fd = new FormData(form);
      const data: Lead = {
        name: String(fd.get('name') ?? '').trim(),
        company: String(fd.get('company') ?? '').trim(),
        type: String(fd.get('type') ?? ''),
        phone: String(fd.get('phone') ?? '').trim(),
        email: String(fd.get('email') ?? '').trim(),
        province: String(fd.get('province') ?? ''),
        interest: fd.getAll('interest').map(String),
        message: String(fd.get('message') ?? '').trim(),
        lang: String(fd.get('lang') ?? ''),
        page: location.pathname,
        submittedAt: new Date().toISOString(),
      };

      const originalLabel = submitLabel?.textContent ?? '';
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = msg.msgSending ?? '';
      try {
        await submitLead(data);
        form.reset();
        form.hidden = true;
        if (success) {
          success.hidden = false;
          success.focus();
        }
      } catch (err) {
        console.error('[lead]', err);
        if (status) status.textContent = msg.msgError ?? '';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = originalLabel;
      }
    });
  });
}
