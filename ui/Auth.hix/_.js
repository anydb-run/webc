import boxScope from '../Box/scope.js'
import { $un } from '../dom/_.js'
import { setSignin } from '../hix/_.js'

export const init = (dialog) => {
  const [open, close] = boxScope(dialog)
  return $un([close, setSignin(open)])
}
