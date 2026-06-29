# Sentry SWC + Emotion + Component Annotate + Rust React Compiler Repro

This is a focused SWC transform repro for the Sentry rspack setup:

- React automatic runtime with `importSource: '@emotion/react'`
- `@swc/plugin-emotion`
- `swc-plugin-component-annotate`
- attempted SWC-native Rust React Compiler via `jsc.transform.reactCompiler`

The script runs one compile: Sentry-style SWC config with both wasm plugins and
React Compiler explicitly enabled for React 19:

```js
reactCompiler: {
  compilationMode: 'all',
  panicThreshold: 'all_errors',
  target: '19',
}
```

## Run

```sh
node --run build
```

To reinstall the pinned nightly dependencies:

```sh
proto run pnpm install
node --run build
```

## Current Result

SWC PR swc-project/swc#11917 shows the Rust React Compiler option under
`jsc.transform.reactCompiler`, not `jsc.experimental.reactCompiler`. An empty
object enables the compiler with defaults, but this repro uses explicit options
so it is clear the compiler is fully on.

Observed with the correct option:

- Local nightly install: `@swc/core 1.15.43-nightly-20260622.1`,
  `@swc/plugin-emotion 14.14.0` fails when React Compiler is fully enabled:

```txt
[ReactCompiler] (BuildHIR::lowerExpression) Handle tagged template with interpolations
```

That points at the Emotion styled template interpolations in `src/App.tsx`.
- Sentry modules: `@swc/core 1.15.33`, `@swc/plugin-emotion 14.9.0` does not
  include this option yet and fails config deserialization with:

```txt
unknown field `reactCompiler`, expected one of `react`, `constModules`, ...
```
