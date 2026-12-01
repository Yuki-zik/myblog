"use strict";

const Module = require("node:module");
const { pathToFileURL } = require("node:url");

const WALINE_CONFIG = {
  // The PostgreSQL adapter otherwise logs its full connection URI, including
  // credentials. Dotted keys preserve Waline's existing database configuration.
  "model.postgresql.logConnect": false,
  "model.postgresql.logSql": false,
};

// @waline/vercel@1.41.0 loads four ESM-only @mdit markdown plugins via CommonJS
// require(). Vercel's /opt/rust/bytecode.js loader rejects require(esm) with
// ERR_REQUIRE_ESM, and @vercel/nft drops @mathjax/src's #default-font subpath
// import (@mathjax/mathjax-newcm-font) at bundle time. Default to KaTeX so
// comment LaTeX rendering works cleanly on Vercel, preload the three lightweight
// @mdit plugins via dynamic import(), and stub @mdit/plugin-mathjax/sync unless
// MathJax is explicitly requested.
const ESM_MDIT_PLUGINS = [
  "@mdit/plugin-katex",
  "@mdit/plugin-sub",
  "@mdit/plugin-sup",
];
const MATHJAX_SYNC_SPECIFIER = "@mdit/plugin-mathjax/sync";

let handlerPromise;
let loadPatched = false;
const preloadedModules = new Map();

function ensureLoadPatch() {
  if (loadPatched) return;
  loadPatched = true;
  const originalLoad = Module._load;
  Module._load = function patchedLoad(request, parent, isMain) {
    if (preloadedModules.has(request)) {
      return preloadedModules.get(request);
    }
    return originalLoad.apply(this, arguments);
  };
}

async function initHandler() {
  if (!handlerPromise) {
    handlerPromise = (async () => {
      process.env.MARKDOWN_TEX ||= "katex";
      const useMathjax =
        process.env.MARKDOWN_TEX.trim().toLowerCase() === "mathjax";
      const walineRequire = Module.createRequire(
        require.resolve("@waline/vercel/package.json")
      );
      const specifiersToPreload = useMathjax
        ? [...ESM_MDIT_PLUGINS, MATHJAX_SYNC_SPECIFIER]
        : ESM_MDIT_PLUGINS;

      for (const specifier of specifiersToPreload) {
        if (!preloadedModules.has(specifier)) {
          const resolved = walineRequire.resolve(specifier);
          preloadedModules.set(
            specifier,
            await import(pathToFileURL(resolved).href)
          );
        }
      }

      if (!useMathjax && !preloadedModules.has(MATHJAX_SYNC_SPECIFIER)) {
        preloadedModules.set(MATHJAX_SYNC_SPECIFIER, {
          createMathjaxInstance() {
            throw new Error(
              "MathJax is disabled by default on Vercel; KaTeX handles TeX rendering."
            );
          },
          mathjax() {},
        });
      }

      ensureLoadPatch();
      const Waline = require("@waline/vercel");
      return Waline(WALINE_CONFIG);
    })().catch((error) => {
      handlerPromise = undefined;
      throw error;
    });
  }
  return handlerPromise;
}

async function handler(req, res) {
  const walineHandler = await initHandler();
  return walineHandler(req, res);
}

handler.initHandler = initHandler;
handler.WALINE_CONFIG = WALINE_CONFIG;

module.exports = handler;
