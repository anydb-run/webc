import { init } from '../Captcha/_.js'
import api from './api.js'

export { api }
export default (url) => init(...api(url))
