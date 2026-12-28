import { init } from '../Captcha/_.js'
import api from '../Captcha/js/api.js'

export default (url) => init(...api(url))
