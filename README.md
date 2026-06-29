# SWC Emotion + React Compiler Repro

## Reproduction

```sh
pnpm install
node --run swc
```

Expected failure:

```txt
cannot add pure comment to zero position
...
failed to invoke `@swc/plugin-emotion` as js transform plugin
```

The same source also fails through Rspack:

```sh
node --run build
```

Controls that pass:

```sh
node --run swc:no-react-compiler
node --run swc:no-emotion-plugin
node --run build:no-react-compiler
node --run build:no-emotion-plugin
```

## Failing Code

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
