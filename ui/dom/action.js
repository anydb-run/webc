import { $add, $btn, $div, $join, $span } from './_.js'

export const actionBar = (cls) => $div($join('BtnActions', cls)),
  actionBtn = (cls) => $btn($join('Btn LgBtn Multiline', cls)),
  mainBtn = (cls) => actionBtn($join('Main', cls)),
  addBtn = (cls) => mainBtn($join('Add', cls)),
  // Language updates must leave the pending spinner in place.
  actionLabel = (btn) => {
    const label = $span()
    $add(btn, label)
    return label
  }
