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
// ERR_REQUIRE_ESM, so preload them through standard dynamic import() before
// ThinkJS initializes src/service/markdown/index.js.
const ESM_MDIT_PLUGINS = [
  "@mdit/plugin-katex",
  "@mdit/plugin-sub",
  "@mdit/plugin-sup",
  "@mdit/plugin-mathjax/sync",
];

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
      const walineRequire = Module.createRequire(
        require.resolve("@waline/vercel/package.json")
      );
      for (const specifier of ESM_MDIT_PLUGINS) {
        if (!preloadedModules.has(specifier)) {
          const resolved = walineRequire.resolve(specifier);
          preloadedModules.set(
            specifier,
            await import(pathToFileURL(resolved).href)
          );
        }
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
