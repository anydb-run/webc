// Keep this function self-contained for the static redirect script.
export const langPick = (code, lang_li) => {
    if (!code) return ''
    if (lang_li.includes(code)) return code
    const baseTag = (tag) => tag.toLowerCase().split('-')[0],
      lower = code.toLowerCase(),
      base = baseTag(code)
    return (
      lang_li.find((lang) => lang.toLowerCase() === lower) ||
      lang_li.find((lang) => baseTag(lang) === base) ||
      ''
    )
  },
  langMatch = (code, lang_li, source) =>
    langPick(code, lang_li) || (lang_li.includes(source) ? source : lang_li[0])
