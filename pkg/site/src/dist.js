import dist from '@webc.site/s3/dist.js'
import { release } from './build.js'

export default (cwd) => dist(cwd, release)
