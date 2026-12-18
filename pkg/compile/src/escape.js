const escBase = (val) =>
  String(val ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

// Attribute, HTML, and XML text escape helpers keyed by apostrophe entity.
export const attrEsc = escBase,
  htmlEsc = (val) => escBase(val).replaceAll("'", '&#39;'),
  xmlEsc = (val) => escBase(val).replaceAll("'", '&apos;')
