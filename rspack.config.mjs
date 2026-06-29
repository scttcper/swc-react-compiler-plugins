import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const useEmotionPlugin = process.env.NO_EMOTION_PLUGIN !== '1';
const useReactCompiler = process.env.NO_REACT_COMPILER !== '1';

const swcReactLoaderConfig = {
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

export default {
  mode: 'production',
  entry: './src/index.tsx',
  output: {
    clean: true,
    filename: 'main.js',
    path: path.join(__dirname, 'dist'),
  },
  module: {
    rules: [
      {
        test: /\.(?:tsx?|jsx?)$/,
        loader: 'builtin:swc-loader',
        options: swcReactLoaderConfig,
      },
    ],
  },
};
