# SWC Emotion + React Compiler Repro

Minimal reproduction for `@swc/plugin-emotion` failing when SWC's Rust React
Compiler is enabled. The same source fails through direct `@swc/core` and
through Rspack's `builtin:swc-loader`.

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

The SWC config uses:

- `@swc/core@1.15.43`
- `@rspack/core@2.1.1`
- `@swc/plugin-emotion@14.14.0`
- React automatic runtime with `importSource: '@emotion/react'`
- `jsc.transform.reactCompiler: true`

The Rspack config uses the same SWC options through `builtin:swc-loader`.

Sentry production config has been stripped to the parts required to reproduce:
one Emotion `css` tagged template prop, the Emotion SWC plugin, and React
Compiler.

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

Direct SWC repro:

```sh
node --run swc
```

Expected result:

```txt
cannot add pure comment to zero position
...
failed to invoke `@swc/plugin-emotion` as js transform plugin
```

Rspack repro:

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

Direct SWC controls:

- `node --run swc:no-react-compiler` builds successfully
- `node --run swc:no-emotion-plugin` builds successfully

Rspack controls:

- `node --run build:no-react-compiler` builds successfully
- `node --run build:no-emotion-plugin` builds successfully

This matches the Sentry production failure seen in files with Emotion `css`
tagged template props, such as
`static/app/views/settings/dynamicSampling/percentInput.tsx`.
