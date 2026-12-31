#!/usr/bin/env -S bun
import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import {
  DEFAULT_COLD,
  DEFAULT_PATHS,
  DEFAULT_VIEWPORTS,
  DEFAULT_WAIT
} from './const.js'

const logJson = (val) => console.log(JSON.stringify(val, null, 2)),
  pageOptions = (y, both = false) =>
    y
      .positional('target', { type: 'string', demandOption: true })
      .option('browser', {
        type: 'string',
        choices: ['chrome', 'webkit', 'safari', 'both', 'all'],
        default: both ? 'both' : 'chrome'
      })
      .option('paths', { type: 'string', default: DEFAULT_PATHS })
      .option('viewports', {
        type: 'string',
        default: DEFAULT_VIEWPORTS
      })
      .option('wait', { type: 'number', default: DEFAULT_WAIT })
      .option('cold', { type: 'number', default: DEFAULT_COLD })
      .option('out', { alias: 'o', type: 'string', default: '' }),
  cli = async (argv = hideBin(process.argv)) =>
    yargs(argv)
      .scriptName('webc-3d')
      .command(
        'mesh <dir..>',
        'Validate generated uint16 triangle strips without opening a browser',
        (y) => y.positional('dir', { type: 'string', array: true }),
        async ({ dir }) =>
          logJson(await (await import('./cmd/mesh.js')).default(dir))
      )
      .command(
        'pack <file>',
        'Minify a WGSL JS module and report raw/gzip/Brotli sizes',
        (y) =>
          y
            .positional('file', { type: 'string', demandOption: true })
            .option('out', { alias: 'o', type: 'string', default: '' }),
        async ({ file, out }) =>
          logJson(await (await import('./cmd/pack.js')).default(file, out))
      )
      .command(
        'check <file..>',
        'Compile expanded and packed WGSL modules in Chrome and/or Safari WebGPU',
        (y) =>
          y
            .positional('file', {
              type: 'string',
              array: true,
              demandOption: true
            })
            .option('browser', {
              type: 'string',
              choices: ['chrome', 'webkit', 'safari', 'both', 'all'],
              default: 'chrome'
            }),
        async ({ file, browser }) => {
          const res_li = await (
            await import('./cmd/check.js')
          ).default(file, { browser })
          logJson(res_li)
          if (res_li.some((row) => row.errors.length)) process.exit(1)
        }
      )
      .command(
        'bench <dir>',
        'Run WebGPU benchmark for a 3D asset with bench.js',
        (y) =>
          y
            .positional('dir', { type: 'string', demandOption: true })
            .option('browser', {
              type: 'string',
              choices: ['chrome', 'webkit', 'safari'],
              default: 'chrome'
            })
            .option('dpr', { type: 'string', default: '2,3' })
            .option('frames', { type: 'number', default: 30 })
            .option('dev', { type: 'boolean', default: false })
            .option('out', { alias: 'o', type: 'string', default: '' }),
        async ({ dir, browser, dpr, frames, dev, out }) => {
          const report = await (
            await import('./cmd/bench.js')
          ).default(dir, {
            browser,
            dpr,
            frames,
            dev,
            out
          })
          logJson(report)
          if (report.profiles.some((p) => p.errors.length)) process.exitCode = 1
        }
      )
      .command(
        'shot <dir>',
        'Capture phase PNG screenshots for a 3D asset with bench.js',
        (y) =>
          y
            .positional('dir', { type: 'string', demandOption: true })
            .option('browser', {
              type: 'string',
              choices: ['chrome', 'webkit', 'safari'],
              default: 'chrome'
            })
            .option('out', { alias: 'o', type: 'string', default: '' })
            .option('diff', { type: 'string', default: '' })
            .option('dpr', { type: 'number', default: 2 })
            .option('dev', { type: 'boolean', default: false }),
        async ({ dir, browser, out, diff, dpr, dev }) =>
          logJson(
            await (
              await import('./cmd/shot.js')
            ).default(dir, { browser, out, diff, dpr, dev })
          )
      )
      .command(
        'preview <dir>',
        'Serve an interactive WebGPU preview page for a 3D asset',
        (y) =>
          y
            .positional('dir', { type: 'string', demandOption: true })
            .option('port', { alias: 'p', type: 'number', default: 3200 }),
        async ({ dir, port }) => {
          await (await import('./cmd/preview.js')).default(dir, port)
        }
      )
      .command(
        'audit <target>',
        'Audit live URL or built site dir across Safari and/or Chrome for WebGPU errors, title visibility, overflow and Hero spacing',
        (y) => pageOptions(y),
        async ({ target, browser, paths, viewports, wait, cold, out }) => {
          const res_li = await (
            await import('./cmd/audit.js')
          ).default(target, {
            browser,
            paths,
            viewports,
            wait,
            cold,
            out
          })
          logJson(res_li)
          if (res_li.some((row) => !row.ok)) process.exit(1)
        }
      )
      .command(
        'verify <target> [asset..]',
        'Verify a standalone asset, or a local build followed by its assets',
        (y) =>
          pageOptions(y, true).positional('asset', {
            type: 'string',
            array: true,
            default: []
          }),
        async ({
          target,
          asset,
          browser,
          paths,
          viewports,
          wait,
          cold,
          out
        }) => {
          const report = await (
            await import('./cmd/verify.js')
          ).default(target, asset, {
            browser,
            paths,
            viewports,
            wait,
            cold,
            out
          })
          logJson(report)
          if (!report.ok) process.exitCode = 1
        }
      )
      .demandCommand(1)
      .strict()
      .help()
      .parseAsync()

if (import.meta.main) await cli()
