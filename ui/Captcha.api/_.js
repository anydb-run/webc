import { init } from '../Captcha/_.js'
import api from './request.js'

export default (url) => init(...api(url))
