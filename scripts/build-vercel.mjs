#!/usr/bin/env node
/**
 * Vercel build for lecture-note.
 *
 * Why this exists
 * ---------------
 * VitePress's stock `build()` bundles the browser app and the SSR app inside
 * one Node process, then renders every page in that same process. On this site
 * the two Rollup graphs plus the retained client bundle push one process past
 * Vercel's 8 GB container budget.
 *
 * This runner keeps VitePress's exact build/rendering logic, but runs its
 * memory-heavy phases in separate Node processes and renders the site in
 * balanced batches, each with its own SSR bundle:
 *
 *   1. client bundle -> persisted chunk metadata
 *   2. SSR bundle    -> one temporary bundle per page batch
 *   3. page render   -> static HTML (using the metadata and that batch's bundle)
 *
 * Peak memory is therefore the largest single batch, not the whole site. The
 * small in-place patch below only adds phase/batch selection and saves the
 * metadata the renderer already needs; generated output and site behaviour
 * stay intact.
 *
 * VitePress is pinned by package-lock.json to 1.6.4. The patch refuses to run
 * on any other version or on an unexpectedly changed bundle, so a dependency
 * update cannot silently produce a partial site. Non-Vercel builds keep using
 * the stock `npm run docs:build` path.
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const SUPPORTED_VERSION = '1.6.4'
const PATCH_MARKER = 'VITEPRESS_SPLIT_STAGE'
const STAGES = ['client', 'server', 'render']
const scriptPath = fileURLToPath(import.meta.url)

function findVitePressBundle(projectRoot) {
  const require = createRequire(path.join(projectRoot, 'package.json'))
  const pkgPath = require.resolve('vitepress/package.json')
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
  if (pkg.version !== SUPPORTED_VERSION) {
    throw new Error(
      `build-vercel: expected VitePress ${SUPPORTED_VERSION}, found ${pkg.version}. ` +
        'Re-check the split-build patch before upgrading VitePress.'
    )
  }
  const nodeDir = path.join(path.dirname(pkgPath), 'dist', 'node')
  const candidates = fs
    .readdirSync(nodeDir)
    .filter((name) => name.startsWith('chunk-') && name.endsWith('.js'))
    .map((name) => path.join(nodeDir, name))
    .filter((file) => {
      const source = fs.readFileSync(file, 'utf8')
      return (
        source.includes('async function bundle(config, options) {') &&
        source.includes('async function build(root, buildOptions = {}) {')
      )
    })
  if (candidates.length !== 1) {
    throw new Error(
      `build-vercel: could not uniquely locate the VitePress build bundle (${candidates.length} matches).`
    )
  }
  return candidates[0]
}

function replaceExactlyOnce(source, before, after, label) {
  const count = source.split(before).length - 1
  if (count !== 1) {
    throw new Error(
      `build-vercel: patch point "${label}" matched ${count} times (expected 1).`
    )
  }
  return source.replace(before, () => after)
}

/** Patch the installed VitePress once; idempotent across cached builds. */
function ensurePatched(projectRoot) {
  const bundlePath = findVitePressBundle(projectRoot)
  let source = fs.readFileSync(bundlePath, 'utf8')
  let changed = false

  // Phase 1: select one bundle phase per process and persist client metadata.
  if (!source.includes(PATCH_MARKER)) {
  // 1. Let `bundle()` build only one side, or neither during the render phase.
  source = replaceExactlyOnce(
    source,
    'async function bundle(config, options) {',
    'async function bundle(config, options) {\n  const splitStage = process.env.VITEPRESS_SPLIT_STAGE;',
    'bundle prologue'
  )
  source = replaceExactlyOnce(
    source,
    `  await task("building client + server bundles", async () => {
    clientResult = config.mpa ? null : await build$1(await resolveViteConfig(false));
    serverResult = await build$1(
      await resolveViteConfig(true)
    );
  });`,
    `  await task("building client + server bundles", async () => {
    if (splitStage === "server") {
      serverResult = await build$1(await resolveViteConfig(true));
    } else if (splitStage === "client") {
      clientResult = config.mpa ? null : await build$1(await resolveViteConfig(false));
    } else {
      clientResult = config.mpa ? null : await build$1(await resolveViteConfig(false));
      serverResult = await build$1(
        await resolveViteConfig(true)
      );
    }
  });`,
    'bundle phases'
  )

  // 2. Save only plain metadata from the client Rollup result. Chunk code and
  //    source maps are deliberately excluded; the browser assets are already
  //    on disk, and rendering needs just file names/import relationships.
  source = replaceExactlyOnce(
    source,
    `  const sortedPageToHashMap = /* @__PURE__ */ Object.create(null);
  Object.keys(pageToHashMap).sort().forEach((key) => {
    sortedPageToHashMap[key] = pageToHashMap[key];
  });
  return { clientResult, serverResult, pageToHashMap: sortedPageToHashMap };
}`,
    `  const sortedPageToHashMap = /* @__PURE__ */ Object.create(null);
  Object.keys(pageToHashMap).sort().forEach((key) => {
    sortedPageToHashMap[key] = pageToHashMap[key];
  });
  if (splitStage === "client") {
    if (!process.env.VITEPRESS_SPLIT_STATE) {
      throw new Error("VITEPRESS_SPLIT_STATE is required for the split client build");
    }
    const clientMeta = (clientResult?.output || []).map((chunk) => ({
      type: chunk.type,
      fileName: chunk.fileName,
      name: chunk.name,
      isEntry: chunk.isEntry,
      facadeModuleId: chunk.facadeModuleId,
      imports: chunk.imports,
      dynamicImports: chunk.dynamicImports,
      moduleIds: chunk.moduleIds
    }));
    fs.writeFileSync(
      path$1.join(process.env.VITEPRESS_SPLIT_STATE, "client-state.json"),
      JSON.stringify({ pageToHashMap: sortedPageToHashMap, output: clientMeta })
    );
    return {
      clientResult: null,
      serverResult: null,
      pageToHashMap: sortedPageToHashMap
    };
  }
  return { clientResult, serverResult, pageToHashMap: sortedPageToHashMap };
}`,
    'client metadata persistence'
  )

  // 3. Make build() load that metadata and skip bundling during render.
  source = replaceExactlyOnce(
    source,
    `    const { clientResult, serverResult, pageToHashMap } = await bundle(
      siteConfig,
      buildOptions
    );
    if (process.env.BUNDLE_ONLY) {
      return;
    }`,
    `    const splitStage = process.env.VITEPRESS_SPLIT_STAGE;
    let splitResult;
    if (splitStage === "render") {
      const state = JSON.parse(
        fs.readFileSync(
          path$1.join(process.env.VITEPRESS_SPLIT_STATE, "client-state.json"),
          "utf-8"
        )
      );
      splitResult = {
        clientResult: { output: state.output },
        serverResult: null,
        pageToHashMap: state.pageToHashMap
      };
    } else {
      splitResult = await bundle(siteConfig, buildOptions);
    }
    const { clientResult, serverResult, pageToHashMap } = splitResult;
    if (process.env.BUNDLE_ONLY || (splitStage && splitStage !== "render")) {
      return;
    }`,
    'build phase loading'
  )

  // 4. The server-bundle process must leave .temp in place for the renderer.
  source = replaceExactlyOnce(
    source,
    '    if (!process.env.DEBUG) await rimraf(siteConfig.tempDir);',
    '    if (!process.env.DEBUG && process.env.VITEPRESS_SPLIT_STAGE !== "server") await rimraf(siteConfig.tempDir);',
    'temp cleanup'
  )
  changed = true
  }

  // Phase 2: let server and render phases run on balanced subsets of pages.
  if (!source.includes('VITEPRESS_SPLIT_PAGES')) {
    source = replaceExactlyOnce(
      source,
      '      JSON.stringify({ pageToHashMap: sortedPageToHashMap, output: clientMeta })',
      '      JSON.stringify({ pages: config.pages, pageToHashMap: sortedPageToHashMap, output: clientMeta })',
      'client page list persistence'
    )
    source = replaceExactlyOnce(
      source,
      `  const siteConfig = await resolveConfig(root, "build", "production");
  await buildOptions.onAfterConfigResolve?.(siteConfig);`,
      `  const siteConfig = await resolveConfig(root, "build", "production");
  if (process.env.VITEPRESS_SPLIT_TEMP) siteConfig.tempDir = process.env.VITEPRESS_SPLIT_TEMP;
  await buildOptions.onAfterConfigResolve?.(siteConfig);`,
      'per-batch temp dir'
    )
    source = replaceExactlyOnce(
      source,
      `  config.pages.forEach((file) => {
    const alias = config.rewrites.map[file] || file;`,
      `  const splitBundlePages = process.env.VITEPRESS_SPLIT_PAGES
    ? new Set(JSON.parse(process.env.VITEPRESS_SPLIT_PAGES))
    : null;
  config.pages.filter((file) => !splitBundlePages || splitBundlePages.has(file)).forEach((file) => {
    const alias = config.rewrites.map[file] || file;`,
      'per-batch SSR inputs'
    )
    source = replaceExactlyOnce(
      source,
      `    await pMap(siteConfig.pages, indexFile, {
      concurrency: siteConfig.buildConcurrency
    });`,
      `    const splitSearchPages = process.env.VITEPRESS_SPLIT_PAGES
      ? new Set(JSON.parse(process.env.VITEPRESS_SPLIT_PAGES))
      : null;
    await pMap(splitSearchPages ? siteConfig.pages.filter((page) => splitSearchPages.has(page)) : siteConfig.pages, indexFile, {
      concurrency: siteConfig.buildConcurrency
    });`,
      'per-batch SSR search scan'
    )
    source = replaceExactlyOnce(
      source,
      `      await pMap(
        ["404.md", ...siteConfig.pages],`,
      `      const splitRenderAllowed = process.env.VITEPRESS_SPLIT_PAGES
        ? new Set(JSON.parse(process.env.VITEPRESS_SPLIT_PAGES))
        : null;
      await pMap(
        ["404.md", ...siteConfig.pages.filter((page) => !splitRenderAllowed || splitRenderAllowed.has(page))],`,
      'per-batch render loop'
    )
    source = replaceExactlyOnce(
      source,
      '      const usedIcons = /* @__PURE__ */ new Set();',
      `      let usedIcons = /* @__PURE__ */ new Set();
      const splitIconsFile = process.env.VITEPRESS_SPLIT_STAGE === "render" && process.env.VITEPRESS_SPLIT_STATE
        ? path$1.join(process.env.VITEPRESS_SPLIT_STATE, "used-icons.json")
        : null;
      if (splitIconsFile && fs.existsSync(splitIconsFile)) {
        for (const icon of JSON.parse(fs.readFileSync(splitIconsFile, "utf-8"))) usedIcons.add(icon);
      }`,
      'accumulated render icons'
    )
    source = replaceExactlyOnce(
      source,
      `        },
        { concurrency: siteConfig.buildConcurrency }
      );
      const icons = require$1("@iconify-json/simple-icons/icons.json");`,
      `        },
        { concurrency: siteConfig.buildConcurrency }
      );
      if (splitIconsFile) {
        fs.writeFileSync(splitIconsFile, JSON.stringify(Array.from(usedIcons).sort()));
      }
      const icons = require$1("@iconify-json/simple-icons/icons.json");`,
      'persist render icons'
    )
    changed = true
  }

  if (changed) {
    // Write atomically, so an interrupted build cannot leave a half-patched file.
    const temporary = `${bundlePath}.vercel-split-tmp`
    fs.writeFileSync(temporary, source)
    fs.renameSync(temporary, bundlePath)
    console.log('[vercel-build] patched VitePress 1.6.4 for phased, batched builds')
  }
}

