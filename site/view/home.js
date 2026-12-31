import '../../ui/Hero/_.js'
import '../../ui/Stage3d/_.styl'
import '../../ui/Word3d/_.styl'
import '../../ui/Logo3d/_.styl'
import { heroView } from '@webc.site/site/view/home.js'
import lazyStage from '../../ui/Stage3d/lazy.js'
import logo_url from '../../ui/Logo3d/res/logo.svg'

export default heroView(lazyStage(() => import('./scene.js'), logo_url))
