import './_.js'
import { boxCard } from '../Box/_.js'
import { $join } from '../dom/_.js'

export default (cls) => boxCard($join('DemoBox', cls))