function stripHeapOption(nodeOptions) {
  if (!nodeOptions) return ''
  return nodeOptions
    .replace(/--max-old-space-size(?:=|\s+)\d+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function runStage(stage, projectRoot, stateDir, heapMb, extraEnv = {}) {
  return new Promise((resolve, reject) => {
    const env = {
      ...process.env,
      ...extraEnv,
      NODE_ENV: 'production',
      VITEPRESS_SPLIT_STAGE: stage,
      VITEPRESS_SPLIT_STATE: stateDir,
    }
    const cleanedNodeOptions = stripHeapOption(process.env.NODE_OPTIONS)
    if (cleanedNodeOptions) env.NODE_OPTIONS = cleanedNodeOptions
    else delete env.NODE_OPTIONS

    const started = Date.now()
    const child = spawn(
      process.execPath,
      [`--max-old-space-size=${heapMb}`, scriptPath, '--worker', stage],
      { cwd: projectRoot, env, stdio: 'inherit' }
    )
    const forwardSigint = () => child.kill('SIGINT')
    const forwardSigterm = () => child.kill('SIGTERM')
    process.once('SIGINT', forwardSigint)
    process.once('SIGTERM', forwardSigterm)
    child.once('error', reject)
    child.once('exit', (code, signal) => {
      process.removeListener('SIGINT', forwardSigint)
      process.removeListener('SIGTERM', forwardSigterm)
      if (code === 0) {
        console.log(
          `[vercel-build] ${stage} finished in ${((Date.now() - started) / 1000).toFixed(1)}s`
        )
        resolve()
      } else {
        reject(
          new Error(
            `[vercel-build] ${stage} failed (${signal ? `signal ${signal}` : `exit ${code}`})`
          )
        )
      }
    })
  })
}

async function runWorker(stage, projectRoot) {
  if (!STAGES.includes(stage)) {
    throw new Error(`build-vercel: unknown stage "${stage}"`)
  }
  const { build } = await import('vitepress')
  await build(path.join(projectRoot, 'docs'))
}

function partitionPages(projectRoot, pages, count) {
  const items = pages
    .map((page, index) => {
      let bytes = 1
      try {
        bytes = Math.max(1, fs.statSync(path.join(projectRoot, 'docs', page)).size)
      } catch {}
      return { page, index, bytes }
    })
    .sort((a, b) => b.bytes - a.bytes || a.index - b.index)
  const bins = Array.from(
    { length: Math.min(count, items.length) },
    () => ({ pages: [], bytes: 0 })
  )
  for (const item of items) {
    let lightest = bins[0]
    for (const bin of bins) {
      if (
        bin.bytes < lightest.bytes ||
        (bin.bytes === lightest.bytes && bin.pages.length < lightest.pages.length)
      ) {
        lightest = bin
      }
    }
    lightest.pages.push(item)
    lightest.bytes += item.bytes
  }
  return bins.map((bin) => ({
    pages: bin.pages.sort((a, b) => a.index - b.index).map((item) => item.page),
    bytes: bin.bytes,
  }))
}

async function main() {
  const projectRoot = path.resolve(process.cwd())
  ensurePatched(projectRoot)
  const heapMb = Number(process.env.VERCEL_BUILD_HEAP_MB || 5632)
  if (!Number.isInteger(heapMb) || heapMb < 1024) {
    throw new Error(`build-vercel: invalid VERCEL_BUILD_HEAP_MB=${process.env.VERCEL_BUILD_HEAP_MB}`)
  }
  const batchCount = Number(process.env.VERCEL_BUILD_BATCHES || 3)
  if (!Number.isInteger(batchCount) || batchCount < 1) {
    throw new Error(`build-vercel: invalid VERCEL_BUILD_BATCHES=${process.env.VERCEL_BUILD_BATCHES}`)
  }
  const stateDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lecture-note-vitepress-'))
  let batchTempRoot
  console.log(`[vercel-build] VitePress client + batched SSR/render, heap cap ${heapMb} MB/process`)
  try {
    await runStage('client', projectRoot, stateDir, heapMb)
    const clientState = JSON.parse(
      fs.readFileSync(path.join(stateDir, 'client-state.json'), 'utf8')
    )
    if (!Array.isArray(clientState.pages) || !clientState.pages.length) {
      throw new Error('build-vercel: client phase did not persist its page list')
    }
    const batches = partitionPages(projectRoot, clientState.pages, batchCount)
    batchTempRoot = fs.mkdtempSync(
      path.join(projectRoot, 'docs', '.vitepress', '.vercel-ssr-')
    )
    const prepared = batches.map((batch, index) => {
      const tempDir = path.join(batchTempRoot, `batch-${index}`)
      return {
        ...batch,
        index,
        tempDir,
        env: {
          VITEPRESS_SPLIT_PAGES: JSON.stringify(batch.pages),
          VITEPRESS_SPLIT_TEMP: tempDir,
        },
      }
    })
    console.log(
      `[vercel-build] ${clientState.pages.length} pages in ${prepared.length} SSR batches: ` +
        prepared
          .map((batch) => `${batch.pages.length}p/${(batch.bytes / 1048576).toFixed(1)}MB`)
          .join(', ')
    )
    for (const batch of prepared) {
      await runStage('server', projectRoot, stateDir, heapMb, batch.env)
    }
    for (const batch of prepared) {
      await runStage('render', projectRoot, stateDir, heapMb, batch.env)
    }
  } finally {
    fs.rmSync(stateDir, { recursive: true, force: true })
    if (batchTempRoot) fs.rmSync(batchTempRoot, { recursive: true, force: true })
  }
  const outDir = path.join(projectRoot, 'docs', '.vitepress', 'dist')
  if (!fs.existsSync(path.join(outDir, 'index.html'))) {
    throw new Error('build-vercel: build finished without dist/index.html')
  }
  console.log('[vercel-build] done')
}

const workerIndex = process.argv.indexOf('--worker')
if (workerIndex !== -1) {
  runWorker(process.argv[workerIndex + 1], process.cwd()).catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
} else {
  main().catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
}
