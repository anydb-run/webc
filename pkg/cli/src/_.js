#!/usr/bin/env -S bun

import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import {
  DEFAULT_DEST,
  DEFAULT_DL_OUT,
  DEFAULT_OUT,
  DEFAULT_PKG,
  DEFAULT_PUB_OUT,
  DEFAULT_RETRY,
  DEFAULT_UI_DIR
} from './const.js'
import {
  optDl,
  optFrom,
  optNet,
  optOut,
  optPkgName,
  optS3,
  optSite,
  optSuffix,
  optTran,
  optUiDir
} from './opt.js'

const cmd =
  (path) =>
  async (...arg_li) =>
    (await import(path)).default(...arg_li)

const cli = async (argv = hideBin(process.argv)) =>
  yargs(argv)
    .scriptName('webc')
    .command(
      'new <name>',
      'Create a new standalone component folder',
      (y) =>
        optFrom(
          optUiDir(y.positional('name', { type: 'string', demandOption: true }))
        ),
      async (args) => {
        const dir = await cmd('./cmd/new.js')(
          args.name,
          process.cwd(),
          args.uiDir,
          args.from
        )
        console.log(dir)
      }
    )
    .command(
      'dev [comp]',
      'Start showcase site (or isolated component) dev server',
      (y) =>
        optNet(optSite(y.positional('comp', { type: 'string', default: '' })))
          .option('lynx', { type: 'boolean', default: false })
          .option('desktop', { type: 'boolean', default: false }),
      async (args) => {
        await cmd('./cmd/dev.js')({
          comp: args.comp,
          ui_dir: args.uiDir,
          site_dir: args.siteDir,
          conf: args.conf,
          from_lang: args.from,
          ext: args.ext,
          port: args.port,
          host: args.host,
          lynx: args.lynx,
          desktop: args.desktop
        })
      }
    )
    .command(
      'site',
      'Build standalone static site (HTML + Islands)',
      (y) =>
        optNet(optTran(optS3(optOut(optSite(y), 'dist/site'))), 4173)
          .option('preview', { type: 'boolean', default: false })
          .option('suffix', { type: 'string' }),
      async (args) => {
        const res = await cmd('./cmd/site.js')({
          ui_dir: args.uiDir,
          site_dir: args.siteDir,
          conf: args.conf,
          from_lang: args.from,
          out: args.out,
          ext: args.ext,
          suffix: args.suffix,
          s3: args.s3,
          tran: args.tran,
          preview: args.preview,
          port: args.port,
          host: args.host
        })
        console.log(res.out_dir)
      }
    )
    .command(
      'dl',
      'Build downloadable zero-npm Web ESM components to dist/dl',
      optDl,
      async (args) => {
        const res = await cmd('./cmd/dl.js')({
          ui_dir: args.uiDir,
          from_lang: args.from,
          out: args.out,
          tran: args.tran
        })
        console.log(res.out_dir)
      }
    )
    .command(
      'pub',
      'Build publishable URL-importable component package from dist/dl',
      (y) =>
        optPkgName(optOut(y, DEFAULT_PUB_OUT))
          .option('dl', { type: 'string', default: DEFAULT_DL_OUT })
          .option('ver', { type: 'string', default: '' }),
      async (args) => {
        const res = await cmd('./cmd/pub.js')({
          dl_dir: args.dl,
          out: args.out,
          name: args.name,
          version: args.ver
        })
        console.log(res.out_dir)
      }
    )
    .command(
      'add <comp..>',
      'Download standalone zero-npm Web components into target directory',
      (y) =>
        y
          .positional('comp', { type: 'string', array: true })
          .option('from', { type: 'string', default: DEFAULT_PKG })
          .option('out', { alias: 'o', type: 'string', default: DEFAULT_DEST })
          .option('lang', { type: 'array', default: [] })
          .option('force', { type: 'boolean', default: false }),
      async (args) => {
        const res = await cmd('./cmd/add.js')({
          comp_li: args.comp,
          from: args.from,
          out: args.out,
          lang_li: args.lang,
          force: args.force
        })
        console.log(JSON.stringify(res))
      }
    )
    .command(
      'i18n',
      'Scan component directories and compile per-language bundles',
      (y) =>
        optTran(
          optS3(
            optOut(
              optSuffix(
                optFrom(
                  y.option('dir', { type: 'array', default: [DEFAULT_UI_DIR] })
                )
              ),
              DEFAULT_OUT + '/i18n'
            )
          )
        )
          .option('target', { type: 'string', default: 'web' })
          .option('mode', { type: 'string', default: 'prod' })
          .option('include-demo', { type: 'boolean', default: false }),
      async (args) => {
        const res = await cmd('./cmd/i18n.js')({
          dir_li: args.dir.map(String),
          from_lang: args.from,
          target: args.target,
          mode: args.mode,
          suffix: args.suffix,
          out: args.out,
          s3: args.s3,
          tran: args.tran,
          include_demo: args.includeDemo
        })
        console.log(JSON.stringify(res, null, 2))
      }
    )
    .command(
      'tran',
      'Translate .nt and markdown docs via @i18n.site/sdk',
      (y) =>
        optFrom(y)
          .option('dir', { type: 'array', default: [] })
          .option('conf', { alias: 'c', type: 'string', default: '' })
          .option('to', { alias: 't', type: 'array', default: [] })
          .option('api-conf', { type: 'string', default: '' })
          .option('jobs', { alias: 'j', type: 'number' })
          .option('theirs', { type: 'boolean', default: false })
          .option('purge', { type: 'boolean', default: false })
          .option('check', { type: 'boolean', default: true })
          .option('plain', { type: 'boolean', default: false })
          .option('quiet', { type: 'boolean', default: false })
          .option('retry', { type: 'number', default: DEFAULT_RETRY }),
      async (args) => {
        const res = await cmd('./cmd/tran.js')({
          dir_li: args.dir.map(String),
          conf: args.conf,
          from_lang: args.from,
          to_li: args.to,
          api_conf: args.apiConf,
          jobs: args.jobs,
          theirs: args.theirs,
          clear: args.purge,
          check: args.check,
          plain: args.plain,
          quiet: args.quiet,
          retry: args.retry
        })
        console.log(JSON.stringify(res))
      }
    )
    .command(
      'build',
      'Build language packs and Web/Lynx production bundles',
      (y) =>
        optTran(
          optS3(
            optOut(
              optSuffix(
                optFrom(
                  y
                    .option('entry', { type: 'string', default: '' })
                    .option('dir', { type: 'array', default: [DEFAULT_UI_DIR] })
                )
              ),
              DEFAULT_OUT
            )
          )
        )
          .option('target', { type: 'string', default: 'web' })
          .option('desktop', { type: 'boolean', default: false }),
      async (args) => {
        const res = await cmd('./cmd/build.js')({
          entry: args.entry,
          dir_li: args.dir.map(String),
          from_lang: args.from,
          target: args.target,
          suffix: args.suffix,
          out: args.out,
          s3: args.s3,
          tran: args.tran,
          desktop: args.desktop
        })
        console.log(res.out_dir)
      }
    )
    .demandCommand(1)
    .strict()
    .help()
    .parseAsync()

if (import.meta.main) await cli()
