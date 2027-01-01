/** Normalises a phone number to digits with optional leading +. */
export const normalisePhone = (v: string) => {
  const trimmed = v.trim();
  const plus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  return (plus ? '+' : '') + digits;
};

/**
 * International phone check: 10–15 digits (E.164 max is 15). Accepts
 * Russian/CIS formats like 8 (XXX) XXX-XX-XX, +7…, +380… etc.
 */
export function validatePhone(v: string): string | null {
  if (!v.trim()) return 'Укажите номер телефона, чтобы менеджер мог вам перезвонить.';
  if (/[^\d\s()+\-.]/.test(v)) return 'Используйте только цифры — пробелы, скобки и дефисы допустимы.';
  const digits = v.replace(/\D/g, '');
  if (digits.length < 10) return 'Номер слишком короткий. Укажите код, например +7 900 000-00-00.';
  if (digits.length > 15) return 'Номер слишком длинный. Проверьте, нет ли лишних цифр.';
  if (v.trim().indexOf('+') > 0) return 'Знак + может стоять только в начале номера.';
  return null;
}

export function validateName(v: string): string | null {
  if (!v.trim()) return 'Укажите ваше имя.';
  if (v.trim().length < 2) return 'Имя слишком короткое.';
  return null;
}

export function validateEmail(v: string): string | null {
  if (!v.trim()) return null; // optional
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : 'Проверьте адрес почты — он должен выглядеть как name@company.ru.';
}

/** Light formatting while typing: groups digits, keeps the leading +. */
export function formatPhoneInput(v: string) {
  const plus = v.trim().startsWith('+');
  const d = v.replace(/\D/g, '').slice(0, 15);
  if (!d) return plus ? '+' : '';
  // +7 / 8 Russian style
  if ((plus && d[0] === '7') || (!plus && d[0] === '8' && d.length <= 11)) {
    const p = [d.slice(0, 1), d.slice(1, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)];
    let out = (plus ? '+' : '') + p[0];
    if (p[1]) out += ' ' + p[1];
    if (p[2]) out += ' ' + p[2];
    if (p[3]) out += '-' + p[3];
    if (p[4]) out += '-' + p[4];
    return out + (d.length > 11 ? ' ' + d.slice(11) : '');
  }
  return (plus ? '+' : '') + d.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
}
