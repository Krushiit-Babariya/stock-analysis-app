import * as Babel from "@babel/standalone";
import React, { useState, useEffect, useMemo, useCallback } from "react";

export function compileAnalysisComponent(code) {
  let working = code.replace(/(^|\n)\s*import[\s\S]*?from\s+['"][^'"]+['"];?/g, "");

  let defaultExportName = null;

  const fnMatch = working.match(/export\s+default\s+function\s+([A-Za-z0-9_$]+)/);
  if (fnMatch) {
    defaultExportName = fnMatch[1];
    working = working.replace(/export\s+default\s+function\s+([A-Za-z0-9_$]+)/, "function $1");
  } else {
    const identMatch = working.match(/export\s+default\s+([A-Za-z0-9_$]+)\s*;?/);
    if (identMatch) {
      defaultExportName = identMatch[1];
      working = working.replace(/export\s+default\s+[A-Za-z0-9_$]+\s*;?/, "");
    } else {
      // fallback: convert anonymous default export to a const we can reference
      if (/export\s+default\s*\(/.test(working) || /export\s+default\s*\w*\s*=>/.test(working) || /export\s+default\s+function\s*\(/.test(working)) {
        working = working.replace(/export\s+default/, "const __defaultExport =");
        defaultExportName = "__defaultExport";
      } else {
        // Last fallback: remove any remaining `export default` keyword alone
        working = working.replace(/export\s+default\s*/g, "");
      }
    }
  }

  if (!defaultExportName) defaultExportName = "App";

  const transformed = Babel.transform(working, { presets: ["react"] }).code;

  const factory = new Function(
    "React",
    "useState",
    "useEffect",
    "useMemo",
    "useCallback",
    `${transformed}\nreturn ${defaultExportName};`
  );

  const Component = factory(React, useState, useEffect, useMemo, useCallback);

  if (typeof Component !== "function") {
    throw new Error("File must export a default React component (function or React component)");
  }

  return Component;
}

export function validateAnalysisFile(file) {
  if (!file) return "No file selected";
  if (!/\.jsx?$/i.test(file.name)) return "Only .jsx or .js files are supported";
  if (file.size > 2 * 1024 * 1024) return "File is too large (max 2 MB)";
  return null;
}
