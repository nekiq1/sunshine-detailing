const MAX_BODY_CHARS = 100_000;

export function validateLead(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { ok: false, message: 'Некорректный формат заявки.' };
  }
  const name = String(payload.name ?? '').trim();
  const phone = String(payload.phone ?? '').trim();
  const service = String(payload.service ?? '').trim();
  const vehicleClass = String(payload.vehicleClass ?? '').trim();
  const comment = String(payload.comment ?? '').trim();

  if (!name || name.length > 100) return { ok: false, message: 'Укажите имя (до 100 символов).' };
  if (!phone || phone.length > 40 || phone.replace(/[^\d]/g, '').length < 10) {
    return { ok: false, message: 'Укажите корректный номер телефона.' };
  }
  if (!service || service.length > 120) return { ok: false, message: 'Выберите услугу.' };
  if (!vehicleClass || vehicleClass.length > 50) return { ok: false, message: 'Укажите класс автомобиля.' };
  if (comment.length > 2_000) return { ok: false, message: 'Комментарий слишком длинный.' };

  return {
    ok: true,
    data: {
      id: String(payload.id ?? crypto.randomUUID()),
      name,
      phone,
      service,
      vehicleClass,
      comment,
      createdAt: String(payload.createdAt ?? new Date().toISOString()),
    },
  };
}

export function bodyLimit() {
  return MAX_BODY_CHARS;
}
