import * as Babel from "@babel/standalone";
import React, { useState, useEffect, useMemo, useCallback } from "react";

export function compileAnalysisComponent(code) {
  const stripped = code
    .replace(/^import\s+.*?from\s+['"][^'"]+['"];?\s*/gm, "")
    .replace(/^export\s+default\s+/m, "");

  const transformed = Babel.transform(stripped, { presets: ["react"] }).code;

  const factory = new Function(
    "React",
    "useState",
    "useEffect",
    "useMemo",
    "useCallback",
    `${transformed}\nreturn App;`
  );

  const Component = factory(React, useState, useEffect, useMemo, useCallback);

  if (typeof Component !== "function") {
    throw new Error("File must export a default React component (function App)");
  }

  return Component;
}

export function validateAnalysisFile(file) {
  if (!file) return "No file selected";
  if (!/\.jsx?$/i.test(file.name)) return "Only .jsx or .js files are supported";
  if (file.size > 2 * 1024 * 1024) return "File is too large (max 2 MB)";
  return null;
}
