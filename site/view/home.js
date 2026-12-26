import { heroView } from '@webc.site/site/view/home.js'
import logoMount from '../../ui/Logo3d/_.js'
import Word3d from '../../ui/Word3d/_.js'
import track from '../../ui/Logo3d/js/word.js'
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

export default heroView(logoMount, Word3d(track, word_svg, WORD_THEME))
