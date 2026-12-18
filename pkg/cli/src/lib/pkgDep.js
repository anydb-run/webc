import { existsSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import read from '@1-/read'
import write from '@3-/write'
import { isPathIn } from '@webc.site/compile/fs.js'

const PREFIX_RE = /^(?:\^|~|>=?|=)?\s*/,
  PROTO_RE = /^(?:workspace:|file:|link:|catalog:|npm:|jsr:|git\+|https?:)/,
  SEMVER_RE =
    /^(\d+|x|X|\*)(?:\.(\d+|x|X|\*))?(?:\.(\d+|x|X|\*))?(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+[0-9A-Za-z.-]+)?$/,
  INT_RE = /^\d+$/,
  DEP_SECTION_LI = ['dependencies', 'devDependencies', 'peerDependencies'],
  WILD_SET = new Set(['x', 'X', '*']),
  tupleCmp = (a, b) => {
    for (let i = 0; i < 3; ++i) {
      if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1
    }
    const pa = a[3],
      pb = b[3]
    if (!pa.length && !pb.length) return 0
    if (!pa.length) return 1
    if (!pb.length) return -1
    const len = Math.min(pa.length, pb.length)
    for (let i = 0; i < len; ++i) {
      const ia = pa[i],
        ib = pb[i],
        na = INT_RE.test(ia),
        nb = INT_RE.test(ib)
      if (na && nb) {
        const da = Number(ia),
          db = Number(ib)
        if (da !== db) return da < db ? -1 : 1
      } else if (na !== nb) {
        return na ? -1 : 1
      } else if (ia !== ib) {
        return ia < ib ? -1 : 1
      }
    }
    return pa.length === pb.length ? 0 : pa.length < pb.length ? -1 : 1
  },
  partParse = (raw_part, fallback) => {
    if (raw_part === undefined || WILD_SET.has(raw_part)) return fallback
    return Number(raw_part)
  },
  atomParse = (raw) => {
    if (!raw || raw === '*' || raw === 'latest' || PROTO_RE.test(raw)) {
      return null
    }
    // Reject upper-bound-only comparators (< or <=) so they are never treated as minimum versions
    if (raw.startsWith('<')) return null
    const clean = raw.replace(PREFIX_RE, '')
    if (!clean || clean === '*') return null
    const match = clean.match(SEMVER_RE)
    if (!match || WILD_SET.has(match[1])) return null
    return [
      Number(match[1]),
      partParse(match[2], 0),
      partParse(match[3], 0),
      match[4] ? match[4].split('.') : []
    ]
  },
  branchParse = (branch) => {
    const trimmed = branch.trim()
    if (!trimmed) return null
    // Hyphen range (a - b): parse lower bound a
    const hyphen_idx = trimmed.indexOf(' - ')
    if (hyphen_idx > 0) return atomParse(trimmed.slice(0, hyphen_idx).trim())
    const token_li = trimmed.split(/\s+/)
    let lower = null
    for (const tok of token_li) {
      if (tok.startsWith('<')) continue
      const parsed = atomParse(tok)
      if (!parsed) return null
      if (!lower || tupleCmp(parsed, lower) > 0) lower = parsed
    }
    return lower
  },
  objSort = (obj) => {
    const out = {}
    for (const key of Object.keys(obj).sort()) {
      out[key] = obj[key]
    }
    return out
  },
  gitRootFind = (start_dir) => {
    let cur = resolve(start_dir)
    for (;;) {
      if (existsSync(join(cur, '.git'))) return cur
      const parent = dirname(cur)
      if (parent === cur) return ''
      cur = parent
    }
  },
  nearestPkgIn = (start_dir, stop_dir) => {
    let cur = resolve(start_dir)
    const boundary = resolve(stop_dir)
    for (;;) {
      const cand = join(cur, 'package.json')
      if (existsSync(cand)) return cand
      if (cur === boundary) break
      const parent = dirname(cur)
      if (parent === cur) break
      cur = parent
    }
    return ''
  },
  nearestPkgBounded = (start_dir) => {
    const stop_set = new Set([tmpdir(), resolve(tmpdir()), homedir()])
    let cur = resolve(start_dir)
    for (let depth = 0; depth < 4; ++depth) {
      if (stop_set.has(cur)) break
      const cand = join(cur, 'package.json')
      if (existsSync(cand)) return cand
      const parent = dirname(cur)
      if (parent === cur) break
      cur = parent
    }
    return ''
  }

export const DEP_PKG_PATH = 0,
  DEP_ADDED = 1,
  DEP_UPGRADED = 2,
  // Check whether import specifier targets an external @scope package other than @webc.site/*
  isScopedExt = (spec) =>
    /^@[^/]+\//.test(spec) && !spec.startsWith('@webc.site/'),
  // Parse semver version or range into lower-bound [major, minor, patch, pre_li], or null for non-semver specs
  semverParse = (raw) => {
    if (!raw) return null
    const str = String(raw).trim()
    if (!str || str === '*' || str === 'latest' || PROTO_RE.test(str)) {
      return null
    }
    let min_ver = null
    for (const branch of str.split('||')) {
      const parsed = branchParse(branch)
      if (!parsed) return null
      if (!min_ver || tupleCmp(parsed, min_ver) < 0) min_ver = parsed
    }
    return min_ver
  },
  // Compare two semver specs, returning -1, 0, 1, or null when either is non-semver
  semverCmp = (a, b) => {
    const pa = semverParse(a),
      pb = semverParse(b)
    if (!pa || !pb) return null
    return tupleCmp(pa, pb)
  },
  // Return true only when both specs are comparable semvers and cur_ver is older than want_ver
  verIsOlder = (cur_ver, want_ver) => semverCmp(cur_ver, want_ver) === -1,
  // Resolve external package version range from ancestor package.json manifests or node_modules
  pkgVerResolve = async (base_dir, pkg_name) => {
    let cur = resolve(base_dir)
    for (;;) {
      const pkg_path = join(cur, 'package.json')
      if (existsSync(pkg_path)) {
        const json = JSON.parse(await read(pkg_path))
        for (const sec of DEP_SECTION_LI) {
          const ver = json[sec]?.[pkg_name]
          if (ver && ver !== '*' && ver !== 'latest' && !PROTO_RE.test(ver)) {
            return ver
          }
        }
      }
      const parent = dirname(cur)
      if (parent === cur) break
      cur = parent
    }

    cur = resolve(base_dir)
    for (;;) {
      const nm_pkg = join(cur, 'node_modules', pkg_name, 'package.json')
      if (existsSync(nm_pkg)) {
        const { version } = JSON.parse(await read(nm_pkg))
        if (version) return '^' + version
      }
      const parent = dirname(cur)
      if (parent === cur) break
      cur = parent
    }
    return ''
  },
  // Locate consumer project package.json near dest_dir or cwd without escaping git root
  targetPkgFind = (dest_dir, cwd) => {
    const base_cwd = resolve(cwd),
      abs_dest = resolve(dest_dir)
    if (isPathIn(base_cwd, abs_dest)) {
      const in_cwd = nearestPkgIn(abs_dest, base_cwd)
      if (in_cwd) return in_cwd
    } else {
      const dest_root = gitRootFind(abs_dest),
        from_dest = dest_root
          ? nearestPkgIn(abs_dest, dest_root)
          : nearestPkgBounded(abs_dest)
      if (from_dest) return from_dest
    }

    const direct = join(base_cwd, 'package.json')
    if (existsSync(direct)) return direct

    const git_root = gitRootFind(base_cwd)
    return git_root ? nearestPkgIn(base_cwd, git_root) : ''
  },
  // Add missing external @scope deps or upgrade older versions in nearest consumer package.json
  pkgDepSync = async (dest_dir, cwd, need_pkg_map) => {
    if (!need_pkg_map?.size) return ['', [], []]
    const pkg_path = targetPkgFind(dest_dir, cwd)
    if (!pkg_path) return ['', [], []]

    const pkg_json = JSON.parse(await read(pkg_path)),
      added_li = [],
      upgraded_li = [],
      touched_sec_set = new Set()

    for (const [name, want_ver] of [...need_pkg_map.entries()].sort((a, b) =>
      a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0
    )) {
      const found_sec = DEP_SECTION_LI.find(
        (sec) => pkg_json[sec] && name in pkg_json[sec]
      )
      if (found_sec) {
        const prev = pkg_json[found_sec][name]
        if (verIsOlder(prev, want_ver)) {
          pkg_json[found_sec][name] = want_ver
          upgraded_li.push([name, prev, want_ver])
          touched_sec_set.add(found_sec)
        }
        continue
      }
      if (!pkg_json.dependencies) pkg_json.dependencies = {}
      pkg_json.dependencies[name] = want_ver
      added_li.push([name, want_ver])
      touched_sec_set.add('dependencies')
    }

    if (touched_sec_set.size > 0) {
      for (const sec of touched_sec_set) {
        pkg_json[sec] = objSort(pkg_json[sec])
      }
      write(pkg_path, JSON.stringify(pkg_json, null, 2) + '\n')
    }

    return [pkg_path, added_li, upgraded_li]
  }
