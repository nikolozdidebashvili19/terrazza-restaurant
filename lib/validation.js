// Georgian mobile numbers: 5XX XX XX XX, optionally prefixed with +995 / 995.
export function normalizePhone(value) {
  return value.replace(/[\s\-()]/g, '')
}

export function isGeorgianPhone(value) {
  return /^(\+?995)?5\d{8}$/.test(normalizePhone(value))
}

export function todayISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export function isPastDate(iso) {
  return iso < todayISO()
}
