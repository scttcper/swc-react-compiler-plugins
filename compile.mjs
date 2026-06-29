import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import swc from '@swc/core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const emotionPlugin = fileURLToPath(
  import.meta.resolve('@swc/plugin-emotion/swc_plugin_emotion.wasm')
);
const componentAnnotatePlugin = fileURLToPath(
  import.meta.resolve('swc-plugin-component-annotate/swc_plugin_component_annotate.wasm')
);

const filename = 'src/App.tsx';
const source = fs.readFileSync(path.join(__dirname, filename), 'utf8');
const outputPath = path.join(__dirname, 'dist', 'app.js');

const sentryPlugins = [
  [
    emotionPlugin,
    {
      sourceMap: true,
      autoLabel: 'always',
    },
  ],
  [
    componentAnnotatePlugin,
    {
      'annotate-fragments': false,
      'component-attr': 'data-sentry-component',
      'element-attr': 'data-sentry-element',
      'source-file-attr': 'data-sentry-source-file',
      'source-path-attr': 'data-sentry-source-path',
    },
  ],
];

const options = {
  filename,
  sourceMaps: true,
  env: {
    mode: 'usage',
    coreJs: '3.45.0',
    targets: {
      chrome: '120',
      firefox: '120',
      safari: '17',
    },
    shippedProposals: true,
  },
  jsc: {
    experimental: {
      plugins: sentryPlugins,
    },
    parser: {
      syntax: 'typescript',
      tsx: true,
    },
    transform: {
      reactCompiler: {
        compilationMode: 'all',
        panicThreshold: 'all_errors',
        target: '19',
      },
      react: {
        runtime: 'automatic',
        development: true,
        refresh: false,
        importSource: '@emotion/react',
      },
    },
  },
  isModule: 'unknown',
};

console.log(`@swc/core ${swc.version}`);

fs.rmSync(outputPath, {force: true});
const result = swc.transformSync(source, options);
fs.mkdirSync(path.dirname(outputPath), {recursive: true});
fs.writeFileSync(outputPath, result.code);
console.log(`compiled: ${path.relative(__dirname, outputPath)}`);
