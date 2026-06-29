# Rspack SWC Emotion + React Compiler Repro

Minimal reproduction for `@swc/plugin-emotion` failing under Rspack's
`builtin:swc-loader` when SWC's Rust React Compiler is enabled.

The source is intentionally tiny:

```tsx
import {css} from '@emotion/react';

export function PercentInput() {
  return (
    <div
      css={css`
        width: 120px;
      `}
    />
  );
}
```

The Rspack config uses:

- `@rspack/core@2.1.1`
- `@swc/plugin-emotion@14.14.0`
- `builtin:swc-loader`
- React automatic runtime with `importSource: '@emotion/react'`
- `jsc.transform.reactCompiler: true`

Sentry production config has been stripped to the parts required to reproduce.
The repro does not need polyfill injection, Rspack source maps, loader excludes,
or `swc-plugin-component-annotate`.

The Emotion plugin options are written explicitly with their documented default
values:

```js
{
  sourceMap: true,
  autoLabel: 'dev-only',
  labelFormat: '[local]',
}
```

## Run

```sh
node --run build
```

Expected result:

```txt
failed to invoke `@swc/plugin-emotion` as js transform plugin
...
wasm trap: wasm `unreachable` instruction executed
...
The `swc_core` version of the current `rspack_core` is 71.0.1.
```

## Controls

The failure requires both pieces:

- `node --run build:no-react-compiler` builds successfully
- `node --run build:no-emotion-plugin` builds successfully

This matches the Sentry production failure seen in files with Emotion `css`
tagged template props, such as
`static/app/views/settings/dynamicSampling/percentInput.tsx`.
