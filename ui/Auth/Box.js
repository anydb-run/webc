import { boxDialog } from '../Box/_.js'

export default (mount, ready) => (dom) =>
  ready() ? boxDialog(mount, 'AuthBox', dom) : [Promise.resolve(false)]
