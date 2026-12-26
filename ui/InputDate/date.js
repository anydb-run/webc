// Use UTC for calendar arithmetic, local time only for the user's current day.
export const YEAR = 4,
  MONTH = 7,
  DAY = 10,
  dateAt = (year, month = 1, day = 1) => {
    const date = new Date(0)
    date.setUTCFullYear(year, month - 1, day)
    return date
  },
  today = () => {
    const now = new Date()
    return dateAt(now.getFullYear(), now.getMonth() + 1, now.getDate())
  },
  keyOf = (date, unit) => date.toISOString().slice(0, unit),
  dateOf = (key) => dateAt(...key.split('-').map(Number)),
  normalize = (text, unit) => {
    const raw = text.trim()
    if (!raw) return ''
    const parts = raw.replace(
        /^(\d{4})(\d{2})(\d{2})?$/,
        (_, y, m, d) => y + '-' + m + (d ? '-' + d : '')
      ),
      match = /^(\d{4})(?:([-/.])(\d{1,2})(?:\2(\d{1,2}))?)?$/.exec(parts)
    if (!match || (match[4] ? DAY : match[3] ? MONTH : YEAR) !== unit)
      return null
    const [, year, , month = '1', day = '1'] = match,
      date = dateAt(+year, +month, +day)
    if (
      !+year ||
      date.getUTCFullYear() !== +year ||
      date.getUTCMonth() + 1 !== +month ||
      date.getUTCDate() !== +day
    )
      return null
    return keyOf(date, unit)
  },
  shift = (date, unit, delta) => {
    const year = date.getUTCFullYear(),
      month = date.getUTCMonth() + 1,
      day = date.getUTCDate()
    if (unit === DAY) return dateAt(year, month, day + delta)
    const y = unit === YEAR ? year + delta : year,
      m = unit === MONTH ? month + delta : month
    return dateAt(y, m, Math.min(day, dateAt(y, m + 1, 0).getUTCDate()))
  },
  pageStep = (date, unit, delta) => {
    if (unit === DAY) return shift(date, MONTH, delta)
    if (unit === MONTH) return shift(date, YEAR, delta)
    const next = shift(date, YEAR, delta * 12)
    // The last year page has only three entries.
    return date.getUTCFullYear() < 9997 && next.getUTCFullYear() > 9999
      ? dateAt(9999)
      : next
  },
  pageStart = (date, unit) => {
    const year = date.getUTCFullYear()
    if (unit === YEAR) return dateAt(year - ((year - 1) % 12))
    if (unit === MONTH) return dateAt(year)
    const first = dateAt(year, date.getUTCMonth() + 1)
    return shift(first, DAY, -((first.getUTCDay() + 6) % 7))
  }
