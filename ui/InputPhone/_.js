import './_.styl'
import { $add, $attr, $div, $on, $unRoot } from '../dom/_.js'
import { $i18n, LANG } from '../$i18n/_.js'
import Input, { inputValidity } from '../Input/_.js'
import SelectSearch from '../SelectSearch/_.js'
import dialOptions from './dial.js'
import phoneStore from './store.js'
import {
  PREFIX,
  compact,
  validLocal,
  regionByKey,
  regionByLang,
  regionByPhone,
  regionKey
} from './number.js'

export default (dom, value = '', selected = '') => {
  let region = regionByKey(selected) ?? regionByLang(LANG),
    automatic = !selected && !value,
    error = '',
    save,
    un_store,
    restoring = false
  const row = $div('InputPhone InputRow InputGroup'),
    notify = () => input.dispatchEvent(new Event('input', { bubbles: true })),
    choose = (key) => {
      automatic = false
      const prev = region[PREFIX]
      region = regionByKey(key)
      if (prev !== region[PREFIX]) notify()
      else persist(compact(input.value))
    },
    picker = SelectSearch(row, choose, row),
    [input, init, drop] = Input(row, value, 'tel'),
    selection = () => regionKey(region),
    preference = () => (automatic ? '' : selection()),
    full = (local = compact(input.value)) => {
      const prefix = region[PREFIX]
      return local && validLocal(prefix, local) ? prefix + local : ''
    },
    number = () => (picker.isEditing() ? '' : full()),
    validate = (local, show) => {
      const value = full(local)
      inputValidity(input, input.value && !value ? error : '', show)
      return value
    },
    persist = (local) => {
      const value = validate(local, false)
      if (value || !local) save?.(region, local)
    },
    sync = () => {
      let local = compact(input.value)
      if (local.startsWith('+')) {
        const match = regionByPhone(local, region)
        if (match) {
          region = match
          picker.setVal(selection())
          input.value = local = local.slice(match[PREFIX].length)
        }
      }
      return local
    },
    change = () => {
      if (restoring) return
      automatic = false
      persist(sync())
    },
    restore = (local, saved) => {
      const prev = full()
      automatic = !saved
      region = saved ?? regionByLang(LANG)
      input.value = local
      picker.setVal(selection())
      const next = validate(local, false)
      if (prev !== next) {
        restoring = true
        notify()
        restoring = false
      }
    },
    setName = (name) => {
      const switching = Boolean(un_store)
      if (switching && input.name === name) return
      un_store?.()
      input.name = name
      save = un_store = undefined
      if (!name) return
      let initial = true
      const [write, un] = phoneStore(name, (local, saved) => {
        if (!initial || automatic || switching) restore(local, saved)
      })
      initial = false
      save = write
      un_store = un
    }
  picker.input.required = true
  $attr(picker.input.parentNode, 'dir', 'ltr')
  $attr(input, 'autocomplete', 'tel-national')
  $attr(input, 'dir', 'ltr')
  $add(dom, row)
  validate(sync(), false)
  const unmount = $unRoot(row, [
    picker.unmount,
    drop,
    () => un_store?.(),
    $on(input, 'input', change),
    $i18n((dial, invalid) => {
      if (automatic && !input.value && !picker.isEditing())
        region = regionByLang(LANG)
      picker.init(dial, dialOptions(LANG), selection())
      error = invalid
      validate(compact(input.value))
    })
  ])
  return { input, init, number, selection, preference, setName, unmount }
}
