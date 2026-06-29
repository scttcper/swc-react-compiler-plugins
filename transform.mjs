import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import swc from '@swc/core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filename = 'src/index.tsx';
const source = fs.readFileSync(path.join(__dirname, filename), 'utf8');
const useEmotionPlugin = process.env.NO_EMOTION_PLUGIN !== '1';
const useReactCompiler = process.env.NO_REACT_COMPILER !== '1';

const options = {
  filename,
  jsc: {
    experimental: {
      plugins: useEmotionPlugin
        ? [
            [
              '@swc/plugin-emotion',
              {
                sourceMap: true,
                autoLabel: 'dev-only',
                labelFormat: '[local]',
              },
            ],
          ]
        : [],
    },
    parser: {
      syntax: 'typescript',
      tsx: true,
    },
    transform: {
      react: {
        runtime: 'automatic',
        importSource: '@emotion/react',
      },
      ...(useReactCompiler ? {reactCompiler: true} : {}),
    },
  },
};

const output = swc.transformSync(source, options);
fs.mkdirSync(path.join(__dirname, 'dist'), {recursive: true});
fs.writeFileSync(path.join(__dirname, 'dist', 'swc.js'), output.code);
console.log(`@swc/core ${swc.version}`);
console.log('compiled: dist/swc.js');
