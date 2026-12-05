#!/usr/bin/env -S bun

import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import addCmd from './cmd/add.js'
import buildCmd from './cmd/build.js'
import devCmd from './cmd/dev.js'
import i18nCmd from './cmd/i18n.js'
import newCmd from './cmd/new.js'
import siteCmd from './cmd/site.js'
import tranCmd from './cmd/tran.js'
import {
  DEFAULT_DEST,
  DEFAULT_FROM,
  DEFAULT_OUT,
  DEFAULT_SUFFIX,
  DEFAULT_UI_DIR
} from './const.js'

const cli = async (argv = hideBin(process.argv)) =>
  yargs(argv)
    .scriptName('webc')
    .command(
      'new <name>',
      'Create a new standalone component folder',
      (y) =>
        y
          .positional('name', { type: 'string', demandOption: true })
          .option('ui-dir', { type: 'string', default: DEFAULT_UI_DIR })
          .option('from', { type: 'string', default: DEFAULT_FROM }),
      (args) => {
        const dir = newCmd(args.name, process.cwd(), args.uiDir, args.from)
        console.log(dir)
      }
    )
    .command(
      'dev [comp]',
      'Start component showcase site (or isolated component) dev server',
      (y) =>
        y
          .positional('comp', { type: 'string', default: '' })
          .option('ui-dir', { type: 'string', default: DEFAULT_UI_DIR })
          .option('from', { type: 'string', default: DEFAULT_FROM })
          .option('port', { type: 'number', default: 3000 })
          .option('host', { type: 'string', default: '127.0.0.1' })
          .option('lynx', { type: 'boolean', default: false })
          .option('desktop', { type: 'boolean', default: false }),
      async (args) => {
        await devCmd({
          comp: args.comp,
          ui_dir: args.uiDir,
          from_lang: args.from,
          port: args.port,
          host: args.host,
          lynx: args.lynx,
          desktop: args.desktop
        })
      }
    )
    .command(
      'site',
      'Build standalone static component showcase site',
      (y) =>
        y
          .option('ui-dir', { type: 'string', default: DEFAULT_UI_DIR })
          .option('site-dir', { type: 'string', default: 'site' })
          .option('from', { type: 'string', default: DEFAULT_FROM })
          .option('out', { type: 'string', default: 'dist/site' })
          .option('suffix', { type: 'string', default: DEFAULT_SUFFIX })
          .option('s3', { type: 'boolean', default: false })
          .option('tran', { type: 'boolean', default: false })
          .option('preview', { type: 'boolean', default: false })
          .option('port', { type: 'number', default: 4173 })
          .option('host', { type: 'string', default: '127.0.0.1' }),
      async (args) => {
        const res = await siteCmd({
          ui_dir: args.uiDir,
          site_dir: args.siteDir,
          from_lang: args.from,
          out: args.out,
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
      'add <comp..>',
      'Install component source folders and dependencies',
      (y) =>
        y
          .positional('comp', { type: 'string', array: true })
          .option('from-dir', { type: 'string' })
          .option('dest', { type: 'string', default: DEFAULT_DEST })
          .option('install', { type: 'boolean', default: true }),
      async (args) => {
        const res = await addCmd({
          comp_li: args.comp,
          from_dir: args.fromDir,
          dest: args.dest,
          install: args.install
        })
        console.log(JSON.stringify(res))
      }
    )
    .command(
      'i18n',
      'Scan component directories and compile per-language bundles',
      (y) =>
        y
          .option('dir', { type: 'array', default: [DEFAULT_UI_DIR] })
          .option('from', { type: 'string', default: DEFAULT_FROM })
          .option('target', { type: 'string', default: 'web' })
          .option('mode', { type: 'string', default: 'prod' })
          .option('suffix', { type: 'string', default: DEFAULT_SUFFIX })
          .option('out', { type: 'string', default: DEFAULT_OUT + '/i18n' })
          .option('s3', { type: 'boolean', default: false })
          .option('tran', { type: 'boolean', default: false })
          .option('include-demo', { type: 'boolean', default: false }),
      async (args) => {
        const res = await i18nCmd({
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
        y
          .option('dir', { type: 'array', default: [] })
          .option('conf', { alias: 'c', type: 'string', default: '' })
          .option('from', { type: 'string', default: DEFAULT_FROM })
          .option('to', { alias: 't', type: 'array', default: [] })
          .option('api-conf', { type: 'string', default: '' })
          .option('jobs', { alias: 'j', type: 'number' })
          .option('theirs', { type: 'boolean', default: false })
          .option('purge', { type: 'boolean', default: false })
          .option('check', { type: 'boolean', default: true }),
      async (args) => {
        const res = await tranCmd({
          dir_li: args.dir.map(String),
          conf: args.conf,
          from_lang: args.from,
          to_li: args.to,
          api_conf: args.apiConf,
          jobs: args.jobs,
          theirs: args.theirs,
          clear: args.purge,
          check: args.check
        })
        console.log(JSON.stringify(res))
      }
    )
    .command(
      'build',
      'Build language packs and Web/Lynx production bundles',
      (y) =>
        y
          .option('entry', { type: 'string', default: '' })
          .option('dir', { type: 'array', default: [DEFAULT_UI_DIR] })
          .option('from', { type: 'string', default: DEFAULT_FROM })
          .option('target', { type: 'string', default: 'web' })
          .option('suffix', { type: 'string', default: DEFAULT_SUFFIX })
          .option('out', { type: 'string', default: DEFAULT_OUT })
          .option('s3', { type: 'boolean', default: false })
          .option('tran', { type: 'boolean', default: false })
          .option('desktop', { type: 'boolean', default: false }),
      async (args) => {
        const res = await buildCmd({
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
