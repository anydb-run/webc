#!/usr/bin/env -S bun
import { release } from '@webc.site/site'
import dist from '../../ops/npm/site/index.js'

await dist(release(import.meta.dirname))
